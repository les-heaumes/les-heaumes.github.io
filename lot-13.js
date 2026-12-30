// Les Heaumes : 24 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ forains.js
'use strict'
{const v0=vrai7;vrai7=function(k,n,m){const i=k.indexOf(':'),q=i>0?k.slice(0,i):'';if(q==='joue'||q==='prix'){const j=k.slice(i+1),E=foire12.etat;return q==='joue'?Object.keys(E.rec).some(r=>r.startsWith(j)):Object.keys(E.faits).some(r=>r.startsWith(j+'-premier'))}return v0(k,n,m)}}
Object.assign(conges7,{
 tancrede12:['Le fanion m\u2019attend. Il déteste attendre.','Va. Et tiens tes talons bas.','Prochain départ quand tu veux. J\u2019ai le bras souple.'],
 josselin12:['J\u2019ai déjà fini de parler. Tu n\u2019as rien vu.','Allez, je file. Je suis arrivé.','On se revoit hier.'],
 eglantine12:['Chut. Une branche a bougé.','Le vent tourne. À plus tard.','Marche doucement en partant.'],
 griotte12:['File, mon petit c\u0153ur. Et mange quelque chose.','Je retourne à mes pommes.','Couvre-toi, le vent est sournois.'],
 cornebut12:['Bon. J\u2019ai des flèches à compter.','Écarte-toi de la cible en partant. Par principe.','Au travail ! Enfin, au leur.'],
 toussaint12:['Il faut que je range les bouteilles. Je les range debout, puis couchées.','Je m\u2019entraîne. Ne regarde pas.','Bon, à toi la piste !'],
 pivoine12:['Mes boutures m\u2019attendent. Elles sont ponctuelles.','À jeudi. Donc à demain.','Sens bon, joue droit.'],
 ferreol12:['Je lève l\u2019ancre. Jusqu\u2019au banc.','Bon vent. Même ici.','Assez parlé, la boule refroidit.'],
 ondine12:['On m\u2019appelle de l\u2019autre côté du mur.','Je retourne à mon guichet.','Bois frais, vise bas.']})
Object.assign(cadeaux7,{
 tancrede12:['Un fil rouge du premier fanion','Il s\u2019est effiloché le jour où j\u2019ai cessé d\u2019avoir peur. Garde-le dans ta poche, côté cheval.'],
 josselin12:['Une plume tordue','Celle de ma flèche la plus lente. Elle a touché, celle-là. Ne le répète pas.'],
 eglantine12:['Un gland du plus vieux chêne','Plante-le où tu voudras rester. C\u2019est tout ce que je sais des maisons.'],
 griotte12:['Un ruban d\u2019épluchure, d\u2019un seul tenant','Une pomme entière, sans casser. Dix mille essais, une seule réussite. Elle est pour toi, mon petit c\u0153ur.'],
 cornebut12:['La pointe d\u2019une flèche fendue','La quatrième fois, ce n\u2019était pas Griotte. C\u2019était moi, la nuit, sans témoin. Maintenant, il y en a un.'],
 toussaint12:['Un bouchon de liège bien rond','C\u2019est la première chose ronde que j\u2019ai faite. Elle roule droit. Presque.'],
 pivoine12:['Un sachet de graines sans nom','Je ne sais pas ce que c\u2019est. Personne ne le sait. C\u2019est le plus beau cadeau du monde.'],
 ferreol12:['Un n\u0153ud de marin','Il ne sert à rien, il ne se défait pas. C\u2019est ce que j\u2019appelle un ami.'],
 ondine12:['Un jeton de bois marqué d\u2019une couronne','Une tournée offerte. N\u2019importe quand. Même quand je serai de mauvaise humeur.']})
textes7.tancrede12=`
* [neuf] Halte ! \u2026 Voilà. C\u2019est tout ce que je sais dire aux gens que je ne connais pas.
* [cheval] Belle bête. Elle te regarde comme si tu étais une bonne idée.
* [prix:course] Voilà mon premier museau sur la ligne ! Enfin, celui de ton cheval.
* [joue:course !prix:course] Tu tiens la distance. Il te manque une encolure. C\u2019est court, une encolure.
* [gagne] Tu sors de l\u2019arène ? Ici aussi, on gagne assis.
* [perdu] Tu boites ? À cheval, personne ne le voit.
* [soir] Le soir, les chevaux courent mieux. Ils sentent l\u2019avoine.
* Le fanion est propre, la piste est ratissée. Il ne manque que toi.
* Regarde ma main, pas mon visage. Mon visage part toujours trop tôt.
* [n2] {nom} ! J\u2019ai gardé la corde du dedans. Personne ne le saura.
~ aubin Le héraut veut souffler le départ à ma place. Avec une trompette. Pauvres bêtes.
~ garde1 Hermine a chronométré mon bras. Trois dixièmes. Elle me l\u2019a dit comme un compliment.
= Le fanion
? Ça s\u2019apprend, lever un fanion ?
Lever, non. Tout le monde lève. C\u2019est le baisser qui demande dix ans.
> Dix ans, vraiment ? #curieux + | Huit pour le poignet. Deux pour ne pas sourire avant.
> Un bâton et un chiffon, quoi. #dur | Et toi, tu es une boîte de conserve avec des plumes. On a tous notre dignité.
! Il a mis dix ans à apprendre à baisser son fanion.
? Tu t\u2019es déjà trompé ?
Une fois. J\u2019ai éternué. Le fanion est tombé, ils sont tous partis, et j\u2019ai dit : « Bon départ. »
> Et personne n\u2019a rien vu ? + | Rosemonde a gagné. Elle a trouvé le départ excellent.
> Tu aurais dû le dire. #direct | À qui ? Aux chevaux ? Eux, ils savaient.
? [n2] Et si ton bras fatigue, un jour ?
Alors je le donnerai à quelqu\u2019un qui sait attendre. C\u2019est rare. Ils veulent tous courir.
> Je pourrais essayer. #patient + | \u2026 Tends le bras. Non. Moins fier. Voilà. On en reparle au printemps.
> Tu tiendras encore vingt ans. + | Dix-neuf. J\u2019ai compté.
= Les trois cavaliers
? Lequel des trois est à craindre ?
Tous, mais pas au même endroit. Gaspard part trop fort. Rosemonde tourne au cordeau. Ysolde ne fait rien, et puis elle est devant.
> Alors je reste derrière Gaspard ? #ruse + | Tu as compris. Il coupe le vent, il se fatigue, et tu passes à l\u2019épingle.
> Je partirai plus fort que lui. #direct | Ça se tente. Une fois. Le cheval, lui, s\u2019en souviendra au deuxième tour.
! Gaspard part trop fort, Rosemonde tourne au plus près, Ysolde attend la fin.
? Et pour les virages ?
Retiens avant, relâche au milieu, pousse en sortant. Ce n\u2019est pas la vitesse d\u2019entrée qui paie. C\u2019est celle de sortie.
> Et l\u2019épingle du quai ? + | Encore avant. Si tu crois que c\u2019est trop tôt, c\u2019est l\u2019heure.
> Je préfère foncer. #direct | La mer aussi aime ceux qui foncent. Elle en garde un par an.
= Il ne monte jamais
? On ne te voit jamais à cheval.
Moi ? Non. Quelqu\u2019un doit rester au bord. C\u2019est\u2026 une question d\u2019organisation.
> Tu as peur des chevaux ? #curieux | Pas si fort ! \u2026 J\u2019ai du respect. Un énorme respect. Ils ont des genoux partout.
> C\u2019est vrai, il faut un bord. + | Merci. Personne ne remercie jamais le bord.
! Il donne le départ des courses, et il a peur des chevaux.
? [n1] Tu as déjà essayé, pourtant ?
@curieux Puisque tu sais\u2026 Une fois. Le cheval s\u2019est tourné, il m\u2019a regardé, et il a soupiré.
Une fois. J\u2019ai tenu jusqu\u2019à l\u2019abreuvoir. C\u2019est là qu\u2019on l\u2019avait attaché.
> On ira au pas, tous les deux. + | \u2026 Tu tiendrais la bride ? Tu ne la lâcherais pas ? Bon. Un matin où il n\u2019y a personne.
> Reste au bord, tu y es bien. | Je crois aussi. On voit mieux les visages, d\u2019ici.
`
textes7.josselin12=`
* [neuf] Bonjour, enchanté, au revoir. \u2026 Ah, tu voulais parler ? Lentement ? D\u2019accord.
* [prix:arc] Premier au concours ! Moi, j\u2019étais premier à avoir fini. Chacun sa gloire.
* [joue:arc !prix:arc] J\u2019ai vu tes flèches. J\u2019ai eu le temps de les voir. C\u2019est ton problème.
* [gagne] Tu as gagné ton duel ? En combien ? Trop long.
* [perdu] Perdu ? Oublie. Moi, c\u2019est déjà fait.
* [soir] La nuit, je tire à l\u2019oreille. La cible ne dit rien, mais elle le dit mal.
* J\u2019ai tiré trois flèches pendant que tu disais bonjour. Je ne sais pas où.
* On me dit de ralentir. Le temps qu\u2019on me le dise, c\u2019est trop tard.
* [n2] {nom} ! J\u2019allais t\u2019attendre. J\u2019ai même essayé. Quatre secondes.
~ eglantine12 Églantine t\u2019a parlé ? Plus de trois mots ? Lesquels ? Dans quel ordre ?
~ griotte12 Griotte dit que je suis un courant d\u2019air avec des bras. Elle le dit gentiment.
= Plus vite que son ombre
? C\u2019est vrai, cette histoire d\u2019ombre ?
J\u2019ai tourné la tête, elle était encore en train de tendre l\u2019arc. Elle ne m\u2019a plus parlé de la journée.
> Et maintenant, ça va mieux ? #doux + | On s\u2019est rabibochés à midi. À midi, elle est toute petite, elle n\u2019ose pas.
> Tu inventes. #dur | J\u2019invente vite. Avoue que tu l\u2019avais presque cru.
! Il s\u2019est disputé avec son ombre parce qu\u2019elle tirait trop lentement.
? Tirer vite, ça sert à quoi ?
À ne pas penser. Si je pense, je tremble. Si je tremble, je rate. Alors je tire avant.
> Tu trembles, toi ? #doux + | \u2026 Un peu. Avant la cloche, surtout. Garde ça pour toi, d\u2019accord ? Vite.
> Essaie de respirer. | J\u2019ai essayé. Il paraît qu\u2019il faut aussi souffler. Personne ne m\u2019avait prévenu.
? Un conseil, pour de vrai ?
Quand la cible bouge, n\u2019attends pas qu\u2019elle passe. Vise l\u2019endroit où elle s\u2019ennuie : au bout, elle s\u2019arrête.
> Au bout de sa course ? #ruse + | Là. Elle hésite avant de repartir. C\u2019est le seul moment où elle est plus lente que moi.
> Je préfère viser devant. | Ça marche aussi. C\u2019est plus beau, même. Et plus cher en flèches.
= La cloche
? Pourquoi tu vises toujours la cloche ?
Pour réveiller les paresseux. \u2026 Bon. Et parce qu\u2019à la cloche, Églantine lève la tête.
> Tu l\u2019aimes bien. #curieux + | Moi ? Qui ? Où ? Regarde, un pigeon !
> Dis-lui bonjour, ça suffit. #direct | Bonjour. Bonjour\u2026 Ça ne sonne pas du tout pareil.
! Il fait sonner la cloche pour qu\u2019Églantine lève la tête.
? Elle a levé la tête, aujourd\u2019hui ?
@direct J\u2019ai dit « bonjour », comme tu m\u2019avais dit. Elle a répondu : « Le vent tourne. » C\u2019est bon signe ?
Deux fois. La deuxième, c\u2019était pour un écureuil. Mais la première, c\u2019était presque pour moi.
> C\u2019est très bon signe. + | Tu crois ? Alors demain je dis « Bonjour, ça va ». Deux d\u2019un coup. Je suis fou.
> Offre-lui une plume. #doux + | Une plume\u2026 Oui. Pas une rapide. Une belle.
`
textes7.eglantine12=`
* [neuf] Tu marches fort. Ce n\u2019est pas un reproche. Tu ne savais pas qu\u2019on t\u2019écoutait.
* [prix:arc] Belle victoire. Tu respires mieux qu\u2019à ton arrivée.
* [joue:arc !prix:arc] Tu lâches bien. Tu regardes mal. L\u2019un s\u2019apprend plus vite que l\u2019autre.
* [gagne] Tu as gagné. Les oiseaux se sont tus deux fois.
* [perdu] Assieds-toi un moment. L\u2019herbe ne juge personne.
* [soir] C\u2019est l\u2019heure où les bois parlent bas.
* [compagnon] {compagnon} m\u2019a sentie avant toi. Garde-le près de toi.
* Le vent vient de la mer. Il sera bavard jusqu\u2019au soir.
* Il y a une mésange dans la butte. On tire à côté, aujourd\u2019hui.
* [n2] {nom}. Je t\u2019avais entendu venir. J\u2019ai souri d\u2019avance.
~ josselin12.doux Josselin respire, depuis peu. On l\u2019entend moins. Il touche davantage. C\u2019est toi ?
~ basile Basile parle aux pigeons. Moi, j\u2019écoute les pinsons. On se comprend.
= Les bois du couchant
? Tu gardes les bois de quoi ?
Du bruit, surtout. Les arbres supportent la hache. Ils ne supportent pas qu\u2019on crie leur nom.
> Les arbres ont un nom ? #curieux + | Le grand, près du ruisseau, s\u2019appelle Personne. Quand on appelle, il répond.
> Tu vis là-bas ? | J\u2019y dors. Vivre, je le fais un peu partout.
! Elle garde les bois du couchant, et les arbres y ont un nom.
? Tu n\u2019as jamais peur, seule là-bas ?
Une nuit, un cerf est resté devant ma porte jusqu\u2019au matin. Je crois que c\u2019est lui qui avait peur.
> Il est revenu ? #doux + | Chaque automne. Il vieillit. Il baisse la tête, maintenant. Moi aussi.
> Tu aurais pu tirer. #dur | On ne tire pas sur quelqu\u2019un qui monte la garde.
? [n1] Et le cerf, cette année ?
@doux Il est venu avec un petit. Il me l\u2019a montré. Je n\u2019ai pas dormi, j\u2019ai souri.
Il est venu tard. J\u2019ai laissé la porte ouverte. Ce n\u2019est pas prudent. C\u2019est poli.
> J\u2019aimerais le voir. #patient + | Viens un soir. Sans armure. Il faudra se taire longtemps.
> Prends soin de toi. + | C\u2019est fait. Quelqu\u2019un veille devant ma porte.
= Le vent
? Comment tu fais, avec le vent ?
Je regarde le fanion. S\u2019il se tend, je vise à côté. S\u2019il se balance, j\u2019attends qu\u2019il se repose.
> À côté, de quel côté ? #curieux + | D\u2019où il vient. Tu envoies ta flèche contre lui. Il se charge de la ramener.
> Moi, je tire quand même. #direct | Je sais. J\u2019ai retrouvé ta flèche. Elle avait vu du pays.
! Elle vise du côté d\u2019où vient le vent, et il ramène la flèche.
? Et à quarante pas ?
Là, la flèche tombe. Vise le haut du blason, pas le c\u0153ur. La distance fait le reste.
> Plus haut que l\u2019or, donc. + | D\u2019une main. Deux, si le vent est de face.
> C\u2019est loin, quarante pas. | C\u2019est la distance d\u2019un chevreuil poli. Il te laisse le temps de changer d\u2019avis.
`
textes7.griotte12=`
* [neuf] Approche, mon petit c\u0153ur, que je te voie. \u2026 Ah non. Trop près. Recule. Là.
* [prix:arc] Tu m\u2019as battue ! C\u2019est très vilain. Prends une pomme.
* [joue:arc !prix:arc] Presque ! À mon âge, presque, c\u2019est de la gourmandise.
* [gagne] Tu as gagné ? Je n\u2019en ai jamais douté. Contre qui ?
* [perdu] Oh, viens là. On va dire que l\u2019autre a triché.
* [soir] La nuit tombe. Ne t\u2019inquiète pas, je vois aussi mal que le jour.
* [longtemps] Je t\u2019avais cru mort. J\u2019avais commencé à raconter du bien de toi.
* Tu manges, au moins ? On ne dirait pas. L\u2019armure, ça ne nourrit pas.
* Mes genoux annoncent la pluie. Mes coudes disent le contraire. On verra.
* [n2] {nom} ! Assieds-toi. J\u2019ai gardé la pomme sans trou.
~ josselin12 Le petit Josselin court partout. Un jour, il se croisera.
~ colas Colas me vend ses pommes. Les moches. C\u2019est moi qui les demande : elles roulent moins.
= Les lunettes
? Tu vois bien, avec ces lunettes ?
Pas du tout. Il n\u2019y a plus de verres depuis neuf ans.
> Alors pourquoi les porter ? #curieux + | Pour que les autres croient que je vois. Ils se tiennent mieux.
> Comment tu vises, alors ? #direct | Au jugé, mon petit c\u0153ur. Je juge très bien les gens. La cible aussi.
! Ses lunettes n\u2019ont plus de verres depuis neuf ans.
? Tu devrais en refaire faire.
Et découvrir la tête de mes voisins ? À quatre-vingt-un ans ? Non merci. Je les aime comme je les imagine.
> Et moi, tu m\u2019imagines comment ? #doux + | Avec de bonnes joues. Ne me détrompe pas.
> Tu rates peut-être de belles choses. | Ce qui est beau, on me le raconte. C\u2019est encore mieux.
= Les pommes
? Tu tires vraiment sur des pommes ?
Je tirais. Maintenant, je les prends au vol, je les cuis, et j\u2019appelle ça une compote de concours.
> Il y en a une pour moi ? #gourmand + | Demain. Celle d\u2019aujourd\u2019hui a encore une flèche dedans.
> Pauvres pommes. #doux | Elles adorent ça. Une pomme qui n\u2019a pas volé, c\u2019est triste comme un dimanche.
! Elle fait de la compote avec les pommes du concours.
? Un truc pour toucher la pomme ?
Elle tombe toujours pareil, la mignonne. Elle monte, elle s\u2019arrête, elle réfléchit. Tire quand elle réfléchit.
> Tout en haut, alors. #ruse + | Tout en haut. Là, elle est à tout le monde.
> Je tire quand elle descend. | Ça fait plus de jus. Mais il faut courir après.
? [n2] Qui t\u2019a appris à tirer ?
Mon frère. Il visait mieux que moi. Un jour, il m\u2019a laissée gagner. J\u2019étais furieuse. Je m\u2019entraîne depuis, pour qu\u2019il ait eu raison.
> Il serait fier de toi. #doux + | \u2026 C\u2019est l\u2019oignon. Je sais bien qu\u2019il n\u2019y a pas d\u2019oignon. Tais-toi et mange.
> Tu l\u2019as rattrapé, je crois. + | Depuis trente ans. J\u2019ai continué, au cas où.
`
textes7.cornebut12=`
* [neuf] Reste derrière la ligne ! \u2026 Tu y es déjà. Très bien. C\u2019est rare. Bienvenue.
* [prix:arc] Le prix est à toi. J\u2019ai vérifié deux fois. La deuxième, c\u2019était pour le plaisir.
* [joue:arc !prix:arc] J\u2019ai rangé tes flèches. Je les ai toutes retrouvées. Presque toutes.
* [gagne] Un vainqueur ! Tu veux que je sonne ? Non ? Je sonne quand même.
* [perdu] Ici, quand on rate, personne ne saigne. Reviens quand tu veux.
* [soir] Je range la butte à la lanterne. C\u2019est là qu\u2019on retrouve les flèches qui ont honte.
* On ne court pas devant la cible. C\u2019est la seule règle. Tu serais surpris.
* J\u2019ai regarni le paillon ce matin. Il a bonne mine. Il ne se doute de rien.
* [n2] {nom} ! Je te garde le couloir du milieu. C\u2019est le plus honnête.
~ griotte12 Griotte t\u2019a raconté pour ses lunettes ? À moi, elle dit qu\u2019elles sont neuves.
~ perrine Perrine a retrouvé une flèche dans une miche. Elle l\u2019a vendue comme brochette.
= Les flèches perdues
? Où vont les flèches perdues ?
J\u2019en ai trouvé une dans l\u2019enseigne du boulanger, deux dans mon chapeau, et une dans un chapeau qui n\u2019était pas le mien.
> Et le propriétaire du chapeau ? #curieux + | Il a gardé la flèche. Il dit que ça se porte beaucoup, à la capitale.
> C\u2019est dangereux, ton jeu. #dur | Pour les chapeaux, oui. J\u2019ai demandé aux chapeaux. Ils sont d\u2019accord.
! Il a retrouvé une flèche perdue dans un chapeau, et on l\u2019a gardée pour la mode.
? Tu les comptes vraiment ?
Chaque soir. Il en manque toujours une. Pas toujours la même. J\u2019ai fini par lui mettre un couvert.
> Je t\u2019aiderai à chercher. #doux + | Vraiment ? Prends la haie, je prends le ruisseau. On a l\u2019air bête à deux, c\u2019est plus gai.
> Une flèche, ce n\u2019est rien. | C\u2019est ce qu\u2019on dit. Et puis on dort mal.
= Fendre une flèche
? C\u2019est possible, fendre une flèche ?
Il en faut une déjà plantée en plein c\u0153ur, et une seconde qui lui en veut. Je l\u2019ai vu quatre fois.
> Comment on fait ? #curieux + | Même place, même souffle, même doigt. Tu ne vises plus la cible. Tu vises ta première flèche.
> Quatre fois, c\u2019est de la chance. #dur | Trois fois, c\u2019était Griotte. Va lui dire que c\u2019est de la chance. Je te regarde y aller.
! Pour fendre une flèche, on ne vise plus la cible : on vise la première flèche.
? Et la quatrième fois ?
La quatrième\u2026 Il faisait nuit. On n\u2019a pas bien su qui.
> C\u2019était toi ! #ruse + | Chut ! \u2026 La plus belle de ma vie, et pas un témoin. Même la cible regardait ailleurs.
> Un fantôme, sûrement. | Voilà. Un fantôme. Très adroit. Avec un beau chapeau.
`
textes7.toussaint12=`
* [neuf] Oh. Bonjour. J\u2019allais lancer. Je lance mieux quand on ne me regarde pas. Tu regardes ?
* [prix:quilles] Tu as gagné ! Tu peux refaire le geste ? Plus lentement ? Encore plus ?
* [joue:quilles !prix:quilles] La rigole aussi, elle t\u2019aime bien ? Moi, elle m\u2019attend tous les soirs.
* [gagne] Tu as gagné en vrai ? Avec des gens qui tapent ? Moi, les quilles me suffisent.
* [perdu] Perdre, c\u2019est mon point fort. Je peux te donner des conseils.
* [soir] Il faut que je rentre avant la fermeture des volets. Maman compte les bouteilles.
* Je fais des progrès. Hier, j\u2019ai touché la bonne piste.
* Un tonneau, c\u2019est une quille qui a réussi.
* [n2] {nom} ! Je t\u2019ai gardé la boule qui roule droit. Celle avec la rayure.
~ pivoine12 Pivoine m\u2019a donné une fleur pour me calmer les mains. Je l\u2019ai serrée trop fort.
~ ferreol12 Ferréol dit que l\u2019effet est dans le mensonge. J\u2019ai menti toute la journée. Rien.
= Apprenti
? C\u2019est dur, d\u2019apprendre à faire des tonneaux ?
Le premier fuyait. Le deuxième roulait tout seul. Le troisième, on habite dedans avec le chat.
> Et le quatrième ? #curieux + | Il est commandé par Baudouin Double-Fond ! Il a dit : « Fais-le solide, je dors dessus. »
> Tu n\u2019es peut-être pas fait pour ça. #dur | C\u2019est ce que dit le chat. Mais il reste dans le troisième.
! Son troisième tonneau sert de maison à son chat.
? Baudouin a eu son tonneau ?
Il l\u2019a cogné, il l\u2019a porté, il s\u2019est assis dessus. Il a dit : « Il tient. » J\u2019ai pleuré dans la sciure.
> Bravo, Toussaint ! + | Tu l\u2019as dit fort ! Tout le monde a entendu ! \u2026 Tu peux le redire ?
> Il tient depuis combien de temps ? #ruse | Depuis mardi. On est mercredi. C\u2019est un record.
= Lancer droit
? Tu lances comment, toi ?
Je recule la boule, je ferme les yeux et je pense à ma mère. Ondine dit que c\u2019est le deuxième qui ne va pas.
> Ouvre les yeux, alors. #doux + | \u2026 Oh ! Il y a une ligne, sur le bois ! Elle a toujours été là ?
> Pense à autre chose. | À quoi ? Quand je pense à rien, je pense à la rigole.
! Il lançait la boule les yeux fermés.
? [joue:quilles] Tu as un secret, maintenant ?
@doux J\u2019ouvre les yeux, et je vise entre le roi et sa voisine. Pas le roi : à côté. Il tombe avec les autres.
Vise à côté du roi. Si tu le touches de face, il tombe tout seul, et il a l\u2019air de t\u2019en vouloir.
> Entre deux quilles, donc. #ruse + | Voilà ! C\u2019est Pivoine qui me l\u2019a dit. Enfin, elle parlait de carottes.
> Moi, je veux le roi. | Tout le monde veut le roi. C\u2019est pour ça qu\u2019il est de mauvaise humeur.
`
textes7.pivoine12=`
* [neuf] Tu sens le fer et la course. Ça se soigne. Assieds-toi.
* [prix:quilles] Bravo ! J\u2019ai mis une fleur à ta place. Elle a gagné aussi.
* [joue:quilles !prix:quilles] Tu as bien semé, ce tantôt. Ça poussera.
* [gagne] Tu as gagné ? Mets de l\u2019arnica quand même. La victoire fait des bleus aussi.
* [perdu] Prends cette feuille. Ne la mange pas. Tiens-la, c\u2019est tout.
* [soir] Le soir, le basilic boude. Il ne faut rien lui promettre.
* [compagnon] {compagnon} a mangé de l\u2019herbe à chats ? Non ? C\u2019est donc son caractère.
* Je suis venue pour une partie. C\u2019était jeudi. Lequel, je ne sais plus.
* Une quille qui tombe, c\u2019est une fleur qui salue.
* [n2] {nom} ! J\u2019ai rêvé de toi. Tu étais une courgette. Une belle courgette.
~ sibylle Sibylle m\u2019achète mes simples. Elle me paie en silences. J\u2019en ai un plein tiroir.
~ toussaint12.doux Toussaint ouvre les yeux, depuis que tu lui as parlé. Il a découvert les murs.
= Le jeudi
? Pourquoi est-ce toujours jeudi ?
Parce que mercredi, on attend, et vendredi, on regrette. Le jeudi, on joue. J\u2019ai choisi d\u2019y rester.
> On peut choisir ça ? #curieux + | Bien sûr. Tu vois quelqu\u2019un qui m\u2019en empêche ? Un calendrier ? Ici ?
> Aujourd\u2019hui, on n\u2019est pas jeudi. #dur | Tu as l\u2019air fatigué. C\u2019est le mercredi qui fait ça.
! Pour elle, c\u2019est toujours jeudi : elle a choisi d\u2019y rester.
? Je peux venir habiter jeudi, moi aussi ?
Il reste de la place près de la fenêtre. Il faut apporter une chaise et une bonne raison.
> Ma raison : me reposer. #doux + | C\u2019est la meilleure. On t\u2019attendait depuis jeudi.
> Ma raison : te battre aux quilles. #direct + | Ha ! Alors apporte deux chaises. Une pour ta défaite.
= Son jardin
? Tu fais pousser quoi ?
Du thym contre la toux, de la menthe contre les bavards, et de la rue contre la rue.
> De la menthe contre les bavards ? #curieux + | On mâche, donc on se tait. J\u2019en donne à Ferréol par bouquets entiers.
> Tu as quelque chose pour bien viser ? #ruse | De la camomille. La main tremble moins quand le c\u0153ur a sommeil.
! Elle offre de la menthe aux bavards : pendant qu\u2019ils mâchent, ils se taisent.
? Un conseil pour la piste ?
Vise entre deux fleurs, jamais sur une fleur. La boule s\u2019ouvre un chemin, et toute la plate-bande se couche.
> À côté du roi, alors. + | Juste à côté. Les rois détestent qu\u2019on les évite. Ils tombent de vexation.
> Et la force ? #direct | Comme on arrose. Trop, et tout part dans la rigole.
`
textes7.ferreol12=`
* [neuf] Ho, du bord ! Tu tangues. C\u2019est l\u2019armure, ou c\u2019est la terre ?
* [prix:quilles] Tu m\u2019as coulé ! Par le travers ! Ondine, une chope pour le pirate !
* [joue:quilles !prix:quilles] Tu tiens la boule comme un gouvernail. C\u2019est bien. Maintenant, lâche.
* [gagne] Victoire ? Hisse quelque chose ! N\u2019importe quoi ! Hisse un torchon !
* [perdu] J\u2019ai coulé quatre fois. Regarde : sec comme une planche.
* [nuit] La nuit, je compte les étoiles. J\u2019en perds toujours deux dans la chope.
* [soir] Le soir, la piste penche. Non, c\u2019est moi.
* À terre, tout est trop droit. Heureusement, il y a la bière.
* On m\u2019a dit : « Pose-toi, Ferréol. » Je me suis posé là. Il y avait un banc.
* [n2] {nom} ! Monte à bord ! Assieds-toi, je veux dire. L\u2019habitude.
~ goulven Goulven dit que ma tempête était une averse. Il n\u2019y était pas. Moi non plus, au milieu.
~ pivoine12.ruse Pivoine m\u2019a donné de la menthe. J\u2019ai mâché, je me suis tu. J\u2019ai trouvé ça long.
= La tempête
? C\u2019est vrai, les quilles en pleine tempête ?
Des vagues comme des granges ! On avait planté les quilles sur le pont. Elles tombaient avant qu\u2019on lance.
> Qui a gagné ? #curieux + | La mer. Neuf d\u2019un coup, à chaque tour. Elle ne fait même pas semblant.
> C\u2019était quoi, comme bateau ? #ruse | Un grand. Un moyen. \u2026 Une barque. Mais une barque avec un pont.
! Il a joué aux quilles en pleine tempête, et c\u2019est la mer qui a gagné.
? Et la boule que tu as perdue ?
Par-dessus bord. Trois ans plus tard, un pêcheur la remonte. Dans un filet. Avec une moule dessus. C\u2019est cette boule-là.
> Tu l\u2019as gardée ! #doux + | Tu l\u2019as eue dans la main, tout à l\u2019heure. Elle roule un peu vers le large.
> Je ne te crois pas. #dur | Sens-la. \u2026 Elle sent la mer ou elle sent la taverne ? Tu vois. On ne peut pas savoir.
? [n2] La mer te manque ?
Quand il y a du vent, je tiens la porte. Des deux mains. Ondine me laisse faire.
> On ira au port ensemble. #doux + | \u2026 Pas trop près. Je serais capable de monter. Non. Tout près, tiens. Tout près.
> Elle ne t\u2019a pas oublié. + | Elle oublie tout. C\u2019est pour ça qu\u2019on lui pardonne.
= L\u2019effet
? C\u2019est quoi, l\u2019effet ?
Tu lances la boule vers la gauche, et elle change d\u2019avis. Comme ma s\u0153ur.
> Tu m\u2019apprends ? #curieux + | Quand ton doigt remonte, courbe un peu la fin. La boule fait la même chose, plus tard.
> C\u2019est de la triche. #dur | C\u2019est de la politesse : elle contourne au lieu de bousculer.
! Pour donner de l\u2019effet, on courbe la fin du geste, et la boule tourne plus tard.
? [joue:quilles] Et sur la piste qui penche ?
Ah, la piste des grands ! Elle tire à droite, comme mon genou. Pars un peu à gauche et laisse-la revenir.
> Elle triche aussi, alors. | Elle penche. C\u2019est honnête, de pencher. On voit bien où l\u2019on va.
> Un cap, et de la patience. #patient + | Ça, c\u2019est parlé comme quelqu\u2019un qui a eu le mal de mer.
`
textes7.ondine12=`
* [neuf] De ce côté du mur, on boit après la partie. Avant, ça fait des trous dans le plancher.
* [prix:quilles] Le tableau est à refaire. J\u2019ai mis ton nom en gros. J\u2019avais de la craie à finir.
* [joue:quilles !prix:quilles] Tu progresses. Mes carreaux te remercient.
* [gagne] Un vainqueur, ça trinque. Assis. Loin de la piste.
* [perdu] La maison offre le banc. La chope, on en reparle.
* [soir] C\u2019est l\u2019heure où ils jouent moins bien et parlent plus fort.
* Je vous entends d\u2019ici comme de là-bas. Surtout Ferréol.
* Neuf quilles, un roi, zéro carreau cassé depuis lundi. Je touche du bois.
* [n2] {nom}. Ta place est essuyée. Ne le dis pas aux autres.
~ groslouis Gros-Louis dit qu\u2019il pourrait jouer d\u2019une seule main. Il lui en faut deux pour la chope.
~ toussaint12 Toussaint m\u2019a demandé une boule plus légère. Je lui ai donné un pain. Il a fait sept.
= Le roi des quilles
? Qui a peint le roi ?
Moi. Un soir de colère. Regarde bien son nez.
> On dirait quelqu\u2019un\u2026 #curieux + | Mon ancien patron. Il me devait trois mois. Il tombe douze fois par soir, depuis.
> Il est très réussi. #doux | Merci. J\u2019ai mis du c\u0153ur dans le nez.
! Elle a peint le roi des quilles à la figure de son ancien patron.
? Il est revenu, ton patron ?
@curieux Il est venu jouer. Il a dit : « Tiens, ce roi a une bonne tête. » J\u2019ai servi. J\u2019ai souri. J\u2019ai presque été payée.
Une fois. Il a joué, il a perdu, il a payé. Je n\u2019en demandais pas tant.
> Tu lui as dit ? #direct + | Quand il est parti. À voix basse. Le roi était d\u2019accord.
> La vengeance roule lentement. #ruse + | Et elle fait un joli bruit au bout.
= Deux salles, une Ondine
? Tu fais comment, pour être partout ?
Il y a une trappe derrière le comptoir. Je passe, je sers, je repasse. Les ivrognes croient que nous sommes deux.
> Et tu les laisses croire ? #ruse + | L\u2019autre est plus sévère. Quand je veux qu\u2019ils paient, je dis : « Attention, je vais chercher ma s\u0153ur. »
> C\u2019est épuisant ! #doux + | Le soir, je m\u2019assieds au milieu de la trappe. Un pied dans chaque salle. C\u2019est ma maison de campagne.
! Elle passe par une trappe entre la taverne et les quilles : on croit qu\u2019elles sont deux.
? Et ta s\u0153ur, elle va bien ?
Laquelle ? \u2026 Ah ! Elle est furieuse. Il manque onze pièces dans la caisse de gauche.
> Pas moi, promis ! | Je sais. Toi, tu poses toujours ta pièce côté face.
> Dis-lui de se reposer. #doux + | Je lui dirai. Elle dit merci. On s\u2019entend bien, au fond.
`
//@@ exploits.js
'use strict'
const exploits12={domaines:[],faits:{},etat:null}
{
 const X=exploits12,nb=x=>Number.isFinite(+x)?max(0,floor(+x)):0,somme=L=>L.reduce((s,n)=>s+n,0),taille=o=>o?Object.keys(o).length:0,ai=k=>purse.owned[k]?.length||0
 const neuf=()=>({acquis:[],sceaux:[],titre:'',c:{},armes:{},beau:null,suite:'',statue:null})
 const lire=v=>{const o=neuf();if(!v||typeof v!=='object'||Array.isArray(v))return o;const L=q=>[...new Set((Array.isArray(q)?q:[]).filter(k=>typeof k==='string'&&k.length<24))].slice(0,400);o.acquis=L(v.acquis);o.sceaux=L(v.sceaux);if(typeof v.titre==='string'&&v.titre.length<24)o.titre=v.titre
  const table=(q,m)=>Object.fromEntries(Object.entries(q&&typeof q==='object'&&!Array.isArray(q)?q:{}).filter(([k,n])=>/^[a-z0-9]{1,14}$/i.test(k)&&Number.isFinite(+n)).slice(0,60).map(([k,n])=>[k,clamp(floor(+n),0,m)]))
  o.c=table(v.c,1e7);o.armes=table(v.armes,1e6);if(v.beau&&typeof v.beau==='object'&&+v.beau.points>0)o.beau={points:clamp(floor(+v.beau.points),1,200),arme:weaponStats[v.beau.arme]?v.beau.arme:'sword',sur:typeof v.beau.sur==='string'?v.beau.sur.slice(0,40):'',genre:typeof v.beau.genre==='string'?v.beau.genre.slice(0,12):''}
  if(typeof v.suite==='string')o.suite=v.suite.replace(/[^01=]/g,'').slice(-40)
  if(v.statue&&typeof v.statue==='object')o.statue=v.statue;return o}
 X.etat=lire(keep.get('exploits',null))
 X.garder=()=>keep.set('exploits',X.etat)
 const C=k=>X.etat.c[k]||0,plus=(k,n=1)=>{X.etat.c[k]=min(1e7,(X.etat.c[k]||0)+n)}
 const poissons=()=>somme(Object.values(album).map(o=>nb(o?.n))),pris=k=>nb(album[k]?.n),amis=()=>Object.values(souvenirs7.g).filter(m=>m.n>0).length,liens=k=>Object.keys(souvenirs7.g).filter(id=>amitie7(id)>=k).length
 const poses=()=>nid.pose.length+somme(Object.values(nid.salles||{}).map(L=>Array.isArray(L)?L.length:0)),maisons=()=>typeof biens==='object'?biens.miens():[],betes=()=>max(0,ai('compagnon')-1),dragons=()=>purse.owned.compagnon.filter(k=>typeof estDragon10==='function'&&estDragon10(k)).length,chevaux=()=>max(0,ai('monture')-1)
 const coupes=()=>[...new Set(Object.values(wares.armure.items).map(w=>w.coupe).filter(Boolean))].filter(k=>purse.owned.heaume.includes(k)&&purse.owned.armure.some(q=>wares.armure.items[q]?.coupe===k)).length,vagues=()=>max(0,...Object.values(annales.lice))
 const chapitre=()=>{if(typeof recit!=='object')return 0;const s=recit.etiquette();return s==='Commencer'?0:nb((/\d+/.exec(s)||[9])[0])}
 const poche12=()=>nb(purse.reel??purse.coins)
 const page=(id,nom,mot,buts,L)=>{const B=buts.split('|');const D={id,nom,mot,faits:[]};X.domaines.push(D);L.forEach(([k,n,dit,vaut,seuil,titre],i)=>D.faits.push(X.faits[k]={id:k,page:id,nom:n,dit,but:B[i],vaut,seuil,titre:titre||''}))}
 page('lice','La lice','Ce que le sable a vu','Gagner un duel|Gagner dix duels|Gagner vingt-cinq duels|Gagner cinquante duels|Gagner cent duels|Livrer cinquante duels|Gagner trois duels de suite|Gagner sept duels de suite|Gagner douze duels de suite|Gagner en moins de trente secondes|Gagner avec huit points de vie ou moins|Gagner sans perdre un seul point|Gagner trois fois au soleil couchant|Atteindre soixante de renom dans les gradins',[
  ['premiere','La première','Ton rival était par terre. Toi, non. Tout est parti de là.',()=>purse.wins,1,'Graine de légende'],
  ['dixsable','Dix sur le sable','Le sable commence à reconnaître ton pas.',()=>purse.wins,10],
  ['habitude','L\u2019habitude','Tu salues, tu gagnes, tu rentres dîner.',()=>purse.wins,25],
  ['charrettes','On change le sable','Cinquante victoires. Il a fallu trois charrettes.',()=>purse.wins,50,'Gloire des gradins'],
  ['centaine','La centaine','Cent victoires. Le crieur n\u2019a plus de voix.',()=>purse.wins,100,'Cent fois debout'],
  ['volontaire','Toujours volontaire','Cinquante duels. Tu connais le prénom du râteau.',()=>purse.duels,50],
  ['trois','Jamais deux sans trois','Trois de suite. La quatrième tremblait déjà.',()=>palmares.mieux,3],
  ['semaine','La semaine parfaite','Sept de suite. Un jour de repos aurait gâché le compte.',()=>palmares.mieux,7,'Jamais à terre'],
  ['partage','Sans partage','Douze de suite. Tes rivaux tirent à la courte paille.',()=>palmares.mieux,12,'Cauchemar des rivaux'],
  ['soupe','Avant que la soupe refroidisse','Un duel gagné en moins d\u2019une demi-minute.',()=>C('eclair'),1,'Plus vite que la soupe'],
  ['cheveu','À un cheveu','Gagné avec presque plus de vie. Presque, c\u2019est encore de la vie.',()=>C('cheveu'),1,'Toujours debout'],
  ['blanc','Pas une égratignure','Tu aurais pu venir en habit blanc.',()=>C('intact'),1],
  ['couchant','La lame du soir','Trois victoires au soleil couchant. Même les ombres ont applaudi.',()=>C('soir'),3,'la Lame du soir'],
  ['coqueluche','La coqueluche des gradins','Les gradins crient ton nom. Quelqu\u2019un le crie faux.',()=>auxGradins.renom,60,'Coqueluche des gradins']])
 page('armes','Les armes','Ce que tes mains savent faire','Livrer un duel, ou suivre la leçon|Toucher un rival avec un tonneau|Toucher vingt-cinq fois avec un tonneau|Parer dix coups|Parer cent coups|Gagner cinq duels à la hache|Gagner cinq duels au marteau|Gagner cinq duels à la lance|Donner le dernier coup sans arme|Posséder les quatre armes|Retirer vingt-cinq points d\u2019un seul coup|Faire tomber trois rivaux de haut|Casser dix étals dans la Cour du marché',[
  ['bonbout','Le bon bout','Tu tiens l\u2019épée par le bon côté. C\u2019est déjà beaucoup.',()=>+(learned===true||purse.duels>0),1],
  ['livraison','Livraison à domicile','Un tonneau, un rival, une rencontre.',()=>C('tonneau'),1],
  ['fleau','Le fléau des tonneaux','Vingt-cinq tonneaux arrivés à bon port. Le tonnelier t\u2019envoie ses v\u0153ux, et la facture.',()=>C('tonneau'),25,'Fléau des tonneaux'],
  ['nonmerci','Non merci','Dix coups refusés avec politesse.',()=>C('parade'),10],
  ['porteclose','La porte close','Cent parades. On frappe, personne n\u2019ouvre.',()=>C('parade'),100,'la Porte close'],
  ['hache','La hache a dit oui','Cinq duels gagnés à la hache. Elle ne sait pas dire non.',()=>C('axe'),5,'la Hache bavarde'],
  ['marteau','Un marteau, des clous','Cinq duels au marteau. Tout s\u2019est mis à ressembler à un clou.',()=>C('hammer'),5,'Grand Marteau'],
  ['lance','À distance polie','Cinq duels à la lance. On se parle de loin, c\u2019est plus courtois.',()=>C('spear'),5,'la Pointe polie'],
  ['mainsnues','À mains nues','Un duel fini sans arme. L\u2019épée était de trop.',()=>C('hands'),1,'Mains nues'],
  ['ratelier','Le râtelier complet','Épée, lance, hache, marteau. Le mur n\u2019a plus un clou de libre.',()=>ai('arme'),4],
  ['beaucoup','Le beau coup','Un seul coup, vingt-cinq points. On l\u2019a entendu depuis le port.',()=>X.etat.beau?.points||0,25,'Coup de tonnerre'],
  ['marche','Attention à la marche','Trois rivaux ont pris l\u2019escalier sans les marches.',()=>C('chute'),3],
  ['etals','Casse du marché','Dix étals en miettes. Les melons n\u2019ont rien vu venir.',()=>C('etal'),10,'Terreur des étals']])
 page('tournois','Tournois et Légendes','Les grands noms, et le tien','Participer au Grand Tournoi|Gagner le Grand Tournoi|Gagner trois fois le Grand Tournoi|Gagner le tournoi des Huit Heaumes|Battre les sept champions|Battre la première Légende|Battre quatre Légendes|Battre les huit Légendes|Tenir trois vagues dans la lice|Tenir huit vagues dans la lice|Réussir un défi du jour|Réussir dix défis du jour|Gagner à un contre deux|Gagner trois mêlées',[
  ['tableau','Ton nom au tableau','Le Grand Tournoi. L\u2019encre n\u2019était pas sèche que tu saluais déjà.',()=>nb(gala.book.editions),1],
  ['couronne','La couronne','Huit au départ. Un nom à la fin : le tien.',()=>nb(gala.book.titres),1,'Couronne du Grand Tournoi'],
  ['triple','Encore toi','Trois couronnes. Le forgeron prend tes mesures d\u2019avance.',()=>nb(gala.book.titres),3,'Triple Couronne'],
  ['heaumes','Les Huit Heaumes','Le Dragon du tournoi dort chez toi. Il ronfle.',()=>nb(laurels.titres),1,'Dragon des Huit Heaumes'],
  ['champions','Tout le tableau','Les sept champions, l\u2019un après l\u2019autre. Ils ont formé un club.',()=>laurels.vaincus.length,taille(champions),'Casse-tête des champions'],
  ['murmure','Un nom qu\u2019on murmure','La première Légende est tombée. On a murmuré un peu plus fort.',()=>annales.legendes,1],
  ['quatre','À mi-chemin des étoiles','Quatre Légendes. Les quatre autres vérifient leurs lacets.',()=>annales.legendes,4,'l\u2019Ombre des Légendes'],
  ['toutes','Les huit Légendes','Toutes. Il faudra en écrire d\u2019autres.',()=>annales.legendes,8,'Fléau des Légendes'],
  ['vagues','Trois vagues','Ils arrivaient par paquets. Tu as gardé l\u2019emballage.',vagues,3],
  ['tenir','Tenir la lice','Huit vagues. On t\u2019a proposé un tabouret.',vagues,8,'Rempart de la lice'],
  ['defi','Le défi du jour','Réussi. Demain, un autre.',()=>annales.defis,1],
  ['matins','Dix matins','Dix défis du jour. Le soleil te demande la permission.',()=>annales.defis,10,'Lève-tôt de la lice'],
  ['deux','Ils étaient deux','C\u2019était leur problème. Toi, tu avais tes deux mains.',()=>nb(annales.gagnes.deux),1,'Face à deux'],
  ['melee','La mêlée','Tout le monde tapait sur tout le monde. Tu tapais mieux.',()=>nb(annales.gagnes.melee),3]])
 page('ville','La ville et ses gens','Ceux qui t\u2019attendent dehors','Parler à cinq habitants|Parler à quinze habitants|Gagner l\u2019amitié de quelqu\u2019un|Nouer cinq grandes amitiés|Rendre un service|Rendre tous les services|Trouver une plume d\u2019or|Trouver les douze plumes d\u2019or|Goûter huit gourmandises|Goûter à tout|Marquer sept points à la quintaine|Avoir cinq cents pièces en bourse|Remplir cinq contrats',[
  ['bonjour','Cinq bonjours','Cinq personnes connaissent ton prénom. Une le prononce bien.',amis,5],
  ['bavardages','Bavardages','Quinze habitants. Tu sais qui ronfle, et depuis quand.',amis,15,'Oreille de la ville'],
  ['amitie','Une chaise pour toi','Une vraie amitié : quelqu\u2019un te garde toujours une place.',()=>liens(3),1],
  ['table','La table est mise','Cinq grandes amitiés. Il te faudrait cinq dîners.',()=>liens(4),5,'C\u0153ur de la ville'],
  ['service','Rendre service','Le premier. On ne t\u2019a rien demandé d\u2019autre. Enfin, si.',()=>duty.done.length,1],
  ['tout','À tout faire','Tous les services rendus. Il ne reste plus rien à porter.',()=>duty.done.length,taille(errands),'Bras droit de tout le monde'],
  ['plume','La première plume','De l\u2019or, coincé dans une gouttière. Les goélands nient tout.',()=>treasure.length,1],
  ['douze','Les douze plumes','La ville n\u2019a plus un recoin secret. Elle boude un peu.',()=>treasure.length,feathers.length,'\u0152il de faucon'],
  ['gourmet','Fine gueule','Huit gourmandises goûtées. Pour la science.',()=>tasted.size,8],
  ['festin','Tout goûté','Tout. Même la tisane.',()=>tasted.size,taille(foods),'Gloire du goûter'],
  ['quintaine','Le mannequin a mal','Sept points à la quintaine. Il demande une pause.',()=>jousted,7,'Pointe de la quintaine'],
  ['bourse','Une jolie bourse','Cinq cents pièces. Elle fait du bruit quand tu cours.',()=>max(poche12(),C('or')),500],
  ['promesses','Promesses tenues','Cinq contrats honorés. Le tableau se vide, ta bourse non.',()=>C('contrat'),5]])
 page('peche','La pêche','Ce que la mer t\u2019a prêté','Sortir une prise de l\u2019eau|Pêcher dix sardines|Remonter une vieille botte|Pêcher un homard|Pêcher un poulpe|Pêcher cinq espèces|Pêcher une raie, la nuit|Pêcher un poisson-lune, la nuit|Pêcher un espadon|Pêcher une prise de deux mètres|Pêcher cinquante prises|Pêcher toutes les espèces',[
  ['camord','Ça mord','La première prise. Elle était grande comme ça.',poissons,1],
  ['sardines','Dompte-sardines','Dix sardines. Elles te saluent, maintenant.',()=>pris('sardine'),10,'Dompte-sardines'],
  ['pointure','Pointure quarante-trois','Une vieille botte. L\u2019autre court toujours.',()=>pris('botte'),1,'Pied marin'],
  ['homard','Pouce contre pince','Un homard du phare. Il a gagné la première manche.',()=>pris('homard'),1],
  ['poulpe','Huit bras contre deux','Le poulpe farceur. Il a failli t\u2019emmener.',()=>pris('poulpe'),1],
  ['cinq','L\u2019album se remplit','Cinq espèces. Il prend l\u2019odeur du port.',()=>taille(album),5],
  ['etoiles','Des étoiles dans le seau','Une raie aux étoiles, pêchée en pleine nuit.',()=>pris('raie'),1,'Veille-étoiles'],
  ['lune','Décrocher la lune','Le poisson-lune. Il a fait la tête, mais elle est comme ça.',()=>pris('lune'),1],
  ['espadon','L\u2019espadon chevalier','Il avait une épée. Toi aussi. C\u2019est toi qui racontes.',()=>pris('espadon'),1,'Rival de l\u2019espadon'],
  ['metres','Plus long que toi','Une prise de deux mètres. Pour une fois, tu n\u2019exagères pas.',()=>max(0,...Object.values(album).map(o=>nb(o?.best))),200],
  ['mouettes','Cinquante prises','Les mouettes te suivent. Par politesse, disent-elles.',poissons,50,'Idole des mouettes'],
  ['album','L\u2019album complet','Toutes les espèces, botte comprise.',()=>taille(album),taille(fishes),'Mémoire du port']])
 page('maison','La maison et les murs','Ce qui a une serrure à ton nom','Poser dix meubles|Poser quarante meubles|Acheter trois tentures ou peintures|Ouvrir une nouvelle pièce|Ouvrir l\u2019armurerie|Ouvrir toutes les pièces|Acheter une deuxième maison|Acheter le moulin de la Butte|Acheter la tour du Guet|Acheter trois maisons|Acheter toutes les maisons',[
  ['chezsoi','Chez toi','Dix meubles posés. Il reste de la place pour marcher. Un peu.',poses,10],
  ['porteurs','Le déménagement','Quarante meubles. Les porteurs ont noté ton adresse, pour l\u2019éviter.',poses,40,'Cauchemar des porteurs'],
  ['couleurs','Couleurs maison','Trois tentures, trois humeurs. Les murs te remercient.',()=>somme(Object.values(etages.acquis||{}).map(L=>L.length)),3],
  ['murs','Une pièce de plus','Tu as poussé les murs. Ils ont cédé.',()=>etages.ouvert.length,1],
  ['armurerie','Le mur aux heaumes','L\u2019armurerie est ouverte. Tes rivaux y ont leur plaque.',()=>+etages.ouvert.includes('armes'),1],
  ['tourelle','De la cave à la tourelle','Toutes les pièces sont ouvertes. On s\u2019y perd, c\u2019est bon signe.',()=>etages.ouvert.length,taille(devis9),'Clef de toutes les portes'],
  ['deuxieme','La deuxième clef','Une maison de plus. Laquelle a la meilleure cheminée ?',()=>maisons().length,1],
  ['moulin','Le moulin est à toi','Il moud surtout du vent, et il en est fier.',()=>+maisons().includes('moulin'),1,'C\u0153ur de moulin'],
  ['guet','La tour du Guet','Tu vois tout. Surtout les pigeons.',()=>+maisons().includes('tour'),1,'Vigie des pigeons'],
  ['toits','Trois toits','Quand il pleut, chez toi, il pleut trois fois.',()=>maisons().length,3],
  ['moitie','La moitié de la ville','Toutes les maisons à vendre. Le registre n\u2019a plus une ligne vide.',()=>maisons().length,typeof biens==='object'?max(1,taille(biens.liste)):6,'Six toits et demi']])
 page('betes','Compagnons et montures','Ceux qui mangent dans ta main','Adopter un compagnon|Adopter quatre compagnons|Adopter tous les compagnons|Adopter un petit dragon|Adopter huit dragons|Offrir une robe à un compagnon|Acheter un cheval|Avoir quatre montures|Acheter le destrier|Gagner la licorne|Parcourir dix lieues en selle',[
  ['adeux','À deux, c\u2019est mieux','Un compagnon à tes côtés. Il a choisi, pas toi.',betes,1],
  ['troupe','La petite troupe','Quatre compagnons, quatre gamelles, une seule couverture.',betes,4,'Chef de meute'],
  ['menagerie','Toute la ménagerie','Tous. Même celui qui mord.',betes,taille(wares.compagnon.items)-1,'C\u0153ur de ménagerie'],
  ['dragon','Un dragon à la maison','Le dragon est petit. La facture des rideaux, moins.',dragons,1,'Souffle de dragon'],
  ['nid','Le nid au complet','Huit dragonneaux. La cheminée a pris sa retraite.',dragons,8,'Nid de dragons'],
  ['robe','Une robe neuve','Ton compagnon a changé de robe. Il passe ses journées devant la fontaine.',()=>max(0,...Object.values(purse.betes||{}).map(o=>(o?.r?.length||1)-1)),1],
  ['selle','En selle','Un cheval à toi. Il te trouve un peu lourd, mais il t\u2019aime.',chevaux,1],
  ['ecurie','L\u2019écurie','Quatre montures. L\u2019avoine connaît ton nom.',chevaux,4,'Crinière au vent'],
  ['destrier','À tes couleurs','Un destrier assorti, jusqu\u2019au bout de la queue.',()=>+purse.owned.monture.includes('destrier'),1],
  ['licorne','La licorne','On disait qu\u2019elles n\u2019existaient pas. On le disait devant elle.',()=>+purse.owned.monture.includes('licorne'),1,'Crin d\u2019étoile'],
  ['lieues','Dix lieues','Dix lieues en selle. Tu marches un peu en canard.',()=>floor(C('galop')/400),10,'Jambes arquées']])
 page('chevalier','Le chevalier','Ce que dit ton miroir','Avoir deux armures|Avoir huit armures|Avoir toutes les armures|Avoir six heaumes|Avoir tous les heaumes|Réunir une panoplie|Réunir quatre panoplies|Avoir six capes|Avoir cinq cimiers|Avoir cinq lames|Avoir neuf écus|Gagner trois broderies|Gagner toutes les broderies|Avoir trois entrées en lice',[
  ['acier','Un autre acier','Ta deuxième armure. La première fait semblant de ne pas être jalouse.',()=>ai('armure'),2],
  ['garderobe','La garde-robe','Huit armures. Choisir prend plus de temps que le duel.',()=>ai('armure'),8,'Belle Armure'],
  ['armee','Toutes les armures','Toutes. Tu pourrais lever une armée de toi.',()=>ai('armure'),taille(wares.armure.items),'Armée à une place'],
  ['tetes','Têtes de rechange','Six heaumes. Une seule tête, pour l\u2019instant.',()=>ai('heaume'),6],
  ['visages','Toutes les têtes','Tous les heaumes. Les chapeaux, c\u2019est pour les autres.',()=>ai('heaume'),taille(wares.heaume.items),'Mille Visages'],
  ['encap','De pied en cap','Une panoplie complète. Même les lacets vont ensemble.',coupes,1],
  ['voyage','Quatre panoplies','Le Nord, l\u2019arène, la croisade, le levant. Tu voyages sans bouger.',coupes,4,'Tour du monde en acier'],
  ['cape','La cape au vent','Six capes. Il suffit d\u2019un courant d\u2019air.',()=>ai('cape'),6,'Cape au vent'],
  ['cimiers','Plus haut que la porte','Cinq cimiers. Les linteaux deviennent un sujet.',()=>ai('cimier'),5],
  ['lames','Une lame par humeur','Cinq lames. La noire, c\u2019est pour le lundi.',()=>ai('lame'),5],
  ['ecus','Neuf écus','Tu pourrais recevoir huit personnes à dîner, soupe comprise.',()=>ai('ecu'),9],
  ['aiguille','L\u2019aiguille et le fil','Trois broderies gagnées. Ta cape raconte mieux que toi.',()=>book.won.length,3],
  ['blason','Toutes les broderies','Toutes. La brodeuse a des crampes.',()=>book.won.length,taille(blasons),'Blason vivant'],
  ['entree','L\u2019entrée en scène','Trois façons d\u2019entrer. Une seule de sortir : en gagnant.',()=>purse.entrees?.length||0,3,'Entrée remarquée']])
 page('histoire','L\u2019histoire','Ce qu\u2019on racontera plus tard','Finir le chapitre 1 de l\u2019Histoire|Finir le chapitre 2 de l\u2019Histoire|Finir le chapitre 3 de l\u2019Histoire|Finir le chapitre 4 de l\u2019Histoire|Finir l\u2019Histoire|Croiser dix rivaux|Perdre dix duels|Échanger un code de chevalier|Dix hauts faits|Trente hauts faits|Soixante hauts faits',[
  ['vides','Les mains vides','Premier chapitre : une arme rouillée, et un nom dans le registre.',chapitre,2],
  ['ecole','L\u2019école de Dame Brune','Des jambières, une cape, des bleus. Dans cet ordre.',chapitre,3],
  ['quai','Le quai des coups bas','Un casque avec une bosse, et un chien. Surtout un chien.',chapitre,4],
  ['clef','Une porte à soi','Une clef. Elle grince, et c\u2019est la tienne.',chapitre,5],
  ['fin','Fin de l\u2019histoire','Une coupe, un secret, une école. Et le lendemain, on recommence.',chapitre,9,'Tête d\u2019école'],
  ['rivaux','Visages connus','Dix rivaux croisés. Tu les reconnais à leurs bosses.',()=>max(panoplies.vus.length,taille(palmares.eux)),10],
  ['bosses','Qui tombe apprend','Dix défaites. Chacune t\u2019a appris quelque chose. Surtout la sixième.',()=>max(0,purse.duels-purse.wins),10,'Tête dure'],
  ['enface','Quelqu\u2019un en face','Un code échangé, un vrai duel à deux. Le thé était tiède après.',()=>typeof friends==='object'?friends.length:0,1],
  ['pierre','Sur un socle','Dix hauts faits : la ville t\u2019a mis en pierre. Ne tombe pas.',()=>X.base(),10,'C\u0153ur de pierre'],
  ['bronze','Le bronze','Le fondeur a gardé un peu de ton nez, en souvenir.',()=>X.base(),30,'C\u0153ur de bronze'],
  ['dore','Tout en or','On te voit depuis le large. Les pêcheurs se guident sur ton cimier.',()=>X.base(),60,'Phare de la place']])
 X.ajouter=(pg,f)=>{const D=X.domaines.find(d=>d.id===pg);if(!D||X.faits[f.id])return false;D.faits.push(X.faits[f.id]={titre:'',...f,page:pg});return true}
 const soi=new Set(['pierre','bronze','dore'])
 const vaut=f=>{try{return nb(f.vaut())}catch{return 0}},aQui=new Set()
 const chez=()=>typeof visite==='object'&&visite.active
 X.vaut=f=>min(vaut(f),f.seuil);X.brut=vaut;X.acquis=f=>X.etat.acquis.includes(f.id)||!chez()&&vaut(f)>=f.seuil
 X.base=()=>{let n=0;for(const k in X.faits)if(!soi.has(k)&&X.acquis(X.faits[k]))n++;return n}
 let vu12=-1,quand=-9;X.nombre=()=>{if(vu12>=0&&t-quand<1.5&&t>=quand)return vu12;quand=t;return vu12=Object.values(X.faits).filter(X.acquis).length};X.total=()=>taille(X.faits)
 X.neufs=()=>Object.values(X.faits).filter(f=>X.acquis(f)&&!X.etat.sceaux.includes(f.id))
 X.sceller=id=>{if(!X.faits[id]||X.etat.sceaux.includes(id))return false;X.etat.sceaux.push(id);X.garder();return true}
 X.verifier=(dire=true)=>{if(chez())return [];const N=[];for(const k in X.faits){const f=X.faits[k];if(!X.etat.acquis.includes(k)&&vaut(f)>=f.seuil){X.etat.acquis.push(k);N.push(f)}}if(!N.length)return N;vu12=-1;X.garder();signal('exploit',{neufs:N});if(dire)X.annoncer?.(N);return N}
 X.titres=()=>Object.values(X.faits).filter(f=>f.titre&&X.acquis(f));X.tousTitres=()=>Object.values(X.faits).filter(f=>f.titre)
 X.titre=()=>{const f=X.faits[X.etat.titre];return f&&f.titre&&X.acquis(f)?f.titre:''}
 X.porter=id=>{const f=X.faits[id];if(id&&!(f?.titre&&X.acquis(f)))return false;X.etat.titre=id||'';X.garder();signal('exploit',{titre:X.titre()});return true}
 X.beau=s=>s?s[0].toUpperCase()+s.slice(1):s
 let duel=null
 listeners.push((name,e)=>{
  if(name==='round'){duel={de:t,coups:{},dernier:'',perdu:0};return}
  if(name==='hit'){
   if(!duel)return;if(e.p===a){duel.perdu+=e.points||0;return}if(e.q&&e.q!==a)return
   const k=e.kind==='hit'?a.weapon:e.kind;duel.dernier=k;if(e.kind==='barrel')plus('tonneau');else if(e.kind==='hit'){const s=a.weapon;X.etat.armes[s]=min(1e6,(X.etat.armes[s]||0)+1)}
   const p=floor(e.points||0);if(p>(X.etat.beau?.points||0))X.etat.beau={points:p,arme:weaponStats[a.weapon]?a.weapon:'sword',sur:typeof presente==='object'?presente.nom(e.p):'',genre:String(e.kind||'').slice(0,12)}
  }else if(name==='parry'&&e.p===a)plus('parade');else if(name==='drop'&&e.p!==a&&e.loss>0&&duel)plus('chute');else if(name==='stall'&&(!e.p||e.p===a))plus('etal')
  else if(name==='end'&&duel){const D=duel;duel=null;X.etat.suite=(X.etat.suite+(e.draw?'=':e.win?'1':'0')).slice(-40);if(e.win){const T9=t-D.de;if(T9>3&&T9<30)plus('eclair');if(a.hp>0&&a.hp<=8)plus('cheveu');if(D.perdu<=0&&T9>3)plus('intact');if(lens.dusk>.5&&lens.night<.6)plus('soir');if(D.dernier in weaponStats)plus(D.dernier)}X.garder()}
  else if(name==='town'&&e.open)bientot=2.2;else if(name==='partie'||name==='ready')bientot=1.2;else if(name==='meuble'||name==='service'||name==='repas'||name==='room')bientot=min(bientot,1)
 })
 let bientot=3,x0=null,z0=null,sale=false,note=0
 listeners.push(name=>{if(name!=='draw'||!roam.active)return;if(a.ride&&!pastime&&x0!==null){const d=hypot(here.x-x0,here.z-z0);if(d<1.2&&d>0){plus('galop',d);sale=true}}x0=here.x;z0=here.z;if(poche12()>C('or'))X.etat.c.or=poche12()
  bientot-=1/60;if(bientot>0||sheet||speech||pastime)return;bientot=2.5;X.verifier();if(sale&&(note-=2.5)<=0){note=20;sale=false;X.garder()}})
 {const paie=payday;payday=e=>{const avait=contract,g=paie(e);try{if(g&&avait&&!contract)plus('contrat')}catch{}return g}}
 if(typeof presente==='object'){const seul=presente.monTitre;X.titreSeul=seul;presente.monTitre=()=>X.beau(X.titre())||seul()}
 partie.volet('exploits',v=>{X.etat=lire(v);vu12=-1;if(typeof monument12==='object')monument12.relire?.();bientot=1.2},()=>X.etat);if(typeof visite==='object')visite.sujets.add('exploits')
 if(typeof banc10==='object')banc10.suites.push(()=>{X.etat.acquis=Object.keys(X.faits);vu12=-1;X.garder();signal('exploit',{neufs:[]})})
}
//@@ piedestal.js
'use strict'
const monument12={x:4.7,z:80,h:.30,vue:PI,ech:1.35,seuils:[10,30,60],matieres:['pierre','bronze','dore'],noms:{pierre:'La pierre',bronze:'Le bronze',dore:'Le bronze doré'},W:1.10,D:1.22,etat:null,bati:null,perches:[],loin:18}
{
 const U=monument12,E=effigie12,G9=grain,pale=0xf0dfbf,sable=0xdcc49c,brun=0xc3a67e,creme=0xf8eedc
 const contour=(W,D,c,e=0)=>{const w=W+e,d=D+e,k=c+e*.586;return [[w-k,-d],[k-w,-d],[-w,k-d],[-w,d-k],[k-w,d],[w-k,d],[w,d-k],[w,k-d]]}
 const arc=(e,y,r,a0,a1,n=5)=>Array.from({length:n+1},(_,i)=>{const h=mix(a0,a1,i/n);return [e+r*cos(h),y+r*sin(h)]}),tore=(e,y,r,n=6)=>arc(e,y,r,-PI/2,PI/2,n)
 function moulure(M,W,D,c,P,ton,couche=G9.statue,{k=()=>1}={}){
  const n=P.length,S=[];for(let r=0;r<n-1;r++){const x=P[r+1][0]-P[r][0],y=P[r+1][1]-P[r][1],l=hypot(x,y)||1e-6;S.push([y/l,-x/l,l])}
  const nor=(r,q)=>{const a9=S[r],b9=S[q];if(!b9||a9[0]*b9[0]+a9[1]*b9[1]<.62)return a9;const x=a9[0]+b9[0],y=a9[1]+b9[1],l=hypot(x,y)||1;return [x/l,y/l]},C=P.map(([e])=>contour(W,D,c,e)),mur=couche===G9.pierre||couche===G9.dalle
  for(let i=0;i<8;i++){const j=(i+1)%8,A=C[0][i],B=C[0][j],tx=B[0]-A[0],tz=B[1]-A[1],L=hypot(tx,tz),nx=-tz/L,nz=tx/L;M.color(ton);let v=0
   for(let r=0;r<n-1;r++){if(S[r][2]<1e-5)continue;if(mur)M.mesure(L/2,S[r][2]/2);const lo=nor(r,r-1),hi=nor(r,r+1),q=M.n;[C[r][i],C[r][j],C[r+1][j],C[r+1][i]].forEach((o,h)=>{const N=h<2?lo:hi,u=((o[0]-A[0])*tx+(o[1]-A[1])*tz)/L-L/2,y=P[h<2?r:r+1][1];M.vert(o[0],y,o[1],nx*N[0],N[1],nz*N[0],u,mur?(h<2?-.5:.5)*S[r][2]:v+(h<2?0:S[r][2]),couche,0,0,k(y))});M.quad(q,q+1,q+2,q+3);v+=S[r][2]}M.demi=0}}
 const dessus=(M,W,D,c,e,y,ton,couche=G9.dalle)=>{const C=contour(W,D,c,e);M.color(ton);const m=M.vert(0,y,0,0,1,0,0,0,couche);C.forEach(([x,z])=>M.vert(x,y,z,0,1,0,x,z,couche));for(let i=0;i<8;i++)M.tri(m,m+1+i,m+1+(i+1)%8)}
 const faces=(M,W,D,c,k,fn)=>{const L=[[0,-D,0],[-W,0,PI/2],[0,D,PI],[W,0,-PI/2],[-W+c/2,-D+c/2,PI/4],[-W+c/2,D-c/2,PI*3/4],[W-c/2,D-c/2,-PI*3/4],[W-c/2,-D+c/2,-PI/4]][k];M.at(L[0],0,L[1],L[2],fn);return M}
 const cadre=(M,w,h,y,e,t9,ton)=>{const l=G9.statue;for(const s of [-1,1]){M.box(s*(w/2-e/2),y,-t9/2,e,h,t9,ton,l,{skip:'b'});M.box(0,y+s*(h/2-e/2),-t9/2,w-e*2,e,t9,ton,l,{skip:'blr'})}}
 const niveaux12=[null,{pas:.30,bas:.44,de:.72,H:1.36},{pas:.34,bas:.54,de:.88,H:1.66},{pas:.38,bas:.60,de:1.00,H:1.90}];U.niveaux=niveaux12
 function maconner(M,r){
  const {W,D}=U,c=.30,N=niveaux12[r],{pas,bas,de,H}=N,y1=bas+de,ombre=y=>mix(.72,1,ease(y/.35)),pierre=G9.pierre,fin=G9.statue
  const q=pas/2;moulure(M,W,D,c,[[.50,-.10],[.50,q-.022],[.478,q]],brun,pierre,{k:ombre});dessus(M,W,D,c,.478,q,brun);moulure(M,W,D,c,[[.28,q],[.28,pas-.022],[.258,pas]],sable,pierre);dessus(M,W,D,c,.258,pas,sable)
  const h=bas-pas;moulure(M,W,D,c,[[.15,pas],[.15,pas+h*.34],...tore(.135,pas+h*.52,h*.17),[.105,pas+h*.72],...arc(.105,bas,h*.26,-PI/2,-PI,4).map(([e,y])=>[e,y]),[-.0,bas]],pale,fin)
  moulure(M,W,D,c,[[0,bas-.002],[0,y1]],r>2?creme:pale,pierre)
  const g=H-y1;moulure(M,W,D,c,[[0,y1-.004],[.022,y1-.004],[.022,y1+g*.10],...arc(.022+g*.30,y1+g*.10,g*.30,PI,PI/2,5),[.165,y1+g*.42],[.165,y1+g*.62],[.185,y1+g*.64],...arc(.185,y1+g*.80,g*.14,-PI/2,PI/2,5),[.12,H]],pale,fin);dessus(M,W,D,c,.121,H,pale)
  if(r>1){const Z=contour(W,D,c,.05);for(let i=0;i<8;i++){const A=Z[i],B=Z[(i+1)%8],L=hypot(B[0]-A[0],B[1]-A[1]),n=Math.round(L/.145),ry=[0,PI/4,PI/2,PI*3/4,PI,-PI*3/4,-PI/2,-PI/4][i];for(let j=0;j<n;j++){const u=(j+.5)/n;M.box(mix(A[0],B[0],u),y1+g*.27,mix(A[1],B[1],u),.074,g*.24,.13,creme,fin,{ry,skip:'tb'})}}}
  for(let k=0;k<4;k++)faces(M,W,D,c,k,()=>{const w=(k%2?D:W)*2-c*2-.10,h9=de-.13,y=bas+de/2;if(r>2)M.box(0,y,-.006,w-.09,h9-.09,.012,[0x9c5a4c,0x5d7365,0x9c5a4c,0x5d7365][k],fin,{skip:'btulr'});cadre(M,w,h9,y,.055,r>1?.034:.022,creme);if(r>2)cadre(M,w-.15,h9-.15,y,.020,.022,0xf5c14e)})
  if(r>1)for(let k=4;k<8;k++)faces(M,W,D,c,k,()=>{const w=.29,y=bas+de/2;M.box(0,y,-.030,w,de,.062,creme,fin,{skip:'btu'});for(const s of [-1,1])M.box(s*.062,y,-.064,.030,de*.66,.012,brun,fin,{skip:'b'});M.box(0,bas+.035,-.044,w+.05,.070,.090,creme,fin,{skip:'bu'});M.box(0,bas+.090,-.038,w+.03,.040,.078,pale,fin,{skip:'b'});M.box(0,y1-.045,-.044,w+.05,.090,.090,creme,fin,{skip:'bt'});M.lathe(0,y1-.105,-.040,[[.030,-w/2],[.036,0],[.030,w/2]],pale,fin,9,{rz:PI/2})})
  M.lathe(0,0,0,[[2.30,.004],[2.285,.020],[1.60,.024],[1.0,.024]],pale,G9.dalle,40,{fade:.8});for(let i=0;i<8;i++){const a9=tau*(i+.5)/8;M.box(1.98*sin(a9),.024,1.98*cos(a9),.20,.012,.20,r>2?0xf5c14e:brun,fin,{ry:a9+PI/4,skip:'u'})}
  return N}
 const feux=[[1.42,-1.54],[-1.42,-1.54]]
 const lanterne=(M,x,z)=>{const n=lamps.length;M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[.17,0],[.17,.06],[.13,.09],[.075,.12],[.060,.19],[.075,.24],[.075,.27]],pale,G9.statue,14);craft.lampBody(M,0,.42,0,.86)});lamps.length=n}
 const tons=[[0xff8fa6,0xffffff],[0xf6d04a,0xffffff],[0xb48ae8,0xf7c6d8],[0xff6a4d,0xf6d04a],[0x7cb6f2,0xffffff]]
 function bouquet(M,x,y,z,ry,g){const [c1,c2]=tons[g%5],r=dice(g*7+3);M.at(x,y,z,ry,()=>{for(let i=0;i<9;i++){const a9=i*2.4,q=.035+.012*i,X=q*sin(a9),Z=-.05-q*cos(a9)*.8,h=.15+.05*r();M.sheet([[X*.3-.006,.012,Z*.2,0,.6],[X*.3+.006,.012,Z*.2,0,.6],[X+.004,h,Z,.006],[X-.004,h,Z,.006]],0x6f9e46,0);M.ball(X,h+.012,Z,.034,.026,.034,i%3?c1:c2,0,6,{sway:.006});M.ball(X,h+.034,Z,.013,.009,.013,0xf6c33c,0,4,{sway:.006})}for(let i=0;i<5;i++){const a9=i*1.26+.4;M.sheet([[0,.02,-.03,0,.6],[.05*sin(a9)+.02,.09,-.05-.05*cos(a9),0,.9],[.13*sin(a9),.13,-.05-.13*cos(a9),.006],[.05*sin(a9)-.02,.09,-.05-.05*cos(a9),0,.9]],0x5f8f3f,0)}M.lathe(0,.052,-.030,[[.032,-.02],[.036,0],[.032,.02]],[0xc9402f,0x2f62c9,0xf5c14e][g%3],G9.toile,8)})}
 const bouquets=[[-.52,-1.60],[.50,-1.62],[-.86,-1.58],[.84,-1.56],[-.18,-1.64],[.18,-1.63],[-1.46,-.55],[1.46,-.50],[-1.46,.10],[1.46,.16],[-1.46,.62],[1.46,.66]]
 function attendre(M){
  const {W,D}=U,c=.30;moulure(M,W,D,c,[[.50,-.10],[.50,.128],[.478,.15]],brun,G9.pierre,{k:y=>mix(.72,1,ease(y/.35))});dessus(M,W,D,c,.478,.15,brun);moulure(M,W,D,c,[[.28,.15],[.28,.278],[.258,.30]],sable,G9.pierre);dessus(M,W,D,c,.258,.30,sable)
  M.lathe(0,0,0,[[2.30,.004],[2.285,.020],[1.60,.024],[1.0,.024]],pale,G9.dalle,40,{fade:.8})
  const bois=0xa9764a,b=G9.bois,X=1.14,Z=1.12;for(const s of [-1,1])for(const f of [-1,1])M.box(s*X,1.14,f*Z,.075,1.70,.075,bois,b,{rz:s*.035});for(const s of [-1,1]){M.box(s*(X-.02),1.46,0,.06,.065,Z*2+.34,bois,b);M.box(s*(X-.02),.72,0,.05,.055,Z*2+.20,bois,b)}for(const f of [-1,1])M.box(0,1.53,f*(Z+.06),X*2+.40,.065,.06,bois,b);M.box(0,1.60,Z-.10,X*2+.30,.035,.26,0xb98a58,b);M.box(0,1.60,Z+.18,X*2+.22,.035,.24,0xc09463,b)
  for(const s of [-1,1])for(const f of [-1,1])M.lathe(s*(X-.03),1.44,f*(Z+.02),[[.066,-.05],[.074,-.02],[.066,.01],[.075,.04],[.066,.07]],0xd9c08a,G9.toile,8);M.sheet([[-.52,1.57,-Z-.10],[-.20,1.57,-Z-.10],[-.24,1.18,-Z-.13,.02],[-.44,1.24,-Z-.13,.02]],0xf3ead6,G9.toile)
  M.at(-1.17,.17,.30,-PI/2,()=>{for(const s of [-1,1])M.box(s*.17,.92,.14,.05,1.92,.05,bois,b,{rx:-.17});for(let i=0;i<6;i++)M.box(0,.25+i*.28,.24-i*.047,.34,.035,.035,0xc09463,b)},{})
  M.at(.72,.30,-1.20,.7,()=>{M.cyl(0,.055,0,.055,.055,.15,0x8a5a34,b,10,{rz:PI/2});M.cyl(0,.05,.14,.016,.018,.22,0xb98a58,b,7,{rx:PI/2});for(const s of [-1,1])M.at(.17+s*.035,.018,.06,s*.3,()=>{M.cyl(0,0,0,.012,.012,.17,0x55505a,0,6,{rx:PI/2});M.box(0,0,-.10,.026,.008,.05,0x9fb2cc,0)})});const r=dice(5);for(let i=0;i<22;i++){const a9=r(tau),q=1.05+r(.75);M.box(q*sin(a9)*1.0,.035+(q<1.35?.27:0),q*cos(a9)*1.1,.03+r(.07),.03+r(.03),.03+r(.06),pale,0,{ry:r(3),rx:r(1)})}}
 const feuille=(M,x,y,z,a9,l,w,role=hue.brass)=>M.at(x,y,z,0,()=>M.patch((u,v)=>{const s=w*sin(PI*v**.85)**.8*(u*2-1),b=.018+.030*sin(PI*v)-abs(u*2-1)*.012;return [s,v*l,-b,.82+.3*v]},2,3,role,{out:[0,l/2,.2]}),{rz:a9})
 function feston(M,x0,x1,y,creux,z=-.012){const n=15,P=u=>[mix(x0,x1,u),y-creux*4*u*(1-u)];for(let i=0;i<=n;i++){const u=i/n,[x,Y]=P(u),[p,q]=P(min(1,u+.02)),[o,m]=P(max(0,u-.02)),t9=atan2(q-m,p-o),s=u<.5?1:-1,l=.095+.035*sin(PI*u);for(const [d,k] of [[.62,1],[-.62,1],[0,1.15]])feuille(M,x,Y,z-(d?0:.012),t9-PI/2+(s>0?0:PI)+d,l*k,.026);if(i%2)M.ball(x,Y,z-.040,.017,.017,.017,hue.gold,0,6)}for(const [x,s] of [[x0,-1],[x1,1]]){M.ball(x,y,z-.030,.036,.036,.030,hue.gold,0,9);for(const d of [-.30,.22])M.patch((u,v)=>[(u-.5)*(.030+.045*v)+sin(v*3.4+d*4)*.020+d*v*.25,-v*.30,-.016-.014*sin(v*7)],2,7,hue.brass,{out:[0,-.15,.3]})}}
 const mufle=(M,y,k=1)=>M.at(0,y,-.066,0,()=>{for(let i=0;i<13;i++)feuille(M,0,0,.004,tau*i/13+.12,.150,.034,hue.brass);for(let i=0;i<11;i++)feuille(M,0,.004,-.014,tau*i/11,.112,.028,hue.brass);M.ball(0,.004,-.030,.074,.080,.055,hue.gold,0,10);M.ball(0,-.026,-.078,.042,.034,.034,hue.gold,0,7);M.ball(0,-.010,-.108,.018,.012,.012,hue.brass,0,5);for(const s of [-1,1]){M.ball(s*.030,.026,-.074,.011,.010,.010,hue.ink,0,5);M.ball(s*.028,.042,-.068,.024,.009,.014,hue.gold,0,5);M.ball(s*.058,.056,-.024,.020,.024,.014,hue.gold,0,6)}M.lathe(0,-.105,-.070,Array.from({length:9},(_,i)=>{const a9=tau*i/8;return [.056+.010*cos(a9),.010*sin(a9)]}),hue.brass,0,16,{rx:PI/2})},{s:k})
 const plaque={w:1.18,h:.59}
 function encadrer(M,w,h,y,r){M.box(0,y,-.020,w+.10,h+.10,.040,hue.trim,0,{skip:'b'});const e=.040,P9=Array.from({length:7},(_,i)=>{const a9=PI*i/6;return [-cos(a9)*e/2,-.040-sin(a9)*.022]});for(const [X,Y,L,rz] of [[0,h/2+.024,w+.09,0],[0,-h/2-.024,w+.09,0],[-w/2-.024,0,h+.09,PI/2],[w/2+.024,0,h+.09,PI/2]])M.at(X,y+Y,0,0,()=>M.patch((u,v)=>[(u-.5)*L,P9[Math.round(v*6)][0],P9[Math.round(v*6)][1]],1,6,hue.gold,{out:[0,0,.1]}),{rz});for(const s of [-1,1])for(const f of [-1,1]){const x=s*(w/2+.024),Y=y+f*(h/2+.024);for(let i=0;i<6;i++)feuille(M,x,Y,-.050,tau*i/6,.046,.017,hue.gold);M.ball(x,Y,-.072,.016,.016,.012,hue.bright,0,7)}
  if(r>1)for(const s of [-1,1])for(let i=0;i<9;i++){const u=i/8,x=s*(.04+u*.50),Y=y-h/2-.055-.07*sin(u*1.5)+.10*u*u;for(const d of [.55,-.55])feuille(M,x,Y,-.004,s*-(PI/2-.25-u*.35)+d,.082,.023)}}
 const texte12=()=>{const {w,h}=plaque,g=new T.BufferGeometry(),n=[0,0,-1];g.setAttribute('position',new T.Float32BufferAttribute([w/2,-h/2,0,-w/2,-h/2,0,-w/2,h/2,0,w/2,h/2,0],3));g.setAttribute('normal',new T.Float32BufferAttribute([...n,...n,...n,...n],3));g.setAttribute('dye',new T.Float32BufferAttribute([4,1,0,4,1,0,4,1,0,4,1,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,1,0,0,0],2));g.setIndex([0,1,2,0,2,3]);return g}
 const casques=new Map()
 function orner(C,r,look,n){
  const {W,D}=U,c=.30,N=niveaux12[r],k=1/U.ech,S=new T.Matrix4().makeScale(k,k,k).setPosition(0,-N.H*k-.285,0),y=N.bas+N.de/2,met=r>2?2:1,f0=fineness;fineness=n>1?.55:.9
  try{const M=new Smith();faces(M,W,D,c,0,()=>encadrer(M,plaque.w,plaque.h,y,r));if(r>1&&n<2)for(const q of [1,2,3])faces(M,W,D,c,q,()=>feston(M,-.62,.62,y+N.de*.30,.20));if(r>1)for(let q=4;q<8;q++)faces(M,W,D,c,q,()=>mufle(M,y+N.de*.16,.92));if(r>2){for(let i=0;i<60;i++){const a9=tau*i/60,x=(W-.16)*sin(a9),z=-(D-.14)*cos(a9);M.at(x,N.H+.012,z,-a9+PI/2,()=>{for(const s of [-1,1])M.at(0,.012,0,0,()=>feuille(M,0,0,0,0,.115,.028,hue.brass),{rx:-1.15,rz:s*.5});if(i%3===0)M.ball(0,.030,.02,.018,.018,.018,hue.gold,0,6)})}}
   C.pose(M.suitGeometry(),S,{matiere:met});const T9=texte12();C.pose(T9,S.clone().multiply(new T.Matrix4().makeTranslation(0,y,-D-.0415)),{uv:T9.attributes.uv,plaque:true,matiere:met})
   const ec=E.formes.ecu(look.ecu,look.blason,2);for(const s of [-1,1])C.pose(ec,S.clone().multiply(new T.Matrix4().makeRotationY(-s*PI/2).setPosition(s*(W+.045),y-.02,0)).multiply(new T.Matrix4().makeScale(.62,.62,.62)),{matiere:r>1?met:3})
   if(r>2)['bec','droit','rond','barbute'].forEach((q,i)=>{const a9=[-1,1,1,-1][i],b9=[-1,-1,1,1][i],g=casques.get(q)||stock('heaume-'+q,()=>forgeHead(q),2),x=a9*(W+.13),z=b9*(D+.13);C.pose(g,S.clone().multiply(new T.Matrix4().makeRotationY(atan2(-x,-z)).setPosition(x,N.pas+.155,z)).multiply(new T.Matrix4().makeScale(.40,.40,.40)),{matiere:2})})
  }finally{fineness=f0}}
 U.outils={moulure,dessus,faces,maconner,attendre,orner,bouquet,lanterne,bouquets,feux,plaque}
 const nombre=x=>Number.isFinite(+x)?max(0,floor(+x)):0
 U.propre=o=>{o=o&&typeof o==='object'&&!Array.isArray(o)?o:{};let look=null;if(o.look&&typeof o.look==='object'){look={};for(const k in starter)look[k]=wares[k]?.items[o.look[k]]?o.look[k]:starter[k];const b=o.look.blason;look.blason=typeof b==='string'&&(blasons[b]||/^mien[123](\.|$)/.test(b))?b:'croix'}
  return {pose:E.poses[o.pose]?o.pose:'ciel',look,matiere:U.matieres.includes(o.matiere)?o.matiere:null,fleurs:min(bouquets.length,nombre(o.fleurs)),vue:min(3,nombre(o.vue)),...(Number.isFinite(+o.gerbe)?{gerbe:nombre(o.gerbe)}:{})}}
 U.etat=U.propre(null)
 const compte=()=>typeof exploits12==='object'?exploits12.nombre():0,garder=()=>{if(typeof exploits12==='object')exploits12.garder()}
 U.rang=()=>{const n=compte();return U.seuils.reduce((r,q)=>r+ +(n>=q),0)}
 U.niveau=()=>{const r=U.rang(),i=U.matieres.indexOf(U.etat.matiere);return i>=0?min(r,i+1):r}
 const image12=l=>{const b=armorial12.juste(l.blason)||(blasons[l.blason]?l.blason:'croix');return b===l.blason?l:{...l,blason:b}}
 U.image=()=>U.etat.look?image12(U.etat.look):(typeof visite==='object'&&visite.active&&visite.hote?.look?{...starter,...visite.hote.look}:myLook())
 let g=null,socle=null,du=true,commande=0,fait='',loin12=false,cache12=false
 const titre12=()=>{const T9=typeof exploits12==='object'?exploits12.beau(exploits12.titre()):'';return T9||(chezAutre()?visite.titre:typeof presente==='object'?presente.monTitre():'')};U.titre=()=>titre12()||''
 const chezAutre=()=>typeof visite==='object'&&visite.active&&visite.hote,nom12=()=>knightName(chezAutre()?visite.hote.name:purse.name)
 const signe=()=>[U.niveau(),U.niveau()?U.etat.pose:'',JSON.stringify(U.image())].join('|'),ecrit=()=>[nom12(),U.titre(),U.etat.look?.blason||'',U.rang()?'':compte()].join('|');let ecrit12='',fleurs12=-1
 const mesh=(k,G)=>{let m=U[k];if(m){m.geometry.dispose();m.geometry=G}else{m=U[k]=new T.Mesh(G,E.matiere());m.castShadow=m.receiveShadow=!R.software;m.userData={q:'coeur',scenery:true};g.add(m)}return m}
 function* batir(n){
  const r=U.niveau(),sg=signe();let F=null
  if(r){const N=niveaux12[r],look={...starter,...U.image()};yield
   if(r>2&&typeof alleger11==='function')for(const q of ['bec','droit','rond','barbute'])if(!casques.has(q))casques.set(q,yield* alleger11(stock('heaume-'+q,()=>forgeHead(q),2),720))
   F=yield* E.fondre({pose:U.etat.pose,look,orner:(C,q,l)=>orner(C,r,l,q)});if(n!==commande)return jeter(F)
   E.patine(U.matieres[r-1],{motif:wares.armure.items[look.armure]?.motif||0});U.haut=N.H;U.taille=N.H+(.285+F.haut)*U.ech}
  else{const look={...starter,...myLook()},k=1/U.ech,W=U.W,D=U.D,G=yield* E.couler(C=>{const m=new Smith();E.tailler.brut(m,{w:1.66*k,h:1.13,d:1.58*k});C.pose(m.suitGeometry(),new T.Matrix4());C.pose(E.formes.heaume(look.heaume,2),new T.Matrix4().makeRotationFromEuler(new T.Euler(.10,-.18,.06)).setPosition(.02,1.235,-.05));const e=new Smith();e.box(0,0,-.012,.62,.30,.026,hue.trim,0,{skip:'b'});const P=new T.Matrix4().setPosition(0,.52,-.79*k-.045);C.pose(e.suitGeometry(),P,{matiere:1});const t9=texte12();C.pose(t9,P.clone().multiply(new T.Matrix4().makeScale(.49,.44,1).setPosition(0,0,-.027)),{uv:t9.attributes.uv,plaque:true,matiere:1})});if(n!==commande)return G.dispose()
   E.patine('pierre',{age:.35});F={pres:G,loin:null};U.haut=.30;U.taille=2.3}
  const m=mesh('pres',F.pres),l=mesh('fin',F.loin||F.pres.clone());for(const q of [m,l]){q.scale.setScalar(U.ech);q.position.y=U.haut+(r?.285*U.ech:.004)}yield
  if(U.contour)U.contour.y1=U.haut+.12;asseoir(r);fait=sg;U.bati=r;graver();loin12=null;hudKey='';couvrir(r);if(U.voilee)deposer();else percher(r,F.pres)}
 function asseoir(r){const M=new Mason();if(r){const N=maconner(M,r);for(let i=0;i<U.etat.fleurs;i++){const [x,z]=bouquets[i];bouquet(M,x,N.pas/2+.002,z,atan2(-x,-z)+PI+(i%2?.3:-.3),i)}}else attendre(M);for(const [x,z] of feux)lanterne(M,x,z);if(socle){socle.geometry.dispose();socle.removeFromParent()}socle=M.build(g);socle.userData.q='coeur';fleurs12=U.etat.fleurs}
 const jeter=F=>{F.pres.dispose();F.loin.dispose()}
 function graver(){
  ecrit12=ecrit()
  if(R.software||typeof document.createElement!=='function'||typeof HTMLCanvasElement!=='function')return
  const k=document.createElement('canvas'),q=k.getContext('2d',{willReadFrequently:true});k.width=1024;k.height=512
  const peindre=()=>{q.fillStyle='#000';q.fillRect(0,0,1024,512);q.fillStyle=q.strokeStyle='#fff';q.textAlign='center';q.textBaseline='middle';const ligne=(s,y,h,w=930,g9='700')=>{do{q.font=g9+' '+h+'px Almendra,Georgia,serif';h-=3}while(h>20&&q.measureText(s).width>w);q.fillText(s,512,y)}
   if(U.bati){ligne(nom12(),196,132);const s=U.titre?.()||'';if(s)ligne(s,304,74,880);q.lineWidth=4;for(const f of [-1,1]){q.beginPath();q.moveTo(512+f*34,372);q.lineTo(512+f*330,372);q.stroke();q.beginPath();q.arc(512+f*344,372,7,0,tau);q.fill()}q.save();q.translate(512,372);q.rotate(PI/4);q.fillRect(-11,-11,22,22);q.restore();ligne(U.devise(),430,46,900)
    if(typeof reveils==='object'&&reveils.embleme)try{reveils.embleme(q,(U.image().blason)||'croix',512,76,50);q.fill('evenodd')}catch{}for(const f of [-1,1])for(let i=0;i<9;i++){const u=i/8,x=512+f*(84+u*200),y=92-26*sin(u*2.2);for(const d of [-1,1]){q.save();q.translate(x,y);q.rotate(f*(-.15-u*.35)+d*.75*f);q.beginPath();q.ellipse(f*15,0,17,6.5,0,0,tau);q.fill();q.restore()}}}
   else{const n=compte(),v=U.seuils[0]-n;ligne('Place à prendre',190,120);ligne(n?'Encore '+v+(v>1?' hauts faits':' haut fait'):'Dix hauts faits, et quelqu\u2019un en sort',330,64,900)}
   const I=q.getImageData(0,0,1024,512).data,L=new Uint8Array(1024*512);for(let i=0;i<L.length;i++)L[i]=I[i*4];E.graver(L)}
  peindre();const f=document.fonts;if(f?.check&&!f.check('700 60px Almendra'))f.load('700 60px Almendra').then(peindre).catch(()=>{})}
 U.devises=['La ville lui doit beaucoup','Le boulanger lui doit une brioche','Ne craint ni les coups, ni les sardines','Heaumebourg, qui dort mieux depuis','Les tonneaux s\u2019en souviennent'];U.devise=()=>{const n=chezAutre()?visite.hote.name:purse.name;return U.devises[(n[0]*3+n[1])%U.devises.length]}
 const deposer=()=>{for(const p of U.perches){const i=perchoirs.indexOf(p);if(i>=0)perchoirs.splice(i,1)}U.perches=[]}
 function percher(r,G){
  deposer();const P=G.attributes.position.array,haut=(x,z,q)=>{let y=-9;for(let i=0;i<P.length;i+=3)if(abs(P[i]-x)<q&&abs(P[i+2]-z)<q)y=max(y,P[i+1]);return y},c=cos(U.h),s=sin(U.h),met=(x,y,z,h)=>{const p=[U.x+c*x+s*z,y,U.z-s*x+c*z,h];U.perches.push(p);perchoirs.push(p)},b9=U.haut+(r?.285*U.ech:0)
  if(r){for(const [x,z,q] of [[0,0,.09],[.50,.02,.07],[-.50,.02,.07]]){const y=haut(x,z,q);if(y>.5)met(x*U.ech,b9+y*U.ech,z*U.ech,U.h+x)}for(const [x,z] of [[-U.W,-U.D],[U.W,-U.D],[U.W,U.D]])met(x*.93,U.haut,z*.93,U.h+(x<0?1:-1))}else met(0,b9+haut(0,0,.1)*U.ech,0,U.h)}
 U.redresser=()=>{du=true};U.pret=()=>fait===signe()
 const veiller=()=>{if(!g||!du)return;if(fait===signe()){du=false;if(U.pres){if(fleurs12!==U.etat.fleurs)asseoir(U.bati);if(ecrit12!==ecrit())graver()}return}if(U.niveau()&&!U.etat.look&&!(typeof visite==='object'&&visite.active)){U.etat.look=myLook();garder()}const l={...starter,...U.image()};if(!E.prete(l,U.niveau()?U.etat.pose:''))return;du=false;if(U.enCours===signe())return;const n=++commande,s=U.enCours=signe();etaler(function*(){try{yield* batir(n)}finally{if(U.enCours===s)U.enCours=null}}(),'statue du joueur')}
 quarter='coeur'
 works.push(()=>{g=U.g=group(town,U.x,0,U.z);g.rotation.y=U.h;g.userData.q='coeur';if(R.software)return;const c=cos(U.h),s=sin(U.h);for(const [x,z] of feux){const X=U.x+c*x+s*z,Z=U.z-s*x+c*z;lamps.push([X,.62,Z]);pools.push([X,Z,.62])}veiller()})
 solids.push({x:U.x,z:U.z,r:1.72,view:.7,tall:true});auvents.push(U.contour={x:U.x,z:U.z,c:cos(U.h),s:sin(U.h),w:U.W+.14,d:U.D+.14,y0:-1,y1:.42})
 if(typeof nodes==='object'&&nodes.cotene){nodes.cotene=[2.95,78.2];nodes.perron=[1.9,80.1];links.push(['cotene','perron'],['perron','nord'])}
 if(typeof nodes==='object'&&nodes.banc){const i=links.findIndex(l=>l[0]==='banc'&&l[1]==='ne');if(i>=0)links.splice(i,1);nodes.foire12=[9.9,73.3];nodes.banc=[10.6,75.2];nodes.terrasse=[7.3,78];links.push(['ne','foire12'],['foire12','banc'],['banc','terrasse'])}
 quarter='hotel'
 chantier(M=>{const mur=0xe3cba3,clair=0xf5e5c5,sombre=0xc9ad86,vert=0x7d9478,G=grain,F9=new Mason()
  for(const [x0,x1,rose,g] of [[5.80,7.26,0xf29ab2,41],[-7.76,-5.80,0xf6e2b8,57]]){const w=x1-x0,R9=min(.62,w*.5-.20),nu=1.02,r=dice(g);M.at((x0+x1)/2,0,85.16,0,()=>{
   M.box(0,.43,.16,w,.94,.52,sombre,G.pierre,{fade:.62,skip:'b'});M.box(0,.93,.14,w,.08,.60,clair,G.dalle);M.box(0,4.08,.24,w,1.70,.36,mur,G.pierre,{fade:.95});M.box(0,4.96,.20,w+.04,.09,.56,clair,G.dalle);M.box(0,5.05,.22,w,.12,.40,sombre,G.pierre)
   for(const f of [-1,1])M.box(f*(R9+(w/2-R9)/2),2.10,.24,w/2-R9,2.28,.36,mur,G.pierre,{fade:.92})
   {const n=10,P=k=>[-cos(PI*k/n)*R9,2.62+sin(PI*k/n)*R9];for(let k=0;k<n;k++){const [xa,ya]=P(k),[xb,yb]=P(k+1);M.sheet([[xa,3.26,.06],[xb,3.26,.06],[xb,yb,.06],[xa,ya,.06]],mur,G.pierre,{single:true})}
    const pts=[[R9,nu,.40,0,.62],[-R9,nu,.40,0,.62]];for(let k=0;k<=n;k++){const [x,y]=P(k);pts.push([x,y,.40,0,.74])}M.sheet(pts,sombre,G.pierre,{single:true})
    for(let k=0;k<n;k++){const [xa,ya]=P(k),[xb,yb]=P(k+1);M.sheet([[xa,ya,.06],[xb,yb,.06],[xb,yb,.40,0,.7],[xa,ya,.40,0,.7]],clair,G.dalle,{single:true})}for(const f of [-1,1])M.sheet([[f*R9,nu,.06],[f*R9,2.62,.06],[f*R9,2.62,.40,0,.7],[f*R9,nu,.40,0,.7]][f<0?'slice':'reverse'](),clair,G.dalle,{single:true})
    for(let k=0;k<9;k++){const h=PI*(k+.5)/9,m=k===4;M.box(-cos(h)*(R9+.10),2.62+sin(h)*(R9+.10),.02,.225*R9/.62,m?.30:.20,m?.16:.11,k%2?clair:0xead3ac,G.dalle,{rz:PI/2-h})}for(const f of [-1,1])for(let k=0;k<5;k++)M.box(f*(R9+.10),nu+.16+k*.32,.02,k%2?.20:.27,.29,.11,k%2?0xead3ac:clair,G.dalle)}
   M.box(0,.24,-.32,w-.22,.48,.44,clair,G.pierre,{fade:.7,skip:'b'});M.box(0,.49,-.32,w-.14,.07,.52,0xfaefd6,G.dalle)})
   F9.at((x0+x1)/2,0,85.16,0,()=>{const M=F9;for(let k=0;k<5;k++){const x=(k-2)*R9*.44,h=k===2?3.10:abs(k-2)===1?2.98:2.62;M.box(x,(h+1.0)/2,.30,.034,h-1.0,.028,vert,G.bois)}for(let k=0;k<6;k++)M.box(0,1.18+k*.32,.275,R9*2-.06,.030,.026,vert,G.bois)
   for(const [x,h,b,q] of [[-.22,2.7,.30,1],[.10,3.5,-.34,2],[.28,2.3,.22,3]])M.strand(Array.from({length:7},(_,i)=>{const u=i/6;return [x+b*sin(u*2.6+q)*u,.50+h*u,.20-.10*u-.05*sin(u*5+q)]}),u=>.030*(1-.72*u),0x6a4a34,G.ecorce,6)
   M.at(0,0,.10,0,()=>craft.ivy(M,0,.95,w*.66,3.0,r,rose));for(let k=0;k<15;k++){const v=(k+.5)/15,x=(r()-.5)*w*(.86-.36*v)+.12*sin(v*7),y=1.05+2.95*v,z=-.10-r(.09),q=.050+r(.022);M.ball(x,y,z,q*1.15,q,q*.8,rose,0,8,{sway:.006});M.ball(x,y+.005,z-q*.55,q*.62,q*.55,q*.4,0xffffff,0,7,{sway:.006})}
   craft.flowers(M,0,.47,-.32,w-.40,r,rose,0xffffff)})}F9.build(town,{cast:false})})
 quarter='coeur'
 const devant=(d,x=0)=>[U.x-sin(U.h)*d+cos(U.h)*x,U.z-cos(U.h)*d-sin(U.h)*x]
 {const [x,z]=devant(2.62);U.porte={id:'statue12',name:'Ta statue',x,z,facing:U.h+PI,reach:1.9,open(){U.ouvrir()}};doors.push(U.porte)}
 const Pm=V(),Pl=[V(),V()];let haut12=3
 const tourne=()=>sheet?.shop?.id==='statue12'||pastime?.kind==='statue12'
 listeners.push((name,e)=>{
  if(name==='partie'||name==='look'||name==='exploit'){du=true;return}
  if(name!=='view'||!g||roomNow)return
  if(!R.software)veiller()
  g.getWorldPosition(Pm);if(tourne()){const f=Math.tan(camera.fov*PI/360),tel=(innerWidth<=680&&innerHeight>innerWidth*.8),h=U.taille||5,serre=min(1,camera.aspect*(tel?1.25:.82)),d=(h*.56+.35)/f/serre*(U.zoom||1),y=h*.50,p=clamp(sheet?.pitch??.10,-.10,.9),yw=yaw;haut12=mix(haut12,y,.2)
   camera.position.set(Pm.x+sin(yw)*d*cos(p),Pm.y+haut12+d*sin(p)-h*.16,Pm.z+cos(yw)*d*cos(p));camera.lookAt(Pm.x,Pm.y+haut12,Pm.z);camera.updateMatrixWorld();if(!fingers.size){if(sheet){const e=angleDiff(yaw,gateAngle+U.vue);if(abs(e)>.24)U.sens=e>0?-1:1;U.pas=mix(U.pas||0,(U.sens||1)*.0013,.03);sheet.yaw=yaw+=U.pas}}else if(sheet){sheet.yaw=yaw;sheet.pitch=pitch}}
  const d=camera.position.distanceTo(Pm),l=d>U.loin+(loin12?-1:1);if(U.pres&&(l!==loin12||cache12!==!!U.voilee)){loin12=l;cache12=!!U.voilee;U.pres.visible=!l&&!cache12;U.fin.visible=l&&!cache12}
  if(E.u&&E.u.uFonte){const n=airs.uGlow.value;E.u.uFonte.value.w=n;if(!U.places){U.places=true;feux.forEach(([x,z],i)=>{Pl[i].set(x,.95,z).applyMatrix4(g.matrixWorld);E.u.uFanal.value[i].set(Pl[i].x,Pl[i].y,Pl[i].z,2.1)})}}
 })
 {const caches=[];listeners.push(name=>{if(name==='draw'){for(const o of caches)o.visible=true;caches.length=0}else if(name==='view'&&g&&!roomNow&&sheet?.shop?.id==='statue12')for(const o of [a.root,a.shadow])if(o.visible){o.visible=false;caches.push(o)}})}
 if(typeof figurer12==='function')figurer12(()=>{const h=new T.Group(),M=new Smith();M.box(0,0,0,.01,.01,.01,hue.metal);const q=E.couler(C=>C.pose(M.suitGeometry(),new T.Matrix4()),{ombre:false});let s;while(!(s=q.next()).done);h.add(new T.Mesh(s.value,E.matiere()));h.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return h})
 wares.statue12={label:'Pose',items:{}};wares.matiere12={label:'Matière',items:{}};wares.fleurs12={label:'Fleurs',items:{}}
 U.ouvrir=()=>{
  const n=compte(),r=U.rang()
  if(typeof visite==='object'&&visite.active){speak('La statue de '+visite.prenom,r?'« '+(U.titre?.()||'')+' ». Les gens d\u2019ici lui apportent des fleurs.':'Un bloc de pierre. Quelqu\u2019un va en sortir, un jour.',[['Belle bête',hush]]);return}
  if(!r){const v=U.seuils[0]-n;speak('Le bloc du sculpteur',(n?'Tu as '+n+(n>1?' hauts faits':' haut fait')+'. ':'')+'À dix, la ville dresse ta statue ici même. '+(v>1?'Encore '+v+'.':'Encore un seul.'),[...(typeof livre12==='object'?[['Le Grand Livre',()=>{hush();livre12.ouvrir()}]]:[]),['J\u2019y travaille',hush]]);return}
  openSheet({id:'statue12',name:'Ta statue',who:'Le sculpteur',tabs:['statue12','matiere12','fleurs12'],say:['Ne bouge plus.','Le menton un peu plus haut.','De ce côté, c\u2019est ton bon profil.'][floor(rand()*3)],facing:U.h+PI,mine:true})
  if(sheet?.shop?.id==='statue12'){sheet.fixe='statue12';const w=gateAngle+U.vue+.10;yaw=w;sheet.yaw=w;sheet.pitch=.10;sheet.turn=gateAngle+U.h+PI}}
 U.refaire=(o={})=>{const E0=U.etat;if('pose' in o&&E.poses[o.pose])E0.pose=o.pose;if('matiere' in o)E0.matiere=o.matiere;if(!Object.keys(o).length||o.image)E0.look=myLook();else E0.look??=myLook();du=true;garder();voiler()}
 const vignette=k=>{const s=make('i','swatch'),i=Object.keys(E.poses).indexOf(k);s.style.cssText=`background:url(statue-poses.webp?v=77) ${(i%5)*25}% ${floor(i/5)*50}%/500% 300%`;return s}
 const carte=(cls,vue,nom,etat,fait9)=>{const b=make('button','ware'+cls);b.type='button';b.append(vue,make('span','',nom),make('small','',etat));b.onclick=fait9;return b},pareil=()=>{const p=U.image(),q=myLook();return [...Object.keys(starter),'blason'].every(k=>p[k]===q[k])}
 const repeindre=()=>{const o=$('#sheetBody'),y=o.scrollTop;renderSheet();o.scrollTop=y}
 const bouton12=cta=>{cta.hidden=false;const p=pareil();cta.disabled=p;cta.textContent=p?'C\u2019est bien toi':'Refaire à ton image d\u2019aujourd\u2019hui';cta.onclick=()=>{U.refaire({image:true});repeindre()}}
 panes.statue12=(body,cta)=>{body.className='grid';const L=Object.values(E.poses).filter(p=>!p.veut||p.veut());body.replaceChildren(...L.map(p=>{const on=p.cle===U.etat.pose,b=carte(' mine'+(on?' on':''),vignette(p.cle),p.nom,on?'En place':'',()=>{if(U.etat.pose!==p.cle){U.refaire({pose:p.cle});repeindre()}});b.setAttribute('aria-pressed',String(on));return b}));$('#sheetNote').textContent=E.poses[U.etat.pose].note;bouton12(cta)}
 panes.matiere12=(body,cta)=>{const r=U.rang(),v=U.niveau();body.className='grid';body.replaceChildren(...U.matieres.map((k,i)=>{const s=make('i','swatch');s.style.background=['radial-gradient(circle at 34% 28%,#fff4dc,#d9c3a2 46%,#8f7a5a)','radial-gradient(circle at 34% 28%,#ffcf94,#8a4a1e 44%,#2f1a10)','radial-gradient(circle at 34% 28%,#fff6cf,#f2b93c 44%,#7c4410)'][i];const ok=r>i,on=v===i+1,b=carte((ok?' mine':'')+(on?' on':''),s,U.noms[k],on?'En place':ok?'À toi':U.seuils[i]+' hauts faits',()=>{if(ok&&!on){U.refaire({matiere:k});repeindre()}});b.setAttribute('aria-pressed',String(on));b.disabled=!ok;return b}));const n=compte(),s=U.seuils[r];$('#sheetNote').textContent=s?'Tu as '+n+' hauts faits. À '+s+', '+U.noms[U.matieres[r]].toLowerCase()+'.':'Tu as '+n+' hauts faits. Plus beau, il n\u2019y a pas.';bouton12(cta)}
 panes.fleurs12=(body,cta)=>{body.className='pane';const n=U.etat.fleurs;body.replaceChildren(make('p','',n?n+(n>1?' bouquets':' bouquet')+' au pied de ta statue. '+(n>=bouquets.length?'On ne voit plus la marche.':'Ils ne fanent pas. Personne ne sait pourquoi.'):'Rien encore. Les gens d\u2019ici n\u2019osent pas commencer.'));$('#sheetNote').textContent='Fleurir sa propre statue, c\u2019est permis. On fait semblant de ne pas voir.';cta.hidden=false;cta.disabled=n>=bouquets.length;cta.textContent=n>=bouquets.length?'Toute la marche est fleurie':'Poser un bouquet';cta.onclick=()=>{U.etat.fleurs=min(bouquets.length,n+1);du=true;garder();foley(1500,500,.10,.08);renderSheet()}}
 const mots12=[
  ['Un bloc tout neuf. Ça sera qui, à ton avis ?','Le sculpteur cherche un modèle qui tient debout.','Il y a un heaume qui sort. Je te jure.','Pour l\u2019instant, c\u2019est surtout un caillou.'],
  ['Tiens, on dirait toi. En plus calme.','Au moins, celle-là ne piétine pas mes salades.','Le nez est ressemblant. Je crois.','Elle bouge, la nuit. Je l\u2019ai vue.','Il manque une brioche dans la main.','Les pigeons l\u2019ont adoptée. Ils sont difficiles, pourtant.','C\u2019est toi, là-haut ? Descends, on va dîner.'],
  ['J\u2019ai prêté deux chaudrons pour la fondre.','Quand il pleut, elle fait ploc. C\u2019est joli.','Le bronze, ça garde la chaleur. Les chats le savent.','Ma soupe a un goût de bronze depuis. Je ne regrette rien.','On se donne rendez-vous à tes pieds, maintenant.'],
  ['On n\u2019allume plus la lanterne, de ce côté.','Elle brille tant que le coq chante deux fois.','Les bateaux se guident sur ton cimier. Vrai de vrai.','Je lui dis bonjour le matin. À toi aussi, tiens.','Tu as un peu de poussière d\u2019or, là.']]
 let bavard=9
 const commenter=d=>{bavard-=d;if(bavard>0||sheet||speech||pastime||typeof dire!=='function'||typeof visite==='object'&&visite.active)return;bavard=4;if(hypot(here.x-U.x,here.z-U.z)>13)return
  const L=folk.filter(n=>n.x>-60&&hypot(n.x-U.x,n.z-U.z)<8.5&&n.close<9&&!n.cause);if(!L.length)return;const n=L[floor(rand()*L.length)],M9=mots12[U.bati||0],m=M9[floor(rand()*M9.length)];if(m!==U.dit&&dire(n,m,3)){U.dit=m;bavard=26+rand()*30}}
 const fleurir=()=>{const E0=U.etat;if(!U.rang()||E0.gerbe===undefined||typeof visite==='object'&&visite.active)return;if(E0.gerbe>purse.wins)E0.gerbe=purse.wins;const n=floor((purse.wins-E0.gerbe)/3);if(n>0&&E0.fleurs<8){E0.gerbe+=n*3;E0.fleurs=min(8,E0.fleurs+n);du=true;garder()}}
 let derniere=0
 listeners.push((name,e)=>{if(name==='town'&&e.open)fleurir();else if(name==='view'&&g&&!roomNow){const n=typeof performance==='object'?performance.now()/1000:0;const d=clamp(n-derniere,0,.2);commenter(d);bouger(d);derniere=n}})
 const chezToi=()=>!(typeof visite==='object'&&visite.active),drape=()=>typeof levee12==='object'&&!R.software
 const couvrir=r=>{if(drape()){if(r&&chezToi()&&r===U.rang()&&r>U.etat.vue)levee12.couvrir(r);else{levee12.oter();if(U.refaite&&r){levee12.eclats(12);foley(420,90,.5,.20)}}}U.refaite=false}
 const envoler=()=>{for(const b of voliere)if(b.etat!=='vol'&&hypot(b.x-U.x,b.z-U.z)<3)decolle(b,b.x-U.x,b.z-U.z,1.1)}
 const voiler=()=>{if(R.software||!U.pres||pastime)return;U.refaite=true;U.coup=.05;envoler()}
 const bouger=d=>{if(!U.refaite)return;if(du||U.enCours){if((U.coup-=d)<0){U.coup=.17+rand()*.16;foley(2600+rand()*900,900,.045,.085);foley(620,240,.05,.05);if(typeof levee12==='object')levee12.eclats()}if(U.enCours&&typeof aisance==='object'&&aisance.travaux.length)aisance.avancer(7)}else if(U.pret())U.refaite=false}
 U.nue=()=>{if(U.pres)percher(U.bati,U.pres.geometry)}
 U.marquer=()=>{U.etat.vue=max(U.etat.vue,U.rang());U.etat.gerbe??=purse.wins;garder()}
 U.devoiler=()=>{const r=U.rang();U.marquer();if(!r||!U.pres||!drape())return false;return levee12.commencer(r)}
 listeners.push(name=>{if(name!=='view'||!g||roomNow||sheet||speech||pastime||!roam.active||!chezToi())return;const r=U.rang();if(r>U.etat.vue&&r===U.bati&&U.pret()&&hypot(here.x-U.x,here.z-U.z)<14&&!a.ride&&(!drape()||levee12.pret()))U.devoiler()})
 if(typeof visite==='object')visite.etapes.push(()=>{const r=U.rang();if(!r)return [];const k=u=>u*u*(3-2*u),l=()=>clamp(1.25-camera.aspect,0,.6);return [{titre:'Sa statue',sous:(typeof exploits12==='object'&&exploits12.titre()?exploits12.beau(exploits12.titre())+' · ':'')+['en pierre','en bronze','en bronze doré'][U.niveau()-1],note:compte()+' hauts faits',t:6,geste:'salut',lieu:{x:U.x-.9,z:U.z-3.2,h:3.42},
  oeil:u=>{const h=U.vue+mix(-.15,.13,k(u)),q=mix(9.4,7.4,k(u))*(1+l()*.7);return [U.x+sin(h)*q,mix(1.15,2.7,k(u)),U.z+cos(h)*q]},but:u=>[U.x,mix(2.35,3.05,k(u)),U.z]}]})
 U.relire=()=>{U.etat=U.propre(typeof exploits12==='object'?exploits12.etat.statue:null);if(typeof exploits12==='object')exploits12.etat.statue=U.etat;du=true}
 U.relire()
}
//@@ grandlivre.js
'use strict'
const livre12={ouvert:false,double:true,i:0,cotes:[],onglets:[]}
{
 const L=livre12,X=exploits12,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'&&typeof HTMLElement==='function'
 const el6=(tag,cls,...k)=>{const e=make(tag,cls);e.append(...k.filter(x=>x!==null&&x!==undefined&&x!==''));return e},but6=(cls,fn,...k)=>{const b=el6('button',cls,...k);b.type='button';b.onclick=fn;return b},hache=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%9973;return h}
 const petits6='zéro,un,deux,trois,quatre,cinq,six,sept,huit,neuf,dix,onze,douze,treize,quatorze,quinze,seize'.split(','),dizaines6=',,vingt,trente,quarante,cinquante,soixante'.split(',')
 const nombre6=(n,elle)=>{const q=n<17?petits6[n]:n<20?'dix-'+petits6[n-10]:n<70?dizaines6[floor(n/10)]+(n%10?n%10===1?' et un':'-'+petits6[n%10]:''):n===71?'soixante et onze':n<80?'soixante-'+nombre6(n-60):n===80?'quatre-vingts':n<100?'quatre-vingt-'+nombre6(n-80):n<1000?(n>199?petits6[floor(n/100)]+' cent'+(n%100?'':'s'):'cent')+(n%100?' '+nombre6(n%100):''):String(n);return elle?q.replace(/un$/,'une'):q}
 const pl=(n,un,des)=>n+' '+(n>1?des:un),de6=s=>(/^[aeiouyéèêàâîôûh]/i.test(s)?'d\u2019':'de ')+s,cap=s=>s?s[0].toUpperCase()+s.slice(1):s
 const rangs=Object.fromEntries(Object.keys(X.faits).map((k,i)=>[k,i]))
 const vignette6=(f,cls='')=>{const i=rangs[f.id]??0,s=make('i','vign12 '+cls);s.style.backgroundPosition=`${(i%12)/11*100}% ${floor(i/12)/9*100}%`;return s}
 const ligne=f=>{const ok=X.acquis(f),v=X.vaut(f),p=make('p','',ok?f.dit:f.but);if(ok&&f.titre)p.append(' ',make('b','titre12','Titre : '+X.beau(f.titre)));const e=el6('div','fait12'+(ok?' gagne':''),vignette6(f),el6('div','',make('strong','',f.nom),p));e.dataset.id=f.id
  if(!ok&&f.seuil>1){const j=el6('div','jauge12',make('u',''),make('small','',(v>999?floor(v):v)+' sur '+f.seuil));j.firstChild.style.setProperty('--k',v/f.seuil);e.lastChild.append(j)}
  if(ok&&X.etat.sceaux.includes(f.id))e.append(cire(f));return e}
 const cire=f=>{const h=hache(f.id),c=make('i','cire12');c.style.setProperty('--r',(h%50-25)+'deg');c.style.setProperty('--x',(h%7-3)+'px');c.style.setProperty('--y',(floor(h/7)%7-3)+'px');return c}
 const cote=(cle,titre,faire)=>L.cotes.push({cle,titre,faire}),entete=(o,petit,grand)=>o.append(make('small','sur12',petit),make('h2','',grand))
 const lettrine=(s,cls='')=>{const p=make('p','chant12 '+cls),k=make('i','lettre12 l-'+s[0].normalize('NFD')[0].toUpperCase());k.setAttribute('aria-hidden','true');k.textContent=s[0];p.append(k,make('span','voix12',s),make('span','',s.slice(1)));p.children[2].setAttribute('aria-hidden','true');return p}
 cote('titre','Le Grand Livre',o=>{
  const n=X.nombre(),r=typeof monument12==='object'?monument12.rang():0,s=typeof monument12==='object'?monument12.seuils[r]:0;o.classList.add('garde12')
  o.append(make('small','sur12','Le Grand Livre'),el6('h1','',...de6(knightName(purse.name)).replace(/^d/,'D').split(' ').flatMap((m,i)=>[i?' ':'',make('span','',m)])));if(typeof presente==='object'){let k=make('canvas','ecu12');k.width=343;k.height=406;const g=k.getContext?.('2d');if(g?.save){g.scale?.(2.6,2.6);const l=myLook();try{presente.ecu(g,wares.cape.items[l.cape],blasons[l.blason]||blasons.croix,blue);const im=make('img','ecu12');im.alt='';im.src=k.toDataURL();k=im}catch{}}o.append(k);
  o.append(make('em','',presente.monTitre()))}
  o.append(el6('p','compte12',make('b','',String(n)),make('span','',n>1?'hauts faits sur':'haut fait sur'),make('b','petit12',String(X.total()))),make('p','suite12',!r?n?'Encore '+(s-n)+', et la ville dresse ta statue.':'Toutes les pages sont blanches. C\u2019est le meilleur moment d\u2019un livre.':s?'Encore '+(s-n)+', et '+['','ta statue passe au bronze','ta statue passe à l\u2019or'][r]+'.':'Ta statue est en or. Le reste est pour le plaisir.'))})
 cote('table','Table',o=>{entete(o,'Ce que raconte ce livre','Table des pages');const T9=make('div','table12b');for(const D of X.domaines){const g=D.faits.filter(X.acquis).length,neuf=D.faits.filter(f=>X.acquis(f)&&!X.etat.sceaux.includes(f.id)).length,b=but6('ligne12',()=>aller(D.id),make('i','puce12 p-'+D.id),el6('span','',make('strong','',D.nom),make('small','',D.mot)),make('b','',g+' / '+D.faits.length));if(neuf)b.append(make('u','neuf12',String(neuf)));T9.append(b)}
  T9.append(but6('ligne12',()=>aller('titres'),make('i','puce12 p-titres'),el6('span','',make('strong','','Les titres'),make('small','','Ce qu\u2019on dit après ton nom')),make('b','',X.titres().length+' / '+X.tousTitres().length)),but6('ligne12',()=>aller('parcours'),make('i','puce12 p-parcours'),el6('span','',make('strong','','Ton parcours'),make('small','','Écrit par quelqu\u2019un qui a tout vu'))));o.append(T9)})
 for(const D of X.domaines){const moitie=()=>max(5,D.faits.length-8)
  cote(D.id,D.nom,o=>{o.append(el6('div','scene12 s-'+D.id,make('i',''),make('span','devise12',D.mot)));const g=D.faits.filter(X.acquis).length;o.append(el6('div','tete12'+(D.nom.length>16?' long12':''),make('h2','',D.nom),make('b','pages12',g+' sur '+D.faits.length)));for(const f of D.faits.slice(0,moitie()))o.append(ligne(f))})
  cote(D.id+'2',D.nom,o=>{for(const f of D.faits.slice(moitie()))o.append(ligne(f))})}
 const ruban=(id,nom,on,dit,cls='')=>{const b=but6('ruban12 '+cls+(on?' on':''),()=>{if(X.porter(id)){frapper12();L.redire()}},make('strong','',nom),dit?make('small','',dit):null);b.setAttribute('aria-pressed',String(on));return b}
 const dort6=()=>X.tousTitres().filter(f=>!X.acquis(f)).sort((p,q)=>X.vaut(q)/q.seuil-X.vaut(p)/p.seuil);let titres6=[[]]
 const coteTitres=k=>({cle:'titres'+(k?k+1:''),titre:'Les titres',faire(o){o.classList.add('titres12');if(!k)entete(o,'Ce qu\u2019on dit après ton nom','Les titres'),o.append(make('p','dit12',X.titres().length?'Choisis celui que l\u2019on criera quand tu entres : dans l\u2019arène, sur la place, au tournoi.':'Aucun encore. Chaque titre dort sous un haut fait : on le réveille en passant.'))
  for(const e of titres6[k]||[])o.append(e.auto?ruban('',X.titreSeul?.()||'Nouvelle recrue',!X.titre(),'Comme la ville t\u2019appelle d\u2019elle-même','p-table'):e.n?make('small','sur12 attend12',pl(e.n,'titre dort encore','titres dorment encore')):e.dort?el6('div','ruban12 dort',make('strong','',X.beau(e.dort.titre)),make('small','',e.dort.but)):ruban(e.f.id,X.beau(e.f.titre),X.etat.titre===e.f.id,e.f.nom,'p-'+e.f.page))}})
 L.paginer=()=>{const S=titres6=[[]],G=X.titres(),D9=dort6();let reste=8;const poser6=(e,c)=>{if(c>reste){S.push([]);reste=10.2}reste-=c;S[S.length-1].push(e)}
  poser6({auto:true},1);for(const f of G)poser6({f},1);if(D9.length){if(reste<3.2)reste=0;poser6({n:D9.length},.7);for(let i=0;i<D9.length&&(reste>=.85||S.length%2);i++)poser6({dort:D9[i]},.85)}if(S.length%2)S.push([])
  const i=L.cotes.findIndex(c=>c.cle==='titres'),q=L.cotes.filter(c=>c.cle.startsWith('titres')).length;L.cotes.splice(i<0?L.cotes.length:i,q,...S.map((_,k)=>coteTitres(k)))}
 L.paginer()
 const armes6={sword:['l\u2019épée','Épée'],axe:['la hache','Hache'],hammer:['le marteau','Marteau'],spear:['la lance','Lance'],hands:['les poings','Poings'],sun:['la lame solaire','Lame solaire']}
 const parArme=()=>Object.entries(X.etat.armes).filter(([k,n])=>armes6[k]&&n>0).sort((p,q)=>q[1]-p[1]),rivaux6=()=>Object.entries(palmares.eux).map(([nom,e])=>({nom,toi:e[3]||0,lui:e[4]||0})).filter(r=>r.toi+r.lui>0)
 L.chronique=()=>{
  const nom=knightName(purse.name),D=purse.duels,V9=purse.wins,A=parArme(),R9=rivaux6(),dur=R9.filter(r=>r.lui>0).sort((p,q)=>q.lui-p.lui||p.toi-q.toi)[0],B=X.etat.beau,S=[],peche=Object.values(album).reduce((s,o)=>s+(o?.n||0),0),amis6=Object.values(souvenirs7.g).filter(m=>m.n>0).length
  S.push(D?'On vit '+nom+' entrer '+nombre6(D,1)+' fois'+' dans l\u2019arène, et en sortir '+(V9===D?'toujours debout':V9?nombre6(V9,1)+' fois en levant les bras':'avec du sable partout')+'.':'On attend encore que '+nom+' entre dans l\u2019arène. Le sable est ratissé.')
  if(A.length)S.push('Sa main préfère '+armes6[A[0][0]][0]+(A[1]?', même si '+armes6[A[1][0]][0]+' ne se plaint pas':', et ne regarde rien d\u2019autre')+'.')
  if(palmares.mieux>1)S.push('Sa plus belle série compte '+nombre6(palmares.mieux,1)+' victoires'+(palmares.serie===palmares.mieux?', et elle court encore':'')+'.')
  if(B)S.push('Un soir, un seul coup retira '+nombre6(B.points)+' points à '+(B.sur||'quelqu\u2019un')+(B.genre==='barrel'?', et c\u2019était un tonneau':'')+'. On en parle encore.')
  if(dur)S.push('Un nom résiste : '+dur.nom+', '+nombre6(dur.lui,1)+' victoire'+(dur.lui>1?'s':'')+' contre '+nombre6(dur.toi,1)+'.')
  if(peche||amis6)S.push('Le reste du temps, on l\u2019a vu'+' '+[peche?'sortir '+nombre6(peche,1)+' prise'+(peche>1?'s':'')+' de l\u2019eau':'',amis6?'parler avec '+nombre6(amis6,1)+' personne'+(amis6>1?'s':''):''].filter(Boolean).join(' et ')+'.')
  S.push(X.nombre()?'La suite n\u2019est pas écrite. L\u2019encre est prête.':'Tout commence. L\u2019encre est fraîche.');return S}
 cote('parcours','Ton parcours',o=>{o.classList.add('chronique12');entete(o,'Écrit par quelqu\u2019un qui a tout vu','Ton parcours');const S=L.chronique();o.append(lettrine(S[0]));for(const s of S.slice(1))o.append(make('p','chant12',s));o.append(el6('div','chiffres12',...[[purse.duels,'duels livrés'],[purse.wins,'gagnés'],[palmares.mieux,'de suite'],[X.etat.beau?.points||0,'d\u2019un seul coup']].map(([n,t9])=>el6('div','chiffre12',make('b','',String(n)),make('small','',t9)))))})
 const svg6=(vue,corps,cls)=>{const s=make('div','dessin12 '+(cls||''));s.innerHTML=`<svg viewBox="${vue}" aria-hidden="true"><defs><linearGradient id="or12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeaa6"/><stop offset=".45" stop-color="#eeb53c"/><stop offset="1" stop-color="#9a5a14"/></linearGradient></defs>${corps}</svg>`;return s}
 const echappe=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),court=s=>s.length>19?s.slice(0,18)+'\u2026':s
 const lances=()=>{const A=parArme().slice(0,5),m=A[0]?.[1]||1;let s='';A.forEach(([k,n],i)=>{const y=17+i*27,l=60+190*sqrt(n/m);s+=`<text x="0" y="${y+5}" class="t">${armes6[k][1]}</text><path d="M92 ${y}H${92+l}" stroke="#3a1c0a" stroke-width="9"/><path d="M93 ${y}H${91+l}" stroke="${i?'#23479a':'#b22a22'}" stroke-width="6"/><path d="M93 ${y-1.6}H${91+l}" stroke="#fff" stroke-opacity=".35" stroke-width="1.4"/>`;for(let q=106;q<84+l;q+=15)s+=`<path d="M${q} ${y-3}l5 6" stroke="#ffe7ae" stroke-width="1.6"/>`;s+=`<path d="M${90+l} ${y-8}l24 8l-24 8l5 -8z" fill="url(#or12)" stroke="#3a1c0a" stroke-width="1.4" stroke-linejoin="round"/><circle cx="92" cy="${y}" r="5" fill="url(#or12)" stroke="#3a1c0a" stroke-width="1.2"/><text x="${121+l}" y="${y+5}" class="n">${n}</text>`});return svg6('0 0 400 '+(A.length*27+8),s)}
 const treille=()=>{const S=(X.etat.suite||'').slice(-26),n=S.length;let s='',d='M4 40';for(let i=0;i<=n;i++){const x=10+i*380/max(12,n+1);d+=`Q${x-7} ${40+(i%2?-7:7)} ${x} 40`}s+=`<path d="${d}" fill="none" stroke="#3a1c0a" stroke-width="3.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#4f7d43" stroke-width="1.6"/>`;[...S].forEach((c,i)=>{const x=10+(i+.5)*380/max(12,n+1),h=c==='1'?-1:1;s+=`<g transform="translate(${x} 40) scale(1 ${h}) rotate(${(i*37)%22-11})"><path d="M0 0Q-2 7 0 12" fill="none" stroke="#3a1c0a" stroke-width="1.4"/><path d="M0 10C-9 12 -11 20 0 33C11 20 9 12 0 10Z" fill="${c==='1'?'url(#or12)':c==='='?'#8a94a8':'#8c5a34'}" stroke="#3a1c0a" stroke-width="1.3"/><path d="M0 12V29" stroke="#3a1c0a" stroke-opacity=".5" stroke-width=".9"/></g>`});return svg6('0 0 400 80',s)}
 const balance=()=>{const R9=rivaux6().sort((p,q)=>q.lui-p.lui||(q.toi+q.lui)-(p.toi+p.lui)).slice(0,5),m=max(1,...R9.map(r=>max(r.toi,r.lui)));let s='';R9.forEach((r,i)=>{const y=16+i*28,u=r.toi/m*92,v=r.lui/m*92;s+=`<text x="0" y="${y+5}" class="t">${echappe(court(r.nom))}</text><path d="M${288-u} ${y-7}H288V${y+7}H${288-u}Z" fill="url(#or12)" stroke="#3a1c0a" stroke-width="1.2"/><path d="M288 ${y-7}H${288+v}V${y+7}H288Z" fill="#b22a22" stroke="#3a1c0a" stroke-width="1.2"/><path d="M288 ${y-12}V${y+12}" stroke="#3a1c0a" stroke-width="2.4"/><text x="${283-u}" y="${y+5}" class="n g">${r.toi}</text><text x="${293+v}" y="${y+5}" class="n">${r.lui}</text>`});return svg6('0 0 400 '+(R9.length*28+4),s)}
 cote('parcours2','Ton parcours',o=>{o.classList.add('images12');const vide=(t9)=>make('p','dit12',t9);o.append(make('h3','','Tes armes, à la longueur de leurs services'),parArme().length?lances():vide('Aucune n\u2019a encore servi. Elles s\u2019ennuient au mur.'),make('h3','','Tes derniers combats'),X.etat.suite?treille():vide('La treille attend sa première feuille.'),X.etat.suite?make('p','cle12','Une feuille d\u2019or pour une victoire, une brune pour une leçon.'):null||'',make('h3','','Ceux qui te résistent'),rivaux6().length?balance():vide('Personne, pour l\u2019instant. Profites-en.'),rivaux6().length?make('p','cle12','En or, ce que tu leur as pris. En rouge, ce qu\u2019ils t\u2019ont pris.'):'')})
 const aller=cle=>{const i=L.cotes.findIndex(c=>c.cle===cle);if(i<0)return;const j=L.double?i-i%2:i;if(j===L.i)return;filer(j>L.i?1:-1,j)}
 L.aller=aller
 let D=null,tome,gauche,droite,feuillet,onglets=null,avant=null,tour=null,feuille=null
 const faire=(i,cls)=>{const c=L.cotes[i],p=make('div','page12 '+cls);if(!c){p.classList.add('nue12');return p}const o=make('div','corps12');p.append(o);p.dataset.cle=c.cle;try{c.faire(o)}catch(e){console.error('livre',c.cle,e)}return p}
 const paire=()=>L.double?2:1,fin=()=>L.double?L.cotes.length-L.cotes.length%2-(L.cotes.length%2?0:2):L.cotes.length-1
 function dresser(){
  if(D||!dom)return;D=document.createElement('dialog');D.id='livre12';D.setAttribute('aria-label','Le Grand Livre');gauche=make('div','cote12 g');droite=make('div','cote12 d');feuillet=make('div','feuillet12');feuillet.hidden=true;tome=el6('div','tome12',make('i','couverture12'),make('i','tranche12'),gauche,droite,make('i','pli12'),feuillet)
  onglets=make('nav','onglets12');const suite=[['table','Table'],...X.domaines.map(d=>[d.id,d.nom]),['titres','Les titres'],['parcours','Ton parcours']];for(const [k,n] of suite){const b=but6('onglet12 p-'+k,()=>aller(k));b.setAttribute('aria-label',n);b.dataset.cle=k;onglets.append(b)}
  const prec=but6('coin12 prec',()=>filer(-1)),suiv=but6('coin12 suiv',()=>filer(1)),x=but6('ferme12',()=>L.fermer(),'×');prec.setAttribute('aria-label','Page précédente');suiv.setAttribute('aria-label','Page suivante');x.setAttribute('aria-label','Fermer');Object.assign(L,{prec,suiv})
  tome.append(onglets,prec,suiv);tome.tabIndex=-1;D.append(tome,x);document.body.append(D);D.addEventListener('close',()=>{if(L.ouvert&&!D.open)ranger()});D.addEventListener('cancel',e=>{e.preventDefault();L.fermer()})
  D.addEventListener('keydown',e=>{const s={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(s){e.preventDefault();filer(s)}e.stopPropagation()})
  let P0=null;tome.addEventListener('pointerdown',e=>{if(e.button>0||tour)return;if(feuille&&!feuille.doigt){if(anim)cancelAnimationFrame(anim);anim=0;finir(feuille.vise>.5)} P0={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,x1:e.clientX,v:0}})
  D.addEventListener('pointermove',e=>{if(!P0||e.pointerId!==P0.id)return;const dx=e.clientX-P0.x,dy=e.clientY-P0.y;if(!P0.pris){if(abs(dy)>12&&abs(dy)>abs(dx)){P0=null;return}if(abs(dx)<9)return;const s=dx<0?1:-1;if(!peut(s)){P0=null;return}P0.pris=s;try{D.setPointerCapture(e.pointerId)}catch{}lever(s)}
   const n=performance.now(),dt=max(1,n-(P0.t1||P0.t));P0.v=mix(P0.v,(e.clientX-P0.x1)/dt,.5);P0.x1=e.clientX;P0.t1=n;const l=tome.clientWidth*(L.double?.80:1.05);if(feuille){feuille.vise=clamp(-P0.pris*dx/l,0,1);feuille.doigt=true;animer()}})
  const lache=e=>{if(!P0||e.pointerId!==P0.id)return;const q=P0;P0=null;if(!q.pris||!feuille)return;const v=-q.pris*q.v;feuille.doigt=false;feuille.vise=v>.35||feuille.p>.42&&v>-.35?1:0;L.traine=performance.now();animer()};D.addEventListener('pointerup',lache);D.addEventListener('pointercancel',lache)
  D.addEventListener('click',e=>{if(performance.now()-(L.traine||-999)<260){e.stopPropagation();e.preventDefault()}},true)
  addEventListener?.('resize',()=>{if(L.ouvert)mesurer()})
 }
 const peut=s=>{const j=L.i+s*paire();return j>=0&&j<=fin()}
 function mesurer(){const W=innerWidth,H=innerHeight,ras=H<400&&W>H*1.7,bas=!ras&&H<560,double=ras||!bas&&W>=740&&W/H>1.02;const neuf=double!==L.double;L.double=double;D.classList.toggle('simple12',!double);D.classList.toggle('bas12',bas);D.classList.toggle('ras15',ras)
  const l=ras?min(W-100,(H-22)*2.6):double?min((H-54)*1.44,W-120):bas?min(W-14,580):W-14,h=ras?H-22:double?l/1.44:bas?l*1.38:H-74;tome.style.width=Math.round(l)+'px';tome.style.height=Math.round(h)+'px';D.style.setProperty('--pt',(ras?clamp(H/365,.75,1):double?clamp(h/760,.86,1.14):bas?clamp(h/860,.86,1.1):clamp(l/386,.86,1.2)).toFixed(3));if(neuf&&double)L.i-=L.i%2;poser()}
 function poser(){const i=L.i;feuillet.hidden=true;feuillet.replaceChildren();if(L.double){gauche.replaceChildren(faire(i,'g'));droite.replaceChildren(faire(i+1,'d'))}else{gauche.replaceChildren();droite.replaceChildren(faire(i,i%2?'d':'g'))}tome.classList.remove('leve12');for(const o of tome.querySelectorAll('.cote12 .corps12')){const voir=()=>o.parentNode?.classList.toggle('defile12',o.scrollHeight-o.clientHeight-o.scrollTop>9);o.addEventListener('scroll',voir,{passive:true});voir()}nav()}
 function nav(){L.prec.disabled=!peut(-1);L.suiv.disabled=!peut(1);const c=L.cotes[L.i]?.cle?.replace(/\d+$/,'');for(const b of onglets.children){b.classList.toggle('on',b.dataset.cle===c||c==='titre'&&b.dataset.cle==='table');b.classList.toggle('neuf',!!X.domaines.find(q=>q.id===b.dataset.cle)?.faits.some(f=>X.acquis(f)&&!X.etat.sceaux.includes(f.id)))}}
 L.redire=()=>{if(!L.ouvert)return;const y=[gauche,droite].map(o=>o.querySelector('.corps12')?.scrollTop||0);poser();[gauche,droite].forEach((o,k)=>{const c=o.querySelector('.corps12');if(c)c.scrollTop=y[k]})}
 const N12=5;let anim=0
 function lever(s,but=null){
  const i=L.i,j=but??i+s*paire(),W=tome.clientWidth,l=L.double?W/2:W,h=tome.clientHeight,av=s>0,recto=L.double?faire(av?i+1:j+1,'d'):faire(av?i:j,(av?i:j)%2?'d':'g'),verso=L.double?faire(av?j:i,'g'):make('div','page12 dos12')
  feuille={s,j,p:av?0:1,vise:0,l,doigt:false,lames:[]};if(!av)feuille.q0=1
  if(L.double){if(av)droite.replaceChildren(faire(j+1,'d'));else gauche.replaceChildren(faire(j,'g'))}else if(av)droite.replaceChildren(faire(j,j%2?'d':'g'))
  feuillet.replaceChildren();feuillet.hidden=false;feuillet.style.width=l+'px';feuillet.style.left=(L.double?l:0)+'px';tome.classList.add('leve12');let hote=feuillet;const w=l/N12
  for(let k=0;k<N12;k++){const lame=make('div','lame12'),A=make('div','face12 a'),B=make('div','face12 b'),ra=k?recto.cloneNode(true):recto,rb=k?verso.cloneNode(true):verso,va=[make('i','voile12 g'),make('i','voile12 d')],vb=[make('i','voile12 g'),make('i','voile12 d')];lame.style.width=w+'px';lame.style.left=(k?w:0)+'px';for(const [f,r,x] of [[A,ra,-k*w],[B,rb,-(N12-1-k)*w]]){r.style.width=l+'px';r.style.height=h+'px';r.style.left=x+'px'}A.append(ra,...va);B.append(rb,...vb);lame.append(A,B);hote.append(lame);hote=lame;feuille.lames.push({lame,va,vb})}
  froisser(.10);tourner(feuille.p)}
 function tourner(p){const F9=feuille,n=N12,b=26*sin(tau*p)*(L.double?1:.8),t0=clamp(180*p-b*(n-1)/2*.5,0,180);let s=t0;F9.p=p
  const P9=F9.lames.map((o,k)=>{const d=k?b*.5:t0;if(k)s+=d;o.lame.style.transform=`rotateY(${-d}deg)`;const c=cos(clamp(s,0,180)*PI/180);return [clamp(.62*(1-max(0,c))+.03*k*sin(PI*p)),clamp(.58*(1-max(0,-c)))]});
  F9.lames.forEach((o,k)=>{const P=P9[max(0,k-1)],Q=P9[k],R9=P9[min(n-1,k+1)];for(const f of [0,1]){const g=(P[f]+Q[f])/2,d=(Q[f]+R9[f])/2,v=f?o.vb:o.va;v[0].style.opacity=f?d:g;v[1].style.opacity=f?g:d}});tome.style.setProperty('--om',sin(PI*p).toFixed(3));tome.style.setProperty('--av',p.toFixed(3))}
 function animer(){if(anim)return;let de=performance.now();const pas=()=>{anim=0;if(!feuille)return;const n=performance.now(),d=min(.05,(n-de)/1000);de=n;const F9=feuille,cible=F9.s>0?F9.vise:1-F9.vise;let p=F9.p;if(F9.doigt)p=mix(p,cible,1-Math.exp(-d*26));else{F9.w=(F9.w||0)+(cible>p?1:-1)*d*7.5;F9.w=clamp(F9.w,-2.6,2.6);p+=F9.w*d;if((F9.w>0&&p>=cible)||(F9.w<0&&p<=cible)){tourner(clamp(cible));return finir(F9.vise>.5)}}
   tourner(clamp(p));anim=requestAnimationFrame(pas)};anim=requestAnimationFrame(pas)}
 function finir(oui){const F9=feuille;feuille=null;tour=null;if(oui)L.i=F9.j;froisser(.06,true);poser();if(oui)sceller()}
 function filer(s,but=null){if(!L.ouvert||feuille||but===null&&!peut(s))return;lever(s,but);tour=true;feuille.vise=1;feuille.doigt=false;animer()}
 L.filer=filer
 const froisser=(v,pose)=>{foley(pose?700:2600,pose?240:900,pose?.10:.20,v);if(!pose)foley(5200,1800,.13,v*.5)}
 const attendre6=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):f()
 const frapper12=()=>{tone(120,58,.16,'sine',.20);foley(420,110,.12,.22);foley(1800,500,.05,.08)}
 let frappe=0
 function sceller(){const n=++frappe,N=[...D.querySelectorAll('.cote12 .fait12.gagne')].filter(e=>!X.etat.sceaux.includes(e.dataset.id));N.forEach((e,k)=>attendre6(()=>{if(n!==frappe||!L.ouvert||!e.isConnected)return;const f=X.faits[e.dataset.id];if(!X.sceller(f.id))return;const c=cire(f);c.classList.add('frappe12');e.append(c);e.classList.add('vient12');attendre6(()=>{frapper12();e.classList.add('coup12');nav()},190)},360+k*(N.length>6?170:420)))}
 L.sceller=sceller
 L.ouvrir=(cle=null)=>{if(!dom||L.ouvert)return false;X.verifier(false);L.paginer();dresser();L.ouvert=true;avant=$('#menu').open?null:paused;if(avant!==null){paused=true;clearInput()}
  const i=cle?L.cotes.findIndex(c=>c.cle===cle):-1;L.i=i>=0?i-i%2:0;if(D.showModal)D.showModal();else D.setAttribute('open','');mesurer();D.scrollTop=0;tome.focus?.({preventScroll:true});froisser(.12);tone(196,147,.20,'triangle',.05);attendre6(()=>L.ouvert&&sceller(),420);signal('livre',{ouvert:true});return true}
 const ranger=()=>{L.ouvert=false;frappe++;feuille=null;tour=null;if(anim)cancelAnimationFrame?.(anim);anim=0;if(avant!==null)paused=avant;avant=null;signal('livre',{ouvert:false});if($('#menu').open&&typeof accueil==='object')accueil.redire?.()}
 L.fermer=()=>{if(!L.ouvert)return;froisser(.09,true);ranger();if(D.close)D.close();else D.removeAttribute('open')}
 if(typeof accueil==='object'){accueil.vues.livre={titre:'Grand Livre',corps(){accueil.vue='jeu';attendre6(()=>{accueil.redire();L.ouvrir()},0)}};accueil.medailles.push(['livre','Grand Livre'])}
 if(typeof manette==='object'){manette.plans.unshift(()=>L.ouvert?D:null);const onglet0=manette.onglet;manette.onglet=(P,s)=>L.ouvert&&P===D?filer(s):onglet0?.(P,s)}
 let billet=null,file12=[],seul12=0
 if(typeof billets==='object')billets.sceau=()=>!!billet?.classList.contains('la')
 const suivant=()=>{if(!file12.length){seul12=0;return}if(typeof billets==='object'&&(billets.annonce()||msg>.1)){seul12=1;attendre6(suivant,billets.annonce()?1300:500);return}
  const N=file12.shift(),f=N[0],n=N.length;seul12=1;if(!billet){billet=but6('sceau12',()=>{billet.classList.remove('la');const k=billet.dataset.page;attendre6(()=>L.ouvrir(k),60)});document.body.append(billet)}
  billet.dataset.page=n>1?'table':f.page;billet.replaceChildren(make('i','cire12'),el6('span','',make('small','',n>1?'Le Grand Livre':'Haut fait'),make('strong','',n>1?n+' hauts faits t\u2019attendent':f.nom),f.titre&&n===1?make('em','','Un titre : '+X.beau(f.titre)):null));billet.classList.add('la');tone(523,784,.16,'triangle',.05);attendre6(()=>tone(784,1046,.22,'triangle',.05),150)
  attendre6(()=>{billet.classList.remove('la');attendre6(suivant,420)},n>1?5200:4200)}
 X.annoncer=N=>{if(!dom||L.ouvert)return;file12.push(N.length>3?N:N.slice(0,1));if(N.length>1&&N.length<=3)for(const f of N.slice(1))file12.push([f]);if(!seul12)suivant()}
 listeners.push(name=>{if((name==='round'||name==='shop')&&billet){file12=[];billet.classList.remove('la')}})
 if(typeof accueil==='object')accueil.avis.push(()=>{if(!dom)return null;X.verifier(false);const N=X.neufs();return N.length?{petit:'Le Grand Livre',grand:N.length>1?N.length+' sceaux t\u2019attendent':'Un sceau t\u2019attend',texte:N.length>1?'De quoi remplir quelques pages.':'« '+N[0].nom+' »',bouton:'Ouvrir',fn(){L.ouvrir(N.length>3?'table':N[0].page)}}:null})
 const pose12={x:-2.15,z:81.05,h:-.30},lieu12=(x,z)=>({x:pose12.x+x*cos(pose12.h)+z*sin(pose12.h),z:pose12.z-x*sin(pose12.h)+z*cos(pose12.h)}),coin12=lieu12(.90,-.80);quarter='hotel'
 chantier(M=>M.at(pose12.x,0,pose12.z,pose12.h,()=>{
  const chene=0x6b4028,clair=0x9a6a3a,g9=grain;M.lathe(0,0,0,[[.46,-.04],[.46,.09],[.40,.12],[.30,.13]],0xe2c9a0,g9.pierre,8);M.lathe(0,.12,0,[[.15,0],[.15,.05],[.075,.12],[.060,.34],[.090,.44],[.060,.54],[.070,.76],[.13,.86],[.15,.90]],chene,g9.bois,12)
  M.at(0,1.10,.02,0,()=>{M.box(0,0,0,.86,.045,.60,clair,g9.bois);M.box(0,.045,-.29,.86,.05,.035,chene,g9.bois);M.box(0,.034,.02,.76,.022,.50,0x7a1c16,0)
   for(const f of [-1,1]){const n=6;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,y=k=>.052+.050*sin(PI*min(1,k*1.05+.10))*(1-.35*k);M.sheet([[f*.36*u,y(u),-.215],[f*.36*v,y(v),-.215],[f*.36*v,y(v),.245],[f*.36*u,y(u),.245]][f>0?'reverse':'slice'](),0xf4e6c2,0,{single:true});M.sheet([[f*.36*u,.046,-.216],[f*.36*v,.046,-.216],[f*.36*v,y(v),-.216],[f*.36*u,y(u),-.216]],0xd9bf8a,0)}M.box(f*.362,.066,.015,.006,.040,.46,0xd9bf8a,0)
    for(let i=0;i<7;i++)M.box(f*.19,.105-.012*0,.165-i*.050,.24-.05*(i%3===2),.003,.012,i?0x5a3a20:0xa8231b,0);M.box(f*.075,.103,.150,.055,.004,.060,f<0?0x23479a:0xf0b445,0);M.box(f*.372,.048,-.225,.05,.012,.05,0xf0b445,0);M.box(f*.372,.048,.255,.05,.012,.05,0xf0b445,0)}
   M.sheet([[-.012,.10,.20],[.016,.10,.20],[.020,.09,-.24],[-.008,.09,-.24]],0xc9402f,g9.toile);M.sheet([[-.008,.09,-.24],[.020,.09,-.24],[.024,-.10,-.31],[-.004,-.10,-.31]],0xc9402f,g9.toile)},{rx:-.42})
  for(const f of [-1,1]){M.box(f*.55,1.06,.24,.075,2.02,.075,chene,g9.bois);M.box(f*.55,1.92,.02,.06,.06,.62,chene,g9.bois);M.box(f*.42,1.90,.24,.05,.05,.34,chene,g9.bois,{rz:f*.8})}M.box(0,2.03,.24,1.24,.07,.07,chene,g9.bois);M.box(0,2.03,-.24,1.24,.06,.06,chene,g9.bois)
  for(const f of [-1,1])M.at(0,2.30,.0,0,()=>M.box(0,0,f*.29,1.36,.045,.66,0xb95d3a,g9.tuile),{rx:f*.55});M.cyl(0,2.475,0,.045,.045,1.38,0x9a4a2c,g9.tuile,8,{rz:PI/2})}))
 solids.push({...lieu12(0,.10),w:.62,d:.34,c:cos(pose12.h),s:sin(pose12.h),tall:false})
 auvents.push({x:.2,z:77.45,c:1,s:0,w:2.14,d:.16,y0:.5,y1:3.45})
 doors.push({id:'livre12',name:'Le Grand Livre',...coin12,facing:atan2(coin12.x-pose12.x,coin12.z-pose12.z),reach:1.35,open(){const n=X.nombre();if(typeof visite==='object'&&visite.active){speak('Le Grand Livre de '+visite.prenom,n?pl(n,'haut fait','hauts faits')+' sur '+X.total()+(X.titre()?'. On dit « '+X.beau(X.titre())+' ».':'.'):'Des pages blanches. Le début de quelque chose.',[['Joli',hush]]);return}L.ouvrir()}})
}
//@@ voile.js
'use strict'
const drap12={}
{
 const K=drap12,{sqrt,floor,ceil,min,max,abs,sin,cos,atan2,exp,round}=Math,norme=Math.hypot,TAU=Math.PI*2,borne=(x,a=0,b=1)=>x<a?a:x>b?b:x,doux=(a,b,x)=>{x=borne((x-a)/(b-a));return x*x*(3-2*x)},entre=(a,b,k)=>a+(b-a)*k
 const de=g=>{let s=(g*7919+13)%2147483647||7;return ()=>(s=s*16807%2147483647)/2147483647}
 const f1=new Float64Array(512),v1=new Int32Array(512),z1=new Float64Array(513)
 const ligne=(A,o,s,n)=>{for(let i=0;i<n;i++)f1[i]=A[o+i*s];let k=0;v1[0]=0;z1[0]=-1e30;z1[1]=1e30
  for(let q=1;q<n;q++){let r=v1[k],x=(f1[q]+q*q-f1[r]-r*r)/(2*(q-r));while(x<=z1[k]){r=v1[--k];x=(f1[q]+q*q-f1[r]-r*r)/(2*(q-r))}v1[++k]=q;z1[k]=x;z1[k+1]=1e30}
  k=0;for(let q=0;q<n;q++){while(z1[k+1]<q)k++;const r=v1[k];A[o+q*s]=(q-r)*(q-r)+f1[r]}}
 K.volume=function*(P,I,{ech=1,dy=0,bas=0,pas=.07}={}){
  let x0=1e9,x1=-1e9,z0=1e9,z9=-1e9,y1=-1e9,ox=0,oz=0;for(let i=0;i<P.length;i+=3){const x=P[i]*ech,y=P[i+1]*ech+dy,z=P[i+2]*ech;if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z9)z9=z;if(y>y1){y1=y;ox=x;oz=z}}
  const m=6*pas;x0-=m;z0-=m;const y0=bas-m,nx=ceil((x1+m-x0)/pas)+1,nz=ceil((z9+m-z0)/pas)+1,ny=ceil((y1+m-y0)/pas)+1,sl=nx*nz,N=sl*ny,B=new Float32Array(N),C=new Uint8Array(N);yield
  for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,l=max(abs(P[b]-P[a])+abs(P[b+1]-P[a+1])+abs(P[b+2]-P[a+2]),abs(P[c]-P[a])+abs(P[c+1]-P[a+1])+abs(P[c+2]-P[a+2]),abs(P[c]-P[b])+abs(P[c+1]-P[b+1])+abs(P[c+2]-P[b+2]))*ech,k=min(40,max(1,ceil(l/pas*1.5)))
   for(let i=0;i<=k;i++)for(let j=0;j<=k-i;j++){const u=i/k,w=j/k,s=1-u-w,x=(P[a]*s+P[b]*u+P[c]*w)*ech,y=(P[a+1]*s+P[b+1]*u+P[c+1]*w)*ech+dy,z=(P[a+2]*s+P[b+2]*u+P[c+2]*w)*ech,q=floor((y-y0)/pas+.5);if(q>=0)C[q*sl+floor((z-z0)/pas+.5)*nx+floor((x-x0)/pas+.5)]=1}
   if(t%6000===0)yield}
  for(let j=0;j<ny;j++){const o=j*sl;for(let k=0;k<nz;k++){let a=-1,b=-1;for(let i=0;i<nx;i++)if(C[o+k*nx+i]&1){if(a<0)a=i;b=i}for(let i=a+1;i<b;i++)C[o+k*nx+i]|=2}for(let i=0;i<nx;i++){let a=-1,b=-1;for(let k=0;k<nz;k++)if(C[o+k*nx+i]&1){if(a<0)a=k;b=k}for(let k=a+1;k<b;k++)C[o+k*nx+i]|=4}}
  const distances=function*(plein){const A=new Float32Array(N);for(let i=0;i<N;i++){const p=plein[i];A[i]=p?0:1e6;B[i]=p?1e6:0}yield
   for(const G of [A,B]){for(let j=0;j<ny;j++)for(let k=0;k<nz;k++)ligne(G,j*sl+k*nx,1,nx);yield;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)ligne(G,j*sl+i,nx,nz);yield;for(let q=0;q<sl;q++)ligne(G,q,sl,ny);yield}
   for(let i=0;i<N;i++)A[i]=(A[i]>0?sqrt(A[i])-.5:.5-sqrt(B[i]))*pas
   for(const s of [1,nx,sl]){B.set(A);for(let i=s;i<N-s;i++)B[i]=.25*A[i-s]+.5*A[i]+.25*A[i+s];A.set(B);yield}return A}
  const fond=round(m/pas);for(let i=0;i<N;i++)C[i]=C[i]&1||C[i]===6?1:0;for(let j=0;j<=fond;j++)for(let q=0;q<sl;q++)C[j*sl+q]=C[(fond+1)*sl+q]
  const tours=[];for(let j=fond;j<ny;j++){const L=[];for(let k=0;k<nz;k++){let a=-1,b=-1;for(let i=0;i<nx;i++)if(C[j*sl+k*nx+i]){if(a<0)a=i;b=i}if(a>=0){L.push([x0+a*pas,z0+k*pas]);if(b>a)L.push([x0+b*pas,z0+k*pas])}}if(j>fond&&L.length)tours.push([y0+j*pas,enveloppe(L)])}yield
  const A=yield* distances(C);for(let i=N-sl-1;i>=0;i--)if(C[i+sl])C[i]=1;const D=yield* distances(C)
  return {A,D,nx,ny,nz,sl,x0,y0,z0,pas,haut:y1,sommet:[ox,oz],tours,tour(y){let T=tours[0];for(const q of tours)if(abs(q[0]-y)<abs(T[0]-y))T=q;return rayons(T[1],pas*.5)}}}
 const enveloppe=L=>{if(L.length<3)return L;L.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const E=[],t=(o,p,q)=>(p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0]);for(const S of [L,[...L].reverse()]){const d=E.length;for(const p of S){while(E.length>d+1&&t(E[E.length-2],E[E.length-1],p)<=0)E.pop();E.push(p)}E.pop()}return E}
 const rayons=(E,e=0,n=64)=>{const R=new Float32Array(n);for(let k=0;k<n;k++){const h=TAU*k/n,x=sin(h),z=-cos(h);for(let i=0;i<E.length;i++){const A=E[i],B=E[(i+1)%E.length],bx=B[0]-A[0],bz=B[1]-A[1],d=x*bz-z*bx;if(abs(d)<1e-9)continue;const u=(A[0]*bz-A[1]*bx)/d,v=(A[0]*z-A[1]*x)/d;if(u>0&&v>=-1e-4&&v<=1.0001&&u>R[k])R[k]=u}R[k]=max(.12,R[k]+e)}return R}
 const rayon=(R,x,z)=>{const n=R.length,u=(atan2(x,-z)/TAU+1)*n,i=floor(u),f=u-i;return R[i%n]*(1-f)+R[(i+1)%n]*f};Object.assign(K,{rayon,rayons,enveloppe})
 K.socle=(W,D,c,{pas,bas,de,H})=>({W,D,c,haut:H,large:.5,etages:[[.50,-1,pas/2],[.28,-1,pas],[.15,-1,bas],[0,-1,bas+de],[.20,bas+de,H]]})
 const chemin=(Vo,S,a,e=.12)=>{
  const [cx,cz]=Vo.sommet,h=Vo.haut+.07,sx=sin(a),sz=-cos(a),bord=E=>{const k=S.c+E*.586,w=S.W+E,d=S.D+E;return [[w-k,d],[w,d-k]].flatMap(([a,b])=>[[a,b],[-a,b],[a,-b],[-a,-b]])}
  const T=Vo.niveaux??=[...Vo.tours.filter(q=>q[0]<h-.2&&q[0]>S.haut+.02).sort((a,b)=>b[0]-a[0]),[S.haut,bord(.2)],...S.etages.slice(0,3).reverse().map(([E,,H])=>[H,bord(E)])]
  const L=T.map(([y,E])=>{let m=0;for(const p of E)m=max(m,(p[0]-cx)*sx+(p[1]-cz)*sz);return [m+e,y]}),C=[[0,h]];let i=0
  while(i<L.length){const [l0,y0]=C[C.length-1];let m=-1,b=i;for(let q=i;q<L.length;q++){const k=(L[q][0]-l0)/max(.02,y0-L[q][1]);if(k>=m){m=k;b=q}}C.push(m>0?L[b]:[l0,L[b][1]]);i=b+1}
  C.push([C[C.length-1][0]+4,.05]);return C}
 const directions=(Vo,S,n)=>{const [cx,cz]=Vo.sommet,k=S.c+.2*.586,w=S.W+.2,d=S.D+.2,L=[[w-k,d],[w,d-k]].flatMap(([a,b])=>[[a,b],[-a,b],[a,-b],[-a,-b]]);for(let i=0;i<8;i++)L.push([cx+.42*sin(i*Math.PI/4),cz+.42*cos(i*Math.PI/4)])
  const E=enveloppe(L),R=new Float32Array(n+1),coupe=f=>{for(let i=0;i<E.length;i++){const A=E[i],B=E[(i+1)%E.length];if((A[0]<0)!==(B[0]<0)){const u=A[0]/(A[0]-B[0]),z=entre(A[1],B[1],u);if(z*f>0)return [0,z]}}return [0,d*f]},dos=coupe(1),face=coupe(-1)
  for(const [f,s0] of [[-1,0],[1,n/2]]){const P=E.filter(q=>q[0]*f>1e-6).sort((p,q)=>atan2(q[1],f*q[0])-atan2(p[1],f*p[0]));if(f>0)P.reverse();const C=f<0?[dos,...P,face]:[face,...P,dos],l=[0];for(let i=1;i<C.length;i++)l.push(l[i-1]+norme(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]));let q=1
   for(let i=0;i<=n/2;i++){const u=i/(n/2)*l[l.length-1];while(q<C.length-1&&l[q]<u)q++;const k=(u-l[q-1])/((l[q]-l[q-1])||1);R[s0+i]=atan2(entre(C[q-1][0],C[q][0],k)-cx,cz-entre(C[q-1][1],C[q][1],k))}}return R}
 const suivre=(C,but)=>{let q=0,fait=0,seg=norme(C[1][0]-C[0][0],C[1][1]-C[0][1]);while(fait+seg<but&&q<C.length-2){fait+=seg;q++;seg=norme(C[q+1][0]-C[q][0],C[q+1][1]-C[q][1])}const u=borne((but-fait)/(seg||1));return [entre(C[q][0],C[q+1][0],u),entre(C[q][1],C[q+1][1],u)]}
 K.nouer=(Vo,S,y,dirs)=>{const R=Vo.tour(y),L=[],[cx,cz]=Vo.sommet;for(const h of dirs){const C=chemin(Vo,S,h);let i=1;while(i<C.length-1&&C[i][1]>y)i++;const [a,b]=C[i-1],[d,e]=C[i],l=a+(d-a)*borne((b-y)/((b-e)||1));L.push([cx+l*sin(h),cz-l*cos(h)])}const E=rayons(enveloppe(L)),Q=R.map((r,i)=>min(E[i]-.10,r+.10+.40*max(0,E[i]-r-.10)));return {R:Q,E}}
 K.tisser=(Vo,S,{ns=96,nr=30,coin=.22,ourlet=.52,corde=3.1,aise=.05,pointe=1.2,ample=1.55,fente=.22}={})=>{
  const nc=ns+1,n=nc*nr+1,o=n-1,F=k=>new Float32Array(k),t={ns,nc,nr,n,o,jf:round(fente*nr),X:F(n),Y:F(n),Z:F(n),U:F(n),V:F(n),W:F(n),p:F(n),q:F(n),r:F(n),NX:F(n),NY:F(n),NZ:F(n),long:F(nc),angle:F(nc),dir:directions(Vo,S,ns),la:F(n),lr:F(n),d1:F(n),d2:F(n),lb:F(n),lc:F(n),sol:F(n).fill(-1),but:F(n),tas:F(80*80),g:9.81},{la,lr,d1,d2,lb,lc}=t
  const cycle=(B,k)=>{for(let q=0;q<k;q++){const A=B.slice();for(let s=0;s<ns;s++)B[s]=.25*A[(s+ns-1)%ns]+.5*A[s]+.25*A[(s+1)%ns]}return B},B=F(ns),C=[];for(let s=0;s<nc;s++)C.push(chemin(Vo,S,t.dir[s]))
  for(let s=0;s<ns;s++){let l=0;for(let i=1;i<C[s].length;i++){const [a,b]=C[s][i-1],[d,e]=C[s][i];if(e<S.haut){if(b>S.haut+.01)l+=norme(d-a,e-b)*(b-S.haut)/(b-e);break}l+=norme(d-a,e-b)}B[s]=l+S.haut-ourlet+aise}
  {const {R,E}=t.noeud=K.nouer(Vo,S,corde,t.dir),[cx,cz]=Vo.sommet;for(let s=0;s<ns;s++){const C9=C[s];let i=1;while(i<C9.length-1&&C9[i][1]>corde)i++;const [a,b]=C9[i-1],[d,e]=C9[i],l=a+(d-a)*borne((b-corde)/((b-e)||1)),x=cx+l*sin(t.dir[s]),z=cz-l*cos(t.dir[s]),k=max(0,rayon(E,x,z)-rayon(R,x,z)-.12);B[s]+=2*(norme(.8,k)-.8)}t.corde={R,y:corde}}cycle(B,6)
  for(let s=0;s<nc;s++){const h=t.angle[s]=Math.PI+TAU*s/ns;t.long[s]=B[s%ns]+coin*((cos(h)**4+sin(h)**4)**-.25-1)/.1892}
  const tour=F(ns);for(let j=0;j<nr;j++){const P=[];for(let s=0;s<nc;s++){const [l,y]=suivre(C[s],(j+1)/nr*t.long[s]);P.push([l*sin(t.dir[s]),y,-l*cos(t.dir[s])])}const k=entre(pointe,ample,doux(.05,.75,(j+1)/nr));for(let s=0;s<ns;s++)tour[s]=max(.012,norme(P[s+1][0]-P[s][0],P[s+1][1]-P[s][1],P[s+1][2]-P[s][2]))*k;cycle(tour,4)
   for(let s=0;s<nc;s++){const i=j*nc+s;lr[i]=t.long[s]/nr;lc[i]=lr[i]*2;if(s<ns)la[i]=tour[s]}for(let s=0;s<ns;s++){const i=j*nc+s;if(j)d1[i]=d2[i]=sqrt(lr[i]*lr[i+1]+la[i]*la[i-nc]);if(s<ns-1)lb[i]=la[i]+la[i+1]}}
  return t}
 K.ouvrir=(t,Vo,S,{graine=3,plis=16}={})=>{
  const {nc,nr,ns,X,Y,Z,o,la}=t,[cx,cz]=Vo.sommet,D=de(graine),F=[0,1,2,3].map(()=>D()*TAU),V=Array.from({length:plis},()=>.62+.76*D());X[o]=cx;Y[o]=Vo.haut+.07;Z[o]=cz
  const C=[];for(let s=0;s<nc;s++)C.push(chemin(Vo,S,t.dir[s]));for(let j=0;j<nr;j++){const u=(j+1)/nr,P=[];let nu=0,plein=0;for(let s=0;s<nc;s++){const [l,y]=suivre(C[s],u*t.long[s]);P.push([l,y])}
   for(let s=0;s<ns;s++){const a=P[s],b=P[s+1],h=t.dir[s],k=t.dir[s+1];nu+=norme(b[0]*sin(k)-a[0]*sin(h),b[1]-a[1],b[0]*cos(k)-a[0]*cos(h));plein+=la[j*nc+s]}
   const A=nu/plis/Math.PI*sqrt(max(0,plein/nu-1))*1.05;for(let s=0;s<nc;s++){const e=s/ns,f=e*plis+.32*sin(TAU*3*e+F[0])*sin(Math.PI*e)+.18*sin(TAU*5*e+F[1]+2*u)*sin(Math.PI*e),q=floor(f)%plis,k=f-floor(f),v=entre(V[(q+plis)%plis],V[(q+1)%plis],doux(0,1,k)),l=P[s][0]+A*v*(1-cos(TAU*k))+.02*u,h=t.dir[s],i=j*nc+s;X[i]=cx+l*sin(h);Z[i]=cz-l*cos(h);Y[i]=P[s][1]}}
  t.U.fill(0);t.V.fill(0);t.W.fill(0);t.sol.fill(-1);t.tas.fill(0)}
 const RAIDE=8e-4
 K.pas=(t,Vo,S,h0,n,c)=>{
  const {ns,nc,nr,o,X,Y,Z,U,V,W,p,q,r,NX,NY,NZ,la,lr,d1,d2,lb,lc,sol,but,tas}=t,N=t.n,h=h0/n,hh=h*h,kd=1/(2+(c.biais??1.5e-4)/hh),kb=1/(2+(c.raide??RAIDE)/hh),kc=1/(2+(c.raide??RAIDE)*.6/hh),gh=-t.g*h,fr=exp(-(c.frein??.25)*h),m=.06,ms=c.epais??.075,soude=c.ouvert?t.jf:nr
  const kn=1-exp(-(c.air??2.6)*h0)
  for(let j=0;j<nr;j++){const B=j*nc,f=j<nr-1?nc:0,g=j?nc:0,cousu=j<soude;if(j<3){let a=0,b=0,d=0;for(let s=0;s<ns;s++){a+=U[B+s];b+=V[B+s];d+=W[B+s]}a/=ns;b/=ns;d/=ns;const k=.5-.14*j;for(let s=0;s<nc;s++){U[B+s]+=(a-U[B+s])*k;V[B+s]+=(b-V[B+s])*k;W[B+s]+=(d-W[B+s])*k}}
   for(let s=0;s<nc;s++){const i=B+s,a=s<ns?i+1:cousu?B+1:i,b=s?i-1:cousu?B+ns-1:i,E=i+f,G=j?i-g:o,ax=X[a]-X[b],ay=Y[a]-Y[b],az=Z[a]-Z[b],bx=X[E]-X[G],by=Y[E]-Y[G],bz=Z[E]-Z[G];let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const l=1/(sqrt(nx*nx+ny*ny+nz*nz)+1e-12);nx*=l;ny*=l;nz*=l;NX[i]=nx;NY[i]=ny;NZ[i]=nz
    const d=(U[i]*nx+V[i]*ny+W[i]*nz)*kn;U[i]-=d*nx;V[i]-=d*ny;W[i]-=d*nz}}
  const lie=(a,b,L,k)=>{const x=X[b]-X[a],y=Y[b]-Y[a],z=Z[b]-Z[a],l=x*x+y*y+z*z,m=L*L,d=(l-m)/(l+m)*k;X[a]+=x*d;Y[a]+=y*d;Z[a]+=z*d;X[b]-=x*d;Y[b]-=y*d;Z[b]-=z*d}
  const {nx,ny,nz,sl,x0,y0,z0,pas}=Vo||{},pl=c.plein||0,A=pl<1?Vo?.A:Vo?.D,A2=pl>0&&pl<1?Vo.D:null,ip=1/pas,mu=c.mu??.3,mp=c.mp??.3,kv=.5*(1-exp(-(c.mou??24)*h)),G=c.prise,C=c.serre,pq=c.pique,O=c.ampleur,vm=1.2*h
  const CA=S.caisses||[]
  for(let e=0;e<n;e++){
   if(c.plomb)for(let i=N-1-2*nc;i<o;i++)V[i]+=gh*c.plomb
   if(c.pousse){const a=c.pousse[0]*h,b=c.pousse[1]*h,d=c.pousse[2]*h;for(let i=0;i<N;i++){U[i]+=a;V[i]+=b;W[i]+=d}}
   for(let i=0;i<N;i++){U[i]*=fr;V[i]=V[i]*fr+gh;W[i]*=fr;p[i]=X[i];q[i]=Y[i];r[i]=Z[i];X[i]+=U[i]*h;Y[i]+=V[i]*h;Z[i]+=W[i]*h}
   if(pq){X[o]=pq[0];Y[o]=pq[1];Z[o]=pq[2]}
   if(G)for(const i of G.I){X[i]+=(G.x-X[i])*G.k;Y[i]+=(G.y-Y[i])*G.k;Z[i]+=(G.z-Z[i])*G.k}
   for(let j=0;j<nr;j++){const b=j*nc;for(let s=0;s<nc;s++){const i=b+s;if(j&&s<ns&&!O){lie(i,i-nc+1,d1[i],kd);lie(i+1,i-nc,d2[i],kd)}if(s<ns-1)lie(i,i+2,O?lb[i]*(O[i]+O[i+1])*.5:lb[i],kb);if(j>1)lie(i,i-nc*2,lc[i],kc)}}
   for(let j=0;j<nr;j++){const b=j*nc;for(let s=0;s<ns;s++)lie(b+s,b+s+1,O?la[b+s]*O[b+s]:la[b+s],.5);if(j)for(let s=0;s<nc;s++)lie(b+s-nc,b+s,lr[b+s],.5);else for(let s=0;s<nc;s++)lie(o,s,lr[s],.12)
    if(j<soude){const a=b+ns,x=(X[a]+X[b])*.5,y=(Y[a]+Y[b])*.5,z=(Z[a]+Z[b])*.5;X[a]=X[b]=x;Y[a]=Y[b]=y;Z[a]=Z[b]=z}}
   if(pq){X[o]=pq[0];Y[o]=pq[1];Z[o]=pq[2]}
   for(let i=0;i<N;i++){
    let x=X[i],y=Y[i],z=Z[i]
    if(C){const u=y-C.y;if(u<.6&&u>-.6){const l=sqrt(x*x+z*z),L=rayon(C.R,x,z)+C.jeu+1.8*u*u;if(l>L){const k=1-min(.02,(1-L/l)*.5);x*=k;z*=k}}}
    if(A){const a=(x-x0)*ip,b=(y-y0)*ip,d=(z-z0)*ip;if(a>=0&&b>=0&&d>=0&&a<nx-1&&b<ny-1&&d<nz-1){const I=floor(a),J=floor(b),L=floor(d),u=a-I,v=b-J,w=d-L,Q=J*sl+L*nx+I;let q0=A[Q],q1=A[Q+1],q2=A[Q+nx],q3=A[Q+nx+1],q4=A[Q+sl],q5=A[Q+sl+1],q6=A[Q+sl+nx],q7=A[Q+sl+nx+1]
     if(A2){q0+=(A2[Q]-q0)*pl;q1+=(A2[Q+1]-q1)*pl;q2+=(A2[Q+nx]-q2)*pl;q3+=(A2[Q+nx+1]-q3)*pl;q4+=(A2[Q+sl]-q4)*pl;q5+=(A2[Q+sl+1]-q5)*pl;q6+=(A2[Q+sl+nx]-q6)*pl;q7+=(A2[Q+sl+nx+1]-q7)*pl}
     const e0=q0+(q1-q0)*u,e1=q2+(q3-q2)*u,e2=q4+(q5-q4)*u,e3=q6+(q7-q6)*u,f0=e0+(e1-e0)*w,f1=e2+(e3-e2)*w,D=f0+(f1-f0)*v
     if(D<ms){let gx=((q1-q0)*(1-w)+(q3-q2)*w)*(1-v)+((q5-q4)*(1-w)+(q7-q6)*w)*v,gy=f1-f0,gz=(e1-e0)*(1-v)+(e3-e2)*v;const l=1/(sqrt(gx*gx+gy*gy+gz*gz)+1e-9);gx*=l;gy*=l;gz*=l;const P=min(.012,ms-D);x+=gx*P;y+=gy*P;z+=gz*P;const tx=x-p[i],ty=y-q[i],tz=z-r[i],g=tx*gx+ty*gy+tz*gz,E=g-vm;if(E>0){p[i]+=gx*E;q[i]+=gy*E;r[i]+=gz*E}const sx=tx-g*gx,sy=ty-g*gy,sz=tz-g*gz,k=min(1,mu*P/(sqrt(sx*sx+sy*sy+sz*sz)+1e-9));x-=sx*k;y-=sy*k;z-=sz*k}}}
    if(y<S.haut+m){const a=x<0?-x:x,b=z<0?-z:z;let d=a-S.W,f=b-S.D,g=(a+b-S.W-S.D+S.c)*.70711,k=0;if(f>d){d=f;k=1}if(g>d){d=g;k=2}
     if(d<S.large+m)for(const [E,B,H] of S.etages){const u=d-E,v=y-H;if(u<m&&v<m&&y>B-m){let P=0,ax=0,ay=0,az=0;const sx=x<0?-1:1,sz=z<0?-1:1;if(u>0&&v>0){const l=sqrt(u*u+v*v);if(l<m){P=m-l;const f=u/(l+1e-9);ay=v/(l+1e-9);ax=k===0?sx*f:k===2?sx*f*.70711:0;az=k===1?sz*f:k===2?sz*f*.70711:0}}else if(v>u||(v>-m&&u<-.02)){P=m-v;ay=1}else{P=m-u;ax=k===0?sx:k===2?sx*.70711:0;az=k===1?sz:k===2?sz*.70711:0}
       if(P>0){P=min(P,.012);x+=ax*P;y+=ay*P;z+=az*P;const tx=x-p[i],ty=y-q[i],tz=z-r[i],g=tx*ax+ty*ay+tz*az,e=g-vm;if(e>0){p[i]+=ax*e;q[i]+=ay*e;r[i]+=az*e}const ex=tx-g*ax,ey=ty-g*ay,ez=tz-g*az,k=min(1,mp*P/(sqrt(ex*ex+ey*ey+ez*ez)+1e-9));x-=ex*k;y-=ey*k;z-=ez*k}}}}
    let E0=0;for(let b9=0;b9<CA.length;b9++){const B=CA[b9];if(y>B.h+.9)continue;const dx=x-B.x,dz=z-B.z,u=dx*B.c-dz*B.s,v=dx*B.s+dz*B.c,a=(u<0?-u:u)-B.w,b=(v<0?-v:v)-B.d;if(a>m||b>m)continue
     if(y>B.h-.16||sol[i]>=B.h){if(a<.01&&b<.01&&B.h>E0)E0=B.h;continue}
     const P=min(.012,a>b?m-a:m-b);let gx,gz;if(a>b){const k=u<0?-1:1;gx=B.c*k;gz=-B.s*k}else{const k=v<0?-1:1;gx=B.s*k;gz=B.c*k}
     x+=gx*P;z+=gz*P;const tx=x-p[i],tz=z-r[i],g=tx*gx+tz*gz,E=g-vm;if(E>0){p[i]+=gx*E;r[i]+=gz*E}}
    if(y<E0+.9){let s=sol[i];if(s>=0&&CA.length&&(s<E0||s>E0+.46))s=sol[i]=-1;const a=floor((x+4)*10),b=floor((z+6)*10),T=a>0&&b>0&&a<79&&b<79?b*80+a:-1,F=E0+.022+(T<0?0:tas[T])
     if(s<0){if(y<F){sol[i]=s=max(E0+.022,min(F,y+.004));but[i]=F;if(T>=0){const E=t.epaisseur??.0045;tas[T]+=E*2;tas[T-1]+=E;tas[T+1]+=E;tas[T-80]+=E;tas[T+80]+=E}}}
     else if(s<but[i])sol[i]=s=min(but[i],s+.35*h)
     if(s>=0&&y<s){const P=min(.01,s-y);y=s;q[i]=s;const tx=x-p[i],tz=z-r[i],k=min(1,.5*P/(sqrt(tx*tx+tz*tz)+1e-9)+.004);x-=tx*k;z-=tz*k}}
    X[i]=x;Y[i]=y;Z[i]=z}
   const ih=1/h;for(let i=0;i<N;i++){let a=(X[i]-p[i])*ih,b=(Y[i]-q[i])*ih,d=(Z[i]-r[i])*ih;const l=a*a+b*b+d*d;if(l>625){const k=25/sqrt(l);a*=k;b*=k;d*=k}U[i]=a;V[i]=b;W[i]=d}
   for(let j=0;j<nr;j++){const B=j*nc;for(let s=0;s<ns;s++){const a=B+s,b=a+1,x=(U[b]-U[a])*kv,y=(V[b]-V[a])*kv,z=(W[b]-W[a])*kv;U[a]+=x;V[a]+=y;W[a]+=z;U[b]-=x;V[b]-=y;W[b]-=z}if(j)for(let b=B;b<B+nc;b++){const a=b-nc,x=(U[b]-U[a])*kv,y=(V[b]-V[a])*kv,z=(W[b]-W[a])*kv;U[a]+=x;V[a]+=y;W[a]+=z;U[b]-=x;V[b]-=y;W[b]-=z}}}
 }
 K.vif=t=>{let m=0;for(let i=0;i<t.n;i++)m=max(m,t.U[i]**2+t.V[i]**2+t.W[i]**2);return sqrt(m)}
 K.poser=function*(t,Vo,S,{graine=3,n=8,jeu=.12,duree=2.3}={}){
  K.ouvrir(t,Vo,S,{graine});const {nr,nc,ns,X,Y,Z,la}=t,{R,y}=t.corde,A0=new Float32Array(t.n).fill(1),O=new Float32Array(t.n).fill(1),c={mu:.12,mp:.08,plomb:2,frein:2,air:4,epais:.10,pique:[Vo.sommet[0],Vo.haut+.07,Vo.sommet[1]],serre:{R,y,jeu:2}};t.corde.jeu=jeu;t.pique=c.pique;const d=1/60
  for(let j=0;j<nr;j++)for(let i=j*nc;i<j*nc+ns;i++)A0[i]=norme(X[i+1]-X[i],Y[i+1]-Y[i],Z[i+1]-Z[i])/la[i]
  for(let T=0;T<duree;T+=d){const f=doux(0,.8,T);if(f<1)for(let i=0;i<t.n;i++)O[i]=entre(A0[i],1,f);c.ampleur=f<1?O:null;c.frein=T<1.6?1.2:6;c.serre.jeu=T<.25?2:jeu+.95*(1-doux(.25,1.45,T));K.pas(t,Vo,S,d,n,c);yield}
  t.U.fill(0);t.V.fill(0);t.W.fill(0);return t}
 K.tomber=function*(t,Vo,S,{main=[.2,.6,-3.6],accroche=.45,duree=4.4,n=9,elan=5.5}={}){
  const {ns,nc,nr,X,Y,Z}=t,ips=30,F=[],noter=()=>{const f=new Float32Array(t.n*3);for(let i=0;i<t.n;i++){f[i*3]=X[i];f[i*3+1]=Y[i];f[i*3+2]=Z[i]}F.push(f)}
  const f=ns/2;let j0=0,m0=9;for(let j=2;j<nr-2;j++){const d=abs(Y[j*nc+f]-(t.corde.y-.12));if(d<m0){m0=d;j0=j}}const I=[];for(let j=j0-1;j<=j0+1;j++)for(let s=-2;s<=2;s++)I.push(j*nc+f+s)
  const A=[0,0,0];for(const i of I){A[0]+=X[i]/I.length;A[1]+=Y[i]/I.length;A[2]+=Z[i]/I.length}
  const dessus=()=>{let k=0;for(let i=0;i<t.n;i++)if(Y[i]>S.haut+.25&&Z[i]>-S.D-.25&&abs(X[i])<S.W+.5)k++;return k}
  const c={prise:null,epais:.10,pousse:[0,0,0]},d=1/60;noter();let k=0,loin=0,libre=0,p=0
  for(let T=0;T<duree-1e-6;T+=d){const q=doux(.08,.34,T);if(!libre&&T>accroche&&dessus()<4)libre=T
   loin=min(1,loin+d*(T<accroche?.18*doux(.02,.2,T):.95*doux(accroche,accroche+.35,T)));const u=loin,g=[0,1,2].map(i=>A[i]*(1-u)*(1-u)+2*u*(1-u)*[main[0]*.5,A[1]*.92,entre(A[2],main[2],.62)][i]+u*u*main[i])
   c.prise=libre&&T>libre+.12?null:{I,x:g[0],y:g[1],z:g[2],k:.001+.05*doux(.05,accroche+.25,T)};p=libre?max(0,p-d*5):doux(accroche+.05,accroche+.5,T);c.pousse[2]=-elan*p;c.pousse[1]=.3*elan*p
   c.mu=entre(1.1,.05,doux(accroche,accroche+.12,T));c.serre=q<1?{R:t.corde.R,y:t.corde.y,jeu:t.corde.jeu+1.1*q*q}:null;c.plein=doux(.10,.50,T);c.pique=T<accroche?t.pique:null;c.ouvert=T>=accroche*.8
   const r=libre?T-libre:0;c.frein=libre?entre(.9,.15,doux(0,.5,r))+1.2*doux(1.2,2,r):.12;c.air=libre?1.4+2*doux(1,2,r):1;t.g=9.81*(1+.6*doux(.6,1.4,r));c.raide=RAIDE*(1+2*doux(.4,1.4,r))
   K.pas(t,Vo,S,d,n,c);if(++k%2===0)noter();yield}
  t.g=9.81;return {ips,n:t.n,images:F,duree,prise:I,libre}}
}
{
 const K=drap12
 K.tout=function*({P,I,ech,dy,socle,corde,caisses,chute=true,o={}},rendre){
  const S=K.socle(...socle);S.caisses=caisses;const V=yield* K.volume(P,I,{ech,dy,bas:S.haut}),t=K.tisser(V,S,{corde,...(o.toile||{})});yield* K.poser(t,V,S,o.poser||{})
  const n=t.n,pos=new Float32Array(n*3),largeurs=new Float32Array(t.nr*t.nc);for(let i=0;i<n;i++){pos[i*3]=t.X[i];pos[i*3+1]=t.Y[i];pos[i*3+2]=t.Z[i]}for(let j=0;j<t.nr;j++)for(let s=0;s<t.nc;s++)largeurs[j*t.nc+s]=t.la[j*t.nc+s%t.ns]
  rendre('pose',{ns:t.ns,nr:t.nr,jf:t.jf,pos,largeurs,long:t.long.slice(),corde:{y:t.corde.y,R:Array.from(t.corde.R)}},[pos.buffer,largeurs.buffer])
  if(!chute)return;const F=yield* K.tomber(t,V,S,o.tomber||{}),N=F.images.length,M=new Int16Array(N*n*3);for(let k=0;k<N;k++){const f=F.images[k];for(let i=0;i<n*3;i++)M[k*n*3+i]=Math.max(-32768,Math.min(32767,Math.round(f[i]*2048)));if(k%12===0)yield}
  rendre('film',{ips:F.ips,nb:N,n,images:M,libre:F.libre,duree:F.duree,prise:F.prise},[M.buffer])}
 if(typeof importScripts==='function'&&typeof document==='undefined')onmessage=e=>{const {id,spec}=e.data;try{const g=K.tout(spec,(k,r,L)=>postMessage({id,k,r},L));while(!g.next().done);postMessage({id,k:'fini'})}catch(x){postMessage({id,k:'rate',r:String(x)})}}
}
//@@ levee.js
'use strict'
const levee12={etat:'nu',film:null,voile:null,file:0}
{
 const L=levee12,U=monument12
 const u12={uBrise:{value:0},uSoie:{value:1}}
 const etoffeGLSL=`varying vec4 vFil;varying float vCreux,vAune;uniform float uSoie;
  float h12(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n12(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1.,0.)),f.x),mix(h12(i+vec2(0.,1.)),h12(i+vec2(1.,1.)),f.x),f.y);}
  // Un petit heaume vu de face, comme on en brode : le timbre rond, la fente des yeux et du nez, trois trous pour souffler, le panache qui part en arrière.
  float heaume12(vec2 p,float w){vec2 q=vec2(abs(p.x),p.y);float corps=max(p.y>.04?length(p-vec2(0.,.04))-.31:q.x-.31+max(0.,-.16-p.y)*.55,-p.y-.36),fente=min(max(abs(p.y-.055)-.040,q.x-.235),max(q.x-.026,abs(p.y+.12)-.18)),trous=min(length(q-vec2(.12,-.12))-.028,length(q-vec2(.20,-.18))-.028),cimier=min(min(length(p-vec2(.01,.405))-.062,length(p-vec2(.13,.445))-.085),min(length(p-vec2(.265,.405))-.080,length(p-vec2(.36,.30))-.055));
   return max(1.-smoothstep(-w,w,max(corps,-min(fente,trous))),1.-smoothstep(-w,w,cimier));}
  float trame12=0.,or12=0.;`
 const drapGLSL=`
  {vec2 m=vFil.zw,ec=fwidth(m);float gros=max(ec.x,ec.y),dehors=gl_FrontFacing?1.:0.,creux=vCreux*(dehors*2.-1.),bas=(1.-vFil.y)*uLong12;
   if(vFil.x<-.5){ // la corde : trois torons d'or tournés
    float t=sin(vFil.z*6.2832*3.+vFil.w*150.),f=sin(vFil.z*6.2832*21.+vFil.w*150.);diffuseColor.rgb=mix(vec3(.30,.135,.022),vec3(.98,.62,.17),smoothstep(-.75,.55,t))*(.90+.12*f);or12=.55+.45*smoothstep(-.2,.8,t);trame12=t*.0022;}
   else{
    // La trame : chaîne et trame à trois centimètres, des fils flammés, et tout s'estompe quand on s'éloigne.
    float pres=1.-smoothstep(.006,.016,gros),fin=1.-smoothstep(.002,.006,gros);vec2 g=m*vec2(210.,190.);float ch=sin(g.x),tr=sin(g.y),arm=ch*tr>0.?abs(ch):abs(tr);
    float flam=n12(vec2(m.x*42.,m.y*2.6))*.55+n12(vec2(m.x*2.6+7.,m.y*46.))*.65,large=n12(m*1.7+3.);trame12=((arm-.5)*.0030*pres+(flam-.6)*.0035)*(1.-.4*float(dehors<.5));
    vec3 bleu=mix(vec3(.026,.078,.310),vec3(.070,.195,.620),clamp(.18+.62*flam+.30*(large-.5),0.,1.)),soie=mix(vec3(.50,.335,.155),vec3(.80,.62,.36),clamp(.15+.75*flam+.2*(large-.5),0.,1.));
    bleu*=mix(1.,.80+.36*arm,pres*.8);soie*=mix(1.,.88+.2*arm,pres*.8);
    // Les coutures des fuseaux : douze lignes d'or qui partent de la pointe.
    float k=vFil.x*12.,cx=abs(fract(k+.5)-.5)/max(1e-5,fwidth(k))*gros,lig=1.-smoothstep(.006,.012+gros,cx*1.);lig*=smoothstep(.03,.10,vFil.y);
    // Le semé : un heaume sur deux rangs, décalés ; il rapetisse avec le fuseau.
    float rang=vFil.y*11.,r0=floor(rang),nb=24.,q=vFil.x*nb+.5*mod(r0,2.);vec2 c=vec2(fract(q)-.5,.5-fract(rang));float ech=vAune/nb,pasv=uLong12/11.,s=min(ech*.80,pasv*.62);vec2 p=vec2(c.x*ech,c.y*pasv)/max(.02,s);float w=max(.02,gros/max(.02,s)*.7),sem=heaume12(p,w)*step(.16,vFil.y)*(1.-step(10.,r0))*(1.-smoothstep(.10,.35,w));
    // Le galon : deux filets, des losanges, à trois doigts de l'ourlet ; puis les franges.
    float gal=smoothstep(.030-gros,.030+gros,bas)*(1.-smoothstep(.205-gros,.205+gros,bas)),y=(bas-.118)/.088,x=fract(vFil.x*96.)-.5,lo=1.-smoothstep(.30,.38,abs(x)*1.1+abs(y)*.62),fi=smoothstep(.80,.86,abs(y)),dess=max(lo*step(.0,.36-abs(abs(x)*1.1+abs(y)*.62-.16)),fi);
    float or=max(max(lig*.9,sem),gal*mix(.22,1.,dess))*dehors;diffuseColor.rgb=mix(soie,bleu,dehors);
    if(dehors<.5&&bas<.12)diffuseColor.rgb=mix(bleu,soie,smoothstep(.10,.12,bas)); // l'ourlet replié
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.60,.315,.060),vec3(1.10,.74,.24),clamp(.25+.75*arm*pres+.4*(flam-.4),0.,1.)),or*uSoie);or12=or;
    if(vFil.y>1.){float b=fract(vFil.x*340.),v=(vFil.y-1.)*18.;if(abs(b-.5)>.36-.10*v||v>.86+.14*sin(vFil.x*2100.))discard;diffuseColor.rgb=mix(vec3(.52,.28,.055),vec3(.98,.66,.22),1.-abs(b-.5)*2.4)*(1.-.35*v);or12=.6;}
    // Le fond d'un pli ne voit plus le ciel ; son dos accroche la lumière.
    float o=1.-.62*smoothstep(.005,.22,creux);diffuseColor.rgb*=mix(o,1.,.35)*(1.+.16*smoothstep(.01,.14,-creux));vOmbre12=o;}
  }`
 const matiere=()=>{
  if(L.mat)return L.mat;const m=L.mat=new T.MeshPhongMaterial({color:0xffffff,specular:0xffe3ac,shininess:34,side:T.DoubleSide});m.customProgramCacheKey=()=>'drap12';L.u={...u12,uLong12:{value:6},uTime:airs.uTime}
  m.onBeforeCompile=S=>{Object.assign(S.uniforms,L.u)
   S.vertexShader='attribute vec4 fil;attribute float creux,aune;varying vec4 vFil;varying float vCreux,vAune;uniform float uBrise,uTime;\n'+S.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vFil=fil;vCreux=creux;vAune=aune;if(uBrise>0.&&fil.x>-.5){float k=uBrise*smoothstep(.45,1.,fil.y);transformed+=objectNormal*(sin(uTime*1.7+fil.x*21.+fil.y*4.)*.5+sin(uTime*2.9+fil.x*43.-fil.y*7.)*.3)*.045*k;}`)
   S.fragmentShader='uniform float uLong12;float vOmbre12=1.;\n'+S.fragmentShader.replace('#include <common>','#include <common>\n'+etoffeGLSL).replace('#include <color_fragment>','#include <color_fragment>\n'+drapGLSL)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    {vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);vec2 dh=vec2(dFdx(trame12),dFdy(trame12));normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}`)
    .replace('#include <specularmap_fragment>','float specularStrength=.05+.95*or12;')
    .replace('#include <aomap_fragment>',`#include <aomap_fragment>
    {float f=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);reflectedLight.indirectDiffuse*=vOmbre12;reflectedLight.directDiffuse*=mix(1.,vOmbre12,.55);reflectedLight.indirectDiffuse+=diffuseColor.rgb*(.55+1.3*(1.-or12))*f*ambientLightColor*.55*vOmbre12;}`)}
  return m}
 const COTES=7,ANNEAU=112,QUEUE=30
 class Voile{
  constructor(o){
   const M=matiere();Object.assign(this,{ns:o.ns,nr:o.nr,jf:o.jf,corde:o.corde});const nc=this.nc=o.ns+1,C=this.C=o.ns*2+1,R9=this.R=o.nr*2+1,n=C*(R9+1);this.n=o.nr*nc+1
   this.P=new Float32Array(n*3);this.N=new Float32Array(n*3);this.K=new Float32Array(n);this.T=new Float32Array((o.nr+1)*C*3);const F=new Float32Array(n*4),A=new Float32Array(n),I=n>65535?new Uint32Array(C*R9*6):new Uint16Array((C-1)*R9*6),long=o.long.reduce((s,v)=>s+v,0)/o.long.length;let e=0
   for(let r=0;r<=R9;r++){const j=min(o.nr-1,max(0,(r-2)/2)),j0=floor(j),j1=min(o.nr-1,j0+1),k=j-j0,la=s=>mix(o.largeurs[j0*nc+s],o.largeurs[j1*nc+s],k)*(r<2?r/2:1);let U9=0;for(let s=0;s<o.ns/2;s++)U9-=la(s);for(let c=0;c<C;c++){const i=(r*C+c)*4,u=c/(C-1),v=r<R9?r/(R9-1):1+.105/long,s=min(o.ns-1,c>>1);A[r*C+c]=(la(s)+la(min(o.ns-1,(c+1)>>1)))*.5*o.ns;F[i]=u;F[i+1]=v;F[i+2]=U9;F[i+3]=v*long;U9+=la(s)*.5;if(r&&c<C-1){const a=(r-1)*C+c,b=a+1,d=a+C,f=d+1;I[e++]=a;I[e++]=b;I[e++]=d;I[e++]=b;I[e++]=f;I[e++]=d}}}
   const g=this.g=new T.BufferGeometry(),dyn=(k,x,s)=>{const q=new T.BufferAttribute(x,s);q.setUsage(T.DynamicDrawUsage);g.setAttribute(k,q)};dyn('position',this.P,3);dyn('normal',this.N,3);dyn('creux',this.K,1);g.setAttribute('fil',new T.BufferAttribute(F,4));g.setAttribute('aune',new T.BufferAttribute(A,1));g.setIndex(new T.BufferAttribute(I.subarray(0,e),1));g.boundingSphere=new T.Sphere(V(0,2.6,-1),8);g.boundingBox=new T.Box3(V(-6,-.2,-8),V(6,8,5))
   L.u.uLong12.value=long
   const m=this.m=new T.Mesh(g,M);m.castShadow=m.receiveShadow=true;m.userData={q:'coeur',scenery:true};this.tisserCorde()}
  poser(A,o=0,ech=1,B=null,o2=0,k=0,fendu=false){
   const {ns,nc,nr,C,R:R9,P,N,K,T:Q,jf}=this,ap=nr*nc*3,lit=(i,c)=>{const v=A[o+i*3+c]*ech;return B?v+(B[o2+i*3+c]*ech-v)*k:v},W=this.W??=new Float32Array((nr+1)*nc*3)
   for(let c=0;c<3;c++){const v=lit(nr*nc,c);for(let s=0;s<nc;s++)W[s*3+c]=v}for(let i=0;i<nr*nc;i++)for(let c=0;c<3;c++)W[(i+nc)*3+c]=lit(i,c)
   for(let j=0;j<=nr;j++){const a=j*nc*3,b=j*C*3,clos=!fendu||j<=jf;for(let s=0;s<nc;s++){const i=a+s*3,g=s?i-3:clos?a+(ns-1)*3:i,d=s<ns?i+3:clos?a+3:i,q=b+s*6,bout=!clos&&(!s||s===ns);for(let c=0;c<3;c++){Q[q+c]=bout?W[i+c]:(W[g+c]+6*W[i+c]+W[d+c])*.125;if(s<ns)Q[q+3+c]=(W[i+c]+W[i+3+c])*.5}}}
   for(let j=0;j<=nr;j++){const a=j*C*3,h=j?a-C*3:a,b=j<nr?a+C*3:a,q=j*2*C*3;for(let i=0;i<C*3;i++){P[q+i]=!j||j===nr?Q[a+i]:(Q[h+i]+6*Q[a+i]+Q[b+i])*.125;if(j<nr)P[q+C*3+i]=(Q[a+i]+Q[b+i])*.5}}
   {const a=(R9-1)*C*3,b=(R9-3)*C*3,f=R9*C*3;for(let c=0;c<C;c++){const i=c*3,x=P[a+i]-P[b+i],y=P[a+i+1]-P[b+i+1]-.05,z=P[a+i+2]-P[b+i+2],l=.105/(hypot(x,y,z)||1);P[f+i]=P[a+i]+x*l;P[f+i+1]=max(.012,P[a+i+1]+y*l);P[f+i+2]=P[a+i+2]+z*l}}
   for(let r=0;r<=R9;r++){const clos=!fendu||r<=jf*2;for(let c=0;c<C;c++){const i=(r*C+c)*3,g=c?i-3:clos?i+(C-2)*3:i,d=c<C-1?i+3:clos?i-(C-2)*3:i,h=r?i-C*3:i,b=r<R9?i+C*3:i,ax=P[d]-P[g],ay=P[d+1]-P[g+1],az=P[d+2]-P[g+2],bx=P[b]-P[h],by=P[b+1]-P[h+1],bz=P[b+2]-P[h+2];let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;const l=1/(sqrt(x*x+y*y+z*z)||1);x*=-l;y*=-l;z*=-l;N[i]=x;N[i+1]=y;N[i+2]=z}}
   for(let c=0;c<C*3;c++)N[c]=N[C*3+c]
   const e=5,f=4;for(let r=0;r<=R9;r++)for(let c=0;c<C;c++){const i=(r*C+c)*3,c1=c>=e?i-e*3:i-c*3,c2=c<C-e?i+e*3:i+(C-1-c)*3,r1=r>=f?i-f*C*3:i-r*C*3,r2=r<=R9-f?i+f*C*3:i+(R9-r)*C*3,x=N[i],y=N[i+1],z=N[i+2],p=P[i],q=P[i+1],s=P[i+2];K[r*C+c]=((P[c1]+P[c2])*.5-p)*x+((P[c1+1]+P[c2+1])*.5-q)*y+((P[c1+2]+P[c2+2])*.5-s)*z+.45*(((P[r1]+P[r2])*.5-p)*x+((P[r1+1]+P[r2+1])*.5-q)*y+((P[r1+2]+P[r2+2])*.5-s)*z)}
   const A9=this.g.attributes;A9.position.needsUpdate=A9.normal.needsUpdate=A9.creux.needsUpdate=true}
  tisserCorde(){
   const na=ANNEAU+1,nq=QUEUE+1,k=COTES,V9=[],F=[],I=[],tube=(n,l)=>{const d=V9.length/3;for(let i=0;i<n;i++)for(let j=0;j<=k;j++){V9.push(0,0,0);F.push(-1,0,j/k,i/(n-1)*l)}for(let i=0;i<n-1;i++)for(let j=0;j<k;j++){const a=d+i*(k+1)+j,b=a+k+1;I.push(a,a+1,b,a+1,b+1,b)}return d}
   this.tubes=[[tube(na,7),na],[tube(nq,3),nq],[tube(nq,1),nq],[tube(17,.6),17],[tube(17,.6),17]]
   const S=[[.0,.0],[.034,.012],[.050,.040],[.046,.070],[.024,.092],[.030,.104],[.024,.114],[.044,.150],[.060,.230],[.064,.290],[.0,.284]],m=12;this.glands=[0,1].map(()=>{const d=V9.length/3;S.forEach(([r,y],i)=>{for(let j=0;j<=m;j++){V9.push(0,0,0);F.push(-1,0,j/m*(i>5?5:1),i>5?.01*j:y*1.2)}});for(let i=0;i<S.length-1;i++)for(let j=0;j<m;j++){const a=d+i*(m+1)+j,b=a+m+1;I.push(a,a+1,b,a+1,b+1,b)}return {d,S,m}})
   const n=V9.length/3,g=this.gc=new T.BufferGeometry();this.PC=new Float32Array(n*3);this.NC=new Float32Array(n*3);for(const [q,x] of [['position',this.PC],['normal',this.NC]]){const b=new T.BufferAttribute(x,3);b.setUsage(T.DynamicDrawUsage);g.setAttribute(q,b)}g.setAttribute('fil',new T.Float32BufferAttribute(F,4));g.setAttribute('creux',new T.BufferAttribute(new Float32Array(n),1));g.setAttribute('aune',new T.BufferAttribute(new Float32Array(n),1));g.setIndex(I);g.boundingSphere=new T.Sphere(V(0,2.6,-1),9);g.boundingBox=new T.Box3(V(-6,-.2,-8),V(6,8,5))
   const c=this.c=new T.Mesh(g,matiere());c.castShadow=c.receiveShadow=true;c.userData={q:'coeur',scenery:true}}
  gainer([d,n],L9,r){
   const {PC,NC}=this,k=COTES;let nx=0,ny=0,nz=0;for(let i=0;i<n;i++){const a=L9[max(0,i-1)],b=L9[min(n-1,i+1)],p=L9[i];let tx=b[0]-a[0],ty=b[1]-a[1],tz=b[2]-a[2];const l=1/(hypot(tx,ty,tz)||1);tx*=l;ty*=l;tz*=l;if(!i){nx=abs(ty)<.9?0:1;ny=abs(ty)<.9?1:0;nz=0}const q=nx*tx+ny*ty+nz*tz;nx-=tx*q;ny-=ty*q;nz-=tz*q;const m=1/(hypot(nx,ny,nz)||1);nx*=m;ny*=m;nz*=m;const bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx,R9=typeof r==='function'?r(i/(n-1)):r
    for(let j=0;j<=k;j++){const h=tau*j/k,c=cos(h),s=sin(h),v=(d+i*(k+1)+j)*3,x=nx*c+bx*s,y=ny*c+by*s,z=nz*c+bz*s;NC[v]=x;NC[v+1]=y;NC[v+2]=z;PC[v]=p[0]+x*R9;PC[v+1]=p[1]+y*R9;PC[v+2]=p[2]+z*R9}}}
  pendre({d,S,m},p,dir){const {PC,NC}=this;let ux=dir[0],uy=dir[1],uz=dir[2];const l=1/(hypot(ux,uy,uz)||1);ux*=l;uy*=l;uz*=l;let ax=abs(uy)>.9?1:0,ay=abs(uy)>.9?0:1,az=0;const q=ax*ux+ay*uy;ax-=ux*q;ay-=uy*q;az-=uz*q;const n=1/hypot(ax,ay,az);ax*=n;ay*=n;az*=n;const bx=uy*az-uz*ay,by=uz*ax-ux*az,bz=ux*ay-uy*ax;S.forEach(([r,y],i)=>{for(let j=0;j<=m;j++){const h=tau*j/m,c=cos(h),s=sin(h),w=i>6?1+.10*cos(h*6):1,v=(d+i*(m+1)+j)*3,x=ax*c+bx*s,Y=ay*c+by*s,z=az*c+bz*s;NC[v]=x;NC[v+1]=Y;NC[v+2]=z;PC[v]=p[0]+ux*y+x*r*w;PC[v+1]=max(.01,p[1]+uy*y+Y*r*w);PC[v+2]=p[2]+uz*y+z*r*w}})}
  nouer({tour,queue,bout,noeud,ecarte=1,r=.030,rt=r}){
   const [a,b,c,e,f]=this.tubes;this.gainer(a,tour,rt);this.gainer(b,queue,r);this.gainer(c,bout,r);const boucle=s=>Array.from({length:17},(_,i)=>{const u=i/16,h=u*tau;return [noeud[0]+s*(.02+.105*ecarte*(1-cos(h))),noeud[1]+.085*ecarte*sin(h)-.035*(1-cos(h)),noeud[2]-.035-.03*sin(u*PI)]});this.gainer(e,boucle(1),r*.92*min(1,ecarte*4));this.gainer(f,boucle(-1),r*.92*min(1,ecarte*4))
   const fin=L9=>{const n=L9.length,p=L9[n-1],q=L9[n-3];return [p,[p[0]-q[0],p[1]-q[1]-.0,p[2]-q[2]]]};if(r>.004){this.pendre(this.glands[0],...fin(queue));this.pendre(this.glands[1],...fin(bout))}else for(const g of this.glands)this.pendre(g,[0,-3,0],[0,-1,0]);const A9=this.gc.attributes;A9.position.needsUpdate=A9.normal.needsUpdate=true}
  devant(x,y,e=.10){const P=this.P,C=this.C;let z=0;for(let r=1;r<this.R;r++)for(let c=C>>2;c<C*3>>2;c++){const i=(r*C+c)*3;if(abs(P[i]-x)<e&&abs(P[i+1]-y)<e&&P[i+2]<z)z=P[i+2]}return z}
  repos(){
   const {y}=this.corde,L9=[],P=this.P,C=this.C;for(let r=1;r<this.R;r++)for(let c=0;c<C;c++){const i=(r*C+c)*3;if(abs(P[i+1]-y)<.075)L9.push([P[i],P[i+2]])}
   const E=drap12.rayons(drap12.enveloppe(L9),.012,ANNEAU),tour=Array.from({length:ANNEAU+1},(_,i)=>{const h=tau*(i%ANNEAU)/ANNEAU,q=E[i%ANNEAU];return [q*sin(h),y+.012*sin(h*3)+.02*cos(h),-q*cos(h)]}),noeud=[0,y+.02,-E[0]-.03]
   const chute=(x0,bas,dx)=>Array.from({length:QUEUE+1},(_,i)=>{const u=i/QUEUE,Y=mix(noeud[1],bas,u),x=x0+dx*sin(u*PI*.5)+.02*sin(u*9);return [x,Y,min(noeud[2]*(1-u*.02),this.devant(x,Y)-.045)]}),lisse=L9=>{for(let k=0;k<4;k++)for(let i=1;i<L9.length-1;i++)L9[i][2]=(L9[i-1][2]+L9[i][2]*2+L9[i+1][2])/4;return L9}
   this.calme={tour,noeud,queue:lisse(chute(.045,max(1.02,y-1.75),.05)),bout:lisse(chute(-.045,y-.78,-.10))};this.nouer(this.calme)}
  jeter(){for(const q of [this.m,this.c]){q.removeFromParent();q.geometry.dispose()}}
 }
 L.Voile=Voile;L.matiere=matiere
 let fil=null,recu=null,garde12=0
 const seul=()=>{fil?.terminate?.();fil=false;if(L.spec&&!L.film)ici()}
 const ici=()=>{const id=L.file,o=L.spec;etaler(function*(){yield* drap12.tout(o,(k,r)=>{if(id===L.file)recu(k,r)})}(),'voile')}
 const calculer=spec=>{
  L.spec=spec;if(fil===null)try{fil=typeof Worker==='function'&&document.baseURI?new Worker('voile.js?v=77'):false;if(fil){fil.onerror=seul;fil.onmessage=e=>{const {id,k,r}=e.data;garde12=performance.now();if(id!==L.file)return;if(k==='rate')seul();else if(k!=='fini')recu(k,r);else{fil.terminate?.();fil=null}}}}catch{fil=false}
  if(!fil){ici();return}garde12=performance.now();const id=L.file;fil.postMessage({id,spec});later(()=>{if(id===L.file&&!L.voile)seul()},15e3)}
 const ici12=(X,Z)=>{const c=cos(U.h),s=sin(U.h),dx=X-U.x,dz=Z-U.z;return [c*dx-s*dz,s*dx+c*dz]},caisses12=()=>{const L=[{x:PULL.x,z:PULL.z,c:1,s:0,w:.32,d:.28,h:2.6}],met=(X,Z,w,d,h)=>{const [x,z]=ici12(X,Z);L.push({x,z,c:cos(U.h),s:-sin(U.h),w,d,h})};if(typeof galaStage==='object'){const {x,z}=galaStage;met(x,z,2.25,1.30,.53);met(x,z-1.55,.85,.30,.24);met(x+1.2,z-.57,.33,.25,1.40);for(const f of [-1,1])met(x+f*2.05,z-1.1,.06,.06,1.3)}return L}
 const ceinture={cheval:1.62,dormeur:.62,pensif:.86,genou:.84}
 L.pret=()=>L.etat==='pose'&&!!L.film||L.etat==='nu'
 L.couvrir=r=>{
  if(L.etat==='chute'||L.etat==='tas')L.oter();const G=(U.fin||U.pres).geometry,N=U.niveaux[r],dy=U.haut+.285*U.ech,I=G.index.array;L.file++;L.film=null;L.etat='attend';L.rang=r;U.voilee=true
  recu=(k,o)=>{if(k==='pose'){L.voile?.jeter();L.voile=new Voile(o);L.voile.poser(o.pos);L.voile.repos();U.g.add(L.voile.m,L.voile.c);L.etat='pose';u12.uBrise.value=1}else L.film=o}
  calculer({P:Float32Array.from(G.attributes.position.array),I:I.length>65535*3?Uint32Array.from(I):I.slice(),ech:U.ech,dy,socle:[U.W,U.D,.30,N],caisses:caisses12(),corde:dy+(ceinture[U.etat.pose]||.98)*U.ech})}
 L.oter=()=>{L.file++;L.spec=L.film=null;L.etat='nu';if(L.voile){L.voile.jeter();L.voile=null}if(U.voilee){U.voilee=false;U.nue?.()}}
 L.montrer=T=>{
  const V9=L.voile,F=L.film;if(!V9||!F)return;L.etat='chute';const t9=clamp(T,0,F.duree-1/F.ips)*F.ips,i=min(F.nb-2,floor(t9)),n=F.n*3;V9.poser(F.images,i*n,1/2048,F.images,(i+1)*n,t9-i,T>.36);u12.uBrise.value=max(0,1-T*4);if(T>.34&&U.voilee){U.voilee=false}
  filer(V9,F,T)}
 L.main=null
 const filer=(V9,F,T)=>{
  const C9=V9.calme,q=clamp((T-.06)/.55),u=q*q,h=[0,0,0];let k=0;for(const p of F.prise){const i=min(F.nb-1,Math.round(T*F.ips)),o=(i*F.n+p)*3;for(let c=0;c<3;c++)h[c]+=F.images[o+c]/2048;k++}for(let c=0;c<3;c++)h[c]/=k
  const y0=C9.noeud[1],bas=max(.05,y0-.5*7*max(0,T-.10)**2),tour=C9.tour.map(([x,y,z],i)=>{const r=hypot(x,z)||1,R9=r+(2.35-r)*u*(1-.15*sin(i)),a9=(i/ANNEAU-.5)*(1-.92*clamp((T-.12)/.7)),v=a9*tau+PI,Y=mix(y,bas+.03*sin(i*.7),clamp(T*6)),b9=mix(atan2(x,-z),v-PI+ (0),0);return T<.1?[x,y,z]:[R9*sin(b9)*1,Y,-R9*cos(b9)]}),file=clamp((T-.10)/.75)
  const main=L.main||[.2,.95,-4.6],noeud=T<.12?C9.noeud:[h[0],h[1]+.05,h[2]-.10],lache=F.libre+.1,mou=T<.12?mix(.25,.02,T/.12):T<lache?.03:clamp((T-lache)*2),bout=T<lache?main:[main[0],max(.04,main[1]-4.9*(T-lache)**2),main[2]+.5*min(1,T-lache)]
  const queue=Array.from({length:QUEUE+1},(_,i)=>{const e=i/QUEUE;return [mix(noeud[0],bout[0],e)+mou*.25*sin(e*PI*3),max(.03,mix(noeud[1],bout[1],e)-mou*1.6*4*e*(1-e)*min(1,noeud[1])),mix(noeud[2],bout[2],e)]}),petit=C9.bout.map(([x,y,z],i)=>{const e=i/QUEUE;return [noeud[0]-.05-.10*e,max(.03,noeud[1]-.55*e),noeud[2]-.03]})
  V9.nouer({tour,queue,bout:petit,noeud,ecarte:1-clamp((T-.02)/.16),r:T>F.libre+1?.030*clamp(1-(T-F.libre-1)*2):.030,rt:.030*(1-file)})}
 L.tendre=u=>{const V9=L.voile;if(!V9||L.etat!=='pose')return;const C9=V9.calme,m=L.main,n=C9.noeud,mou=.46*(1-u)**1.5+.03;V9.nouer({tour:C9.tour,bout:C9.bout,noeud:n,queue:Array.from({length:QUEUE+1},(_,i)=>{const e=i/QUEUE;return [mix(n[0]+.045,m[0],e),max(.04,mix(n[1],m[1],e)-mou*4*e*(1-e)),mix(n[2],m[2],e)]})})}
 L.tasser=()=>{if(!L.voile||!L.film){L.oter();return}L.montrer(L.film.duree);L.etat='tas';L.voile.c.visible=false;U.nue?.()}
 listeners.push(name=>{if(name!=='view'||L.etat!=='tas')return;if(!roam.active||roomNow||sheet?.shop?.id==='statue12'||hypot(here.x-U.x,here.z-U.z)>19)L.oter()})
 const {film:film12,poser:poser12}=apparat.outils,vif12=(a=1,b)=>b===undefined?rand()*a:a+(b-a)*rand(),TIRE=1.9,PULL={x:.25,z:-5.05},oeil12=new T.Vector3(),vers12=new T.Vector3(),w12=new T.Vector3()
 const GESTE=film12([0,{w:0}],[1.0,{a:[-.06,.70,-.52],b:[.13,.86,-.50],c:{tx:.10}}],[TIRE-.30,{a:[-.06,.72,-.60],b:[.13,.88,-.58],c:{rx:-.12,bas:.03}}],[TIRE+.12,{a:[-.02,.44,-.20],b:[.17,.60,-.12],c:{rx:.24,bas:.15,pz:.10},v:1}],[TIRE+.75,{a:[-.04,.46,-.24],b:[.15,.62,-.16]}],
  [TIRE+.95,{a:[-.08,.66,-.56],b:[.12,.80,-.54],c:{rx:-.04,bas:.08}}],[TIRE+1.2,{a:[-.02,.44,-.20],b:[.17,.60,-.12],c:{rx:.26,bas:.15},v:1}],[TIRE+2.0,{}],[TIRE+2.5,{a:[-.62,1.30,-.18],b:[.62,1.30,-.18],c:{rx:.10,bas:0,pz:0,tx:.26}}],[TIRE+3.4,{}],[TIRE+3.9,{w:0}])
 const PLANS={
  foule:{de:[7.2,4.7,-10.4],a:[4.4,3.3,-9.5],vise:[.1,1.5,-1.2],vers:[0,2.5,0],f:44,large:.75},
  mains:{de:[2.75,1.28,-5.75],a:[2.45,1.16,-5.35],vise:[.10,1.42,-4.35],vers:[.05,1.50,-4.05],f:43,large:.35},
  chute:{de:[3.1,.80,-7.9],a:[2.3,.98,-7.5],vise:[.05,2.55,0],vers:[.05,2.35,0],f:46,large:.62}}
 const FINALE=[[0,[1.15,2.02,-3.55],[.02,1.16,-1.2],50],[1.25,[2.75,1.98,-5.70],[0,2.72,0],50],[3.0,[2.30,1.95,-9.50],[.12,2.28,-1.4],45]],large12=.55
 L.plan=(T9)=>{const F=FINALE,n=F.length,t9=clamp(T9,0,F[n-1][0]);let i=0;while(i<n-2&&t9>F[i+1][0])i++;const A=F[i],B=F[i+1],d=B[0]-A[0],u=(t9-A[0])/d,h=[2*u**3-3*u*u+1,u**3-2*u*u+u,3*u*u-2*u**3,u**3-u*u],pente=(k,c,x)=>k===n-1?0:k?(F[k+1][c][x]-F[k-1][c][x])/(F[k+1][0]-F[k-1][0]):(F[1][c][x]-F[0][c][x])/F[1][0]*.7,en=(c,x)=>h[0]*A[c][x]+h[2]*B[c][x]+d*(h[1]*pente(i,c,x)+h[3]*pente(i+1,c,x));return {de:[en(1,0),en(1,1),en(1,2)],vise:[en(2,0),en(2,1),en(2,2)],f:mix(A[3],B[3],u*u*(3-2*u)),large:large12}}
 L.plans=PLANS
 const lisse12=x=>{x=clamp(x);return x*x*(3-2*x)},arrive12=x=>1-(1-clamp(x))**3
 const viser=(P,u,visage)=>{
  const l=clamp(1.25-camera.aspect,0,.85),k=1+P.large*l,e=gentle?1:u;oeil12.fromArray(P.de);vers12.fromArray(P.vise);if(P.a){oeil12.lerp(w12.fromArray(P.a),e);vers12.lerp(w12.fromArray(P.vers),e)}oeil12.sub(vers12).multiplyScalar(k).add(vers12);oeil12.y=max(.42,oeil12.y)
  U.g.localToWorld(oeil12);U.g.localToWorld(vers12);L.cadre={f:P.f+4*l}}
 const cadrer=()=>{camera.position.copy(oeil12);camera.lookAt(vers12);camera.updateMatrixWorld()}
 const place12=(x,z)=>{const p=U.g.localToWorld(w12.set(x,0,z));return toTown(p.x,p.z)},libre12=p=>{const k=caseDe(p.x,p.z);return k>=0&&!!plan.libre[k]}
 const assembler=()=>{
  const f9=typeof doors==='object'&&doors.find(d=>d.id==='foire12'),F=f9&&(()=>{const w=toWorld(f9.x-sin(f9.facing)*1.55,f9.z-cos(f9.facing)*1.55),q=U.g.worldToLocal(w12.set(w.x,0,w.z));return [q.x,q.z]})(),cache=(x,z)=>{if(!F)return false;const u=clamp((F[0]*x+F[1]*z)/(x*x+z*z));return hypot(F[0]-x*u,F[1]-z*u)<1.25}
  const P=[];for(const [R9,pas] of [[5.9,.155],[7.1,.135],[8.3,.118]])for(let h=-2.2;h<=2.2;h+=pas){const H=h+(R9>6&&R9<8?pas/2:0);if(R9>8?H<-.50||H>-.04:H>-.24&&H<.62)continue;const x=R9*sin(H),z=-R9*cos(H),p=place12(x,z);if(libre12(p)&&!cache(x,z))P.push({x,z,H,R9,p})}
  const L9=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.jeu12&&!n.dedans&&!n.vie?.forge&&!n.fixe&&!(n.haut>.1)).sort((p,q)=>hypot(p.x-U.x,p.z-U.z)-hypot(q.x-U.x,q.z-U.z)).slice(0,14)
  P.sort((p,q)=>abs(p.H)+(p.R9>6?.35:0)-abs(q.H)-(q.R9>6?.35:0));const prises=[];for(const q of P){if(prises.length>=L9.length)break;if(prises.every(o=>hypot(o.x-q.x,o.z-q.z)>.92))prises.push(q)}
  L.foule=[];prises.forEach((q,i)=>{const n=L9[i];if(!n)return;if(n.cause&&typeof finit==='function')finit(n.cause);let d=null;for(const [r,a9] of [[2.4,0],[2.0,.22],[2.0,-.22],[1.4,0],[1.2,.2],[1.2,-.2]]){const p=place12((q.R9+r)*sin(q.H+a9),-(q.R9+r)*cos(q.H+a9));if(libre12(p)){d=p;break}}
   d??=q.p;n.x=d.x;n.z=d.z;n.vx=n.vz=n.reel=n.bute=0;n.h=atan2(n.x-U.x,n.z-U.z);n.foule12={x:q.p.x,z:q.p.z,H:q.H,lx:q.x,lz:q.z,dort:vif12(.35),geste:'attend12',la:false};L.foule.push(n)})}
 const gestes12=k=>{for(const n of L.foule||[])if(n.foule12)n.foule12.geste=typeof k==='function'?k(n):k}
 {const v0=vieDuJour;vieDuJour=function(n,d){const j=n.foule12;if(!j)return v0(n,d);if(j.dort>0)j.dort-=d;else if(!j.la){if(marche(n,j.x,j.z,2.7,d,.22)||n.bute>.5)j.la=true;else return true}
  n.vx=n.vz=0;n.reel=0;n.bute=0;if(n.action!==j.geste){n.action=j.geste;n.T0=n.T}tourneVers(n,atan2(n.x-U.x,n.z-U.z),d,6);return true}}
 Object.assign(metiers,{
  attend12(Q,n,T9){Q.trx=.10+.03*sin(T9*1.7+(n.graine||0));Q.try=.12*sin(T9*.9+(n.graine||0)*3);Q.sourcil=.35;Q.bouche=.04},
  souffle12(Q,n,T9){Q.trx=.16;Q.sourcil=.75;Q.bouche=.16;Q.urx=.02},
  leve12(Q,n,T9){const u=ease(clamp(T9/.45)),k=floor((n.graine||0)*7)%3;Q.trx=.34*u;Q.sourcil=.9;Q.bouche=.16+.34*u*(.8+.2*sin(T9*3+(n.graine||0)));Q.urx=.05*u;if(k===0){mainD(Q,.10,mix(.8,1.18,u),-.27);mainG(Q,-.10,mix(.8,1.18,u),-.27);coudes(Q,.9,-.3,.2)}else if(k===1){mainD(Q,mix(.2,.30,u),mix(.8,1.62,u),mix(-.2,-.38,u));Q.brz=-.03*u}}})
 const petales=(n,haut=6.4)=>{const g=apparat.outils.grains;for(let i=0;i<n;i++){const h=rand()*tau,r=vif12(.3,4.6),p=U.g.localToWorld(w12.set(r*sin(h),haut+vif12(-.4,1.2),-1.2-r*abs(cos(h))*.9));g.jette(2,p.x,p.y,p.z,vif12(.1,.4),-vif12(1.0,1.7),vif12(-1.4,1.4),vif12(.055,.095),vif12(3.2,4.6),[0xd63a3a,0xf4c542,0xfff2d8,0xe9677c][i%4],{angle:rand()*tau,plus:1.8,dans:rand()*.9})}}
 const paillettes=n=>{const g=apparat.outils.grains;for(let i=0;i<n;i++){const h=rand()*tau,p=U.g.localToWorld(w12.set(vif12(.3,1.2)*sin(h),U.haut+vif12(.4,3.2),vif12(.3,1.2)*cos(h)));g.jette(6,p.x,p.y,p.z,0,vif12(.1,.5),0,vif12(.03,.06),vif12(1.4,2.6),0xffd27a,{dans:rand()*.8})}}
 const scene12=oui=>{if(typeof document==='object')document.body?.classList?.toggle('scene',oui);for(const o of a.shadow.children)if(o.geometry?.type==='RingGeometry')o.visible=!oui}
 L.commencer=r=>{
  if(!L.film||!L.voile)return false;const F=L.film,allure=max(1,F.libre/2.35),libre=TIRE+F.libre/allure,CHUTE=TIRE-.12,VISAGES=libre+.62,FIN=VISAGES+1.05,TOUT=FIN+3.35,air=[[0,523],[.2,659],[.4,784],[.72,784],[.9,880],[1.2,1046]],but9=goal,S={t:0,note:0,fait:new Set()};L.S=S
  const une=(k,x,f)=>{if(S.t>=x&&!S.fait.has(k)){S.fait.add(k);f()}},leve=E12=>{const u=effigie12.u?.uLeve12?.value;if(u)u.set(...E12)}
  const rendre=()=>{for(const n of L.foule||[]){delete n.foule12;n.pense=0}L.foule=null}
  const fin=()=>{if(L.S!==S)return;L.S=null;scene12(false);leve([99,0]);a.root.visible=true;a.pose=a.point=null;a.mise9=null;L.main=null;if(L.voile)L.tasser();U.voilee=false;if(pastime?.kind==='levee12')pastime=null;gestes12('bravo12');later(rendre,2200);L.retour={t:0,p:camera.position.clone(),q:camera.quaternion.clone(),f:camera.fov};goal??=but9;hudKey=''
   a.cheerful=1.4;say(['','La ville dresse ta statue : c\u2019est bien toi','Du bronze. Il est encore tiède','De l\u2019or ! On te voit depuis le large'][r],4)}
  hush();closeSheet();clearInput();goal=null;{const p=place12(PULL.x,PULL.z),w=toWorld(p.x,p.z);Object.assign(a,{x:w.x,z:w.z,prevX:w.x,prevZ:w.z,h:gateAngle+U.h+PI,v:0});a.floor=ground(p.x,p.z);here=p;for(const l of a.legs){l.px=null;l.swing=null}}
  yaw=a.h;pitch=.16;assembler();scene12(true);leve([-1,1]);if(typeof rumeur==='object')rumeur.taire?.(.3)
  pastime={kind:'levee12',label:'',oeil:()=>true,key(){if(S.t>.5)fin()},end:fin,step(d){
   S.t+=d;const T9=S.t;apparat.outils.grains.vit(d);poser12(a,GESTE,T9)
   for(let i=0;i<9;i++)une('m'+i,.05+i*.16,()=>foley(vif12(320,620),vif12(240,420),.10,.045))
   une('chut',TIRE-.55,()=>gestes12('souffle12'));une('prise',TIRE-.42,()=>{foley(900,420,.10,.10)});une('tend',TIRE-.10,()=>{foley(260,520,.16,.16);tone(98,130,.18,'triangle',.05)})
   une('tire',TIRE,()=>{foley(520,1500,.20,.34);foley(180,70,.22,.26)});une('glisse',TIRE+.55/allure,()=>{foley(1700,360,1.25,.26);foley(420,160,1.5,.20);for(const b of voliere)if(b.etat!=='vol'&&hypot(b.x-U.x,b.z-U.z)<13)decolle(b,b.x-U.x,b.z-U.z,1.1)})
   une('oh',TIRE+.75/allure,()=>{gestes12('leve12');cheer(.18)});une('lourd',libre-.05,()=>{foley(150,48,.42,.42);tone(64,38,.30,'sine',.22)})
   une('air',libre-.12,()=>{if(typeof rumeur==='object')rumeur.passage?.('victoire',{debut:12,mesures:4,niveau:.62,montee:.08,descente:2.6})});while(S.note<air.length&&T9>libre-.10+air[S.note][0]){const f=air[S.note++][1];tone(f,f,.19,'triangle',.085);tone(f*.5,f*.5,.19,'sawtooth',.020)}
   une('or',libre+.10,()=>paillettes(26));une('petales',libre+.25,()=>petales(110));une('hourra',VISAGES-.05,()=>{cheer(1);if(typeof rumeur==='object')rumeur.jouer?.('hourra',{gain:.6,plat:true});gestes12(n=>floor((n.graine||0)*11)%3?'bravo12':'leve12')});une('encore',FIN+.1,()=>{petales(60,5.4);for(const n of L.foule||[])if(rand()<.6)n.wave=1.4+rand()})
   if(T9>TOUT)fin()}}
  const F9=L.foule.map(n=>n.foule12),serre=F9.map(q=>F9.filter(o=>hypot(o.lx-q.lx,o.lz-q.lz)<1.9).length+.8*clamp(-q.lx*-.45-q.lz*-.2,-1,1)),q9=F9[serre.indexOf(max(...serre))];if(q9){const V9=F9.filter(o=>hypot(o.lx-q9.lx,o.lz-q9.lz)<1.9),gx=V9.reduce((s,o)=>s+o.lx,0)/V9.length,gz=V9.reduce((s,o)=>s+o.lz,0)/V9.length,D9=hypot(gx,gz),ux=-gx/D9,uz=-gz/D9,e=(h,r9,y)=>{const c=cos(h),s=sin(h);return [gx+(ux*c-uz*s)*r9,y,gz+(ux*s+uz*c)*r9]}
   const autour=solids.map(s=>{const [x,z]=ici12(s.x,s.z);return {x,z,r:s.r||hypot(s.w,s.d)*.8,haut:s.tall?3:1}}).filter(s=>hypot(s.x-gx,s.z-gz)<7&&hypot(s.x,s.z)>.5);let mieux=1e9,ou=0
   for(let i=-6;i<=6;i++){const h=i*.15,[x,,z]=e(h,3.05,0),dx=(gx-x)/3.05,dz=(gz-z)/3.05;let n=abs(h)*.8+(hypot(x,z)<2.5?6:0)+(libre12(place12(x,z))?0:.5);for(const s of autour){const l=(s.x-x)*dx+(s.z-z)*dz,q=abs((s.x-x)*dz-(s.z-z)*dx);if(l>-s.r&&l<2.6&&q<s.r+.12+max(0,l)*.75)n+=s.haut}if(n<mieux){mieux=n;ou=h}}
   S.visages={de:e(ou+.13,3.25,1.10),a:e(ou-.05,2.80,1.14),vise:[gx,1.36,gz],vers:[gx,1.44,gz],f:40,large:.55};L.visages=[ou,mieux]}
  S.temps={CHUTE,VISAGES,FIN,TOUT,libre,allure};return true}
 const main12=()=>{const p=[0,0,0];for(const o of a.hands||[]){o.hand.getWorldPosition(w12);U.g.worldToLocal(w12);p[0]+=w12.x/2;p[1]+=w12.y/2;p[2]+=w12.z/2}return p}
 const image=()=>{
  const S=L.S;if(!S||!S.temps)return;const {CHUTE,VISAGES,FIN,libre,allure}=S.temps,T9=S.t,c=(T9-TIRE)*allure;if(a.hands?.length&&T9<libre+.4)L.main=main12()
  if(c<0){if(T9>.95&&L.main)L.tendre(lisse12((T9-1.0)/(TIRE-.12-1.0)))}else L.montrer(c)
  const lum=effigie12.u?.uLeve12?.value;if(lum){const u=(T9-libre+.45)/1.25;lum.set(mix(-.4,U.taille/U.ech+.5,u<0?0:u>1?1:u*u*(1.6-.6*u)),1-lisse12((u-1)/.5))}
  if(T9<1.12)viser(PLANS.foule,lisse12(T9/1.5)*.9+.1*T9/1.5);else if(T9<CHUTE+.16)viser(PLANS.mains,lisse12((T9-1.12)/.9));else if(T9<VISAGES||!S.visages&&T9<FIN)viser(PLANS.chute,lisse12((T9-CHUTE)/(VISAGES-CHUTE)));else if(T9<FIN)viser(S.visages,(T9-VISAGES)/(FIN-VISAGES));else viser(L.plan(gentle?3:T9-FIN),0)
  cadrer()}
 listeners.push(name=>{
  if(name==='draw'){if(L.S)image();return}if(name!=='view')return
  if(L.S){cadrer();if(L.cadre&&camera.fov!==L.cadre.f){camera.fov=L.cadre.f;camera.updateProjectionMatrix()}return}
  const B=L.retour;if(!B)return;const n=typeof performance==='object'?performance.now()/1000:0;B.n??=n;B.t+=clamp(n-B.n,0,.05);B.n=n;const u=lisse12(B.t/.8);if(u>=1||!roam.active||roomNow||sheet||speech?.shot){L.retour=null;return}
  camera.position.lerp(B.p,1-u);camera.quaternion.slerp(B.q,1-u);camera.fov=mix(B.f,49,u);camera.updateProjectionMatrix();camera.updateMatrixWorld()})
 if(typeof document==='object'&&typeof document.addEventListener==='function')document.addEventListener('pointerdown',e=>{if(!L.S||pastime?.kind!=='levee12'||L.S.t<.5)return;e.preventDefault?.();e.stopImmediatePropagation?.();pastime.key('act')},{capture:true})
 const p12=new T.Vector3(),q12=new T.Vector3(),poudres=[[.93,.87,.77],[.78,.60,.40],[1,.82,.46]]
 L.eclats=(n=1)=>{
  if(R.software||typeof fumees!=='object'||!fumees.eclats||!U.g)return;const teinte=poudres[(U.bati||1)-1],sol=U.g.getWorldPosition(p12).y
  for(let i=0;i<n;i++){const h=(n>1?i/n+rand()*.06:rand())*tau,e=.40+.28*rand(),y=U.haut+.45+rand()*max(.6,U.taille-U.haut-1.1),c=U.g.localToWorld(q12.set(0,y,0)),p=U.g.localToWorld(p12.set(e*sin(h),y,e*cos(h))),sens=atan2(c.x-p.x,c.z-p.z)
   fumees.eclats(p.x,p.y,p.z,sens,{n:n>1?3:4,v:1.4,taille:.05,teinte,ouvert:2.2,sol:p.y-sol});fumees.poussiere(p.x,p.y-.1,p.z,{n:2,h:sens,ouvert:1.6,v:n>1?1.1:.5,taille:n>1?.62:.34,force:n>1?.62:.40,vie:n>1?1.5:.9,haut:.45,rayon:0,teinte,sol:p.y-sol})}}
 if(typeof figurer12==='function'&&!R.software)figurer12(()=>{const h=new T.Group(),g=new T.PlaneGeometry(.01,.01),n=g.attributes.position.count;for(const [k,s] of [['fil',4],['creux',1],['aune',1]])g.setAttribute(k,new T.Float32BufferAttribute(new Array(n*s).fill(.5),s));const m=new T.Mesh(g,matiere());m.castShadow=m.receiveShadow=true;h.add(m);return h})
}
//@@ brodoir.js
'use strict'
const brodoir12={i:0,D:null,outil:'aiguille',fil:0,gros:1,miroir:true,page:'figures',genre:'betes',choix:-1,pile:[],suite:[],vue:'cape',Q:600}
{
 const M=brodoir12,A=armorial12,B=brodeur12,N=B.N,{floor,round}=Math,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 M.fils=[[0xf2b83c,'Fil d\u2019or'],[0xffdf8c,'Or pâle'],[0xe9edf4,'Fil d\u2019argent'],[0x9fb2cc,'Étain'],[0xc9743a,'Cuivre'],[0xe6a07c,'Or rose'],[0xfffaf0,'Blanc de lait'],[0xf3e2bd,'Ivoire'],[0xd9b27c,'Sable'],[0xa8743c,'Noisette'],[0x7a4a2a,'Écorce'],[0x4a2c1c,'Terre'],[0x201a26,'Noir d\u2019encre'],[0x6a7488,'Ardoise'],
  [0xf0b8b0,'Rose thé'],[0xf08a94,'Églantine'],[0xd83a4a,'Garance'],[0xb82a2a,'Carmin'],[0x7a1626,'Bordeaux'],[0xf27a4a,'Corail'],[0xe8742a,'Orange'],[0xf6a42e,'Safran'],[0xffd45a,'Jonquille'],[0xc8d64a,'Tilleul'],[0x7ab84a,'Pousse tendre'],[0x2f8a4e,'Vert des prés'],[0x1f5a3a,'Sapin'],[0x3fb8a8,'Turquoise'],
  [0x8fd4ec,'Ciel d\u2019avril'],[0x2f70d2,'Azur'],[0x1f3f9a,'Bleu roi'],[0x141c44,'Bleu de nuit'],[0xc4a8e6,'Lavande'],[0x8a4fc4,'Violette'],[0x6a2a86,'Pourpre'],[0xd85ab0,'Fuchsia']]
 const nomFil=c=>M.fils.find(f=>f[0]===c)?.[1]||'Fil teint',hexa=c=>'#'+(c>>>0).toString(16).padStart(6,'0'),copie=o=>JSON.parse(JSON.stringify(o))
 const ecart=(a,b)=>{const r=(a>>16&255)-(b>>16&255),v=(a>>8&255)-(b>>8&255),c=(a&255)-(b&255),m=((a>>16&255)+(b>>16&255))/512;return sqrt((2+m)*r*r+4*v*v+(3-m)*c*c)}
 M.ecart=ecart
 const neuf=()=>B.propre({}),peau=()=>typeof livery==='function'?livery().main:0x1742bc
 M.ouvrir=i=>{M.i=i;M.D=A.tiroirs[i]?B.propre(copie(A.tiroirs[i])):neuf();M.pile=[];M.suite=[];M.choix=-1}
 const retenir=()=>{M.pile.push(JSON.stringify(M.D));if(M.pile.length>60)M.pile.shift();M.suite=[]}
 let attente=0;const coudre=()=>{if(M.tient&&attente){clearTimeout(attente);attente=setTimeout(coudre,160);return}clearTimeout(attente);attente=0;const avant=book.worn,k=A.mettre(M.i,M.D);if(k&&book.worn!==k&&(A.sien(avant)<0||M.prendre)){book.worn=k;keep.set('blasons',book)}M.prendre=false;fillWardrobe();if(M.vue==='ecu'&&!armorie())dress(a,{...myLook(),ecu:'ecu'});else redress();A.balayer()}
 M.garder=(vite=false)=>{if(typeof setTimeout!=='function'||vite){coudre();return}clearTimeout(attente);attente=setTimeout(coudre,220)}
 M.finir=()=>{if(attente){M.tient=null;coudre()}}
 const armorie=()=>['ecu','targe'].includes(purse.worn.ecu)
 const revenir=(de,vers)=>{const q=de.pop();if(!q)return;vers.push(JSON.stringify(M.D));M.D=B.propre(JSON.parse(q));if(M.choix>=M.D.figs.length)M.choix=-1;M.garder();foley(700,500,.05,.06);tout();accorder()}
 const caseEn=(x,y)=>[floor((x+1)*N/2),floor((y+1)*N/2)],lire=(i,j)=>i<0||j<0||i>=N||j>=N?'':M.D.cases[j*N+i]
 M.poser=(L,v)=>{const Q=[...M.D.cases];let n=0;for(const [i,j] of L)if(i>=0&&j>=0&&i<N&&j<N&&Q[j*N+i]!==v){Q[j*N+i]=v;n++}if(n)M.D.cases=Q.join('');return n}
 const pointe=(i,j)=>{const g=M.gros,L=[];for(let y=0;y<g;y++)for(let x=0;x<g;x++){const p=i+x-(g>>1),q=j+y-(g>>1);if(g===3&&(x!==1&&y!==1))continue;L.push([p,q]);if(M.miroir)L.push([N-1-p,q])}return L}
 const ligne=(a9,b9)=>{const n=max(abs(b9[0]-a9[0]),abs(b9[1]-a9[1])),L=[];for(let k=0;k<=n;k++){const f=n?k/n:0;L.push([round(mix(a9[0],b9[0],f)),round(mix(a9[1],b9[1],f))])}return L}
 M.sous=(x,y)=>{const V=B.vue(1,1,x-.001,y-.001,.002,.002),K=B.tracer(M.D,V);return K.G[K.I[0]]||null}
 M.remplir=(x,y)=>{
  const g=M.sous(x,y),D=M.D,c=M.fil,[i,j]=caseEn(x,y);if(g?.n===2){D.figs[g.f].c[g.t-1]=c;if(M.miroir)for(const f of D.figs){const o=D.figs[g.f];if(f!==o&&f.k===o.k&&f.m!==o.m&&abs(f.x+o.x)<.02&&abs(f.y-o.y)<.02)f.c[g.t-1]=c}return true}
  if(g?.n===1){if(g.m===3)D.champ.bord=c;else{const K=B.champs[D.champ.p],q=K.n>1?K.f(x,y):0;D.champ.c[q]=c}return true}
  const de=lire(i,j);if(de==='')return false;const vus=new Set([j*N+i]),file=[[i,j]];let ouvert=false;while(file.length){const [p,q]=file.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=p+dx,v=q+dy;if(u<0||v<0||u>=N||v>=N){ouvert=true;continue}const k=v*N+u;if(!vus.has(k)&&D.cases[k]===de){vus.add(k);file.push([u,v])}}}
  if(de==='.'&&ouvert)return null;const L=[...vus].map(k=>[k%N,floor(k/N)]);return M.poser(M.miroir?[...L,...L.map(([p,q])=>[N-1-p,q])].filter(([p,q])=>lire(p,q)===de):L,String(c))>0}
 M.decaler=(dx,dy)=>{const Q=M.D.cases;let s='';for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=i-dx,q=j-dy;s+=p<0||q<0||p>=N||q>=N?'.':Q[q*N+p]}M.D.cases=s}
 M.etirer=k=>{const Q=M.D.cases,m=(N-1)/2;let s='';for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=round((i-m)/k+m),q=round((j-m)/k+m);s+=p<0||q<0||p>=N||q>=N?'.':Q[q*N+p]}M.D.cases=s}
 const servis=()=>{const u=new Set(M.D.cases.match(/[0-7]/g)?.map(Number));for(const f of M.D.figs)for(const {c} of B.pieces(f.k))u.add(f.c[c-1]);if(M.D.champ.p!=='sans'){for(let i=0;i<B.champs[M.D.champ.p].n;i++)u.add(M.D.champ.c[i]);if(M.D.champ.bord!==null)u.add(M.D.champ.bord)}if(M.D.cerne!==null)u.add(M.D.cerne);return u}
 M.placer=k=>{
  const f=B.figures[k];if(!f)return false;if(M.D.figs.length>=B.max){dire('Huit figures au plus. Retires-en une d\u2019abord.');return false}
  retenir();const c=[0,1,2].map(i=>{const t9=f.teintes[i];let b=0;for(let q=1;q<8;q++)if(ecart(M.D.fils[q],t9)<ecart(M.D.fils[b],t9))b=q;if(ecart(M.D.fils[b],t9)>90){const u=servis(),libre=[7,6,5,4,3,2,1,0].find(q=>!u.has(q)&&!prises.has(q));if(libre!==undefined){M.D.fils[libre]=t9;b=libre}}prises.add(b);return b});prises.clear()
  const seul=!M.D.figs.length,champ=M.D.champ.p!=='sans';M.D.figs.push({k,x:seul?0:.06*(M.D.figs.length%3-1),y:champ?-.06:0,s:seul?champ?.74:1:.55,r:0,m:0,c});M.choix=M.D.figs.length-1;M.outil='main';return true}
 const prises=new Set()
 M.changer=(cle,v)=>{const f=M.D.figs[M.choix];if(!f)return;retenir();if(cle==='s')f.s=clamp(f.s*v,.15,2.2);else if(cle==='r')f.r=((f.r+v)%360+360)%360;else if(cle==='m')f.m=f.m?0:1;else if(cle==='ote'){M.D.figs.splice(M.choix,1);M.choix=-1}else if(cle==='rang'){const j=clamp(M.choix+v,0,M.D.figs.length-1);M.D.figs.splice(M.choix,1);M.D.figs.splice(j,0,f);M.choix=j}
  else if(cle==='double'){if(M.D.figs.length>=B.max){M.pile.pop();dire('Huit figures au plus.');return}M.D.figs.push({...copie(f),x:-f.x||.5,m:f.m?0:1,r:(360-f.r)%360});if(!f.x)f.x=-.5;M.choix=M.D.figs.length-1}M.garder();tout();accorder()}
 const petites=new Map(),aPeindre=[]
 M.vignette=(D,t9=96,fond=null,marge=1.12)=>{const cle=JSON.stringify([D,t9,fond,marge]),c=make('canvas','brode12a'),I=petites.get(cle);c.width=c.height=t9;if(I)c.getContext('2d').putImageData(I,0,0);else aPeindre.push({c,cle,D,t9,fond,marge});return c}
 const visible=c=>{if(!c.isConnected)return false;const r=c.getBoundingClientRect(),b=c.closest('.defile12a,#sheetBody')?.getBoundingClientRect();return r.width>0&&(!b||r.bottom>b.top-90&&r.top<b.bottom+140)}
 const peindrePetite=({c,cle,D,t9,fond,marge})=>{let I=petites.get(cle);if(!I){if(petites.size>320)petites.delete(petites.keys().next().value);I=new ImageData(B.eclairer(B.fini(B.coudre(B.propre(D),B.vue(t9,t9,-marge,-marge,2*marge,2*marge),{drap:fond??peau(),gros:1.5})),{fond}),t9,t9);petites.set(cle,I)}c.getContext('2d').putImageData(I,0,0)}
 M.avancer=()=>{if(!aPeindre.length)return;for(let k=aPeindre.length;k--;)if(!aPeindre[k].c.isConnected)aPeindre.splice(k,1);const de=performance.now();do{const i=aPeindre.findIndex(o=>visible(o.c));if(i<0)return;peindrePetite(aPeindre.splice(i,1)[0])}while(performance.now()-de<7)}
 M.peindreTout=()=>{while(aPeindre.length)peindrePetite(aPeindre.shift())}
 listeners.push(name=>{if(name==='draw'&&dom&&!R.software)M.avancer()})
 const MA=1.10,ici={};let toile=null,fondT=null,ouvrage=null,sale=null,lent=0
 const enPx=v=>(v+MA)/(2*MA)*M.Q
 const tendre=()=>{const Q=M.Q,c=fondT??=make('canvas');c.width=c.height=Q;const g=c.getContext('2d'),m=peau(),clair=luisance9(m)>.55;g.fillStyle=hexa(m);g.fillRect(0,0,Q,Q)
  g.globalAlpha=.10;for(let i=0;i<Q;i+=3){g.fillStyle=i%2?'#fff':'#000';g.fillRect(i,0,1,Q);g.fillRect(0,i,Q,1)}g.globalAlpha=1;const l=g.createRadialGradient(Q*.36,Q*.28,Q*.05,Q*.5,Q*.5,Q*.78);l.addColorStop(0,'#ffffff30');l.addColorStop(.5,'#ffffff00');l.addColorStop(1,'#00000066');g.fillStyle=l;g.fillRect(0,0,Q,Q)
  g.strokeStyle=clair?'#3a20103a':'#ffffff2c';g.lineWidth=1;g.beginPath();for(let i=0;i<=N;i++){const p=round(enPx(i*2/N-1))+.5;g.moveTo(p,enPx(-1));g.lineTo(p,enPx(1));g.moveTo(enPx(-1),p);g.lineTo(enPx(1),p)}g.stroke()
  g.strokeStyle=clair?'#3a201066':'#ffffff55';g.lineWidth=1.5;g.setLineDash([9,7]);g.beginPath();g.moveTo(Q/2,enPx(-1));g.lineTo(Q/2,enPx(1));g.moveTo(enPx(-1),Q/2);g.lineTo(enPx(1),Q/2);g.stroke();g.setLineDash([])}
 function recoudre(x0,y0,x1,y1,brouillon=false){
  const Q=M.Q,m=brouillon?0:ceil9(.18/(2*MA)*Q),a9=brouillon?0:max(0,floor(enPx(x0))-m),b9=brouillon?0:max(0,floor(enPx(y0))-m),c9=brouillon?Q:min(Q,ceil9(enPx(x1))+m),d9=brouillon?Q:min(Q,ceil9(enPx(y1))+m),k=brouillon?2:1,W=(c9-a9)/k|0,H=(d9-b9)/k|0;if(W<2||H<2)return
  const V=B.vue(W,H,-MA+a9/Q*2*MA,-MA+b9/Q*2*MA,(c9-a9)/Q*2*MA,(d9-b9)/Q*2*MA),e=B.eclairer(B.fini(B.coudre(M.D,V,{drap:peau()}))),o=ouvrage??=make('canvas');if(o.width!==Q)o.width=o.height=Q;const g=o.getContext('2d'),I=new ImageData(e,W,H)
  if(brouillon){const p=ici.petit??=make('canvas');p.width=W;p.height=H;p.getContext('2d').putImageData(I,0,0);g.clearRect(0,0,Q,Q);g.drawImage(p,0,0,Q,Q);return}
  const u=a9?m*.35|0:0,v=b9?m*.35|0:0,p=c9<Q?m*.35|0:0,q=d9<Q?m*.35|0:0;g.clearRect(a9+u,b9+v,W-u-p,H-v-q);g.putImageData(I,a9,b9,u,v,W-u-p,H-v-q)}
 const ceil9=Math.ceil
 const cadreDe=f=>{const h=f.r*PI/180,c=abs(cos(h)),s=abs(sin(h)),l=f.s*.93*(c+s);return [f.x-l,f.y-l,f.x+l,f.y+l]}
 function montrer(){
  if(!toile)return;const g=toile.getContext('2d'),Q=M.Q;if(!fondT)tendre();g.drawImage(fondT,0,0);if(ouvrage)g.drawImage(ouvrage,0,0)
  if(B.vide(M.D)&&!M.tient){g.fillStyle=luisance9(peau())>.55?'#3a2010':'#ffeec2';g.font='400 '+round(Q*.044)+'px Germania,sans-serif';g.textAlign='center';g.globalAlpha=.86;g.fillText('Dessine du bout du doigt,',Q/2,Q*.46);g.fillText('ou pose une figure.',Q/2,Q*.53);g.globalAlpha=1}
  if(M.miroir&&(M.outil==='aiguille'||M.outil==='ciseaux')){g.strokeStyle='#ffd675';g.lineWidth=2.5;g.setLineDash([10,8]);g.beginPath();g.moveTo(Q/2,enPx(-1.04));g.lineTo(Q/2,enPx(1.04));g.stroke();g.setLineDash([])}
  const f=M.outil==='main'?M.D.figs[M.choix]:null;if(f){const l=f.s*.95/(2*MA)*Q;g.save();g.translate(enPx(f.x),enPx(f.y));g.rotate(f.r*PI/180);for(const [c,w] of [['#1a0a06',5],['#ffe39a',2.5]]){g.strokeStyle=c;g.lineWidth=w;g.setLineDash([12,8]);g.strokeRect(-l,-l,2*l,2*l)}g.setLineDash([]);for(const [x,y] of [[l,-l],[l,l]]){g.beginPath();g.arc(x,y,Q*.026,0,tau);g.fillStyle='#1a0a06';g.fill();g.beginPath();g.arc(x,y,Q*.020,0,tau);g.fillStyle='#ffd675';g.fill()}
   g.strokeStyle='#4a2008';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.arc(l,-l,Q*.010,-2.3,1.9);g.stroke();g.beginPath();g.moveTo(l-Q*.009,l-Q*.009);g.lineTo(l+Q*.009,l+Q*.009);g.moveTo(l+Q*.009,l);g.lineTo(l+Q*.009,l+Q*.009);g.lineTo(l,l+Q*.009);g.stroke();g.restore()}
  if(M.vise&&M.tient?.outil!=='main'){const q=2/N/(2*MA)*Q;g.lineWidth=2;for(const [i,j] of pointe(...M.vise)){if(i<0||j<0||i>=N||j>=N)continue;g.strokeStyle='#fff7d8';g.strokeRect(enPx(i*2/N-1)+1,enPx(j*2/N-1)+1,q-2,q-2)}}}
 const tout=(brouillon=false)=>{if(!toile)return;recoudre(-MA,-MA,MA,MA,brouillon);montrer()}
 M.tout=tout
 const plus=(i,j)=>{const x=i*2/N-1,y=j*2/N-1,w=2/N;sale=sale?[min(sale[0],x),min(sale[1],y),max(sale[2],x+w),max(sale[3],y+w)]:[x,y,x+w,y+w]}
 let prevu=0;const bientot=()=>{if(prevu)return;prevu=requestAnimationFrame(()=>{prevu=0;if(sale==='tout'){sale=null;tout(true);return}if(sale){recoudre(sale[0]-.09,sale[1]-.09,sale[2]+.09,sale[3]+.09);sale=null}montrer()})}
 const doigts=new Map(),lieu=e=>{const r=toile.getBoundingClientRect();return [((e.clientX-r.left)/r.width*2-1)*MA,((e.clientY-r.top)/r.height*2-1)*MA]}
 function bas(e){
  if(e.button>0)return;e.preventDefault();e.stopPropagation();toile.setPointerCapture?.(e.pointerId);const p=lieu(e);doigts.set(e.pointerId,p)
  if(doigts.size===2&&M.D.figs[M.choix]&&M.outil==='main'){const [u,v]=[...doigts.values()],f=M.D.figs[M.choix];M.tient={outil:'main',genre:'pince',f,d:hypot(u[0]-v[0],u[1]-v[1])||.1,h:atan2(v[1]-u[1],v[0]-u[0]),x:(u[0]+v[0])/2,y:(u[1]+v[1])/2,s0:f.s,r0:f.r,x0:f.x,y0:f.y,bouge:true};return}
  if(M.tient)return;const [x,y]=p,ij=caseEn(x,y)
  if(M.outil==='remplir'){retenir();const r=M.remplir(x,y);if(!r){M.pile.pop();dire(r===null?'Ferme d\u2019abord le contour, ou choisis un fond.':'Rien à recoudre ici.');foley(300,220,.06,.07);return}piquer();M.garder();tout();accorder();return}
  if(M.outil==='main'){
   const s=M.D.figs[M.choix];if(s){const h=s.r*PI/180,l=s.s*.95,c=cos(h),n=sin(h),coin=(u,v)=>hypot(s.x+(u*c-v*n)*l-x,s.y+(u*n+v*c)*l-y);if(coin(1,-1)<.15||coin(1,1)<.15){retenir();M.tient={outil:'main',genre:'coin',f:s,d:hypot(x-s.x,y-s.y)||.1,h:atan2(y-s.y,x-s.x),s0:s.s,r0:s.r,tourne:coin(1,-1)<coin(1,1)};return}}
   let i=-1;const g=M.sous(x,y);if(g?.n===2)i=g.f;if(i<0)for(let k=M.D.figs.length;k--;){const f=M.D.figs[k];if(hypot(f.x-x,f.y-y)<f.s*.62){i=k;break}}
   retenir();if(i>=0){const change=M.choix!==i;M.choix=i;const f=M.D.figs[i];M.tient={outil:'main',genre:'figure',f,dx:f.x-x,dy:f.y-y,x,y};if(change)accorder();montrer()}else{M.choix=-1;M.tient={outil:'main',genre:'cases',ij,Q:M.D.cases};accorder();montrer()}return}
  retenir();M.tient={outil:M.outil,ij,vus:new Set(),n:0};tracer(ij,ij)}
 function tracer(u,v){
  const T9=M.tient;for(const q of ligne(u,v))for(const [i,j] of pointe(...q)){const k=j*N+i;if(i<0||j<0||i>=N||j>=N||T9.vus.has(k))continue;T9.vus.add(k);const de=lire(i,j);let v9=String(M.fil)
   if(T9.outil==='ciseaux'){if(/[0-7]/.test(de))v9='.';else{const g=de==='.'?M.sous((i+.5)*2/N-1,(j+.5)*2/N-1):null;if(g?.n!==2)continue;v9='x'}}if(M.poser([[i,j]],v9)){T9.n++;plus(i,j);if(T9.n%3===1)piquer(T9.outil)}}
  M.vise=v;bientot()}
 function glisser(e){
  if(!doigts.has(e.pointerId)){if(e.pointerType==='mouse'&&!M.tient&&(M.outil==='aiguille'||M.outil==='ciseaux')){const q=caseEn(...lieu(e));if(M.vise?.join()!==q.join()){M.vise=q;montrer()}}return}
  e.preventDefault();const p=lieu(e);doigts.set(e.pointerId,p);const T9=M.tient,[x,y]=p;if(!T9)return
  if(T9.outil!=='main'){const L=e.getCoalescedEvents?.();for(const q of L?.length?L:[e]){const v=caseEn(...lieu(q));if(v.join()!==T9.ij.join()){tracer(T9.ij,v);T9.ij=v}}return}
  if(T9.genre==='pince'){if(doigts.size<2)return;const [u,v]=[...doigts.values()],f=T9.f;f.s=clamp(T9.s0*hypot(u[0]-v[0],u[1]-v[1])/T9.d,.15,2.2);f.r=((T9.r0+(atan2(v[1]-u[1],v[0]-u[0])-T9.h)*180/PI)%360+360)%360;f.x=clamp(T9.x0+(u[0]+v[0])/2-T9.x,-1.2,1.2);f.y=clamp(T9.y0+(u[1]+v[1])/2-T9.y,-1.2,1.2)}
  else if(T9.genre==='coin'){const f=T9.f;f.s=clamp(T9.s0*hypot(x-f.x,y-f.y)/T9.d,.15,2.2);if(T9.tourne){let r=((T9.r0+(atan2(y-f.y,x-f.x)-T9.h)*180/PI)%360+360)%360;const c=round(r/45)*45;if(abs(r-c)<5)r=c%360;f.r=r}T9.bouge=true}
  else if(T9.genre==='figure'){const f=T9.f;if(!T9.bouge&&hypot(x-T9.x,y-T9.y)<.03)return;T9.bouge=true;let u=x+T9.dx,v=y+T9.dy;if(abs(u)<.035)u=0;f.x=clamp(u,-1.2,1.2);f.y=clamp(v,-1.2,1.2)}
  else{const [i,j]=caseEn(x,y),dx=i-T9.ij[0],dy=j-T9.ij[1];M.D.cases=T9.Q;if(dx||dy){M.decaler(dx,dy);T9.bouge=true}}
  sale='tout';bientot()}
 function lever(e){
  if(!doigts.delete(e.pointerId))return;const T9=M.tient;if(!T9||T9.genre==='pince'&&doigts.size)return;M.tient=null;M.vise=null
  if(T9.outil==='main'?!T9.bouge:!T9.n){M.pile.pop();montrer();return}
  if(T9.outil==='main'){lacher();tout();foley(900,500,.05,.05)}else finirTrait();M.garder();accorder()}
 const lacher=()=>{if(prevu){cancelAnimationFrame(prevu);prevu=0}sale=null},finirTrait=()=>{const s=sale;lacher();if(Array.isArray(s))recoudre(s[0]-.09,s[1]-.09,s[2]+.09,s[3]+.09);montrer()}
 const piquer=o=>{if(o==='ciseaux'){foley(5200,3100,.03,.05);foley(3400,2600,.04,.035)}else{foley(2600,1500,.025,.045);tone(190+rand()*30,120,.05,'triangle',.018)}}
 const svg=d=>{const e=make('i','svg12a');e.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true">'+d+'</svg>';return e}
 const dessins={aiguille:'<path class="p" d="M4.500 27.500 21.500 10.500l3-3a3.400 3.400 0 0 1 2.300 2.300l-3 3z"/><path d="M24 9.500c5.500-6 6.500 1.500 2 4s-10 1-9 6.500 8 5 10.500 2"/>',ciseaux:'<circle cx="8.500" cy="24" r="4.200"/><circle cx="23.500" cy="24" r="4.200"/><path class="p" d="M10.500 20.500 21.500 4c1.800 2 1.600 4.500.500 6.500L13.500 23zM21.500 20.500 10.500 4c-1.800 2-1.600 4.500-.500 6.500l3.400 5.300z"/>',
  remplir:'<path class="p" d="M8 4h16v4.500H8zM8 23.500h16V28H8z"/><path d="M10.500 8.500v15h11v-15M10.500 12l11 2M10.500 15.500l11 2M10.500 19l11 2M21.500 21c4 0 6 1.500 6 5"/>',main:'<path class="p" d="M16 2.500l4.500 5.200h-3v6.800h6.800v-3L29.500 16l-5.200 4.500v-3h-6.800v6.800h3L16 29.500l-4.500-5.200h3v-6.800H7.700v3L2.500 16l5.200-4.500v3h6.800V7.700h-3z"/>',
  miroir:'<path d="M16 3v26" stroke-dasharray="3.200 2.800"/><path class="p" d="M12.500 8v16H3zM19.500 8v16H29z"/>',annuler:'<path class="p" d="M12 4v5.500h6.500a9 9 0 0 1 0 18H9v-4.500h9a4.500 4.500 0 0 0 0-9h-6V19.500L3.500 12z"/>',tourner:'<path d="M25.500 18.500A10 10 0 1 1 22 9"/><path class="p" d="M26.500 3.500v9h-9z"/>',plus:'<path d="M16 6v20M6 16h20" stroke-width="4.600"/>',moins:'<path d="M6 16h20" stroke-width="4.600"/>',
  devant:'<path d="M12 20H5V5h15v7"/><path class="p" d="M12 12h15v15H12z"/>',double:'<path class="p" d="M4 9h10v17H4z"/><path d="M18 6h10v17H18z"/>',ote:'<path d="M6 9.500h20M12.500 9.500V5.500h7v4M13.500 14v9M18.500 14v9"/><path d="M8.500 9.500l1.200 18h12.600l1.200-18"/>',fin:'<circle class="p" cx="16" cy="16" r="3.500"/>',large:'<circle class="p" cx="16" cy="16" r="8.500"/>',vider:'<path d="M7 7l18 18M25 7 7 25" stroke-width="4"/>',voir:'<path d="M3 16c6-9 20-9 26 0-6 9-20 9-26 0z"/><circle class="p" cx="16" cy="16" r="4"/>'}
 M.dessins=dessins;M.svg=svg
 const el2=(t,cls,...k)=>{const e=make(t,cls||'');e.append(...k.filter(q=>q!==null&&q!==undefined&&q!==false));return e}
 const bouton=(cls,titre,fn,...k)=>{const b=el2('button',cls,...k);b.type='button';b.setAttribute('aria-label',titre);b.title=titre;b.onclick=fn;return b},coche=(b,on)=>{b.classList.toggle('on',!!on);b.setAttribute('aria-pressed',String(!!on));return b}
 M.outils={svg,el2,bouton,coche,dessins,hexa}
 let mot12=null,silence=0;const dire=s=>{if(!mot12){say(s,2.4);return}mot12.textContent=s;mot12.classList.add('dit');clearTimeout(silence);silence=setTimeout(()=>{mot12.classList.remove('dit');aider()},3200)}
 const aides={aiguille:'Touche ou glisse : chaque case est un point.',ciseaux:'Découds un point, ou découpe dans une figure.',remplir:'Touche un morceau : il prend le fil choisi.',main:'Glisse, pince et tourne la figure.'}
 const aider=()=>{if(mot12&&!mot12.classList.contains('dit'))mot12.textContent=aides[M.outil]}
 const pose={};let accorder=()=>{}
 const bobine=(c,i)=>{const b=bouton('bobine12a',nomFil(c),()=>{if(M.fil===i&&M.page!=='fils'){M.page='fils';foley(900,600,.04,.05);accorder();return}M.fil=i;foley(1000,700,.04,.05);accorder()});b.style.setProperty('--c',hexa(c));if(B.metaux.has(c))b.classList.add('metal');return b}
 const pastille=(c,titre,fn,on)=>{const b=bouton('fil12a',titre,fn);b.style.setProperty('--c',hexa(c));if(B.metaux.has(c))b.classList.add('metal');return coche(b,on)}
 const choixFil=(titre,vaut,fn,vide=null)=>{const r=el2('div','rang12a'+(vide!==null?' vide12a':''),make('span','nom12a',titre));if(vide!==null)r.append(coche(bouton('puce12a',vide,()=>fn(null),vide),vaut===null));M.D.fils.forEach((c,i)=>r.append(pastille(c,titre+' : '+nomFil(c),()=>fn(i),vaut===i)));return r}
 const modifier=f=>{retenir();f();M.garder();tout();accorder()}
 const pages={
  figures:()=>{
   const z=el2('div','page12a'),f=M.D.figs[M.choix]
   if(f){const F=B.figures[f.k],nb=max(...B.pieces(f.k).map(p=>p.c)),outil=(d,t9,fn)=>bouton('outil12a petit',t9,fn,svg(dessins[d]))
    z.append(el2('div','fiche12a',el2('div','titre12a',make('strong','',F.nom),outil('moins','Réduire',()=>M.changer('s',1/1.12)),outil('plus','Agrandir',()=>M.changer('s',1.12)),outil('tourner','Tourner',()=>M.changer('r',15)),outil('miroir','Retourner',()=>M.changer('m')),outil('double','Lui donner une jumelle',()=>M.changer('double')),M.D.figs.length>1?outil('devant',M.choix<M.D.figs.length-1?'Passer devant':'Passer derrière',()=>M.changer('rang',M.choix<M.D.figs.length-1?1:-M.choix)):null,outil('ote','Retirer',()=>M.changer('ote'))),
     ...[0,1,2].slice(0,nb).map(i=>choixFil(['Fil principal','Deuxième fil','Troisième fil'][i],f.c[i],v=>modifier(()=>{f.c[i]=v})))))}
   const G=el2('div','genres12a',...Object.entries(B.genres).map(([k,n])=>coche(bouton('puce12a',n,()=>{M.genre=k;foley(1000,700,.04,.05);accorder()},n),M.genre===k)))
   const T9=el2('div','tuiles12a',...Object.entries(B.figures).filter(([,q])=>q.genre===M.genre).map(([k,q])=>bouton('tuile12a',q.nom,()=>{if(M.placer(k)){tone(520,780,.10,'triangle',.05);M.garder();tout();accorder()}},M.vignette(A.seule(k),96),make('span','',q.nom))))
   z.append(G,T9);return z},
  champ:()=>{
   const D=M.D,z=el2('div','page12a'),K=B.champs[D.champ.p],essai=k=>({fils:D.fils,champ:{...D.champ,p:k}})
   if(D.champ.p!=='sans'){for(let i=0;i<K.n;i++)z.append(choixFil(['Première couleur','Seconde couleur','Troisième couleur'][i],D.champ.c[i],v=>modifier(()=>{D.champ.c[i]=v})));z.append(choixFil('Bordure',D.champ.bord,v=>modifier(()=>{D.champ.bord=v}),'Sans'))
    z.append(el2('div','rang12a',make('span','nom12a','Forme sur la cape'),...[['ecu','Écu'],['tournoi','Targe'],['rond','Rond'],['losange','Losange'],['banniere','Bannière'],['carre','Carré']].map(([k,n])=>coche(bouton('puce12a',n,()=>modifier(()=>{D.champ.forme=k}),n),D.champ.forme===k))))}
   z.append(el2('div','tuiles12a',...Object.entries(B.champs).map(([k,q])=>coche(bouton('tuile12a',q.nom,()=>{modifier(()=>{D.champ.p=k});tone(440,660,.10,'triangle',.05)},M.vignette(essai(k),96),make('span','',q.nom)),D.champ.p===k))));return z},
  fils:()=>{
   const D=M.D,z=el2('div','page12a'),c0=D.fils[M.fil];z.append(el2('div','titre12a seul',make('strong','','Sur la bobine '+(M.fil+1)+' : '+nomFil(c0).toLowerCase())))
   const change=(c,fin=true)=>{if(D.fils[M.fil]===c)return;if(fin)retenir();D.fils[M.fil]=c;M.garder();tout();accorder()}
   z.append(el2('div','fils12a',...M.fils.map(([c,n])=>pastille(c,n,()=>{change(c);foley(1000,700,.04,.05)},c===c0))))
   if(typeof cuve12==='object'&&cuve12.roue)z.append(make('p','petit12a','Un autre fil ? Teins-le toi-même.'),cuve12.roue({valeur:c0,petite:true,pendant:c=>{if(!pose.roue){pose.roue=true;retenir()}D.fils[M.fil]=c;sale='tout';bientot()},fin:c=>{pose.roue=false;D.fils[M.fil]=c;M.garder();tout();accorder()}}))
   z.append(choixFil('Contour',D.cerne,v=>modifier(()=>{D.cerne=v}),'Sombre'));return z},
  autres:()=>{const z=el2('div','page12a'),v=A.vue(M.i);z.append(make('p','petit12a','Dans la ville et en duel en direct, les autres joueurs voient cette figure-ci, jamais ton dessin.'),el2('div','tuiles12a',...A.publiques.filter(k=>B.figures[k]).map(k=>coche(bouton('tuile12a',B.figures[k].nom,()=>{A.vus[M.i]=k;A.garder();tone(440,660,.10,'triangle',.05);accorder()},M.vignette(A.seule(k),96),make('span','',B.figures[k].nom)),v===k))));return z}}
 const noms12={figures:'Figures',champ:'Fond',fils:'Fils'}
 M.page12=(body,cta)=>{
  cta.hidden=true;if(!M.D||!M.pret){M.ouvrir(max(0,A.sien(book.worn)));M.pret=true}body.className='pane brodoir12a';$('#sheetNote').textContent=''
  doigts.clear();M.tient=M.vise=sale=null
  fondT=ouvrage=null;toile=make('canvas','toile12a pousse9');toile.width=toile.height=M.Q;toile.setAttribute('role','img');toile.setAttribute('aria-label','La toile de ton emblème')
  for(const [n,f] of [['pointerdown',bas],['pointermove',glisser],['pointerup',lever],['pointercancel',lever]])toile.addEventListener(n,f);toile.addEventListener('pointerleave',()=>{if(!M.tient&&M.vise){M.vise=null;montrer()}});toile.addEventListener('contextmenu',e=>e.preventDefault());toile.tabIndex=0;toile.addEventListener('keydown',touches);toile.addEventListener('blur',()=>{if(M.brode&&!manette.actif)M.empoigner(false)});M.brode=false
  const prise=bouton('prise12a','Prendre l\u2019aiguille',()=>M.empoigner(true),make('span','','Broder ici'))
  const tiroirs=el2('div','tiroirs12a'),outils=el2('div','outils12a'),fils=el2('div','bobines12a'),onglets=el2('div','onglets12a'),fond=el2('div','defile12a');mot12=make('p','mot12a',aides[M.outil]);mot12.setAttribute('role','status')
  const autres=bouton('autres12a','Ce que voient les autres joueurs',()=>{M.page=M.page==='autres'?'figures':'autres';foley(900,600,.04,.05);accorder()})
  const outil=(k,n,fn,on,mot=n)=>coche(bouton('outil12a',n,fn,svg(dessins[k]),make('span','',mot)),on),prendre=k=>()=>{M.outil=k;if(k!=='main')M.choix=-1;foley(1000,700,.04,.05);montrer();accorder()}
  accorder=()=>{
   const D=M.D,p=fond.dataset.page===M.page?fond.scrollTop:0,vis=manette?.cible?.getAttribute?.('aria-label')
   tiroirs.replaceChildren(...[0,1,2].map(i=>{const q=i===M.i?D:A.tiroirs[i],plein=q&&!B.vide(q),b=bouton('tiroir12a','Emblème '+(i+1)+(plein?'':', toile vierge'),()=>{M.finir();if(i!==M.i){M.ouvrir(i);M.prendre=true;if(plein){M.garder(true)}fondT=ouvrage=null;tout();foley(900,600,.05,.06)}accorder()},plein?M.vignette(copie(q),88):make('b','','+'),make('span','',['I','II','III'][i]));if(plein&&book.worn===A.cle(i))b.append(make('em','','porté'));return coche(b,i===M.i)}))
   outils.replaceChildren(outil('aiguille','Broder',prendre('aiguille'),M.outil==='aiguille'),outil('ciseaux','Découdre',prendre('ciseaux'),M.outil==='ciseaux'),outil('remplir','Remplir d\u2019un fil',prendre('remplir'),M.outil==='remplir','Remplir'),outil('main','Déplacer',prendre('main'),M.outil==='main'),
    M.outil==='main'?outil('ote','Tout retirer',()=>{modifier(()=>{M.D=B.propre({fils:D.fils});M.choix=-1})},false,'Vider'):outil(M.gros>1?'large':'fin',['Point fin','Point large','Gros point'][M.gros-1],()=>{M.gros=M.gros%3+1;foley(900,600,.04,.05);accorder()},false,['Point fin','Point large','Gros point'][M.gros-1]),
    outil('miroir','Broder des deux côtés à la fois',()=>{M.miroir=!M.miroir;foley(900,600,.04,.05);montrer();accorder()},M.miroir,'Miroir'),(b=>{b.disabled=!M.pile.length;return b})(outil('annuler','Annuler',()=>revenir(M.pile,M.suite))),(b=>{b.disabled=!M.suite.length;b.classList.add('envers12a');return b})(outil('annuler','Refaire',()=>revenir(M.suite,M.pile))))
   fils.replaceChildren(...D.fils.map((c,i)=>coche(bobine(c,i),i===M.fil)))
   onglets.replaceChildren(...Object.entries(noms12).map(([k,n])=>coche(bouton('onglet12a',n,()=>{M.page=k;foley(1000,700,.04,.05);accorder()},n),M.page===k)),coche(bouton('onglet12a vue12a',M.vue==='cape'?'Voir l\u2019écu':'Voir la cape',()=>{M.vue=M.vue==='cape'?'ecu':'cape';foley(900,600,.05,.06);M.cadrer(true);accorder()},svg(dessins.voir),M.vue==='cape'?'Écu':'Cape'),false))
   const v=A.vue(M.i);autres.replaceChildren(M.vignette(A.seule(v),64),make('span','','Les autres joueurs ne voient pas ton dessin, mais cette figure toute faite.'),make('b','',M.page==='autres'?'Fermer':'Changer'))
   fond.replaceChildren((pages[M.page]||pages.figures)());fond.dataset.page=M.page;fond.scrollTop=p;aider();if(vis&&typeof manette==='object'&&manette.actif){const b=[...body.querySelectorAll('button')].find(o=>o.getAttribute('aria-label')===vis);if(b)manette.viser(b,false)}}
  body.replaceChildren(el2('div','etabli12a',el2('div','gauche12a',el2('div','cadre12a',el2('div','tambour12a',toile,prise)),mot12,fils,outils,autres),el2('div','droite12a',tiroirs,onglets,fond)));accorder();tout();M.placer9()}
 const curseur={i:11,j:11};M.brode=false
 M.bouger=(x,y)=>{const f=M.outil==='main'?M.D.figs[M.choix]:null;if(f){if(!M.pousse){retenir();M.pousse=true}f.x=clamp(f.x+x*.045,-1.2,1.2);f.y=clamp(f.y+y*.045,-1.2,1.2);if(abs(f.x)<.02)f.x=0;tout(true);M.garder();return}
  curseur.i=clamp(curseur.i+x,0,N-1);curseur.j=clamp(curseur.j+y,0,N-1);M.vise=[curseur.i,curseur.j];montrer()}
 M.piquer=()=>{
  const {i,j}=curseur,x=(i+.5)*2/N-1,y=(j+.5)*2/N-1;M.pousse=false;if(M.outil==='main'){const n=M.D.figs.length;if(n){M.choix=(M.choix+1)%n;foley(900,600,.04,.05);tout();accorder()}return}
  retenir();let ok;if(M.outil==='remplir')ok=M.remplir(x,y);else{M.tient={outil:M.outil,ij:[i,j],vus:new Set(),n:0};tracer([i,j],[i,j]);ok=M.tient.n;M.tient=null;M.vise=[i,j]}
  if(!ok){M.pile.pop();foley(300,220,.05,.06);return}if(M.outil==='remplir'){piquer();lacher();tout()}else finirTrait();M.garder();accorder()}
 M.empoigner=on=>{M.brode=on;M.pousse=false;M.vise=on?[curseur.i,curseur.j]:null;if(on)dire(M.outil==='main'?'Le manche déplace la figure. A : la suivante.':'Le manche va de case en case. A pique, B repose l\u2019aiguille.');toile?.parentNode?.classList.toggle('pris12a',on);tout()}
 const relayer=()=>{if(M.relais||typeof manette!=='object')return;M.relais=true;const va=manette.aller,choix9=manette.choisir,retour9=manette.revenir,ici=()=>M.brode&&toile?.isConnected
  manette.aller=(P,x,y)=>{if(typeof cuve12==='object'&&cuve12.loupe){cuve12.loupe.bouger(x,y);return true}if(ici()){M.bouger(x,y);return true}return va(P,x,y)}
  manette.choisir=P=>{if(typeof cuve12==='object'&&cuve12.loupe){cuve12.loupe.prendre();return}if(ici()){M.piquer();return}choix9(P)}
  manette.revenir=P=>{if(typeof cuve12==='object'&&cuve12.loupe){cuve12.loupe.finir();return}if(ici()){M.empoigner(false);return}retour9(P)}}
 depart.quand(relayer)
 const touches=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){if(!M.brode)M.empoigner(true);M.bouger(...d)}else if(e.key===' '||e.key==='Enter'){if(!M.brode)M.empoigner(true);else M.piquer()}else if((e.ctrlKey||e.metaKey)&&e.key==='z')revenir(M.pile,M.suite);else if(e.key==='Escape'&&M.brode)M.empoigner(false);else return;e.preventDefault();e.stopPropagation()}
 const ouvert=()=>typeof sheet==='object'&&sheet?.tab==='embleme'&&sheet.turn!==undefined
 M.mesurer=()=>{if(!dom||!sheet?.large)return;const r=$('#boutique')?.getBoundingClientRect?.();if(!r?.width)return;const haut=r.top>innerHeight*.2;sheet.libre={haut,part:.5-(haut?r.top/2/innerHeight:r.left/2/innerWidth),k:max(1,haut?.58*innerHeight/r.top:.485*innerHeight/max(60,r.left))}}
 M.loin=z=>z*(sheet?.libre?.k||1)
 M.cadreurs={embleme:()=>M.cadrer()};M.placer9=()=>{M.mesurer();M.cadreurs[sheet?.tab]?.()}
 if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{if(sheet?.large){M.placer9();setTimeout(M.placer9,320)}})
 M.cadrer=(change=false)=>{if(!ouvert())return;const b=gateAngle+sheet.shop.facing,ecu=M.vue==='ecu';sheet.turn=b+(ecu?-.62:PI-.28);sheet.yaw=b+PI+.3;sheet.zoom=M.loin(ecu?4.1:4.3);a.armed=ecu;equip(a,'sword');a.armed=ecu
  if(change){if(ecu&&!armorie()){dress(a,{...myLook(),ecu:'ecu'});dire('Un écu armorié montre ton emblème : la heaumière en vend.')}else redress()}}
 {const cadre=aim;aim=function(){cadre();sheet.large=sheet.tab==='embleme';if(sheet.large)M.cadrer()}}
 {const ferme=closeSheet;closeSheet=function(){M.finir();M.pret=false;toile=null;ferme()}}
 if(typeof glisse==='object')glisse.zones+=',.defile12a'
 wares.embleme={label:'Emblème',items:{}}
 panes.embleme=(body,cta)=>M.page12(body,cta)
 for(const o of [shops.find(s=>s.id==='tailleur')].filter(Boolean))if(!o.tabs.includes('embleme'))o.tabs.splice(o.tabs.indexOf('blason'),0,'embleme')
 {const ouvre=openSheet;openSheet=function(shop,...o){if(shop.tabs?.includes('blason')&&!shop.tabs.includes('embleme'))shop.tabs.splice(shop.tabs.indexOf('blason'),0,'embleme');return ouvre(shop,...o)}}
 listeners.push(name=>{if(name==='partie'){M.pret=false;M.D=null}})
}
//@@ teinturier.js
'use strict'
{
 const C=cuve12,{svg,el2,bouton,coche,hexa}=brodoir12.outils,{floor,round}=Math,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const D=C.page={lot:'armure',canal:'m',E:null,pile:[]},vide={x:{}},articles=['armure','cape','cimier','lame']
 const lots={armure:'Armure',cape:'Cape',cimier:'Cimier',lame:'Lame',harnais:'Harnais',collier:'Collier'}
 const monte=()=>purse.worn.monture!=='pied'?purse.worn.monture:purse.owned.monture.find(k=>k!=='pied'),aBete=()=>purse.worn.compagnon!=='seul'
 const sans=k=>k==='harnais'||k==='collier',de=k=>sans(k)?vide:wares[k].items
 const ouvrir=()=>{D.E={};for(const k of articles)D.E[k]=purse.worn[k];D.E.harnais=purse.harnais||'';D.E.collier=purse.collier||'';D.pile=[]}
 const lire=k=>C.lire(k,sans(k)?D.E[k]||'x':D.E[k],de(k))||{base:sans(k)?'x':starter[k],c:{}}
 const ecrire=(k,b,c)=>{const r=C.ecrire(k,b,c,de(k));D.E[k]=sans(k)&&r==='x'?'':r}
 const canaux=k=>Object.entries(C.canaux[k]).filter(([l])=>!(k==='cape'&&l==='s'&&!wares.cape.items[lire(k).base]?.motif))
 const valeur=(k,l)=>{
  const cape=wares.cape.items[D.E.cape],champ=C.canaux[k][l][1];if(sans(k)){const o=C.fils(k,D.E[k]);return o[champ]??(l==='s'?cape.second??cape.hem:champ==='metal'?0xf0b040:champ==='cuir'?0x6a3a22:cape.main)}
  const o=wares[k].items[D.E[k]];if(o[champ]!==undefined)return o[champ];if(k==='armure')return l==='t'?cape.main:l==='d'?cape.second??paler(cape.main):suitRoles.leather[0];return k==='cape'&&l==='d'?cape.second!==undefined?cape.second:fondre(cape.main,luisance9(cape.main)>.6?0x8a6a4a:0xffffff,.22):0xffffff}
 const matiere=()=>C.canaux[D.lot][D.canal][2]
 let prevu=0;const montrer=()=>{prevu=0;if(!D.E)return;dress(a,{...myLook(),...D.E});(a.ride?.horse||a.ride)?.dress?.(a.look)}
 const bientot=()=>{if(!prevu)prevu=requestAnimationFrame(montrer)}
 const poser=(l,c)=>{const q=lire(D.lot),k={...q.c};if(c===null)delete k[l];else k[l]=l==='f'?c:C.sage(C.canaux[D.lot][l][2],c);ecrire(D.lot,q.base,k)}
 const retenir=()=>{D.pile.push(JSON.stringify([D.E,D.lot,D.canal]));if(D.pile.length>60)D.pile.shift()}
 const changer=f=>{retenir();f();montrer();dire()}
 const nouvelles=()=>{const N=new Set();for(const k in D.E)if(D.E[k]!==(sans(k)?purse[k]||'':purse.worn[k]))for(const c of C.neuves(k,D.E[k]))N.add(c);return [...N]},change=()=>!!D.E&&Object.keys(D.E).some(k=>D.E[k]!==(sans(k)?purse[k]||'':purse.worn[k]))
 D.teindre=()=>{
  if(!change())return false;const N=nouvelles(),prix=N.length*C.prix;if(purse.coins<prix)return false
  purse.coins-=prix;purse.flacons=[...purse.flacons,...N].slice(-160);for(const k of articles){const b=souche12(D.E[k]);purse.worn[k]=D.E[k];if(D.E[k]===b)delete purse.teints[k][b];else purse.teints[k][b]=D.E[k]}
  purse.harnais=D.E.harnais;purse.collier=D.E.collier;savePurse();D.pile=[];redress();signal('look',{});if(typeof fillWardrobe==='function')fillWardrobe();return true}
 C.roue=({valeur:c0=0x2f70d2,matiere:m='drap',petite=false,pendant=()=>{},fin=()=>{}}={})=>{
  let [h,s,v]=C.tvc(c0),dernier=c0,tient=false,prevu=0;const juste=m===null?c=>c:c=>C.sage(m,c),val=()=>juste(C.de(h,s,v))
  const anneau=make('div','anneau12a pousse9'),goutte=make('i','goutte12a'),bille=make('b','bille12a'),boite=el2('div','roue12a'+(petite?' petite':''));anneau.append(goutte,bille)
  const reglette=nom=>{const p=make('div','piste12a pousse9'),b=make('b','bille12a');p.append(b);p.setAttribute('role','slider');p.setAttribute('aria-label',nom);return {p,b}},V=reglette('Vivacité'),K=reglette('Clarté')
  const suite=(n,f)=>[...Array(n+1)].map((_,i)=>hexa(juste(f(i/n)))).join(',')
  const peindre=()=>{const c=val(),r=.415,x=h*tau;anneau.style.background='conic-gradient('+suite(24,k=>C.de(k,max(.55,s),max(.55,v)))+')';goutte.style.setProperty('--c',hexa(c));bille.style.left=50+r*100*sin(x)+'%';bille.style.top=50-r*100*cos(x)+'%';bille.style.setProperty('--c',hexa(juste(C.de(h,max(.6,s),max(.6,v)))))
   V.p.style.background='linear-gradient(90deg,'+suite(8,k=>C.de(h,k,v))+')';K.p.style.background='linear-gradient(90deg,'+suite(8,k=>C.de(h,s,k))+')';for(const [o,k] of [[V,s],[K,v]]){o.b.style.left='calc('+k*100+'% + '+(.5-k)*30+'px)';o.b.style.setProperty('--c',hexa(c));o.p.setAttribute('aria-valuenow',round(k*100))}}
  const dire=()=>{peindre();if(prevu)return;prevu=requestAnimationFrame(()=>{prevu=0;const c=val();if(c!==dernier&&tient){dernier=c;pendant(c)}})},lever=()=>{if(!tient)return;tient=false;if(prevu){cancelAnimationFrame(prevu);prevu=0}dernier=val();fin(dernier)}
  const suivre=(o,f)=>{o.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();o.setPointerCapture?.(e.pointerId);tient=true;f(e,true);dire()});o.addEventListener('pointermove',e=>{if(tient&&(o.hasPointerCapture?.(e.pointerId)??true)){f(e);dire()}});for(const n of ['pointerup','pointercancel','lostpointercapture'])o.addEventListener(n,lever)}
  suivre(anneau,e=>{const r=anneau.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;if(hypot(x,y)<r.width*.12)return;h=((atan2(x,-y)/tau)+1)%1;if(s<.12)s=.6;if(v<.2)v=.55})
  const part=(o,e)=>{const r=o.getBoundingClientRect();return clamp((e.clientX-r.left-15)/(r.width-30))};suivre(V.p,e=>{s=part(V.p,e)});suivre(K.p,e=>{v=part(K.p,e)})
  const cran=(nom,sig,f)=>bouton('cran12a',nom,()=>{f();peindre();foley(1000,700,.04,.05);dernier=val();fin(dernier)},sig)
  boite.append(el2('div','cercle12a',anneau,cran('Teinte précédente','\u2039',()=>{h=(h+1-1/36)%1}),cran('Teinte suivante','\u203a',()=>{h=(h+1/36)%1})),el2('div','reglages12a',make('span','nom12a','Vivacité'),cran('Moins vif','\u2212',()=>{s=clamp(s-.08)}),V.p,cran('Plus vif','+',()=>{s=clamp(s+.08)}),make('span','nom12a','Clarté'),cran('Plus sombre','\u2212',()=>{v=clamp(v-.06)}),K.p,cran('Plus clair','+',()=>{v=clamp(v+.06)})))
  boite.mettre=c=>{[h,s,v]=(([a,b,d])=>[b<.02?h:a,b,d])(C.tvc(c));dernier=c;peindre()};peindre();return boite}
 const lirePixel=(x,y)=>{const g=R.getContext?.();if(!g?.readPixels)return null;const r=R.domElement.getBoundingClientRect(),k=R.domElement.width/r.width,n=5,B=new Uint8Array(n*n*4);R.setRenderTarget(null);R.render(world,camera);nettete.lire(round((x-r.left)*k)-2,round((r.bottom-y)*k)-2,n,n,B);let q=[0,0,0];for(let i=0;i<B.length;i+=4)for(let c=0;c<3;c++)q[c]+=B[i+c]/(n*n);return (round(q[0])<<16|round(q[1])<<8|round(q[2]))>>>0}
 C.pipette=fin=>{
  if(!dom)return;const voile=make('div','pipette12a pousse9'),loupe=make('i','loupe12a');let c=null,t0=0,pose9=false;voile.append(loupe,make('p','','Touche une couleur du décor'));document.body.append(voile)
  const lire9=(x,y)=>{voile.style.pointerEvents='none';const o=document.elementFromPoint(x,y);voile.style.pointerEvents='';if(!o||o===R.domElement||!o.closest('.sheet'))return lirePixel(x,y);const p=o.closest('[style*="--c"]')?.style.getPropertyValue('--c').trim();return /^#[0-9a-f]{6}$/i.test(p||'')?parseInt(p.slice(1),16):null}
  const annule=bouton('geste12a','Annuler',()=>finir(),make('span','','Annuler'));for(const n of ['pointerdown','pointerup'])annule.addEventListener(n,e=>e.stopPropagation());voile.append(annule)
  const voir=e=>{const n=performance.now();loupe.style.left=e.clientX+'px';loupe.style.top=e.clientY+'px';loupe.classList.add('la');if(n-t0>90){t0=n;c=lire9(e.clientX,e.clientY)??c;if(c!==null)loupe.style.setProperty('--c',hexa(c))}},finir=()=>{voile.remove();removeEventListener('keydown',ech,true);C.loupe=D.voile=null},ech=e=>{if(e.code==='Escape'){e.stopImmediatePropagation();finir()}}
  voile.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pose9=true; voile.setPointerCapture?.(e.pointerId);t0=0;voir(e)});voile.addEventListener('pointermove',voir);voile.addEventListener('pointerup',e=>{if(!pose9)return;t0=0;voir(e);finir();if(c!==null)fin(c)});voile.addEventListener('pointercancel',finir);addEventListener('keydown',ech,true);D.voile=finir
  let x=innerWidth*.22,y=innerHeight*.5;C.loupe={bouger(u,v){x=clamp(x+u*innerWidth*.025,4,innerWidth-4);y=clamp(y+v*innerHeight*.03,4,innerHeight-4);t0=0;voir({clientX:x,clientY:y})},prendre(){this.bouger(0,0);finir();if(c!==null)fin(c)},finir};if(manette?.actif)C.loupe.bouger(0,0)}
 const pot=(c,titre,fn,on=false,cls='')=>{const b=bouton('pot12a '+cls,titre,fn);b.style.setProperty('--c',hexa(c));return coche(b,on)}
 const prendre=c=>changer(()=>{poser(D.canal,c);foley(900,600,.05,.06);tone(300+rand()*60,180,.09,'sine',.03)})
 const etagere=(titre,L,cls='')=>L.length?el2('div','etagere12a',make('span','nom12a',titre),el2('div','pots12a',...L.map(([nom,c,fn])=>{const vu=C.sage(matiere(),c);return pot(vu,nom,fn||(()=>prendre(c)),vu===valeur(D.lot,D.canal),cls)}))):null
 let dire=()=>{}
 D.montrerPage=(body,cta)=>{
  if(!D.E)ouvrir();body.className='pane teint12a';$('#sheetNote').textContent='';cta.hidden=false
  if(D.lot==='harnais'&&!monte()||D.lot==='collier'&&!aBete())D.lot='armure';if(!C.canaux[D.lot][D.canal]||!canaux(D.lot).some(([l])=>l===D.canal))D.canal=canaux(D.lot)[0][0]
  const rayons=el2('div','rayons12a'),bases=el2('div','bases12a'),rail=el2('div','rail13a',bases),pots=el2('div','canaux12a'),cuve=el2('div','bassin12a'),choix=el2('div','defile12a'),gestes=el2('div','gestes12a');let roue=null,cleRoue='',va13=true
  dire=()=>{
   const k=D.lot,q=lire(k),vis=manette?.cible?.getAttribute?.('aria-label'),y=choix.scrollTop,m=matiere(),cape=wares.cape.items[D.E.cape]
   rayons.replaceChildren(...Object.entries(lots).filter(([l])=>l==='harnais'?monte():l==='collier'?aBete():true).map(([l,n])=>coche(bouton('puce12a',n,()=>{if(D.lot===l)return;D.lot=l;D.canal=canaux(l)[0][0];foley(1000,700,.04,.05);aim();montrer();choix.scrollTop=0;dire()},n),l===k)))
   const L=sans(k)?[]:purse.owned[k];rail.hidden=bases.hidden=L.length<2;if(bases.dataset.cle!==k+L.length||bases.dataset.la!==q.base){const neuf=bases.dataset.cle!==k+L.length;bases.dataset.cle=k+L.length;bases.dataset.la=q.base;const x=bases.scrollLeft;bases.style.setProperty('--n13',L.length);bases.replaceChildren(...L.map(id=>coche(bouton('base12a',wares[k].items[id].name,()=>changer(()=>{D.E[k]=C.mien(k,id);if(!canaux(k).some(([l])=>l===D.canal))D.canal='m';foley(1300,700,.10,.08)}),swatch(k,C.mien(k,id)),make('span','',wares[k].items[id].name)),id===q.base)));bases.scrollLeft=x;if(neuf)va13=true}
   pots.replaceChildren(...canaux(k).map(([l,[n]])=>coche(el2('button','canal12a',(b=>{b.style.setProperty('--c',hexa(valeur(k,l)));b.className='pot12a grand '+C.canaux[k][l][2];return b})(make('i')),make('span','',n)),l===D.canal)));[...pots.children].forEach((b,i)=>{const l=canaux(k)[i][0];b.type='button';b.setAttribute('aria-label',C.canaux[k][l][0]);b.onclick=()=>{D.canal=l;foley(1000,700,.04,.05);dire()}})
   const cle=k+D.canal;if(cleRoue!==cle){cleRoue=cle;let avant=null;roue=C.roue({valeur:valeur(k,D.canal),matiere:m,pendant:c=>{if(!avant){avant=JSON.stringify([D.E,D.lot,D.canal]);a.cape.essai?.(true)}poser(D.canal,c);bientot();potVif(valeur(D.lot,D.canal))},fin:c=>{D.pile.push(avant||JSON.stringify([D.E,D.lot,D.canal]));avant=null;poser(D.canal,c);a.cape.essai?.(false);montrer();dire()}});cuve.replaceChildren(roue)}else roue.mettre(valeur(k,D.canal))
   const potVif=c=>pots.querySelector('.on .pot12a')?.style.setProperty('--c',hexa(c))
   let fini=null,metaux=null,cuirs=null,fioles=null
   if(k==='armure'&&(D.canal==='m'||D.canal==='l')){if(D.canal==='m')fini=el2('div','etagere12a',make('span','nom12a','Fini'),el2('div','pots12a',...Object.entries(C.finis).map(([f,n])=>coche(bouton('puce12a',n,()=>changer(()=>{poser('f',f==='p'?null:f);tone(900,1200,.12,'triangle',.04)}),n),(q.c.f||'p')===f))))
    metaux=etagere('Métaux',C.metaux.map(([n,c,l,f])=>[n,c,()=>changer(()=>{poser(D.canal,c);if(D.canal==='m'){poser('l',l);poser('f',f==='p'?null:f)}tone(660,990,.16,'triangle',.05)})]),'metal')}
   if(k==='harnais'&&D.canal==='g')metaux=etagere('Métaux',C.metaux.filter(o=>o[3]!=='e').map(([n,c])=>[n,c]),'metal')
   if(m==='cuir')cuirs=etagere('Cuirs',C.cuirs,'cuir')
   const moi=k==='cape'?valeur(k,D.canal):null,vus=[...new Set([cape.main,cape.second,cape.doublure,cape.hem].filter(c=>c!==undefined&&c!==moi))],comme=etagere(k==='cape'?'Comme le reste de ma cape':'Comme ma cape',vus.map((c,i)=>['Comme ma cape'+(i?', '+(i+1):''),c]))
   if(purse.flacons.length)fioles=etagere('Tes fioles',[...purse.flacons].reverse().slice(0,24).map(c=>['Ta fiole',c]),'fiole')
   const mois=new Date().getMonth(),s0=floor(((mois+10)%12)/3),[la,...plus]=[0,1,2,3].map(i=>{const [n,S]=C.saisons[(s0+i)%4];return etagere(n,S.map((c,j)=>[n+' '+(j+1),c]))})
   const petit=petit13(),R9=petit?[metaux,cuirs,fini,fioles,la,comme,...plus]:[fini,metaux,cuirs,comme,fioles,la,...plus]
   const x9=bases.scrollLeft;choix.replaceChildren(...R9.filter(Boolean),...(petit&&!bases.hidden?[el2('div','etagere12a',make('span','nom12a','Tes '+{armure:'armures',cape:'capes',cimier:'cimiers',lame:'lames'}[k]),rail)]:[]));choix.scrollTop=y;bases.scrollLeft=x9
   if(va13&&bases.clientWidth){va13=false;const on=bases.querySelector('.on'),i=on?[...bases.children].indexOf(on):0,vus=Math.round(bases.clientWidth/max(1,on?.offsetWidth||80));bases.scrollLeft=i<vus?0:on.offsetLeft-bases.children[0].offsetLeft}
   reste13()
   const change9=q.c&&Object.keys(q.c).length>0;gestes.replaceChildren((b=>{b.disabled=!D.pile.length;return b})(bouton('geste12a','Annuler',()=>{const p=D.pile.pop();if(!p)return;[D.E,D.lot,D.canal]=JSON.parse(p);cleRoue='';foley(700,500,.05,.06);aim();montrer();dire()},svg(brodoir12.dessins.annuler),make('span','','Annuler'))),
    bouton('geste12a','Prendre une couleur dans le décor',()=>C.pipette(prendre),svg('<path class="p" d="M20 4.500a4.500 4.500 0 0 1 7.500 7.500l-4 4-7.500-7.500z"/><path d="M17.500 10 6.500 21c-1.500 1.500-1.200 3-2.500 6.500 3.500-1.300 5-1 6.500-2.500l11-11"/>'),make('span','','Pipette')),
    (b=>{b.disabled=!change9;return b})(bouton('geste12a','Rendre ses couleurs d\u2019origine',()=>changer(()=>{ecrire(k,q.base,{});cleRoue='';foley(500,900,.14,.08)}),svg('<path class="p" d="M16 4c5 6.500 8.500 10.500 8.500 15a8.500 8.500 0 0 1-17 0C7.500 14.500 11 10.500 16 4z"/><path d="M11.500 20a4.500 4.500 0 0 0 4.500 4.500"/>'),make('span','','D\u2019origine'))))
   const N=nouvelles().length,prix=N*C.prix,manque=prix-purse.coins;setText('#purseCount2',String(purse.coins));cta.disabled=!change()||manque>0;cta.textContent=!change()?'Rien à teindre':manque>0?'Il te manque '+manque+' pièces':prix?'Teindre · '+prix:'Garder ces teintes'
   $('#sheetNote').textContent=!change()?'Essayer ne coûte rien.':N?(N>1?N+' teintes neuves':'Une teinte neuve')+', à toi pour toujours.':'Ces teintes sont déjà à toi.'
   if(vis&&typeof manette==='object'&&manette.actif){const b=[...body.querySelectorAll('button')].find(o=>o.getAttribute('aria-label')===vis);if(b)manette.viser(b,false)}}
  const reste13=()=>{const r=typeof glisse==='object'?glisse.reste(bases,3):'';if(rail.dataset.reste!==r)rail.dataset.reste=r};bases.addEventListener('scroll',reste13,{passive:true})
  cta.onclick=()=>{const prix=nouvelles().length;if(!D.teindre())return;if(prix)coinSound();foley(420,240,.30,.14);tone(523,784,.18,'triangle',.05);cheer(.6);burst(a,a.h+PI,'block');cleRoue='';bases.dataset.cle='';montrer();dire()}
  body.replaceChildren(rayons,el2('div','etabli12a',el2('div','gauche12a',cuve,gestes),el2('div','droite12a',petit13()?null:rail,pots,choix)));tourne13=petit13();dire();montrer();brodoir12.placer9()}
 let tourne13=false;const petit13=()=>(innerWidth<=680&&innerHeight>innerWidth*.8)||innerHeight<=520;if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{if(sheet?.tab==='teinture'&&petit13()!==tourne13)renderSheet()})
 const cadrer=()=>{
  const b=gateAngle+sheet.shop.facing,k=D.lot;sheet.turn=b+(k==='cape'?PI-.28:k==='harnais'?.84:k==='lame'?.40:k==='collier'?.22:.26);sheet.yaw=b+PI+.3;sheet.zoom=brodoir12.loin({armure:4.5,cape:4.3,cimier:3.9,lame:4.3,harnais:7.3,collier:3.5}[k])
  if(k==='harnais'){const m=monte();if(m&&a.ride?.kind!==m)mountUp(a,m,true)}else dismount(a,true);a.armed=k==='lame';equip(a,'sword');a.armed=k==='lame'}
 brodoir12.cadreurs.teinture=cadrer
 {const cadre=aim;aim=function(){cadre();if(sheet?.tab==='teinture'){sheet.large=true;cadrer()}else{D.E=null;D.voile?.()}}}
 {const ferme=closeSheet;closeSheet=function(){D.voile?.();D.voile=null;D.E=null;a.cape.essai?.(false);if(sheet?.tab==='teinture'&&D.lot==='harnais'&&purse.worn.monture==='pied')dismount(a,true);ferme()}}
 wares.teinture={label:'Teintures',items:{}}
 panes.teinture=(body,cta)=>D.montrerPage(body,cta)
 const glisser=o=>{if(o.tabs?.includes('cape')&&!o.tabs.includes('teinture'))o.tabs.splice(o.tabs.indexOf('cape')+1,0,'teinture')}
 for(const o of [shops.find(s=>s.id==='tailleur')].filter(Boolean))glisser(o)
 {const ouvre=openSheet;openSheet=function(shop,...o){if(shop.id==='armoire'||shop.id==='tailleur')glisser(shop);return ouvre(shop,...o)}}
 listeners.push(name=>{if(name==='partie')D.E=null})
 depart.quand(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{purse.flacons=[...new Set([...C.metaux.flatMap(o=>[o[1],o[2]]),...C.cuirs.map(o=>o[1]),...C.saisons.flatMap(o=>o[1]),...purse.flacons])].slice(-160)})})
}
//@@ penderie.js
'use strict'
const penderie12={tenues:[],max:12,choix:-1,renomme:false,
 noms:['Grand tournoi','Habits du dimanche','Veille de bataille','Bal des moissons','Nuit de garde','Matin de brume','Retour de chasse','Fête au village','C\u0153ur de lion','Vent du large','Neige fraîche','Feu de camp','Ombre du bois','Roi d\u2019un jour','Rose des vents','Premier duel','Longue route','Soleil de midi','Soir d\u2019orage','Or et velours','Fer et cuir','Loup des neiges','Dragon rouge','Bleu roi','Vert des prés','Tout en noir','Blanc d\u2019hermine','Printemps','Été','Automne','Hiver','Escorte royale','Visite à un ami','Jour de marché','Au coin du feu','La revanche','Porte-bonheur','Tenue secrète','Champion','Chevalier errant']}
{
 const P=penderie12,{floor}=Math,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',rayons=['armure','heaume','ecu','cape','cimier','lame','arme','compagnon','monture','parure']
 const lire=o=>{
  if(!o||typeof o!=='object'||!o.w||typeof o.w!=='object')return null;const w={};for(const k of rayons){const id=o.w[k],r=typeof id==='string'?cuve12.canaux[k]?cuve12.relire(k,id):wares[k].items[id]?id:null:null;w[k]=r||starter[k]}
  return {n:Number.isInteger(o.n)&&P.noms[o.n]?o.n:0,w,b:typeof o.b==='string'&&(blasons[o.b]||/^mien[123](\.\d+)?$/.test(o.b))?o.b:'croix',h:cuve12.seul('harnais',o.h),c:cuve12.seul('collier',o.c)}}
 P.ouvrir=v=>{P.tenues.splice(0,P.tenues.length,...(Array.isArray(v)?v:[]).map(lire).filter(Boolean).slice(0,P.max));P.choix=-1;P.renomme=false}
 P.garder=()=>keep.set('penderie',P.tenues)
 const actuelle=n=>({n,w:Object.fromEntries(rayons.map(k=>[k,purse.worn[k]])),b:book.worn,h:purse.harnais||'',c:purse.collier||''})
 const blasonDe=b=>armorial12.sien(b)>=0?armorial12.juste(b):book.won.includes(b)?b:null
 const juste=o=>({...o.w,blason:blasonDe(o.b)||'croix',harnais:o.h,collier:o.c})
 P.look=i=>P.tenues[i]?juste(P.tenues[i]):myLook()
 P.portee=()=>{const m=JSON.stringify(juste(actuelle(0)));return P.tenues.findIndex(o=>JSON.stringify(juste(o))===m)}
 const nomLibre=()=>{const pris=new Set(P.tenues.map(o=>o.n));let n=(wares.cape.items[purse.worn.cape].main*7+P.tenues.length*11)%P.noms.length;for(let i=0;i<P.noms.length&&pris.has(n);i++)n=(n+1)%P.noms.length;return n}
 P.ranger=(i=-1)=>{if(i<0&&P.tenues.length>=P.max)return -1;if(i>=0&&P.tenues[i])P.tenues[i]=actuelle(P.tenues[i].n);else{P.tenues.push(actuelle(nomLibre()));i=P.tenues.length-1}P.garder();return i}
 P.mettre=i=>{
  const o=P.tenues[i];if(!o)return false;for(const k of rayons){const id=o.w[k];if(purse.owned[k]?.includes(souche12(id))){purse.worn[k]=id;if(purse.teints?.[k])if(id===souche12(id))delete purse.teints[k][id];else purse.teints[k][souche12(id)]=id}}
  const b=blasonDe(o.b);if(b){book.worn=b;keep.set('blasons',book)}purse.harnais=o.h;purse.collier=o.c;savePurse();if(cuve12.page)cuve12.page.E=null;redress();if(typeof fillWardrobe==='function')fillWardrobe();signal('look',{});return true}
 P.retirer=i=>{if(!P.tenues[i])return;P.tenues.splice(i,1);P.choix=-1;P.garder()}
 P.nommer=(i,n)=>{if(P.tenues[i]&&P.noms[n]){P.tenues[i].n=n;P.garder()}}
 P.image=i=>{const o=P.tenues[i];return R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch'):still('tenue',JSON.stringify(juste(o)))}
 const {svg,el2,bouton,coche}=brodoir12.outils
 const enfiler=i=>{if(!P.mettre(i))return false;P.choix=i;foley(1300,700,.14,.11);tone(523,784,.14,'triangle',.05);burst(a,a.h+PI,'block');cheer(.5);return true}
 const cintre='<path d="M16 9.500c0-3 4-2.500 4-5.200A3.600 3.600 0 0 0 12.800 4M16 9.500 4 19.500c-1.500 1.300-.8 3 1 3h22c1.800 0 2.500-1.700 1-3z"/>'
 const carte=(o,i,fn,porte)=>{const b=bouton('tenue12a',P.noms[o.n]+(porte?', portée':''),fn,P.image(i),make('span','',P.noms[o.n]));if(porte)b.append(make('em','','portée'));return b}
 P.page=(body,cta)=>{
  cta.hidden=true;body.className='pane penderie12a';const porte=P.portee();if(P.choix<0||!P.tenues[P.choix])P.choix=porte;const c=P.choix,o=P.tenues[c],refaire=()=>renderSheet()
  $('#sheetNote').textContent=P.tenues.length?porte<0?'Ta tenue du moment n\u2019est pas encore rangée.':'Touche une tenue : elle est sur toi.':'Range ici tes tenues, pour les remettre d\u2019un seul toucher.'
  const neuve=bouton('tenue12a neuve','Ranger ta tenue ici',()=>{const i=P.ranger();if(i<0)return;P.choix=i;P.renomme=true;foley(700,400,.16,.10);tone(440,660,.14,'triangle',.05);refaire()},svg(cintre),make('span','',P.tenues.length?'Ranger celle-ci':'Ranger ta tenue'))
  const mur=el2('div','cintres12a',...P.tenues.map((t9,i)=>coche(carte(t9,i,()=>{if(P.portee()!==i)enfiler(i);else P.choix=i;P.renomme=false;refaire()},i===porte),i===c)),P.tenues.length<P.max&&porte<0?neuve:null)
  const L=[];if(o){
   const outil=(d,n,fn,on)=>coche(bouton('geste12a',n,fn,svg(d),make('span','',n)),on)
   L.push(el2('div','fiche12a',el2('div','titre12a',make('strong','',P.noms[o.n])),el2('div','gestes12a',outil('<path class="p" d="M6 23.500 21.500 8l4.500 4.500L10.500 28H6z"/><path d="M19 10.500l4.500 4.500"/>','Autre nom',()=>{P.renomme=!P.renomme;foley(1000,700,.04,.05);refaire()},P.renomme),
    porte<0?outil(cintre,'Garder les changements',()=>{P.ranger(c);foley(700,400,.16,.10);tone(440,660,.14,'triangle',.05);refaire()}):null,outil(brodoir12.dessins.ote,'Retirer',()=>{P.retirer(c);foley(400,260,.14,.10);refaire()})),
    P.renomme?el2('div','noms12a',...P.noms.map((n,k)=>coche(bouton('puce12a',n,()=>{P.nommer(c,k);P.renomme=false;foley(1000,700,.04,.05);refaire()},n),k===o.n))):null))}
  const y=body.scrollTop;body.replaceChildren(mur,...L);body.scrollTop=y;brodoir12.placer9()}
 wares.penderie={label:'Penderie',items:{}}
 panes.penderie=(body,cta)=>P.page(body,cta)
 const cadrer=brodoir12.cadreurs.penderie=()=>{const b=gateAngle+sheet.shop.facing;sheet.turn=b+.30;sheet.yaw=b+PI+.3;sheet.zoom=brodoir12.loin(4.6)}
 {const cadre=aim;aim=function(){cadre();if(sheet?.tab==='penderie'){sheet.large=true;cadrer();P.choix=-1;P.renomme=false}}}
 const glisser=o=>{if(o.tabs.includes('penderie'))return;const i=o.tabs.indexOf('visage');o.tabs.splice(i<0?o.tabs.length:i+1,0,'penderie')}
 for(const o of [shops.find(s=>s.id==='tailleur')].filter(Boolean))glisser(o)
 {const ouvre=openSheet;openSheet=function(shop,...o){if((shop.id==='armoire'||shop.id==='tailleur')&&shop.tabs.includes('cape'))glisser(shop);return ouvre(shop,...o)}}
 const signes13={visage:'<circle class="p" cx="16" cy="16.500" r="11.500"/><path class="n" d="M11.800 13.500v2.200M20.200 13.500v2.200M10.800 20c2.800 3.600 7.600 3.600 10.400 0"/>',penderie:cintre,armure:'<path class="p" d="M10.500 4.500c2 2.600 9 2.600 11 0l5.500 3-1.700 7c1.300 5-.4 9.300-3.300 13H10c-2.900-3.700-4.600-8-3.300-13L5 7.500z"/><path class="n" d="M16 8.500v18.500M9 15.500c4.200 3.200 9.800 3.200 14 0"/>',
  couleurs:'<path class="p" d="M16 3.500c5 6.500 9 11 9 16a9 9 0 0 1-18 0c0-5 4-9.500 9-16z"/><path class="n" d="M11.300 20.500a4.900 4.900 0 0 0 4.700 4.700"/>',betes:'<path class="p" d="M16 15.500c5 0 9 4.500 9 8.500 0 3-2.500 4.500-5 3.700-2.700-.9-5.300-.9-8 0-2.500.8-5-.7-5-3.700 0-4 4-8.500 9-8.500z"/><circle class="p" cx="6.500" cy="13.500" r="3.100"/><circle class="p" cx="12.300" cy="7.800" r="3.400"/><circle class="p" cx="19.700" cy="7.800" r="3.400"/><circle class="p" cx="25.500" cy="13.500" r="3.100"/>',
  cape:'<path class="p" d="M11 4.500h10l2.500 3.500c.6 7.500 2.300 13 4 18.500-7.500 3-15.500 3-23 0C6.200 21 7.900 15.500 8.500 8z"/><path class="n" d="M13.300 11.500l-2 15M18.700 11.500l2 15"/>',embleme:brodoir12.dessins.aiguille,blason:'<path class="p" d="M5.500 5.500c4.200 1.500 16.800 1.500 21 0 1 11-2.500 18-10.500 22-8-4-11.500-11-10.500-22z"/><path class="n" d="M16 9l1.900 4.100 4.400.5-3.300 3 .9 4.400-3.900-2.200-3.900 2.200.9-4.400-3.300-3 4.400-.5z"/>'}
 signes13.teinture=signes13.couleurs
 const rayons13=[['visage','Visage',['visage']],['penderie','Penderie',['penderie']],['armure','Armure',['armure','heaume','cimier','ecu','lame','arme']],['couleurs','Couleurs',['cape','teinture','embleme','blason']],['betes','Bêtes',['compagnon','dragon','parure','monture']]],tiroir13={}
 const large13=P.large=()=>typeof sheet==='object'&&!!sheet&&sheet.shop.id==='armoire'&&sheet.shop.tabs.length>6,mienne13=()=>['embleme','teinture','penderie'].includes(sheet?.tab)
 const vaste13=()=>typeof sheet==='object'&&!!sheet&&(large13()||sheet.shop.tabs.some(k=>k==='embleme'||k==='penderie'))
 const rangees13=P.rangees=L=>{const F=rayons13.map(([k,n,T9])=>({k,n,L:T9.filter(t9=>L.includes(t9))})),mis=new Set(F.flatMap(f=>f.L));F.at(-1).L.push(...L.filter(k=>!mis.has(k)));return F.filter(f=>f.L.length)}
 function ranger13(){
  const T9=$('#sheetTabs');if(!dom||!sheet||!T9?.children?.length)return;const L=sheet.shop.tabs,B=[...T9.children],deux=large13(),un=!deux&&vaste13();T9.classList.toggle('deux13a',deux);T9.classList.toggle('signes13a',un);if(B.length!==L.length)return
  T9.style.setProperty('--o13',deux?rangees13(L).length:L.length);if(un){B.forEach((b,i)=>{const n=b.textContent;b.replaceChildren(svg(signes13[L[i]]||''),make('span','',n))});return}if(!deux)return
  const F=rangees13(L),ici=F.find(f=>f.L.includes(sheet.tab));if(ici)tiroir13[ici.k]=sheet.tab
  const haut=el2('div','rayons13a',...F.map(f=>{const k=f.L.includes(tiroir13[f.k])?tiroir13[f.k]:f.L[0];return coche(bouton(f===ici?'on':'',f.n,()=>{if(f!==ici)B[L.indexOf(k)].onclick()},svg(signes13[f.k]||''),make('span','',f.n)),f===ici)})),bas=ici&&ici.L.length>1?el2('div','tiroirs13a',...ici.L.map(k=>{const b=B[L.indexOf(k)];if(k==='cape')b.textContent='Capes';return b})):null
  T9.classList.toggle('seul13a',!bas);T9.replaceChildren(...[haut,bas].filter(Boolean))}
 {const peint=renderSheet;renderSheet=function(...x){$('#boutique')?.classList?.toggle?.('atelier13a',vaste13());peint(...x);ranger13();if(sheet?.large&&!mienne13()&&!sheet.vu13){sheet.vu13=true;brodoir12.mesurer();aim()}}}
 {const cadre=aim;aim=function(){cadre();if(vaste13()&&!mienne13()){sheet.large=true;brodoir12.mesurer();if(sheet.tab!=='visage')sheet.zoom=brodoir12.loin(sheet.zoom)}}}
 {const cadre=psyche.cadrer;psyche.cadrer=()=>{cadre();if(vaste13()&&sheet.tab==='visage')sheet.zoom=brodoir12.loin(sheet.zoom)/((innerWidth<=680&&innerHeight>innerWidth*.8)?1.38:1)}}
 if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>setTimeout(()=>{if(sheet&&vaste13()&&!mienne13()){aim();renderSheet()}},90))
 if(typeof daylight==='function'&&!R.software&&sunMain&&hemi){
  const dehors=daylight,place13=coolSun?.position.clone(),froid13=coolSun?.color.clone(),vers13=V(0,0,0),chaud13=new T.Color(0xffecd4);let k13=0,t13=0,tic=1e-6,duel13=null;const refaire=()=>{shownDusk=-1;lens.dusk+=tic=-tic}
  daylight=function(){
   const n=performance.now(),d=clamp((n-t13)/1000,0,.1),but=vaste13()?roomNow&&!roomNow.dehors?.35:1:0;t13=n;if(k13>0)refaire()
   if(but&&!duel13){for(const f of skies)f(1,.12,0);duel13=[sunMain.color,hemi.color,hemi.groundColor].map(c=>c.clone());refaire()}
   dehors();const avant=k13;k13=but>k13?min(but,k13+d*1.6):max(but,k13-d*1.6);if(coolSun&&(avant>0||k13>0)){const y=sheet?.yaw??yaw;vers13.set(sin(y)*.72+cos(y)*.52,.62,cos(y)*.72-sin(y)*.52).multiplyScalar(place13.length());coolSun.position.copy(place13).lerp(vers13,ease(k13));coolSun.color.copy(froid13).lerp(chaud13,ease(k13));coolSun.updateMatrixWorld()}if(k13<=0)return
   const q=ease(k13);[sunMain.color,hemi.color,hemi.groundColor].forEach((c,i)=>c.lerp(duel13[i],q));sunMain.intensity=mix(sunMain.intensity,3.70,q);hemi.intensity=mix(hemi.intensity,1.03,q);if(coolSun)coolSun.intensity=mix(coolSun.intensity,1.5,q)}
 }
 if(typeof accueil==='object')accueil.rayons.push(o=>{if(!P.tenues.length)return null;const porte=P.portee();return o.rayon('Ta penderie','tenues12a',...P.tenues.map((t9,i)=>coche(o.bouton('carte',()=>{if(enfiler(i))o.peindre()},make('strong','',P.noms[t9.n]),i===porte?make('small','','sur toi'):null),i===porte)))})
 P.ouvrir(keep.get('penderie',null))
}
//@@ avance.js
'use strict'
const avance13={signe:'',suite:null,bourg:null,fini:{duel:0,ville:0},pas:9}
if(!R.software){
 const V=avance13,A=aisance
 const pousser=(k,ms=V.pas)=>{const de=performance.now();while(V[k]){let r;try{r=V[k].next()}catch(e){console.error('avance',k,e);r={done:true}}if(r.done){V[k]=null;return true}
  if(r.value==='attend'){if(k==='suite'&&A.travaux.length)A.avancer(ms);return true}if(performance.now()-de>ms)return true}return false}
 function* forger(L){for(const k of L)while(grenier.garnir?.(k))yield}
 V.menu=['mCombat','mChoix','mOuvre','mSurvol','mRetour'];V.pieds=['sableT','sableP','maille','plaque','cuir','etoffe','racle','dalleT','dalleP']
 const auClic=f=>{const b0=bot;if(!bot&&$('#menu')?.open&&$('#rival')?.value!=='passif')bot=true;try{return f()}finally{bot=b0}}
 const rival=V.rival=()=>auClic(()=>panoplies.prevoir?.()||null),lieu=V.lieu=()=>auClic(()=>typeof variete==='object'&&variete.decor?variete.decor():layout),present=r=>foeLook?.passant===r&&panoplies.garde
 const signe=()=>{const r=rival();return [r?.nom,purse.worn.cape,book.worn,purse.entree,purse.name.join(),lieu()].join('|')}
 const ecuDe=l=>{const e=wares.ecu.items[l.ecu]?l.ecu:starter.ecu,arme=e==='ecu'||e==='targe',b=blasons[l.blason]||blasons.croix;return stock('ecu-'+e+(arme?'-'+l.blason:''),()=>forgeShield(e,arme&&b.art))}
 function* habiller(r){
  const look=r.look?{...starter,...r.look}:null,coupe=look&&wares.armure.items[look.armure]?.coupe||''
  if(look)for(const n of [coupe,panoplieDe('heaume-'+look.heaume),panoplieDe('ecu-'+look.ecu)])if(n&&!figurines.recettes.has(n)){demander(n);for(let i=0;i<220&&!figurines.recettes.has(n);i++)yield 'attend'}
  yield* armoire13.tisser(look,b.team);yield
  const casque=wares.heaume.items[look?.heaume]?look.heaume:look?starter.heaume:'rond',tete=stock('heaume-'+casque,()=>forgeHead(casque));yield
  yield* prevoirCrin9(visageDe(r.nom),look?.armure,tete,false);yield
  const g=figurines.recettes.has(coupe)&&figurine('suit-'+coupe,0)||stock('suit',forgeSuit);yield;while(ajustage.relever(g,coupe))yield
  const ecu=look&&ecuDe(look),arme=r.arme||'sword',f=facon9({look},arme);yield;if(forges9[arme])stock('arme'+arme+(f&&'-'+f),()=>forgeWeapon(arme,f));yield;return [g,tete,ecu]}
 const calme=()=>(paused||ended)&&!stage
 function* dessous(r,[g,tete,ecu]){const v=visageDe(r.nom);for(const f of [()=>figure.prevoir(v),()=>prevoirCrin9(v,r.look?.armure||(r.look?starter.armure:undefined),tete),()=>debris.tailler?.(g,[tete,ecu])||[]])for(const _ of f()){yield;if(!calme())return}}
 function* prochain(){
  yield* forger(['mCombat'])
  const r=rival(),sien=r?.look?{...starter,...r.look}:null,mien=myLook(),L=[['azur',mien,apparat.portee()]];if(r)L.push(['gueules',sien,entreesDe[r.nom]])
  for(const [camp,l,entree9] of L){const blason=blasons[l?.blason]||blasons.croix;yield* presente.broder(blason);yield;yield* apparat.broder(entree9,l);yield;parade.etendard.preparer({camp,blason,cape:l&&wares.cape.items[l.cape]});yield}
  const pieces13=r&&!present(r)&&(yield* habiller(r))
  if(calme()){const d=lieu();if(ressorts.preparer?.(d))yield;if(piste?.preparer)yield* piste.preparer(d);yield}
  while(typeof rumeur==='object'&&rumeur.prevoir?.())yield;souffle13();yield
  for(const k in dressing)if(calme()&&dressing[k].raise&&!dressing[k].g){dressing[k].raise();dressing[k].g.visible=layout===k;yield}
  {const neuf=!pals.has(a),q=!stage&&palOf(a,a.look?.compagnon||'seul');if(q){if(neuf)q.g.visible=false;yield;for(let i=0;i<150&&!q.bete;i++)yield 'attend';const B=q.bete;if(B&&B.x===null&&!stage){B.vivre(1/60);yield;B.pose();B.x=null;B.absente=99;yield}}}
  if(calme()){A.recense();for(const de=performance.now();A.file.length&&calme()&&performance.now()-de<5e3;){const vu=!paused&&A.regarde?.();A.tour(paused?V.pas:vu?1.5:4,paused?4e6:vu?25e4:1e6,vu?0:1);yield 'attend'}}
  for(const p of [a,b])if(brasier.prevoir?.(p))yield
  if(pieces13&&calme())yield* dessous(r,pieces13)
  if(formesduel.armer&&calme()&&!roam.active){const arme=r?.arme||'sword';yield* formesduel.armer([[a.weapon,facon9(a,a.weapon)],...(r?[[arme,facon9({look:sien},arme)]]:[])],a.cloak)}
  if(typeof repit15==='object'&&repit15.apprets){yield* repit15.apprets(a);if(pieces13&&calme())yield* repit15.apprets(repit15.figurant(pieces13[0],visageDe(r.nom)))}
  yield* forger(V.pieds);yield* forger(V.menu);V.fini.duel=performance.now()}
 V.duel=ms=>{
  if(!figurines.pret||roam.active||wire||typeof tisser!=='function')return false;const s=signe();if(s!==V.signe){V.signe=s;V.suite=prochain()}
  return pousser('suite',ms)}
 function* relais(){while(V.suite){const r=V.suite.next();if(r.done)V.suite=null;yield r.value}}
 listeners.push(name=>{if(name==='round'&&V.suite&&!roam.active&&!wire){A.etaler(relais(),'prochain');A.travaux.unshift(A.travaux.pop())}})
 V.rue=['paveT','paveP','galetT','galetP','terreT','terreP','herbeT','herbeP','boisT','boisP','creuxT','creuxP','mouetteA','mouetteB','ailes']
 const attend=()=>A.reste()>0
 function* place(){
  if(typeof fete12==='object')fete12.tenir?.();if(typeof congeres12==='object')congeres12.commencer?.();yield
  while(attend()){A.avancer(veiled?30:V.pas);yield 'attend'}
  if(typeof tas14==='object')tas14.veiller?.();while(attend()){A.avancer(veiled?30:V.pas);yield 'attend'}
  V.debout=true;yield
  for(const p of crew){const k=p.id&&!p.live&&p.knight?.look?.monture;if(!k||k==='pied'||!steeds[k]||p.ride?.kind===k||!yard.ready)continue
   yield* broderBadge13(p.knight.look.blason);yield;mountUp(p,k,true);p.ride.m.castShadow=false;p.root.visible=false;yield}
  if(!veiled){A.recense();for(const de=performance.now();A.file.length&&!veiled&&performance.now()-de<5e3;){A.tour(V.pas,4e6,1);yield 'attend'}}
  if(typeof neige12==='object')for(let i=0;i<5&&!neige12.tenir?.();i++);while(attend()){A.avancer(veiled?30:V.pas);yield 'attend'}
  if(saisons12.but().sol>.3)yield* forger(['neigeT','neigeP']);yield* forger(V.rue);V.fini.ville=performance.now()}
 let bourg=false;V.ville=()=>{
  if(!builtTown||roam.active)return false;if(!bourg){bourg=true;V.debout=false;V.bourg=place()}
  if(veiled&&V.debout)return false
  if(pousser('bourg',veiled?30:V.pas))return true
  if(paused&&!veiled&&$('#menu')?.open&&alentour9.preparer&&!alentour9.pret){alentour9.preparer();if(A.travaux.length){A.avancer(V.pas);return true}}
  return false}
 listeners.push(name=>{if(name==='temps'||name==='fete')bourg=false})
 {const loge=A.loge,naitre=A.naitre;A.loge=()=>figurines.pret&&!roam.active&&A.capes()||V.duel(paused?V.pas:7)||loge();A.naitre=()=>naitre()||V.ville()}
}
//@@ menestrel.js
'use strict'
const menestrel12={airs:{},ordre:[],lu:{},voix:0}
{
 const M=menestrel12,F=grenier.F,{mouler,mode,souffle,masse,glisse,al,chance,voix}=grenier,va=(k,e=.3)=>k*al(1-e,1+e)
 const hz=n=>440*2**((n-69)/12),cordes=new Map(),nappes=new Map()
 function corde(n){
  const b=n-((n%2)+2)%2;let o=cordes.get(b);if(o)return o
  const f=hz(b),d=mix(1.7,.95,clamp((b-45)/36)),L=floor(F*d),x=new Float32Array(L),P=Math.round(F/f-.5),r=new Float32Array(P),q=max(2,Math.round(P*.17));let l=0
  for(let i=0;i<P;i++){l+=.55*((Math.random()*2-1)-l);r[i]=l}{const c=r.slice();for(let i=0;i<P;i++)r[i]=c[i]-.82*c[(i+P-q)%P]}let m9=0;for(const v of r)m9+=v/P;for(let i=0;i<P;i++)r[i]-=m9
  const g=Math.exp(-6.9/(mix(2.9,1.35,clamp((b-45)/36))*f)),s=mix(.36,.27,clamp((b-45)/36));for(let i=0;i<L;i++){const j=i%P,y=r[j];x[i]=y;r[j]=g*((1-s)*y+s*r[(j+1)%P])}
  const y=new Float32Array(L);for(let i=0;i<L;i++){const u=i*1.0014,k=floor(u),w=u-k;y[i]=x[i]+.72*(k+1<L?mix(x[k],x[k+1],w):0)}
  let e=0;for(let i=0;i<F*.25;i++)e+=y[i]*y[i];const k=.13/Math.sqrt(e/(F*.25)+1e-9);for(let i=0;i<L;i++)y[i]*=k
  mode(y,0,208,.045,.07);mode(y,0,398,.03,.06);mode(y,0,655,.018,.035);souffle(y,0,{a:.0004,d:.004,lo:900,hi:5200,k:.10})
  for(let i=0;i<900;i++)y[L-1-i]*=i/900;const B=sound.createBuffer(1,L,F);B.copyToChannel?B.copyToChannel(y,0):B.getChannelData(0).set(y);cordes.set(b,o={B,v:f*(P+.5)/F});return o
 }
 function tuyau(n){
  const b=n-((n%3)+3)%3;let o=nappes.get(b);if(o)return o;const f=Math.round(hz(b)),A=floor(F*.55),L=A+F,x=new Float32Array(L),H=[1,.30,.17,.045,.03,.012],ph=H.map(()=>al(0,6))
  let bruit=0,b2=0,c1=0;for(let i=0;i<L;i++){const s=i/F,u=(i-A)/F,vib=ease((s-.22)/.3)*.0042*sin(tau*5*u),q=tau*f*(i-A)/F+f*vib/5*1.1,att=1-Math.exp(-s*52),gonfle=.86+.14*ease((s-.06)/.3)+.05*sin(tau*5*u+1)*ease((s-.25)/.3);let y=0
   for(let h=0;h<H.length;h++)y+=H[h]*sin((h+1)*q+ph[h])*(h?1+.9*Math.exp(-s*26):1);bruit+=.42*((Math.random()*2-1)-bruit);b2+=.10*(bruit-b2);x[i]=y*att*gonfle*.5+(bruit-b2)*(.045+.5*Math.exp(-s*34))}
  const R9=floor(F*.06);for(let i=0;i<R9;i++){const w=i/R9,j=L-R9+i,k=A-R9+i;x[j]=x[j]*Math.cos(w*PI/2)**2+x[k]*Math.sin(w*PI/2)**2}
  let e=0;for(let i=A;i<L;i++)e+=x[i]*x[i];const k9=.10/Math.sqrt(e/F);for(let i=0;i<L;i++)x[i]*=k9;const B=sound.createBuffer(1,L,F);B.copyToChannel?B.copyToChannel(x,0):B.getChannelData(0).set(x);nappes.set(b,o={B,v:hz(b)/f,A:A/F,f:b});return o
 }
 const brancher=(B,v,g,q,vers)=>{const s=sound.createBufferSource(),n=sound.createGain();s.buffer=B;s.playbackRate.value=v;n.gain.value=g;s.connect(n);n.connect(vers||master);M.voix++;s.onended=()=>{M.voix--;try{s.disconnect();n.disconnect()}catch{}};s.start(sound.currentTime+max(0,q));return {s,n}}
 M.pincer=(n,g=.8,q=0,vers)=>{if(!audioOn()||M.voix>26)return null;const o=corde(n),b=n-((n%2)+2)%2;return brancher(o.B,o.v*2**((n-b)/12)*al(.9985,1.0015),g*al(.92,1.05),q,vers)}
 M.souffler=(n,g=.7,q=0,d=0,vers)=>{if(!audioOn()||M.voix>26)return null;const o=tuyau(n),v=o.v*2**((n-o.f)/12),r=brancher(o.B,v,0,q,vers),T0=sound.currentTime+max(0,q),G9=r.n.gain;r.s.loop=true;r.s.loopStart=o.A;r.s.loopEnd=o.A+1
  G9.setValueAtTime(0,T0);G9.linearRampToValueAtTime(g,T0+.028);const lache=(t1=sound.currentTime)=>{if(r.fini)return;r.fini=1;try{G9.cancelScheduledValues(t1);G9.setValueAtTime(g,max(t1,T0+.03));G9.linearRampToValueAtTime(0,max(t1,T0+.03)+.07);r.s.stop(max(t1,T0+.03)+.09)}catch{}};r.lacher=()=>lache();if(d)lache(T0+max(.05,d-.03))
  return r}
 mouler('peau12',.42,.085,5,x=>{const f=al(176,190);glisse(x,0,f*1.7,f,.10,1,.10);mode(x,0,f*1.59,.07,.55);mode(x,0,f*2.14,.05,.42);mode(x,0,f*2.9,.03,.24);souffle(x,0,{a:.0008,d:.011,lo:300,hi:2600,k:1.5});masse(x,0,160,84,.09,.5)})
 mouler('bord12',.16,.06,5,x=>{const f=al(640,720);mode(x,0,f,.016,.8);mode(x,0,f*1.78,.011,.6);mode(x,0,f*2.71,.007,.4);souffle(x,0,{a:.0004,d:.0045,lo:1200,hi:6800,k:1.8})})
 mouler('grelot12',.30,.035,6,x=>{for(let i=0;i<9;i++)mode(x,al(0,.035),al(3600,8200),al(.018,.05),va(.3,.6));souffle(x,0,{a:.002,d:.03,lo:4200,hi:11000,k:.5,n:1600})})
 mouler('mains12',.13,.07,8,x=>{const f=al(820,1250);souffle(x,0,{a:.0004,d:al(.006,.011),lo:500,hi:al(3200,5200),k:3});mode(x,0,f,.007,.6);mode(x,0,f*al(1.5,1.8),.005,.4);if(chance(.5))souffle(x,al(.004,.012),{a:.0004,d:.005,lo:700,hi:4200,k:1.1})})
 mouler('gant12',.2,.06,6,x=>{for(const r of [1,1.42,2.1,2.9])mode(x,0,al(900,1120)*r,al(.012,.03),va(.5));souffle(x,0,{a:.0004,d:.006,lo:900,hi:6200,k:2.2});masse(x,0,240,120,.016,.5)})
 mouler('gratte12',.42,.045,4,x=>{let q=0;for(let i=0;i<5;i++){souffle(x,q,{a:.012,d:.016,lo:al(1500,2100),hi:al(4300,6000),k:va(1.1),n:3800});mode(x,q+.01,al(2300,3300),.02,.12);q+=al(.055,.085)}})
 mouler('pietine12',.3,.09,6,x=>{masse(x,0,170,72,.05,1.2);mode(x,0,al(150,190),.03,.8);souffle(x,0,{a:.0008,d:.014,lo:200,hi:1900,k:2.6});for(let i=0;i<3;i++)mode(x,al(.004,.05),al(1300,3000),al(.006,.016),va(.22,.7))})
 mouler('fourreau12',.52,.05,3,x=>{const n=12;for(let i=0;i<n;i++){const u=i/(n-1);souffle(x,u*.26,{a:.01,d:.016,lo:1500+2200*u,hi:4000+4200*u,k:.1+.3*u*u})}const f=al(1900,2300);for(let i=0;i<5;i++)mode(x,.24,f*[1,1.51,2.2,2.8,3.5][i],al(.1,.2)/(1+.3*i),.12/(1+.4*i))})
 const voyelles={a:[700,1120,2450],e:[480,1700,2480],o:[500,860,2380],u:[330,760,2240],i:[300,2050,2900]}
 function gorge(x,q,d,f0,f1,v,k,{h=.03,souf=.12,rauque=0,trem=0,forme=(u)=>min(1,u*9)*(1-u)**.8,vers=v}={}){
  const i0=floor(q*F),n=min(x.length-i0,floor(d*F)),V0=voyelles[v],V1=voyelles[vers],R9=[0,0,0].map(()=>[0,0]);let p=0,a1=0,c1=0
  for(let i=0;i<n;i++){const u=i/n,s=i/F,f=mix(f0,f1,u)*(1+.012*sin(tau*5.5*s)+.02*(Math.random()-.5)+trem*sin(tau*7.5*s));p+=f/F;const w=p%1,bat=w<.45?.5-.5*Math.cos(tau*w/.9):w<.6?mix(1,-.25,(w-.45)/.15):-.25*(1-(w-.6)/.4),bruit=Math.random()*2-1,rude=rauque?1-rauque*.6*(floor(p)%2):1
   const src=s<h?bruit*.5:bat*rude+bruit*souf;let y=0;for(let j=0;j<3;j++){const fr=mix(V0[j],V1[j],u),bw=[85,110,170][j],r=Math.exp(-PI*bw/F),z=R9[j],o=src*(1-r)+2*r*Math.cos(tau*fr/F)*z[0]-r*r*z[1];z[1]=z[0];z[0]=o;y+=o*[1,.75,.4][j]}
   y=y-c1*.4;c1=y;x[i0+i]+=y*k*forme(u)}
 }
 mouler('rit12',.20,.05,7,x=>{const f=al(178,226);gorge(x,0,al(.13,.18),f*1.12,f*.9,chance(.7)?'a':'e',1,{h:.022,souf:.2});mode(x,.02,520,.03,.02)})
 mouler('pouffe12',.16,.035,4,x=>{const f=al(260,330);gorge(x,0,al(.10,.14),f,f*.84,'i',1,{h:.02,souf:.3})})
 mouler('sanglot12',.44,.045,5,x=>{const f=al(300,360);gorge(x,0,.13,f,f*1.12,'u',.9,{h:.03,souf:.25});gorge(x,.15,al(.2,.27),f*1.08,f*.72,'o',1,{h:.01,souf:.25,trem:.03,vers:'u'})})
 mouler('renifle12',.34,.03,3,x=>{for(const q of [0,.15])souffle(x,q,{a:.05,d:.02,lo:700,hi:3400,k:1.2})})
 mouler('ronfle12',1.05,.05,4,x=>{const i0=0,n=floor(.92*F);let l=0,b=0,p=al(0,6);for(let i=0;i<n;i++){const u=i/n,f=mix(24,31,u)*(1+.1*sin(p*.13));p+=tau*f/F;const g=max(0,sin(p))**1.6,e=Math.sin(PI*u)**.6,w=Math.random()*2-1;l+=.16*(w-l);b+=.02*(l-b);x[i0+i]+=(l-b)*g*e*2.4}mode(x,.1,240,.2,.03);gorge(x,.05,.8,88,96,'o',.35,{h:0,souf:.5,rauque:.5,forme:u=>sin(PI*u)})})
 mouler('siffle12',.95,.016,4,x=>{const n=floor(al(.72,.88)*F),h=va(1,.055),bas=al(.72,.82),v9=al(5.2,7),o9=al(0,tau);let p=al(0,tau);for(let i=0;i<n;i++){const u=i/n,f=980*h*mix(1,bas,u)*(1+.02*sin(o9+tau*v9*i/F));p+=tau*f/F;x[i]+=sin(p)*sin(PI*u)**.8*.5+(Math.random()*2-1)*.10*sin(PI*u)}})
 mouler('cri12',.52,.075,5,x=>{const f=al(196,238);gorge(x,0,al(.34,.44),f*.94,f*1.02,'e',1,{h:.018,souf:.14,rauque:.35,forme:u=>min(1,u*16)*(1-u)**.55,vers:'a'})})
 mouler('rugit12',1.0,.09,3,x=>{const f=al(120,142);gorge(x,0,.9,f*1.1,f*.84,'a',1,{h:.02,souf:.35,rauque:.9,trem:.02,forme:u=>min(1,u*9)*(1-u)**.5});gorge(x,.01,.8,f*1.52,f*1.2,'o',.5,{h:.02,souf:.3,rauque:.6})})
 mouler('hmpf12',.24,.04,4,x=>{const f=al(190,230);gorge(x,0,.2,f*1.15,f*.8,'u',1,{h:.02,souf:.4,forme:u=>min(1,u*12)*(1-u)**1.6})})
 mouler('hein12',.26,.045,3,x=>{const f=al(200,236);gorge(x,0,.22,f*.86,f*1.5,'e',1,{h:.014,souf:.15})})
 let pans=null;const ou=(x,z)=>{const dx=x-a.x,dz=z-a.z,L=hypot(dx,dz);return [clamp((dx*cos(yaw)-dz*sin(yaw))/8,-.7,.7),clamp(1.12-L/24)**1.3]}
 const canal=pan=>{if(!sound.createStereoPanner)return master;if(pans?.s!==sound)pans={s:sound,n:0,l:[0,1,2,3].map(()=>{const p=sound.createStereoPanner();p.connect(master);return p})};const p=pans.l[pans.n=(pans.n+1)%4];p.pan.value=pan;return p}
 M.dit=(k,p,{g=.5,v=1,q=0}={})=>{if(!audioOn())return null;const [pan,loin]=p&&p!==a?ou(p.x,p.z):[0,1];return loin<.03?null:voix(k,{g:g*loin,v:v*(p?p.timbre12??=p===a?1:al(.86,1.2):1),q,vers:canal(pan)})}
 const base={C:60,D:62,E:64,F:65,G:67,A:69,B:71},triades={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],5:[0,7,12]}
 const lire=k=>M.lu[k]??=(()=>{
  const A=M.airs[k],cle=A.cle||{},notes=[],acc=[],tam=[];let q=0
  for(const m of A.chant.matchAll(/([\^_=]?)([A-Ga-gz])([,']*)(\d*)(\/?)/g)){const L=m[2],d=(m[4]?+m[4]:1)*(m[5]?.5:1)/2;if(L!=='z'){const U=L.toUpperCase();let n=base[U]+(L!==U?12:0)+(m[1]==='^'?1:m[1]==='_'?-1:m[1]==='='?0:cle[U]||0);for(const c of m[3])n+=c===','?-12:12;notes.push({q,d,n})}q+=d}
  A.N=q;q=0;for(const m of (A.accords||'').matchAll(/([A-G])([#b]?)(m|7|5|):([\d.]+)/g)){const r=base[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)-12;acc.push({q,d:+m[4],n:triades[m[3]].map(v=>r+v)});q+=+m[4]}
  [...(A.tam||'').replace(/[|\s]/g,'')].forEach((c,i)=>{if(c!=='.')tam.push({q:i/2,c})});return {notes,acc,tam,N:A.N,bpm:A.bpm,tamN:(A.tam||'').replace(/[|\s]/g,'').length/2||A.N,accN:q||A.N}})()
 M.lire=lire
 const egrener={ronde:[[0,0,.8],[1,1,.5],[1,2,.5],[1.5,1,.35],[2,0,.62],[3,2,.5],[3,1,.45]],marche:[[0,0,.8],[1,1,.5],[1,2,.5],[2,2,.6],[3,1,.5],[3,0,.4]],berce:[[0,0,.7],[.5,1,.45],[1,2,.5],[1.5,1,.4],[2,2,.45],[2.5,1,.35]],vif:[[0,0,.7],[.5,1,.42],[.5,2,.42],[1,2,.5],[1.5,1,.42],[1.5,2,.42]]}
 const peau={D:['peau12',.62],t:['bord12',.42],g:['grelot12',.7]}
 M.suivre=(k,b,E,{luth=1,flute=1,tambour=1,g=1,style='ronde',haut=0,p=null}={})=>{
  if(!M.airs[k]||!audioOn())return;const A=lire(k),spb=60/A.bpm,avance=.12/spb;if(E.b===undefined||b<E.b-.5||b>E.b+2)E.b=b-.001;const de=E.b,a9=b+avance;if(a9<=de)return;E.b=a9
  const [,loin]=p&&p!==a?ou(p.x,p.z):[0,1];if(loin<.02)return;const G9=g*loin,tomber=(L,N,f)=>{for(const o of L){let n=Math.ceil((de-o.q)/N)*N+o.q;if(n<=de)n+=N;while(n<=a9){f(o,(n-b)*spb,n);n+=N}}}
  if(flute)tomber(A.notes,A.N,(o,q)=>{if(M.voix<24)M.souffler(o.n+haut,.44*flute*G9,q,o.d*spb*.94)})
  if(luth&&A.acc.length){const L=egrener[M.airs[k].style||style];for(const c of A.acc)for(const [u,i,v] of L)if(u<c.d)tomber([{q:c.q+u,n:c.n[i%c.n.length]+(i===0?-12:0)}],A.accN,(o,q)=>M.pincer(o.n<43?o.n+12:o.n,.5*v*luth*G9,q))}
  if(tambour)tomber(A.tam,A.tamN,(o,q,n)=>{const [m,v]=peau[o.c]||peau.D;voix(m,{g:v*tambour*G9*(abs(n%4)<.01?1.15:.9),v:al(.97,1.03),q})})
  if(rumeur?.musique){if(rumeur.musique.etat==='passage')rumeur.taire?.(.5);rumeur.musique.attente=max(rumeur.musique.attente||0,14)}
 }
 M.temps=(k,x)=>x*M.airs[k].bpm/60
 M.airs.ronde={nom:'La ronde du tilleul',sous:'On se donne la main, et ça tourne',bpm:112,cle:{F:1},style:'ronde',
  chant:'G2B2ABc2 | BAG2A2D2 | EFGABcdB | c2A2DFG2 | d2=f2edc2 | Bcd2A2G2 | EGABcABd | c2A2DFG2',
  accords:'G:4 D:4 Em:2 G:2 C:1 D:1 D:1 G:1 G:2 C:2 G:2 D:2 Em:2 C:2 C:1 D:1 D:1 G:1',tam:'D.tgD.tg D.tgD.tg DtgtDtgt D.D...Dg'}
 M.airs.gigue={nom:'La gigue des sabots',sous:'Les pieds d\u2019abord, la tête après',bpm:120,cle:{F:1},style:'vif',
  chant:'EAzAcBAG | ABcAd2B2 | cezedcBA | BcdBe/d/c/B/A2 | aezecABc | dBGBd2ed | cezedcBG | ABcde/d/c/B/A2',
  accords:'Am:4 D:2 G:2 Am:2 C:2 G:2 Em:1 Am:1 Am:4 G:4 C:2 G:2 Am:2 Em:1 Am:1',tam:'DtgtDtgt DtgtDtgt DtttDttt DtDt..D.'}
 M.airs.ours={nom:'L\u2019ours est descendu',sous:'Lourd, très lourd, et content de l\u2019être',bpm:88,cle:{B:-1},style:'marche',
  chant:'D2D2F2ED | A2GFG2E2 | FEFEFGA2 | d2A2FED2 | D2D2F2GA | c2AGA2F2 | GFGFGA_B2 | A2F2EC D2',
  accords:'Dm:4 F:2 C:2 Dm:2 F:2 Bb:1 F:1 A:1 Dm:1 Dm:4 F:4 C:2 G:1 Bb:1 Dm:1 F:1 A:1 Dm:1',tam:'D.D.D.D. D.tgD.tg DgDgDgDg D.D.t.D.'}
 M.airs.berceuse={nom:'Berceuse du petit dragon',sous:'Doucement : il vient de s\u2019endormir',bpm:84,cle:{B:-1},style:'berce',
  chant:'A3GF2 | c4A2 | B3AG2 | A6 | d3cB2 | c2A2F2 | G3AE2 | F6 | f3ed2 | c4A2 | B2d2c2 | A6 | B3AG2 | A2F2D2 | G2A2E2 | F6',
  accords:'F:3 F:3 Gm:3 F:3 Bb:3 F:3 C7:3 F:3 Dm:3 F:3 Gm:3 F:3 Gm:3 Dm:3 C7:3 F:3',tam:'g..... ..g...'}
 M.airs.marche={nom:'La marche des heaumes',sous:'Le menton haut, et on lève les pieds',bpm:104,cle:{F:1,C:1},style:'marche',
  chant:'D3FA2A2 | BAGFE4 | E3GB2B2 | cBAGF4 | d3cB2A2 | GABcd2A2 | B2GEF2A2 | E2FED4',
  accords:'D:4 A:4 Em:4 A:2 D:2 D:2 G:1 D:1 G:2 D:2 G:2 D:2 A:2 D:2',tam:'D.t.D.tt D.t.DDtg'}
 M.airs.port={nom:'Le port au matin',sous:'La brume se lève, les mouettes d\u2019abord',bpm:96,cle:{F:1},style:'ronde',
  chant:'E2GAB2BA | GABGE4 | D2FGA2AG | FGAFD4 | E2GAB2e2 | dBAGA4 | G2ABAGFD | E6z2',
  accords:'Em:4 Em:4 D:4 D:4 Em:4 G:2 D:2 G:2 D:2 Em:4',tam:'D..tD.t.'}
 M.ordre.push('ronde','gigue','ours','berceuse','marche','port')
}
//@@ mimes.js
'use strict'
const mimes12={liste:{},ordre:[],de:p=>p?.mime12?.sort?null:p?.mime12?.cle||null}
{
 const M=mimes12,Z=menestrel12,riche=!R.software,exp=Math.exp
 const pic=(x,a9,b9)=>{const u=(x-a9)/(b9-a9);return u<=0||u>=1?0:sin(PI*u)},fen=(x,a9,b9,c,d)=>ease((x-a9)/(b9-a9))-ease((x-c)/(d-c)),bond=(x,a9,T9,h)=>{const u=(x-a9)/T9;return u<=0||u>=1?0:4*h*u*(1-u)}
 const ecrase=(x,a9,k=.13)=>x<a9?0:exp(-(x-a9)/k)*min(1,(x-a9)/.03)
 const met=(v,x,y,z)=>{v[0]=x;v[1]=y;v[2]=z},vers=(v,x,y,z,k)=>{v[0]=mix(v[0],x,k);v[1]=mix(v[1],y,k);v[2]=mix(v[2],z,k)}
 const pied=(o,i,x,y,z,pointe=0,ouvre=i?-.08:.08)=>{const q=o.P[i];q[0]=x;q[1]=.151+y;q[2]=z;q[3]=pointe;q[4]=ouvre;o.wp=1},glissePied=(o,i,x,z,k,pointe=0,ouvre=i?-.08:.08,arc=.05)=>{const q=o.P[i];q[0]=mix(q[0],x,k);q[2]=mix(q[2],z,k);q[3]=mix(q[3],pointe,k);q[4]=mix(q[4],ouvre,k);q[1]+=arc*4*k*(1-k);o.wp=1}
 const poses=()=>({px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,bas:0,haut:0,tour:0,dx:0,dz:0,a:[0,0,0],b:[0,0,0],ca:null,cb:null,wa:1,wb:1,va:0,vb:0,P:[[0,0,0,0,0],[0,0,0,0,0]],wp:0,genou:0,vif:1})
 const plat=o=>{for(const k of ['px','py','pz','rx','ry','rz','tx','ty','tz','bas','haut','tour','dx','dz','wp','genou','va','vb'])o[k]=0;met(o.a,-.53,-.02,-.04);met(o.b,.53,-.02,-.04);o.ca=o.cb=null;o.wa=o.wb=o.vif=1;for(const i of [0,1]){const f=i?1:-1,q=o.P[i];q[0]=f*.252;q[1]=.151;q[2]=f*.044;q[3]=0;q[4]=-.08*f}return o}
 const hanche=(o,k=1,h=0)=>{vers(o.a,-.46,.05+h,-.10,k);vers(o.b,.46,.05+h,-.10,k);if(k>.3){o.ca=[-1,.05,.42];o.cb=[1,.05,.42]}}
 const croise=(o,k,c)=>{vers(o.a,.20,.24,-(c+.08),k);vers(o.b,-.20,.34,-(c+.16),k);if(k>.3){o.ca=[-.95,-.42,-.05];o.cb=[.95,-.42,-.05]}}
 const suivrePas=(o,i,L,b)=>{
  let k=-1;for(let n=0;n<L.length;n++)if(L[n][0]<=b)k=n;const m=L[k<0?L.length-1:k],d=L[(k<0?L.length-2:k-1+L.length)%L.length],u=k<0?1:clamp((b-m[0])/max(.01,m[1]-m[0])),f=i?1:-1,hx=f*.252,hz=f*.044,libre=m[7]==='l'
  const lieu=q=>{const w=q[6]||0;if(q[7]==='l')return [q[2]+hx,q[3]+hz,q[4],q[5],-.08*f];const X=q[2]+cos(w)*hx+sin(w)*hz-o.dx,Z9=q[3]-sin(w)*hx+cos(w)*hz-o.dz,c=cos(o.tour),s=sin(o.tour);return [c*X-s*Z9,s*X+c*Z9,0,0,-.08*f+angleDiff(w,o.tour)]}
  const A9=lieu(d),B9=lieu(m),e=ease(u),arc=libre?0:m[4]*4*u*(1-u),decolle=libre?0:-.5*sin(PI*min(1,u*1.6))*(u<.62?1:0)*min(1,m[4]*6)
  pied(o,i,mix(A9[0],B9[0],e),mix(A9[2],B9[2],libre?sin(PI/2*u):e)+arc,mix(A9[1],B9[1],e),mix(A9[3],B9[3],e)+decolle,A9[4]+angleDiff(B9[4],A9[4])*e)
 }
 const danse=(o,G,D9,b)=>{suivrePas(o,0,G,b);suivrePas(o,1,D9,b)}
 const rebond=(b,h=.085)=>h*abs(cos(PI*b))**1.4
 Object.assign(M.liste,{
  salut:{nom:'Saluer',T:1.95,selle:1,fait(o,x,S){
   const pre=pic(x,0,.32),k=fen(x,.2,.44,1.24,1.66),j=fen(x,1.14,1.28,1.44,1.9),t9=fen(x,.22,.44,1.5,1.86);o.wa=S.selle?0:1;vers(o.a,-.50,-.10,.02,k);vers(o.b,.40,1.0,-.44,k);vers(o.b,.70,.86,-.50,j);o.b[1]-=.10*pre;o.b[2]+=.10*pre;if(k>.3)o.cb=[1,-.35,.15]
   o.rx=.09*k-.05*pre-.12*j;o.tx=.12*k-.26*j;o.ry=-.14*k+.16*j;o.bas=.05*pre-.03*k;o.py=.02*k;for(const i of [0,1])glissePied(o,i,(i?1:-1)*.165,0,t9,0,i?-.42:.42,.05)},
   bruit(p,x,une){une('t',.44,()=>{Z.dit('gant12',p,{g:.34});if(!p.ride)Z.dit('bord12',p,{g:.18,v:.7})})},mine:x=>x>.3?'sourire':null},
  reverence:{nom:'S\u2019incliner',T:3.1,fait(o,x,S){
   const ou=fen(x,.04,.42,.52,.95),k=fen(x,.42,1.02,1.86,2.62),r=fen(x,.12,.56,2.34,2.86);vers(o.a,-.86,.52,-.18,ou);vers(o.b,.86,.58,-.22,ou);vers(o.b,.05,.24,-(S.v+.12),k);vers(o.a,-.92,.40,.20,k);o.rx=.13*ou-.72*k;o.tx=.16*ou-.30*k+.10*pic(x,1.3,1.8);o.bas=.05*ou+.19*k;o.pz=.10*k;o.px=-.05*k;o.ry=.10*k
   glissePied(o,1,.16,.40,r,-.42*1,-.35);glissePied(o,0,-.24,-.14,r,0,.12)},
   bruit(p,x,une){une('p',.4,()=>Z.dit('gant12',p,{g:.12,v:.8}))},mine:()=>'sourire'},
  rire:{nom:'Rire',T:3.7,selle:1,fait(o,x,S){
   const I=pic(x,0,.36),A9=fen(x,.26,.5,1.5,1.8),B9=fen(x,1.52,1.86,2.7,3.06),C9=fen(x,2.8,3.04,3.34,3.66),s=x<2.75?max(0,sin(tau*4.7*(x-.32)))*ease((x-.3)/.1)*(1-.45*ease((x-2.1)/.6)):0,tape=[1.96,2.24,2.5].reduce((q,t9)=>max(q,pic(x,t9-.16,t9+.10)),0)
   vers(o.a,-.17,.10,-(S.v+.10),max(A9,B9));vers(o.b,.17,.06,-(S.v+.10),A9);vers(o.b,.40,.16+.26*tape,-.42,B9);vers(o.b,.24,.86,-.58,C9);if(A9>.3)o.ca=[-1,-.4,.2];o.rx=.08*I+.30*A9-.42*B9+.10*s*(A9-B9);o.tx=.18*I+.34*A9+.05*B9+.12*s-.14*C9;o.py=-.035*s;o.bas=.04*A9+.14*B9+.035*s;o.rz=.07*sin(x*3.1)*(A9+B9);o.tz=.10*sin(x*4.3)*A9-.12*C9;o.ry=.10*sin(x*2.3)*A9;o.pz=.05*B9;o.vif=1.9
   if(B9>.02){glissePied(o,0,-.34,-.06,B9,0,.2,.04);glissePied(o,1,.32,.10,B9,0,-.2,.04)}},
   bruit(p,x,une){for(let i=0;i<11;i++)une('h'+i,.36+i/4.7,()=>Z.dit('rit12',p,{g:.5*(i<7?1:.62),v:1.1-.022*i}));for(const [i,t9] of [1.96,2.24,2.5].entries())une('c'+i,t9+.02,()=>{Z.dit('gant12',p,{g:.26,v:.86});foley(420,150,.06,.05)});une('f',3.0,()=>Z.dit('pouffe12',p,{g:.3}))},mine:()=>'rire'},
  applaudir:{nom:'Applaudir',T:3.1,selle:1,fait(o,x,S){
   const k=fen(x,.02,.24,2.76,3.06),h=ease((x-1.5)/.5)*(1-ease((x-2.7)/.3)),w=tau*3.7*(x-.18),f=.5+.5*cos(w),y=mix(.34,.52,h),z=mix(-(S.c+.24),-(S.c+.30),h);for(const [v,s] of [[o.a,-1],[o.b,1]])vers(v,s*(.115+.21*f),y+(s>0?.03:-.02),z,k);o.ca=[-1,-.35,.1];o.cb=[1,-.35,.1]
   o.rx=.05*k+.10*h;o.tx=.10*k+.12*h;o.py=.02*(1-f)*k;o.bas=(.03+.03*(1-f))*k;o.rz=.05*sin(x*2.6)*k;o.tz=.10*sin(x*2.6+.6)*k;o.ry=.12*sin(x*1.7)*k;o.haut=h>.5?.05*abs(sin(w/4)):0;o.vif=2.2},
   bruit(p,x,une){for(let i=0;i<10;i++)une('m'+i,.18+(i+.5)/3.7-.012,()=>{Z.dit('gant12',p,{g:.26+.014*i,v:.94+.02*(i%3)});if(i%2)Z.dit('mains12',p,{g:.22})})},mine:()=>'rire'},
  coucou:{nom:'Faire coucou',T:2.7,selle:1,fait(o,x,S){
   const k=fen(x,.08,.34,2.3,2.66),d=S.selle?0:fen(x,1.3,1.5,2.24,2.56),w=sin(tau*2.5*(x-.3));o.wa=S.selle?0:1;vers(o.b,.60+.17*w,1.12-.05*abs(w),-.24,k);vers(o.a,-.60+.17*w,1.10-.05*abs(w),-.24,d);o.cb=k>.3?[1,-.5,.3]:null;o.rz=(.10-.10*d)*k+.05*w*k;o.px=.05*k*(1-d);o.tz=-.13*k*(1-d)+.08*w*d;o.tx=.10*k;o.rx=.05*k;o.py=.02*abs(w)*k
   if(!S.selle){const s=fen(x,.2,.4,2.2,2.5)*.06*(.5+.5*abs(sin(tau*1.25*(x-.3))));o.haut=.10*pic(x,1.32,1.60)+s;for(const i of [0,1])pied(o,i,(i?1:-1)*.235,-s*.8,(i?1:-1)*.044,-s*4.6)}o.vif=1.35},
   bruit(p,x,une){une('h',.3,()=>Z.dit('hein12',p,{g:.34,v:1.16}));une('g',1.62,()=>foley(420,160,.06,.05))},mine:()=>'rire'},
  montrer:{nom:'Montrer du doigt',T:3.0,selle:1,fait(o,x,S){
   const c=fen(x,.04,.30,.78,.98),pre=pic(x,.72,1.06),k=fen(x,.94,1.10,2.5,2.92),j=pic(x,1.44,1.62)+pic(x,1.74,1.92);o.wa=S.selle?0:1;vers(o.a,-.30,1.03,-.52,c);if(c>.3)o.ca=[-1,.2,-.1];vers(o.b,.62,.30,.10,pre);vers(o.b,.58,1.0+.03*j,-(.92+.07*j),k);if(k>.3)o.cb=[1,-.4,.1];vers(o.a,-.62,.12,.14,k);if(!S.selle&&k>.3)o.ca=[-1,.05,.42]
   o.ty=.55*sin((x-.1)*6.6)*c;o.ry=.12*sin((x-.1)*6.6)*c-.30*pre+.26*k;o.rx=.04*c+.10*pre-.17*k;o.tx=.04*c+.05*k;o.pz=.04*pre-.09*k;o.bas=.02*c+.05*pre+.08*k+.02*j;o.rz=-.05*k
   if(!S.selle){glissePied(o,1,.24,-.28,k,0,-.02,.10);glissePied(o,0,-.27,.17,k,-.10,.35,.03)}o.vif=1.5},
   bruit(p,x,une){une('l',1.04,()=>{Z.dit('hein12',p,{g:.44,v:.98});foley(900,300,.06,.05)})},mine:x=>x<.9?'calme':'surpris'},
  assis:{nom:'S\u2019asseoir',T:0,sol:1,fait(o,x,S){
   const pre=pic(x,0,.34),k=ease((x-.16)/.34),plouf=ecrase(x,.5,.12),r=sin(x*1.9),c=x%11,dos=fen(c,5.2,5.9,8.6,9.3)*(x>6?1:0),tape=x>2?max(0,sin(x*7.4))*fen(c,2,2.4,4.2,4.6):0;o.bas=.07*pre+.455*k+.035*plouf-.008*r*k;o.pz=-.05*pre+.15*k;o.rx=.05*pre-.20*k+.05*plouf+.30*dos+.012*r;o.tx=.14*k-.10*plouf+.06*dos;o.ty=.42*sin(x*.52)*k*(1-.4*dos);o.tz=.06*sin(x*.7)*k;o.ry=.05*sin(x*.43)*k
   vers(o.a,-.62,.40,-.34,pre);vers(o.b,.62,.40,-.34,pre);vers(o.a,-.30,.28,-.50,k);vers(o.b,.30,.28+.035*tape,-.50,k);vers(o.a,-.54,-.10,.42,dos);vers(o.b,.54,-.10,.42,dos);if(k>.3&&dos<.5){o.ca=[-1,-.4,.1];o.cb=[1,-.4,.1]}
   for(const i of [0,1]){const f=i?1:-1;pied(o,i,mix(f*.252,f*.27,k),.10*4*k*(1-k)+(i?.05*tape:0),mix(f*.044,-.42-(i?.05:0)-.10*dos,k),(i?.25*tape:0)*k,mix(-.08*f,-.24*f,k))}o.genou=k},
   bruit(p,x,une){une('p',.5,()=>{foley(300,80,.2,.12);Z.dit('pietine12',p,{g:.34,v:.8});M.nuage(p,7,1.4,.3)})},mine:x=>x%11>5.4&&x%11<9?'dort':'sourire'},
  gratter:{nom:'Se gratter le heaume',T:3.3,selle:1,fait(o,x,S){
   const k=fen(x,.08,.36,1.72,2.0),g=sin(tau*5.4*x)*fen(x,.36,.5,1.56,1.7),h=S.selle?0:fen(x,2.0,2.22,2.86,3.22);o.wa=S.selle?0:1;vers(o.b,.47+.02*g,1.20+.055*g,-.12,k);if(k>.3)o.cb=[1,.05,.25];if(!S.selle){vers(o.a,-.46,.05,-.10,k);if(k>.3)o.ca=[-1,.05,.42]}vers(o.a,-.72,.34,-.40,h);vers(o.b,.72,.34,-.40,h);if(h>.3){o.ca=[-.5,-1,.3];o.cb=[.5,-1,.3]}
   o.tz=-.26*k+.03*g+.16*h;o.tx=.20*k-.05*h;o.ty=-.24*k+.10*sin(x*2.2)*k;o.rz=-.07*k+.02*h;o.px=.05*k;o.py=.05*h;o.rx=.05*k;o.bas=.02*k+.03*h;o.vif=1.7},
   bruit(p,x,une){for(let i=0;i<3;i++)une('g'+i,.40+i*.42,()=>Z.dit('gratte12',p,{g:.40,v:1+.05*i}));une('q',2.1,()=>Z.dit('hein12',p,{g:.34,v:.92}))},mine:x=>x<2?'calme':'surpris'},
  pleurer:{nom:'Pleurer',T:4.3,selle:1,fait(o,x,S){
   const k=fen(x,.10,.46,3.3,3.66),e=fen(x,3.42,3.7,3.94,4.24),s=[.62,1.36,2.12,2.84].reduce((q,t9)=>q+(x>t9&&x<t9+.52?abs(sin(tau*3.1*(x-t9)))*(1-(x-t9)/.6):0),0),l=fen(x,1.2,1.8,2.7,3.2);for(const [v,f] of [[o.a,-1],[o.b,1]])vers(v,f*.17,.90,-.62,k);vers(o.b,.22,.80,-.60,e);if(k>.3){o.ca=[-1,-.75,.2];o.cb=[1,-.75,.2]}
   o.rx=-.20*k-.12*l+.09*s;o.tx=-.24*k+.34*l*(.6+.4*sin(x*2.1))+.05*s;o.py=.045*s;o.bas=.06*k+.07*l-.03*s;o.tz=.13*sin(x*2.0)*k;o.rz=.06*sin(x*2.0+.7)*k;o.pz=.05*k;o.vif=1.7
   if(!S.selle)for(const i of [0,1])glissePied(o,i,(i?1:-1)*.19,.02,k,0,i?.24:-.24,.03)},
   bruit(p,x,une,S){for(const [i,t9] of [.62,1.36,2.12,2.84].entries())une('s'+i,t9,()=>Z.dit('sanglot12',p,{g:.5,v:1.04-.04*i}));une('n',3.66,()=>Z.dit('renifle12',p,{g:.5}));if(x>.8&&x<3.3&&(S.larme=(S.larme||0)-S.d)<0){S.larme=.045;M.larmes(p)}},mine:()=>'triste'},
  bouder:{nom:'Bouder',T:0,fait(o,x,S){
   const k=ease((x-.06)/.34),u=ease((x-.42)/.42),c=x<2.4?9:(x-2.4)%6.2,v=fen(c,1.0,1.3,2.5,2.66),h=pic(x,.40,.72)+pic(c,2.6,2.96),tape=max(0,sin(x*9.4))*(1-v)*(x>1.2?1:0)*(c%3.1<2.2?1:0);croise(o,k,S.c);o.tour=2.15*u;o.ty=.50*u-1.42*v;o.tx=.24*u-.14*v+.10*h;o.ry=.06*u-.34*v;o.rx=.09*k+.06*h;o.py=.05*h;o.rz=-.06*u;o.px=-.06*u;o.tz=.06*u;o.bas=.02*k
   for(const i of [0,1]){const f=i?1:-1,q=pic(x,.42+(i?0:.2),.74+(i?0:.2));pied(o,i,f*.20,.06*q,f*.05-(i?.10*u:0),i?.42*tape*u:0,-.10*f-(i?.30*u:0))}},
   bruit(p,x,une){une('h',.5,()=>Z.dit('hmpf12',p,{g:.6}));const n=floor((x-2.4)/6.2);if(n>=0&&n<9)une('r'+n,2.4+n*6.2+2.66,()=>Z.dit('hmpf12',p,{g:.5,v:.94}));const q=floor(x*9.4/tau);if(x>1.2&&(x<2.4||((x-2.4)%6.2)%3.1<2.2)&&q<200)une('p'+q,(q+.52)*tau/9.4,()=>Z.dit('bord12',p,{g:.10,v:.62}))},mine:()=>'furieux'},
  ronfler:{nom:'Ronfler',T:0,fait(o,x,S){
   const C9=8.4,c=x<.5?0:(x-.5)%C9,e=ease(x/.5),v=fen(c,6.10,6.24,7.5,8.2),d=e*(1-v),p9=c<6.2?c/6.2:0,ch=ease((c-3.2)/2.9)**2*(c<6.2?1:0),r=sin(tau*(c/2.05)-PI/2)*.5+.5,at=ecrase(c,6.22,.16)*(c>6.2?1:0),re=fen(c,6.5,6.7,7.3,7.6)
   o.tx=-.44*d+.12*r*d+.10*v;o.tz=.16*sin(c*.8)*d;o.rx=-.10*d+.10*r*d-.40*ch*d+.16*at+.05*v;o.pz=-.16*ch*d;o.rz=.05*sin(c*1.02)*d;o.py=.035*r*d;o.bas=.045*d+.03*ch+.14*at;o.ty=.75*sin((c-6.5)*7.4)*re
   vers(o.a,-.46,-.20,-.10-.22*ch,d);vers(o.b,.46,-.20,-.10-.22*ch,d);vers(o.a,-.72,.36,-.40,v);vers(o.b,.72,.36,-.40,v);const q=ease((c-6.02)/.20)*(1-ease((c-7.9)/.4));glissePied(o,1,.26,-.36,q,0,-.08,.12);pied(o,0,-.252,0,-.044,-.35*q,.08);o.wp=1},
   bruit(p,x,une,S){if(x<.5)return;const n=floor((x-.5)/8.4),c=(x-.5)-n*8.4;for(let i=0;i<3;i++){une('i'+n+i,.5+n*8.4+i*2.05,()=>{if(!S.muet)Z.dit('ronfle12',p,{g:.62})});une('o'+n+i,.5+n*8.4+i*2.05+1.08,()=>{Z.dit('siffle12',p,{g:.42});M.zed(p,0);later(()=>M.zed(p,1),260);later(()=>M.zed(p,2),520)})}une('b'+n,.5+n*8.4+6.2,()=>{Z.dit('pietine12',p,{g:.4});Z.dit('hein12',p,{g:.6});M.nuage(p,4,1.1,.22)})},mine:(x,S)=>x>.5&&(x-.5)%8.4>6.2&&(x-.5)%8.4<7.8?'surpris':'dort'},
  epee:{nom:'Lever l\u2019épée',T:3.5,selle:1,arme:[.40,3.0],fait(o,x,S){
   const m=fen(x,.04,.28,.40,.62),k=fen(x,.42,.80,2.44,2.84),r=fen(x,2.52,2.84,3.0,3.40),e=bond(x,.98,.36,.12)+bond(x,1.42,.30,.07);o.wa=S.selle?0:1;vers(o.b,-.22,.02,-(S.v+.10),m);vers(o.b,.46,1.10,-.22,k);vers(o.b,-.20,.04,-(S.v+.12),r);if(!S.selle){vers(o.a,-.46,.05,-.10,max(k,m*.6));if(k>.3)o.ca=[-1,.05,.42]}
   o.ry=.26*m-.10*k+.22*r;o.rx=-.10*m+.15*k-.08*r;o.tx=-.16*m+.26*k-.14*r;o.rz=.05*k;o.px=-.03*k;o.bas=.06*m-.02*k+.06*pic(x,.84,1.02)+.09*ecrase(x,1.34)+.05*ecrase(x,1.72);if(!S.selle)o.haut=e;o.point=[.02*sin(x*3),mix(.4,1.46,k)];const q=fen(x,.5,.78,2.6,2.96);if(!S.selle){glissePied(o,0,-.34,-.10,q,0,.2);glissePied(o,1,.32,.12,q,0,-.3)}},
   bruit(p,x,une){une('f',.38,()=>Z.dit('fourreau12',p,{g:.55}));une('c',.92,()=>{Z.dit('cri12',p,{g:.62});M.eclat(p)});une('b',1.34,()=>{Z.dit('pietine12',p,{g:.3});M.nuage(p,5)});une('r',2.96,()=>{Z.dit('fourreau12',p,{g:.34,v:.8});fight.clink?.(.3,'arme')})},mine:x=>x>.8&&x<2.4?'dents':'sourire'},
  haka:{nom:'Haka des lices',T:9.2,fait(o,x,S){
   const B9=.56,b=(x-.1)/B9,k=fen(x,.02,.26,8.5,9.1),larg=k,n=floor(b);o.bas=.16*k;o.rx=-.10*k;o.tx=.16*k;let frappe=0
   const G=[[-.36,.02,-.44],[.36,.02,-.44]];for(const [i,v] of [o.a,o.b].entries())vers(v,...G[i],k);o.ca=[-1,.1,.1];o.cb=[1,.1,.1]
   const coup=(t9,l=.42)=>{const u=b-t9;return u<-l||u>l*1.3?0:u<0?ease((u+l)/l):1-ease(u/(l*1.3))},lever=t9=>pic(b,t9-.5,t9)
   for(const t9 of [1,1.5,2.5,3]){const c=lever(t9);for(const [i,v] of [o.a,o.b].entries()){v[1]+=.30*c;v[0]+=(i?1:-1)*.10*c}o.bas-=.04*c;frappe=max(frappe,coup(t9,.2))}
   for(const [t9,i] of [[4,1],[5,0]]){const c=pic(b,t9-.62,t9),q=fen(b,t9-.1,t9+.02,t9+.55,t9+.85),f=i?1:-1;if(b>3.3&&b<5.8)pied(o,i,f*(.42+.10*c),.34*c,f*.044-.10*c,.1*c,-.3*f);vers(o.a,-.30,.44,-.98,q);vers(o.b,.30,.44,-.98,q);o.px-=f*.12*c;o.rz+=f*.12*c;o.ry+=-f*.20*q}
   for(let i=0;i<4;i++){const t9=6+i*.5,q=fen(b,t9-.36,t9-.02,t9+.10,t9+.34),v=i%2?o.a:o.b,f=i%2?-1:1;vers(v,-f*.05,.42,-(S.c+.12),q);o.rx+=.10*q;o.ry+=f*.14*q}
   for(const [t9,g] of [[8.3,0],[9.3,1]]){const q=fen(b,t9-.5,t9-.12,t9+.30,t9+.62),L=g?o.b:o.a,D9=g?o.a:o.b,f=g?1:-1;vers(L,f*.36,.88,-.46,q);vers(D9,f*.16,.52,-.58,q);if(q>.3){if(g){o.cb=[.3,-1,-.2];o.ca=[-1,0,-.2]}else{o.ca=[-.3,-1,-.2];o.cb=[1,0,-.2]}}o.ry+=-f*.26*q;o.tx+=.05*q}
   {const q=fen(b,10,10.4,11.1,11.5),w=sin(tau*2.4*b)*.05;vers(o.a,-.62+w,1.06,-.24,q);vers(o.b,.62+w,1.06,-.24,q);o.rx+=.20*q;o.tx+=.14*q}
   {const pr=pic(b,11.2,12.0),e=bond(b,11.86,1.0,.44),q=fen(b,12.8,12.95,14.6,15.1),w=sin(x*30)*.012;o.bas+=.16*pr+.12*q+.12*ecrase(b,12.86,.3)-.12*(e>0?1:0)*min(1,e*5);vers(o.a,-.60,-.10,.14,pr);vers(o.b,.60,-.10,.14,pr);o.haut=e;if(e>0){vers(o.a,-.74,.86,-.2,min(1,e*4));vers(o.b,.74,.86,-.2,min(1,e*4))}
    vers(o.a,-.86,.30+w,-.56,q);vers(o.b,.86,.30-w,-.56,q);if(q>.3){o.ca=[-.3,1,.2];o.cb=[.3,1,.2]}o.rx-=.24*q;o.tx+=.34*q+w*2;o.ty+=.10*sin(x*5)*q
    if(b<=3.3||b>=5.8)for(const i of [0,1]){const f=i?1:-1;pied(o,i,mix(f*.252,f*.42,larg),.12*4*ease((x-.02)/.24)*(1-ease((x-.02)/.24))+(e>0?.16*min(1,e*4):0),f*.044,e>0?-.3*min(1,e*4):0,-.30*f*larg)}}
   o.bas+=.05*frappe;o.vif=2.1},
   bruit(p,x,une){const T9=q=>.1+q*.56,P9=(k,q,f)=>une(k,T9(q),f);P9('0',.3,()=>{Z.dit('pietine12',p,{g:.7});M.nuage(p,9)});for(const [i,q] of [1,1.5,2.5,3].entries())P9('c'+i,q,()=>{Z.dit('gant12',p,{g:.5,v:.84});Z.dit('mains12',p,{g:.4,v:.8})});for(const q of [4,5])P9('p'+q,q,()=>{Z.dit('pietine12',p,{g:.9});Z.dit('cri12',p,{g:.5,v:.8});M.nuage(p,7,2,.36)})
    for(let i=0;i<4;i++)P9('t'+i,6+i*.5,()=>Z.dit('gant12',p,{g:.46,v:.7}));for(const q of [8.3,9.3])P9('a'+q,q-.05,()=>{Z.dit('gant12',p,{g:.5,v:1.05});Z.dit('cri12',p,{g:.42,v:.92})});P9('l',10.3,()=>Z.dit('cri12',p,{g:.5,v:1.08}));P9('s',12.86,()=>{Z.dit('pietine12',p,{g:1.1,v:.8});M.boum(p)});P9('r',13.0,()=>Z.dit('rugit12',p,{g:.95}))},mine:x=>x>6.9?'dents':'furieux'}})
 const RG=[[1.58,2,-.68,0,.07,0],[4.6,5,-.34,0,.06,0],[6.5,7,.30,-.34,.26,.5,0,'l'],[7.5,8,0,0,.08,0,.9],[9.5,10,0,0,.13,0,3.9],[11.5,12,0,0,.10,0,tau],[14.2,14.5,-.02,.05,.20,-.5,tau,'l'],[14.7,15,-.08,0,0,0,tau],[15.55,16,-.34,0,.07,0,tau]],
  RD=[[.6,1,-.34,0,.06,0],[2.5,3,-.30,-.34,.26,.5,0,'l'],[3.5,4,-.34,0,.05,0],[5.58,6,0,0,.07,0],[8.5,9,0,0,.13,0,2.4],[10.5,11,0,0,.13,0,5.5],[12.1,12.5,0,0,.05,0,tau],[14.2,14.5,.02,.05,.20,-.5,tau,'l'],[14.7,15,.08,0,0,0,tau]]
 M.liste.ronde={nom:'Danser la ronde',T:0,danse:1,air:'ronde',tours:16,fait(o,x,S){
  const b0=x*112/60,b=b0%16,bis=floor(b0/16)%2,tot=b>15.2?b-16:b,va=q=>ease((tot-q)/.75);o.dx=-.34*va(-.5)*(b0<1?ease(b0/.6):1)-.34*va(1.5)+.34*va(3.5)+.34*va(5.5);const tr=clamp((b-7.7)/4.2);o.tour=tau*(tr-.6*sin(tau*tr)/tau)
  danse(o,RG,RD,b);const w=PI*b/2,cote=b<8?fen(b,0,.6,3.4,4.2)-fen(b,4,4.6,7.4,8.2):0,m=b<8?1:0,T9=fen(b,7.9,8.3,11.6,12),c9=max(coupMain(b,12),coupMain(b,13)),s9=fen(b,14.05,14.3,15.6,16)
  o.bas=.015+rebond(b)*(b>14.2&&b<15?.2:1)+.11*pic(b,13.55,14.3)+.13*ecrase(b,15,.24);o.haut=bond(b,2.62,.66,.085)+bond(b,6.62,.66,.085)+(T9>.1?bond(b%1,.36,.62,.05):0)+bond(b,14.2,.8,.30)
  met(o.a,-.74,.26+.07*cos(w*2),-.16+.17*sin(w));met(o.b,.74,.26+.07*cos(w*2),-.16+.17*sin(w));vers(o.b,.40,1.16+.03*sin(tau*b),-.10,T9);vers(o.a,-.46,.05,-.10,T9);if(T9>.4)o.ca=[-1,.05,.42]
  if(b>=11.6&&b<14.1){const k=fen(b,11.6,11.9,13.3,14),q=b<12.5?1:-1;for(const [v,f] of [[o.a,-1],[o.b,1]])vers(v,f*(.115+.25*(1-c9))+q*.14,.52,-(S.c+.24),k)}
  vers(o.a,-.62,-.16,.10,pic(b,13.7,14.4));vers(o.b,.62,-.16,.10,pic(b,13.7,14.4));vers(o.a,-.66,1.10,-.14,s9);vers(o.b,.66,1.10,-.14,s9)
  o.rz=.11*cote-.05*sin(PI*b)*m+.06*sin(tau*b/2)*T9;o.px=-.05*cote+.03*sin(PI*b)*m;o.ry=.16*cote+.10*sin(w)*m-.30*(coupMain(b,12,.7)-coupMain(b,13,.7));o.rx=.03+.13*(pic(b,2.5,3.7)+pic(b,6.5,7.7))-.08*pic(b,13.7,14.4)+.12*s9;o.ty=.30*cote-.18*(coupMain(b,12,.7)-coupMain(b,13,.7));o.tz=-.12*cote+.07*sin(PI*b);o.tx=.08+.05*cos(tau*b)+.16*s9;o.vif=1.35;if(bis&&b<8){o.a[1]+=.36*ease(b/.6)*(1-ease((b-7.3)/.6));o.b[1]+=.36*ease(b/.6)*(1-ease((b-7.3)/.6))}},
  bruit(p,x,une,S){const n=floor(x*112/60);if(n!==S.n9){S.n9=n;const c=n%16,g=p===a?1:.5;if(c===12||c===13)Z.dit('gant12',p,{g:.42*g});else if(c===15){Z.dit('pietine12',p,{g:.5*g});Z.dit('cri12',p,{g:.42*g,v:1.12});M.nuage(p,6)}else Z.dit('pietine12',p,{g:.16*g,v:1.2})}},mine:()=>'rire'}
 function coupMain(b,t9,l=.42){const u=(b-t9)/l;return abs(u)>=1?0:.5+.5*cos(PI*u)}
 const talons=(o,i,b)=>{const f=i?1:-1,u=b%2,p9=[[0,-.02,-.30,.03,.50],[.5,-.13,.08,.10,-.70],[1,-.02,-.30,.03,.50],[1.5,0,0,0,0]];let k=0;for(let n=0;n<4;n++)if(p9[n][0]<=u)k=n;const A9=p9[(k+3)%4],B9=p9[k],e=ease((u-B9[0])/.30),arc=.07*4*e*(1-e);pied(o,i,f*(.21+mix(A9[1],B9[1],e)),mix(A9[3],B9[3],e)+arc,f*.03+mix(A9[2],B9[2],e),mix(A9[4],B9[4],e),-.12*f)}
 M.liste.gigue={nom:'Danser la gigue',T:0,danse:1,air:'gigue',tours:16,fait(o,x,S){
  const b0=x*120/60,b=b0%16,demi=b*2,saute=abs(sin(PI*demi)),h2=fen(b,3.8,4.2,7.7,8.1),h3=fen(b,7.8,8.2,11.8,12.2),h4=fen(b,11.9,12.2,13.8,14.1),h5=fen(b,14,14.2,14.9,15),fin=fen(b,14.9,15.06,15.7,16);hanche(o,1,.03*saute)
  if(b<4){const g=(b+.26)%4<2?1:0;talons(o,g,b+.26);const f=g?-1:1;pied(o,1-g,f*.17,.055*saute,.02,-.5*.4*saute,-.1*f);o.haut=.045*saute;o.px=f*.06;o.rz=-f*.05;o.tz=f*.10*sin(PI*b);o.ty=-f*.25}
  else if(b<8){const u=demi%2,av=.24*sin(PI*(b-4)/2);o.dz=-av;for(const i of [0,1]){const f=i?1:-1,q=max(0,sin(PI*(demi+(i?0:1))));pied(o,i,f*.19,.40*q,-.05-.20*q,-.55*q,-.06*f)}o.haut=.05*saute;o.rx=.16*h2;o.tx=.04;o.py=.02*saute;vers(o.a,-.50,.20+.16*max(0,sin(PI*demi)),-.10,h2);vers(o.b,.50,.20+.16*max(0,-sin(PI*demi)),-.10,h2);o.tz=.09*sin(PI*demi)}
  else if(b<12){for(const i of [0,1]){const f=i?1:-1,q=max(0,sin(PI*(demi+(i?1:0))))**.7;pied(o,i,f*.17,.34*q,.04-.62*q,.62*q,-.04*f)}o.haut=.075*saute;o.rx=.20*h3;o.pz=.03;o.tx=-.06;const w=sin(PI*demi);vers(o.a,-.66,.86+.20*w,-.22,h3);vers(o.b,.66,.86-.20*w,-.22,h3);o.ca=o.cb=null;o.rz=.06*w;o.tz=-.10*w}
  else if(b<14){const u=(b-12)/2;o.tour=2*tau*ease(u*.94+.03);o.haut=.03;for(const i of [0,1]){const f=i?1:-1;pied(o,i,f*.11,.04+.05*max(0,sin(PI*(demi*2+(i?0:1)))),f*.02,-.75,0)}vers(o.a,-.16,.44,-(S.c+.12),h4);vers(o.b,.16,.52,-(S.c+.12),h4);o.ca=[-1,-.3,0];o.cb=[1,-.3,0];o.bas=-.03;o.tx=.05}
  else{const u=b-14,z=sin(tau*1.15*u)*(1-ease((u-.85)/.12));o.tour=2*tau;for(const i of [0,1]){const f=i?1:-1;pied(o,i,f*(.25+.10*fin),i&&u>.72&&u<1?.30*sin(PI*(u-.72)/.28):0,f*.05,0,-.16*f)}o.px=.15*z;o.rz=-.22*z*(u<1?1:0);o.ry=.20*sin(tau*u)*(u<1?1:0);o.tz=.34*sin(tau*1.15*u-.7)*(u<1?1:0);o.ty=.4*sin(tau*1.15*u-1.2)*(u<1?1:0);o.tx=-.10*h5+.22*fin;o.bas=.05*h5+.16*ecrase(b,15,.22)+.03*fin;o.rx=.12*fin;vers(o.a,-.70,.30,-.22,h5);vers(o.b,.70,.30,-.22,h5);vers(o.a,-.84,.66,-.36,fin);vers(o.b,.84,.66,-.36,fin);o.ca=o.cb=null}
  if(b<14)o.bas+=.035+.05*(1-saute)*(b<12?1:.2);o.vif=2},
  bruit(p,x,une,S){const n=floor(x*120/30);if(n!==S.n9){S.n9=n;const c=n%32,g=p===a?1:.45;if(c<24)Z.dit(c%2?'bord12':'pietine12',p,{g:(c%2?.13:.17)*g,v:c%2?.8:1.35});else if(c===30){Z.dit('pietine12',p,{g:.62*g});Z.dit('cri12',p,{g:.42*g,v:1.05});M.nuage(p,7)}else if(c===28)Z.dit('hein12',p,{g:.3*g,v:.8})}},mine:x=>{const b=(x*120/60)%16;return b>14&&b<15?'sonne':'rire'}}
 const sautille=(u,n=2)=>{if(u<=0||u>=1)return [u>=1?1:0,0];const q=u*n,i=floor(q),f=q-i,v=clamp((f-.16)/.68);return [(i+ease(v))/n,.050*4*v*(1-v)]}
 M.liste.ours={nom:'Danser comme un ours',T:0,danse:1,air:'ours',tours:16,fait(o,x,S){
  const b0=x*88/60,b=b0%16,f9=b%1,h2=fen(b,3.8,4.2,7.7,8.1),h3=fen(b,8,8.4,11.7,12.1),h4=fen(b,11.9,12.3,14.3,14.6),as=fen(b,14.52,14.98,15.42,15.86);o.bas=.10;o.rx=-.05;o.vif=1.15;const L=.36
  for(const i of [0,1])pied(o,i,(i?1:-1)*L,0,(i?1:-1)*.02,0,(i?-1:1)*.34)
  if(b<4){const g=floor(b)%2===0?1:0,f=g?1:-1,u=f9,m=pic(u,.12,1),im=ecrase(u*.68,0,.11);pied(o,g,f*(L+.16*m),.40*m,-.04-.10*m,-.35*m,-.34*f-.2*f*m);o.px=-f*.17*m+f*.05*(1-m);o.rz=f*.24*m-f*.06*(1-m);o.tz=-f*.20*m;o.bas=.10-.05*m+.15*im;o.ty=f*.22*m;o.dx=0
   met(o.a,-.60,.52+.20*(g?m:0)-.10*im,-.40);met(o.b,.60,.52+.20*(g?0:m)-.10*im,-.40);o.ca=[-1,-.5,.3];o.cb=[1,-.5,.3];o.tx=.10-.10*im}
  else if(b<8){const w=PI*(b-4);o.px=.15*sin(w)*h2;o.pz=.09*cos(w)*h2;o.rz=-.13*sin(w)*h2;o.rx=-.03+.16*-cos(w)*h2;o.tz=.16*sin(w-.8)*h2;o.tx=.12+.10*cos(w-.8);o.bas=.10+.05*(.5+.5*cos(w*2));met(o.a,-.20+.05*sin(w),.02+.05*cos(w),-(S.v+.12));met(o.b,.20+.05*sin(w),.02-.05*cos(w),-(S.v+.12));o.ca=[-1,-.2,.2];o.cb=[1,-.2,.2];o.ry=.16*sin(w+.5)*h2}
  else if(b<12){const w=tau*(b-8)*1.0,k=h3;const [t0,s0]=sautille(clamp((b-8)/.8)),[t1,s1]=sautille(clamp((b-11.2)/.8));o.tour=2.75*(t0-t1);o.haut=s0+s1;o.bas=.14+.12*(.5-.5*cos(w))*k;o.ry=.16*sin(w*2)*k;o.rz=.12*sin(w)*k;o.px=.07*sin(w)*k;o.rx=.17*k;o.pz=.05*k;o.tx=.24*k;o.tz=-.16*sin(w-.6)*k;met(o.a,-.60,.90+.08*sin(w),-.20);met(o.b,.60,.90-.08*sin(w),-.20);for(const i of [0,1]){const f=i?1:-1;pied(o,i,f*L,.35*(s0+s1),f*.02,-4*(s0+s1),-.34*f)}}
  else{const w=PI*(b-12),g=max(0,sin(w)),d=max(0,-sin(w));o.px=.17*sin(w)*h4;o.rz=-.20*sin(w)*h4;o.tz=.18*sin(w-.7)*h4;o.tx=.14*h4;met(o.a,-.76,.98-.16*sin(w)*h4,-.18);met(o.b,.76,.98+.16*sin(w)*h4,-.18);pied(o,0,-L-.06*g*h4,.26*g*h4,-.02,-.3*g*h4,.34);pied(o,1,L+.06*d*h4,.26*d*h4,.02,-.3*d*h4,-.34)
   o.bas=.10*(1-as)+.455*as+.05*ecrase(b,14.98,.2);o.pz=.16*as;o.rx=-.02-.18*as+.10*ecrase(b,14.98,.2);o.tx+=.16*as-.3*ecrase(b,14.98,.16);vers(o.a,-.66,.30,-.30,as);vers(o.b,.66,.30,-.30,as);if(as>.001){for(const i of [0,1]){const f=i?1:-1;pied(o,i,f*mix(L,.36,as),.18*pic(b,14.94,15.3)+.10*sin(PI*as),mix(f*.02,-.50,as),.55*as,-.34*f)}o.genou=as}o.haut=bond(b,15.42,.5,.05)}},
  bruit(p,x,une,S){const n=floor(x*88/60+.001);if(n!==S.n9){S.n9=n;const c=n%16,g=p===a?1:.5;if(c<4){Z.dit('pietine12',p,{g:.62*g,v:.74});M.nuage(p,6,1.5,.3);if(p===a)M.tremble(.35)}else if(c>=8&&c<12)Z.dit('gratte12',p,{g:.18*g,v:.6});else if(c===15){Z.dit('pietine12',p,{g:1*g,v:.62});foley(260,60,.24,.16*g);M.nuage(p,12,2,.4);if(p===a)M.tremble(1)}else if(c===4){Z.dit('pietine12',p,{g:.5*g,v:.74});Z.dit('rugit12',p,{g:.2*g,v:1.25})}}},mine:x=>{const b=(x*88/60)%16;return b>15&&b<15.6?'surpris':'rire'}}
 M.ordre=['salut','coucou','reverence','rire','applaudir','ronde','assis','montrer','gratter','pleurer','bouder','ronfler','epee','gigue','ours','haka']
 for(const k of ['salut','gratter','pleurer','rire','ronfler'])M.liste[k].touche=1
 const POING=.105,NB=26,peaux12=new WeakMap(),peau12=f=>{let o=peaux12.get(f);if(o)return o;const y0=f.y0-POING,y1=f.y1+POING,S9=new Float32Array(TA*TB),G9=new Float32Array(TA*NB),h=(f.y1-f.y0)/TB
  for(let b=0;b<TB;b++)for(let i=0;i<TA;i++){let m=f.r[b*TA+i];for(const [e,k] of [[1,.99],[2,.95]])m=max(m,k*f.r[b*TA+(i+e)%TA],k*f.r[b*TA+(i+TA-e)%TA]);S9[b*TA+i]=m}
  for(let j=0;j<NB;j++){const y=mix(y0,y1,(j+.5)/NB);for(let i=0;i<TA;i++){let m=0;for(let b=0;b<TB;b++){const e=max(0,abs(f.y0+(b+.5)*h-y)-h/2);if(e<POING&&S9[b*TA+i]>.02)m=max(m,S9[b*TA+i]+sqrt(POING*POING-e*e))}G9[j*TA+i]=m}}
  const L=new Float32Array(TA*NB);for(let j=0;j<NB;j++)for(let i=0;i<TA;i++)L[j*TA+i]=.5*G9[j*TA+i]+.25*(G9[j*TA+(i+1)%TA]+G9[j*TA+(i+TA-1)%TA]);peaux12.set(f,o={y0,y1,L});return o}
 const rayon12=(o,x,y,z)=>{const v=(y-o.y0)/(o.y1-o.y0)*NB-.5;if(v<=-.5||v>=NB-.5)return 0;const u=(atan2(x,-z)/tau+1)*TA-.5,i=floor(u),e=u-i,j=clamp(floor(v),0,NB-2),g=clamp(v-j),q=(a9,b9)=>o.L[b9*TA+(a9+TA*2)%TA];return mix(mix(q(i,j),q(i+1,j),e),mix(q(i,j+1),q(i+1,j+1),e),g)}
 const cen=V(),axe9=V(),tetI=new T.Matrix4(),tetM=new T.Matrix4(),BRAS=.705
 const sortir=(o,v,k,loin)=>{const m=hypot(v.x,v.z);let R9=rayon12(o,v.x,v.y,v.z);if(R9<=0)return 0;R9+=loin*clamp((o.y1-v.y)/.16)*clamp((v.y-o.y0)/.12);if(m>R9+.12)return 0;const w=.5*(m+R9+sqrt((m-R9)**2+.0009)),e=(w-m)*k;if(m>1e-4){v.x*=1+e/m;v.z*=1+e/m}else v.z-=e;return e}
 const rotules=[V(),V()]
 M.solide=(p,arm,v,k=1,loin=0,vise=0)=>{
  if(k<.01||typeof piecesDe!=='function')return v;const L=piecesDe(p),A9=arm.shoulder.position,genou=vise<.9&&!p.ride&&!p.siege&&p.outfit==='armure';loin*=1-vise;p.head.updateMatrix();tetM.copy(p.head.matrix);tetI.copy(tetM).invert()
  if(genou){p.body.updateWorldMatrix(true,false);for(const [i,l] of p.legs.entries()){l.knee.updateWorldMatrix(true,false);p.body.worldToLocal(rotules[i].setFromMatrixPosition(l.knee.matrixWorld))}}
  for(let n=0;n<10;n++){let bouge=0;axe9.copy(v).sub(A9).normalize().multiplyScalar(.045);for(const o of L){if(o.os!==20&&o.os!==19&&o.os!==0)continue;cen.copy(v).add(axe9);if(o.os===20){cen.applyMatrix4(tetI);const e=sortir(peau12(o.f),cen,k,loin);if(e){bouge=max(bouge,e);cen.applyMatrix4(tetM);v.copy(cen).sub(axe9)}}else if(cen.y>-.12){const e=sortir(peau12(o.f),cen,k*ease((cen.y+.12)/.16),0);if(e){bouge=max(bouge,e);v.copy(cen).sub(axe9)}}}
   if(genou)for(const g of rotules){cen.copy(v).add(axe9).sub(g);const l=cen.length();if(l<.31&&l>.001){v.addScaledVector(cen,(.31/l-1)*k*(1-vise));bouge=max(bouge,.31-l)}}
   cen.copy(v).sub(A9);const l=cen.length(),B9=BRAS+.095*vise;if(l>B9)v.copy(A9).addScaledVector(cen,mix(1,B9/l,k))
   if(bouge<.004)break}
  return v}
 const N=16,cles12=['px','py','pz','rx','ry','rz','tx','ty','tz'],raide=[17,19,17,16,14,16,13,12,13, 25,25,25,25,25,25, 27],frein=[.72,.72,.72,.70,.68,.70,.56,.60,.55, .74,.74,.74,.74,.74,.74, .74]
 const but=new Float32Array(N),VA=V(),VB=V(),avant=poses()
 M.jouer=(p,cle,{t0=0}={})=>{
  const G=M.liste[cle];if(!G)return null;const vieux=p.mime12;if(vieux)rangerArme(p,vieux);const c=typeof carrure==='function'?carrure(p):{c:.44,v:.42},m=p.mime12={cle,G,x:t0,sort:0,une:{},o:poses(),S:vieux?.S||new Float32Array(N),W:vieux?.W||new Float32Array(N),P0:vieux?.wp>.02?vieux.o.P.map(q=>[...q]):null,wp:vieux?.wp||0,E:{},X:{c:c.c,v:c.v,selle:!!p.ride,d:0},air:{},mine:false}
  if(!vieux)for(const [i,h] of p.hands.entries()){const q=h.hand.position;m.S[9+i*3]=q.x;m.S[10+i*3]=q.y;m.S[11+i*3]=q.z}m.P1=m.P0?0:1;return m
 }
 M.finir=(p,vite)=>{const m=p.mime12;if(!m||m.sort&&!vite)return;m.sort=m.sort||.0001;m.vite=!!vite;rangerArme(p,m)}
 M.oublier=p=>{const m=p.mime12;if(!m)return;rangerArme(p,m);if(m.mine)p.mine9=null;for(const h of p.hands){h.pole12=null;h.poleK12=0}if(m.wp>.02)for(const l of p.legs){l.px=null;l.swing=null}p.mime12=null}
 const rangerArme=(p,m)=>{if(m.arme){m.arme=false;p.armed=false;p.point=null;p.ecu=m.ecu0}}
 const une=m=>(k,x,f)=>{if(m.x>=x&&!m.une[k]){m.une[k]=1;if(m.x-x<.25)f()}}
 function avancer(p,m,d){
  const G=m.G,o=m.o,S=m.S,W=m.W;const pas=G.pas||1;m.x+=d*pas;m.X.d=d;m.X.selle=!!p.ride;if(m.P1<1)m.P1=min(1,m.P1+d/.22)
  if(m.sort)m.sort+=d;else if(G.T&&m.x>=G.T)M.finir(p)
  const K=m.sort?1-ease(m.sort/(m.vite?.24:.36)):1;if(m.sort&&K<=.001){M.oublier(p);return false}
  plat(o);if(!m.sort||G.T===0||m.x<G.T)G.fait(o,m.x,m.X);plat(avant);avant.point=null;if(!m.sort||G.T===0||m.x<G.T)G.fait(avant,m.x+.055*pas,m.X)
  if(!m.sort)G.bruit?.(p,m.x,une(m),m.X);const L=avant;if(m.X.selle){o.haut=o.dx=o.dz=o.tour=L.bas=L.px=L.pz=0}for(let i=0;i<9;i++)but[i]=L[cles12[i]]*K;for(let j=0;j<3;j++){but[9+j]=mix(j?j===1?-.02:-.04:-.53,L.a[j],K);but[12+j]=mix(j?j===1?-.02:-.04:.53,L.b[j],K)}but[15]=L.bas*K
  for(let q=min(d,.1),h;q>1e-5;q-=h){h=min(q,1/90);for(let i=0;i<N;i++){const w=raide[i]*L.vif,z=frein[i];W[i]+=(w*w*(but[i]-S[i])-2*z*w*W[i])*h;S[i]+=W[i]*h}}
  const pieds=G.sol||o.wp>.5;m.wp=p.corps?.jambe||p.ride?0:mix(m.wp,pieds?m.sort?(m.vite?0:K):1:0,min(1,d*(m.sort&&m.vite?30:18)));if(m.sort&&!m.vite)m.wp=min(m.wp,K);m.k=K
  if(G.arme&&!m.sort){const on=m.x>G.arme[0]&&m.x<G.arme[1];if(on!==!!m.arme){if(on){m.ecu0=p.ecu;if(p.weapon!=='sword'&&p===a)equip(p,'sword');p.ecu=false;p.armed=true;m.arme=true}else rangerArme(p,m)}if(on)p.point=[o.point?.[0]||0,o.point?.[1]??1.4]}
  const mine=!m.sort&&G.mine?.(m.x,m.X)||null;if(mine){p.mine9=mine;m.mine=true}else if(m.mine){p.mine9=null;m.mine=false}
  return true
 }
 {const bras=poseArm,cote=V(),dir=V(),mi=V();poseArm=function(arm,target,flare,nu){
  if(arm.fer12&&!arm.perdu)M.solide(arm.fer12,arm,target,arm.ferK12,arm.loin12,arm.vise12)
  const c=arm.pole12;if(!c||arm.perdu||arm.bande){bras(arm,target,flare,nu);return}const {shoulder,hand,elbow,upper,fore,f,b}=arm,A9=shoulder.position;if(arm.nu)nu=true
  dir.copy(target).sub(A9);const n=dir.length();dir.normalize();cote.set(f*.54,-.84,.77).lerp(mi.set(c[0],c[1],c[2]),arm.poleK12??1);cote.addScaledVector(dir,-cote.dot(dir));if(cote.lengthSq()<1e-4)cote.set(0,-1,.1);cote.normalize()
  mi.copy(A9).lerp(target,.5).addScaledVector(cote,sqrt(max(.002,.34*.34-n*n*.25))+.032*flare);elbow.position.copy(mi);hand.position.copy(target)
  if(nu){bone(upper,A9,mi);bone(fore,mi,target)}else{frame3(b.upper,A9,mi,cote);frame3(b.fore,mi,target,cote);frame3(b.fist,mi,target,cote,1,true);frame3(b.elbow,A9,target,cote,.5,true);b.elbow.position.copy(mi)}shoulder.rotation.z=flare*f*.4}}
 {const c0=fight.corps,z={};fight.corps=(p,d)=>{let o=c0?.(p,d);const m=p.mime12;if(!m)return o;if(!o){o=z;for(const k of cles12)o[k]=0}for(let i=0;i<9;i++)o[cles12[i]]+=m.S[i];
  const trop=min(0,o.tx+.26);o.tx-=trop;o.rx+=trop*.55;return o}}
 {const marcher=gait,han=V(),che=V(),axe=V(),pli=V(),gen=V();gait=function(p,d,X,Z9,height,flop){
  const m=p.mime12,w=m?m.wp:0;if(w<.004||p.ride||p.siege||p.corps?.jambe||p.air){marcher(p,d,X,Z9,height,flop);return}
  if(w>.985){p.bond=0;p.pelvis*=exp(-d*12);for(const l of p.legs){l.leg.rotation.y=p.pelvis;l.leg.position.set(cos(p.pelvis)*l.f*.222,0,-sin(p.pelvis)*l.f*.222);l.px=null;l.swing=null}}else marcher(p,d,X,Z9,height,flop)
  const c=cos(p.pelvis),s=sin(p.pelvis),e=m.P1<1?ease(m.P1):1;p.legs.forEach((l,i)=>{const {foot,f}=l,q=m.o.P[i],z=m.P0?.[i]
   let x=q[0],y=q[1]+max(0,-q[3])*.17,zz=q[2],pt=q[3],ou=q[4];if(e<1&&z){x=mix(z[0],x,e);y=mix(z[1],y,e);zz=mix(z[2],zz,e);pt=mix(z[3],pt,e);ou=mix(z[4],ou,e)}
   const lx=x-l.leg.position.x,lz=zz-l.leg.position.z;che.set(c*lx-s*lz,y,s*lx+c*lz);if(w<=.985){che.lerp(foot.position,1-w);pt=mix(foot.rotation.x,pt,w);ou=mix(foot.rotation.y,ou,w)}
   han.set(p.body.position.x*.66,height+.025,p.body.position.z*.72);axe.copy(che).sub(han);const L=axe.length();if(L>.672){che.copy(han).addScaledVector(axe,.672/L);axe.copy(che).sub(han)}
   const g=m.o.genou*w;pli.set(f*.10*(1+g),g*1.1,-1+.35*g);axe.normalize();pli.addScaledVector(axe,-pli.dot(axe));if(pli.lengthSq()<1e-4)pli.set(0,1,0).addScaledVector(axe,-axe.y);pli.normalize();const D9=min(.672,L);gen.copy(han).lerp(che,.5).addScaledVector(pli,sqrt(max(.002,.34**2-D9*D9/4)))
   l.knee.position.copy(gen);l.b.knee.position.copy(gen);foot.position.copy(che);foot.rotation.set(pt,ou,0);if(p.outfit==='armure'&&!l.nu){frame3(l.b.thigh,han,gen,pli);frame3(l.b.shin,gen,che,pli);frame3(l.b.knee,han,che,pli,.5,true);l.b.knee.position.copy(gen)}else{bone(l.thigh,han,gen);bone(l.shin,gen,che)}})
  p.lastLeg=0;p.lastStep=t}}
 {const anime=animate;animate=function(p,d){
  const m=p.mime12;if(!m||!avancer(p,m,d)){anime(p,d);return}
  const o=m.o,K=m.k,h=p.h,x=p.x,z=p.z,pose=p.pose,c=cos(h),s=sin(h),dx=o.dx*K,dz=o.dz*K;p.bond=(p.bond||0)-m.S[15];p.h=h+(m.sort&&abs(o.tour)>PI?angleDiff(o.tour,0):o.tour)*K;p.x=x+c*dx+s*dz;p.z=z-s*dx+c*dz
  VA.set(m.S[9],m.S[10],m.S[11]);VB.set(m.S[12],m.S[13],m.S[14]);const wa=avant.wa*(m.sort?K:1),wb=avant.wb*(m.sort?K:1),a9=VA.clone(),b9=VB.clone();p.pose=(A9,B9)=>{pose?.(A9,B9);A9.lerp(a9,wa);B9.lerp(b9,wb)}
  for(const [i,H] of p.hands.entries()){const v=i?avant.cb:avant.ca;H.poleK12=clamp((H.poleK12||0)+(v?d*7:-d*7));if(v)H.pole12=v;else if(!H.poleK12)H.pole12=null;H.fer12=p;H.ferK12=K*ease(m.x/.3);H.loin12=m.G.touche?.055:.115;H.vise12=clamp(i?avant.vb:avant.va)}
  anime(p,d);for(const H of p.hands)H.fer12=null;p.pose=pose;p.h=h;p.x=x;p.z=z;const saut=o.haut*K;if(saut>.0005){p.rig.position.y+=saut;p.contact.material.opacity*=1-.55*min(1,saut*2.4)}}}
 {const vivant=lookAlive;lookAlive=(p,d)=>{vivant(p,d);if(!p.mood)return;const veut=p.mine9==='dort'?1:p.mine9==='triste'?.62:0;p.clos12=mix(p.clos12||0,veut,1-Math.exp(-(d||0)*11));if(p.clos12<.004)return;const o=p.mood.open*(1-p.clos12);if(p.lids)p.lids.lid.value.x=o;else if(p.eyes)p.eyes.visible=o>.4}}
 const G9=()=>apparat.outils?.grains;let restant=0
 const jette=(vie,...r)=>{const g=G9();if(!riche||!g?.jette)return;g.jette(...r);restant=max(restant,vie+.1)}
 M.nuage=(p,n=6,v=1.4,s=.28)=>{if(riche&&(p===a||dist(p,a)<14))fumees.poussiere?.(p.x,p.floor,p.z,{n,v,taille:s,force:.42,haut:.4,rayon:.3})}
 M.tremble=v=>{M.secousse=max(M.secousse||0,v)}
 let pleurs=null;const gouttes=[],goutte=new T.Object3D(),HAUT=V(0,1,0),elan=V()
 M.larmes=p=>{if(!riche)return;if(!pleurs){pleurs=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshPhongMaterial({color:0x8fd0ff,emissive:0x1d4f78,specular:0xffffff,shininess:120}),64);pleurs.frustumCulled=false;pleurs.castShadow=false;pleurs.count=0;pleurs.visible=false;world.add(pleurs)}
  p.head.updateWorldMatrix(true,false);const h=p.root.rotation.y,c=cos(h),s=sin(h);for(const f of [-1,1]){const w=p.head.localToWorld(V(f*.37,.035,-.40)),l=1.15+Math.random()*.75,v=1.5+Math.random()*.9,d=.35+Math.random()*.4;gouttes.push({x:w.x,y:w.y,z:w.z,u:f*c*l-s*d,v,w:-f*s*l-c*d,r:.017+Math.random()*.013,t:0,sol:null,p});if(gouttes.length>64)gouttes.shift()}}
 const pleuvoir=d=>{if(!pleurs)return;for(let i=gouttes.length-1;i>=0;i--){const g=gouttes[i];g.t+=d;if(g.sol===null){g.v-=9.8*d;g.x+=g.u*d;g.y+=g.v*d;g.z+=g.w*d;const y=level(g.x,g.z)+.012;if(g.y<=y&&g.v<0){g.y=y;g.sol=0}}else g.sol+=d;if(g.sol>.22||g.t>2)gouttes.splice(i,1)}
  pleurs.count=gouttes.length;pleurs.visible=gouttes.length>0;if(!gouttes.length)return;gouttes.forEach((g,i)=>{goutte.position.set(g.x,g.y,g.z);if(g.sol===null){elan.set(g.u,g.v,g.w);const L=elan.length();goutte.quaternion.setFromUnitVectors(HAUT,elan.divideScalar(L||1));const e=1+min(.55,L*.16);goutte.scale.set(g.r/sqrt(e),g.r*e,g.r/sqrt(e))}else{const k=g.sol/.22;goutte.quaternion.identity();goutte.scale.set(g.r*(1.2+2.2*k),max(.0005,g.r*.45*(1-k)),g.r*(1.2+2.2*k))}goutte.updateMatrix();pleurs.setMatrixAt(i,goutte.matrix)});pleurs.instanceMatrix.needsUpdate=true}
 M.eclat=p=>{const g=p.sword.localToWorld(VB.set(0,0,-1.1));for(let i=0;i<7;i++)jette(.6,4,g.x+(Math.random()-.5)*.1,g.y+(Math.random()-.5)*.1,g.z+(Math.random()-.5)*.1,0,0,0,i?.05+Math.random()*.09:.42,.35+.25*Math.random(),i%2?0xfff6d8:0xffe39a)}
 M.boum=p=>{if(riche){fumees.onde?.(p.x,p.floor,p.z,2.6,.8);fumees.onde?.(p.x,p.floor,p.z,1.4,.6);M.nuage(p,16,3,.42)}tone(104,46,.5,'triangle',.12);foley(300,70,.4,.16);if(p===a||dist(p,a)<8)M.tremble(1.6)}
 let lettres=null;const zeds=[]
 M.zed=(p,i)=>{if(!riche||!p.mime12)return;if(!lettres){const g=new T.BufferGeometry(),P=[],I=[],barre=(x0,y0,x1,y1,e)=>{const n=P.length/3,dx=x1-x0,dy=y1-y0,L=hypot(dx,dy),nx=-dy/L*e,ny=dx/L*e;P.push(x0+nx,y0+ny,0,x0-nx,y0-ny,0,x1-nx,y1-ny,0,x1+nx,y1+ny,0);I.push(n,n+1,n+2,n,n+2,n+3)};for(const [e,k] of [[.17,0],[.095,1]]){const z0=P.length;barre(-.5,.42,.5,.42,e);barre(.46,.42,-.46,-.42,e);barre(-.5,-.42,.5,-.42,e);for(let q=z0+2;q<P.length;q+=3)P[q]=k*.01}
   const C9=[];for(let q=0;q<P.length/3;q++)C9.push(...(q<12?[.10,.06,.05]:[1,.93,.74]));g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C9,3));g.setIndex(I);lettres=new T.InstancedMesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,fog:false,depthWrite:false}),9);lettres.frustumCulled=false;lettres.renderOrder=6;lettres.count=0;lettres.visible=false;world.add(lettres)}
  const w=p.head.localToWorld(VA.set(.34,.52,-.1));zeds.push({x:w.x,y:w.y,z:w.z,t:0,i,g:.15+.045*i});if(zeds.length>9)zeds.shift()}
 const zo=new T.Object3D()
 M.effets=d=>{
  pleuvoir(d);if(restant>0){restant-=d;G9()?.vit?.(d)}if(M.secousse>.01)M.secousse*=exp(-d*7);else M.secousse=0
  if(!lettres)return;for(let i=zeds.length-1;i>=0;i--)if((zeds[i].t+=d)>1.7)zeds.splice(i,1);lettres.visible=zeds.length>0;lettres.count=zeds.length
  zeds.forEach((z,i)=>{const u=z.t/1.7,g=z.g*ease(min(1,u*5))*(1-ease((u-.72)/.28));zo.position.set(z.x+.10*sin(z.t*3+z.i)+.16*u*cos(yaw),z.y+.75*u,z.z-.16*u*sin(yaw));zo.quaternion.copy(camera.quaternion);zo.rotateZ(.22*sin(z.t*2.4+z.i));zo.scale.setScalar(max(.001,g));zo.updateMatrix();lettres.setMatrixAt(i,zo.matrix)});if(zeds.length)lettres.instanceMatrix.needsUpdate=true}
 for(const [k,v] of Object.entries({salut:.84,coucou:.84,montrer:.86,gratter:.90,rire:.92,epee:.78}))if(M.liste[k])M.liste[k].pas=v
 M.duree=k=>{const G=M.liste[k];return G?.T?G.T/(G.pas||1):0}
 M.outils={pic,fen,bond,ecrase,met,vers,pied,glissePied,plat,poses,hanche,croise,jette,coupMain}
}
//@@ echos.js
'use strict'
const echos12={bal:null,file:[],tout:0}
{
 const X=echos12,M=mimes12,Z=menestrel12,O=M.outils,{pic,fen}=O
 const saute=(Q,h)=>{Q.py+=h;Q.pgy+=h;Q.pdy+=h}
 Object.assign(metiers,{
  bravo12(Q,n,T){const w=tau*3.4*T+n.graine,f=.5+.5*cos(w),h=n.size<1?.10:0;mainG(Q,-.035-.14*f,.99+h+.02*f,-.31);mainD(Q,.035+.14*f,1.0+h,-.31);coudes(Q,1,-.5,.2);Q.bouche=.55;Q.sourcil=.7;Q.trz=.07*sin(T*2.4+n.graine);Q.trx=.06;if(!n.assis)saute(Q,n.size<1?.05*abs(sin(w/2)):.012*(1-f))},
  vivat12(Q,n,T){const w=T*6.6+n.graine,b=abs(sin(w));mainG(Q,-.35,1.34+.06*b,-.06);mainD(Q,.35,1.40-.06*b,-.06);coudes(Q,1,-.2,.1);Q.bouche=.8;Q.sourcil=.9;Q.trx=.12;Q.trz=.08*sin(w);if(!n.assis)saute(Q,.055*b)},
  chut12(Q,n,T){mainD(Q,.03,1.25,-.30);Q.cdx=1;Q.cdy=-.5;Q.cdz=.2;Q.urx=-.10;Q.trz=.10*sin(T*1.6);Q.sourcil=.7;Q.bouche=.04;Q.clin=max(Q.clin,.2)},
  hausse12(Q,n,T){const k=pic(T%1.7,.1,1.1);mainG(Q,-.36,.80+.12*k,-.24);mainD(Q,.36,.80+.12*k,-.24);coudes(Q,.5,-1,.3);Q.trz=.18*k;Q.sourcil=.9*k;Q.py+=.02*k;Q.trx=.05*k},
  console12(Q,n,T){mainD(Q,.03,.86,-.24);mainG(Q,-.20,.84,-.33+.03*sin(T*2.2));coudes(Q,.9,-.6,.2);Q.trz=.19+.03*sin(T*1.4);Q.sourcil=1;Q.bouche=.10+.10*abs(sin(T*3));Q.urx=-.09;Q.trx=-.03},
  regarde12(Q,n,T){const h=clamp(angleDiff(X.vers-gateAngle,n.h),-1.5,1.5);mainD(Q,.13,1.45,-.25);Q.cdx=1;Q.cdy=.1;Q.try=h*.72;Q.ury=h*.28;Q.gx=clamp(h);Q.sourcil=.6;Q.trz=.05*sin(T*2);Q.urx=-.06;Q.bouche=.2*pic(T,.1,.8)},
  gratte12(Q,n,T){const g=sin(T*30)*.016;mainD(Q,.15+g,1.43+g,-.07);Q.cdx=1;Q.cdy=.1;Q.trz=-.17;Q.trx=.08;Q.sourcil=.4;Q.clin=max(Q.clin,.2)},
  revere12(Q,n,T){repos(Q,n);(n.assis?saluts.tete:saluts.reverence)(Q,n,fen(T,.05,.55,1.2,1.75))},
  tape12(Q,n,T){const b=X.bal?X.bal.b:T*1.9,f=.5+.5*cos(tau*b);mainG(Q,-.03-.13*f,.94,-.31);mainD(Q,.03+.13*f,.96,-.31);coudes(Q,1,-.5,.2);Q.pdy+=.03*max(0,cos(tau*b));Q.trx=.05-.06*f;Q.bouche=.5;Q.sourcil=.6;Q.brz=.04*sin(PI*b);Q.urz=-.05*sin(PI*b)},
  ecoute12(Q,n,T){const b=X.bal?.b||T*1.6,v=sin(PI*b/2);mainG(Q,-.05,.84,-.29);mainD(Q,.05,.86,-.29);coudes(Q,.8,-.7,.2);Q.urz=-.06*v;Q.brz=.05*v;Q.trz=-.10*v;Q.trx=.03;Q.px=.02*v;Q.bouche=.28;Q.sourcil=.75;Q.clin=max(Q.clin,.25+.25*pic(T%9,3,6))},
  ronde12(Q,n,T){
   const b=X.bal?.b16||0,w=PI*b/2,s=b<8?fen(b,0,.6,3.4,4.2)-fen(b,4,4.6,7.4,8.2):0,m=b<8?1:0,T9=fen(b,7.9,8.3,11.6,12),h=fen(b,14.05,14.4,15.6,16),leve=(q,L)=>L.reduce((r,x)=>max(r,pic(b,x-.44,x)),0),g=leve(b,[2,5,8,10,12,16]),d9=leve(b,[1,4,6,9,11]),kd=pic(b,2.5,3.5),kg=pic(b,6.5,7.5)
   mainG(Q,-.44,.80+.05*cos(w*2),-.08+.13*sin(w));mainD(Q,.44,.80+.05*cos(w*2),-.08+.13*sin(w));coudes(Q,1,-.6,.2);Q.pgy+=.07*g+.10*kg;Q.pdy+=.07*d9+.10*kd;Q.pgz-=.22*kg;Q.pdz-=.22*kd;saute(Q,.05*(kg+kd)+.17*(b>14.2&&b<15?4*(b-14.2)*(15-b)/.64:0)+.04*T9*abs(sin(PI*b)))
   Q.py+=-.03*abs(cos(PI*b))-.05*pic(b,13.5,14.3)-.06*(b>=15?Math.exp(-(b-15)*4):0);Q.px=-.03*s;Q.urz=-.10*s;Q.brz=.05*s*m;Q.trz=-.10*s+.06*sin(PI*b);Q.try=.25*s;if(T9>.05){mainD(Q,mix(Q.mdx,.24,T9),mix(Q.mdy,1.42,T9),mix(Q.mdz,-.08,T9));mainG(Q,mix(Q.mgx,-.205,T9),mix(Q.mgy,.64,T9),mix(Q.mgz,-.06,T9))}
   if(b>=11.7&&b<14){const f=max(0,1-abs(b-12)/.42,1-abs(b-13)/.42);mainG(Q,-.035-.15*(1-f),1.0,-.32);mainD(Q,.035+.15*(1-f),1.0,-.32)}if(h>.02){mainG(Q,mix(Q.mgx,-.36,h),mix(Q.mgy,1.42,h),-.06);mainD(Q,mix(Q.mdx,.36,h),mix(Q.mdy,1.42,h),-.06)}Q.bouche=.45+.4*h+.15*sin(b*3+n.graine);Q.sourcil=.7;Q.trx=.06},
  gigue12(Q,n,T){
   const b=X.bal?.b16||0,D=b*2,s=abs(sin(PI*D)),g=max(0,sin(PI*D)),d9=max(0,-sin(PI*D)),av=b<4?1:0,k=b>=8&&b<12?1:0,z=b>=14&&b<15?sin(tau*1.15*(b-14)):0,f=fen(b,14.9,15.06,15.7,16);tenues.hanches(Q);const h=k?.16:b>=4&&b<8?.20:.08;Q.pgy+=h*g;Q.pdy+=h*d9;Q.pgz-=(k?.30:av?.16:.02)*g;Q.pdz-=(k?.30:av?.16:.02)*d9;saute(Q,b<14?.035*s:0);Q.urx=k?.16:.04;Q.trz=.09*sin(PI*D)*(b<14?1:0)+.3*z;Q.px+=.09*z;Q.urz-=.2*z
   if(k){mainG(Q,-.40,1.10+.14*sin(PI*D),-.14);mainD(Q,.40,1.10-.14*sin(PI*D),-.14);coudes(Q,1,-.2,.1)}if(f>.02){mainG(Q,mix(Q.mgx,-.44,f),mix(Q.mgy,1.12,f),mix(Q.mgz,-.22,f));mainD(Q,mix(Q.mdx,.44,f),mix(Q.mdy,1.12,f),mix(Q.mdz,-.22,f));Q.py-=.05*f}Q.bouche=.5+.3*f;Q.sourcil=.7},
  ours12(Q,n,T){
   const b=X.bal?.b16||0,u=b%1,as=fen(b,14.52,14.98,15.42,15.86);Q.pgx-=.09;Q.pdx+=.09;Q.py-=.05;Q.bouche=.55;Q.sourcil=.5
   if(b<4){const g=floor(b)%2===0?1:-1,m=pic(u,.12,1);if(g>0)Q.pdy+=.16*m;else Q.pgy+=.16*m;Q.px-=g*.09*m;Q.brz+=g*.13*m;Q.urz+=g*.10*m;Q.trz-=g*.14*m;Q.py-=.07*Math.exp(-u*6);mainG(Q,-.36,.98+(g<0?.14*m:0),-.26);mainD(Q,.36,.98+(g>0?.14*m:0),-.26)}
   else if(b<8){const w=PI*(b-4);Q.px+=.09*sin(w);Q.pz+=.06*cos(w);Q.brz-=.10*sin(w);Q.urx-=.12*cos(w);Q.trz+=.12*sin(w-.8);mainG(Q,-.14,.70+.03*cos(w),-.29);mainD(Q,.14,.70-.03*cos(w),-.29);coudes(Q,1,-.3,.2)}
   else if(b<12){const w=tau*(b-8);Q.py-=.09*(.5-.5*cos(w));Q.ury+=.14*sin(w*2);Q.brz+=.09*sin(w);Q.urx+=.12;Q.trx+=.16;mainG(Q,-.40,1.22+.05*sin(w),-.10);mainD(Q,.40,1.22-.05*sin(w),-.10)}
   else{const w=PI*(b-12),h=1-as;Q.px+=.10*sin(w)*h;Q.brz-=.13*sin(w)*h;Q.trz+=.14*sin(w-.7)*h;Q.pgy+=.12*max(0,sin(w))*h;Q.pdy+=.12*max(0,-sin(w))*h;mainG(Q,-.42,1.28-.10*sin(w),-.10);mainD(Q,.42,1.28+.10*sin(w),-.10);Q.py-=.12*as;Q.trx+=.2*as;Q.bouche+=.3*as}coudes(Q,1,-.5,.3)}})
 const rep={
  reverence:['revere12',1.9,6,.85,['Que de manières !','Oh ! On ne me salue jamais si bas.','Relève-toi, tu vas rester coincé !']],
  rire:['rire',2.3,6.5,.8,['Qu\u2019est-ce qui te fait rire ?','Ça résonne, là-dedans !','Arrête, je vais rire aussi !']],
  applaudir:['revere12',1.8,6,.6,['Merci, merci !','C\u2019est pour moi ?','Bravo qui ? Bravo moi !']],
  montrer:['regarde12',2.2,8,.95,['Où ça ?','Quoi donc ?','Je ne vois rien !','Un dragon ?!']],
  gratter:['gratte12',1.7,5.5,.6,['Ça gratte, là-dessous ?','Tu cherches une idée ?','Des puces, dans un heaume ?']],
  pleurer:['console12',3.2,6.5,.9,['Allons, allons\u2026','Un mouchoir ? J\u2019en ai trois.','Qui t\u2019a fait ça ? Dis-moi.','Là, là. Ça va rouiller.']],
  bouder:['hausse12',2.6,6.5,.8,['Oh, il boude !','Ça passera avant la soupe.','Avec un si beau casque ?']],
  ronfler:['chut12',3.4,6.5,.85,['Chut ! Il dort.','Debout ?! Il dort debout !','Ça fait trembler mes volets.']],
  epee:['vivat12',2.4,9,.9,['Vive le chevalier !','Pour Heaumebourg !','Range ça, tu vas piquer un pigeon !']],
  haka:['vivat12',3.0,12,.95,['Par tous les heaumes !','Mes pots ont tremblé !','Encore ! Encore !']],
  assis:['hausse12',1.4,4.5,.35,['Par terre ? Il y a des bancs !','Fatigué, champion ?','Fais-moi une place.']]}
 const pairs={reverence:'reverence',rire:'rire',applaudir:'reverence',pleurer:'gratter',bouder:'gratter',ronfler:'rire',epee:'epee',haka:'applaudir',salut:'salut',coucou:'coucou'}
 const parles=new Map()
 const mot9=(k,L)=>{let i=floor(rand()*L.length);if(L.length>1&&i===parles.get(k))i=(i+1)%L.length;parles.set(k,i);return L[i]}
 X.repondre=cle=>{
  if(!roam.active)return;X.vers=a.h+(cle==='montrer'?0:PI);const R9=rep[cle];if(cle==='haka')for(const n of folk)if(n.close<5&&!n.absent)n.sursaut=.9
  if(!R9&&X.bal?.geste)X.finir(false)
  if(R9){const [fait,dur,loin,part,mots]=R9,attente=cle==='haka'?7.3:cle==='epee'?.85:cle==='ronfler'?1.8:cle==='pleurer'?1.2:cle==='rire'?.7:.35;let dit=false;if(cle!=='assis')X.entourer(cle,fait,attente,mots)
   for(const n of [...folk].sort((p,q)=>p.close-q.close)){if(n.absent||n.close>loin||(n.x<-60)!==!!roomNow||n.cause||n.bal12)continue;if(rand()>part&&dit)continue;const q=attente+.06*n.close+.30*rand();X.file.push({n,q,fait:n.assis&&fait==='vivat12'?'bravo12':fait,dur:dur*entre2(.85,1.15),mot:!dit||rand()<.22?mot9(cle,mots):null});dit=true}}
  const r=pairs[cle];if(r)for(const p of crew)if(p.id&&!p.live&&p.root.visible&&dist(p,a)<9&&!p.ride)X.file.push({p,q:(cle==='haka'?8.4:.35)+.07*dist(p,a)+.3*rand(),cle:r})
 }
 X.entourer=(cle,fait,attente,mots)=>{
  let B=X.bal;if(B&&!B.geste)return null;if(B&&hypot(here.x-B.x,here.z-B.z)>.8){X.finir(false);B=null}
  if(!B)B=X.attrouper({h:yaw,n:5,r:2.3,luth:false,loin:7.5,fait:()=>'ecoute12',places:[[.52,.25],[-.52,.25],[1.02,.05],[-1.02,.05],[1.48,0],[-1.48,0],[.05,.62]]});if(!B)return null
  Object.assign(B,{geste:cle,rep:fait,mots,t:0,attente:attente+.25,dit:0,reste:1.8});for(const q of B.gens)q.fait='ecoute12';return B}
 const caches=new Set()
 X.couloir=(oeil,cibles,{large=.80,pres=2.1,autour=0,gene=null}={})=>{
  const c=toTown(oeil.x,oeil.z),L=cibles.filter(Boolean).map(q=>{const p=toTown(q.x,q.z);return {x:p.x-c.x,z:p.z-c.z,l:hypot(p.x-c.x,p.z-c.z)||1}}),devant=(X9,Z9,r)=>{
   const l=hypot(X9,Z9);let face=false;for(const q of L){const k=(X9*q.x+Z9*q.z)/q.l,e=abs(X9*q.z-Z9*q.x)/q.l;if(k>-.2)face=true;if(k>0&&k<q.l+.25&&e<r+.10+large*k/q.l)return true;if(autour&&hypot(X9-q.x,Z9-q.z)<autour)return true}return face&&l<pres}
  for(const n of folk){const ici=(n.x<-60)===!!roomNow&&!n.absent&&n.bal12?.juge===undefined&&(devant(n.x-c.x,n.z-c.z,.30*n.size+.06)||!!gene?.(n));if(ici){n.hors11=true;caches.add(n)}else if(caches.delete(n))delete n.hors11}
  for(const p of crew){if(!p.id)continue;const q=toTown(p.x,p.z),ici=devant(q.x-c.x,q.z-c.z,p.ride?.9:.42)&&hypot(p.x-a.x,p.z-a.z)>.2;if(ici)p.hors12=true;else if(p.hors12)delete p.hors12}}
 X.degager=()=>{for(const n of caches)delete n.hors11;caches.clear();for(const p of crew)delete p.hors12}
 const sansGens=f=>{const L=folk.filter(n=>dispo(n));for(const n of L)n.absent=true;try{return f()}finally{for(const n of L)n.absent=false}}
 const dispo=(n,loin=17)=>!n.absent&&!n.fixe&&!n.assis&&!n.dedans&&!n.glisse&&!n.cause&&!n.guet&&!n.service12&&n.x>-60&&(loin>90||n.close<loin)&&(!n.jour||n.jour.etat==='poste')
 X.convier=cle=>{
  if(X.bal||roomNow||!roam.active)return null;const L=folk.filter(n=>dispo(n)&&n.id!=='florimond').sort((p,q)=>p.close-q.close).slice(0,8),B=X.bal={cle,x:here.x,z:here.z,r:1.75,gens:[],b:0,b16:0,t:0,glisse:0}
  const N=max(5,min(8,L.length+1)),cam=yaw-gateAngle;B.r=max(1.75,.30*N);const S=[];sansGens(()=>{for(let i=0;i<N;i++){const w=cam+(i+.5)*tau/N,x=B.x+B.r*sin(w),z=B.z+B.r*cos(w);if(placeLibre(x,z,.34,null,true))S.push({w,x,z})}})
  for(const n of L){let k=-1,D=1e9;S.forEach((s,i)=>{const q=hypot(s.x-n.x,s.z-n.z);if(q<D){D=q;k=i}});if(k<0)break;const s=S.splice(k,1)[0];rejoindre(n,B,{w:s.w,r:B.r})}
  const F9=folk.find(n=>n.id==='florimond');if(F9&&dispo(F9)&&F9.close<26){const w=atan2(F9.x-B.x,F9.z-B.z);for(const q of [0,.4,-.4,.8,-.8,1.3,-1.3]){const r=B.r+1.15,x=B.x+r*sin(w+q),z=B.z+r*cos(w+q);if(placeLibre(x,z,.36,F9,true)){rejoindre(F9,B,{w:w+q,r,luth:1});break}}}
  return B
 }
 const rejoindre=(n,B,q)=>{if(n.lieu?.pris===n)n.lieu.pris=null;Object.assign(q,{B,n,la:0,t:0,retard:.15+.09*B.gens.length+.25*rand()});n.bal12=q;B.gens.push(q)}
 const rendre=n=>{n.bal12=null;n.but=null;n.cible=null;n.phaseBut=null;n.fin=0;n.bute=0;n.vx=n.vz=0}
 X.finir=(bravo=true)=>{const B=X.bal;if(!B)return;X.bal=null;let k=0;for(const q of B.gens){const n=q.n;if(n.bal12===q){rendre(n);if(bravo&&q.la&&B.t>3)X.file.push({n,q:.05+.3*rand(),fait:n.id==='florimond'?'revere12':'bravo12',dur:entre2(1.6,2.4),mot:k++<2?mot9('fin',['Bravo !','On recommence ?','Mes sabots fument !','J\u2019ai la tête qui tourne !','Quel jarret, ce chevalier !']):null})}}signal('bal',{fini:1,cle:B.cle,gens:B.gens.filter(q=>q.la).length})}
 X.attrouper=({h=a.h,n=8,r=2.75,fait=()=>'tape12',luth=true,loin=17,places=[[.62,0],[-.62,0],[.98,.1],[-.98,.1],[1.34,.05],[-1.34,.05],[1.70,-.1],[-1.70,-.1],[.80,.75],[-.80,.75]]}={})=>{
  if(X.bal?.geste)X.finir(false);if(X.bal||roomNow||!roam.active)return null;const L=folk.filter(m=>dispo(m)&&m.close<loin&&m.id!=='florimond').sort((p,q)=>p.close-q.close).slice(0,n),B=X.bal={cle:'public',public:1,x:here.x,z:here.z,r,gens:[],b:0,b16:0,t:0,glisse:0},w0=h-gateAngle+PI,S=[]
  sansGens(()=>{for(const [e,k] of places){const w=w0+e,q=r+k,x=B.x+q*sin(w),z=B.z+q*cos(w);if(placeLibre(x,z,.34,null,true))S.push({w,x,z,r:q})}})
  for(const m of L){let k=-1,D=1e9;S.forEach((s,i)=>{const q=hypot(s.x-m.x,s.z-m.z);if(q<D){D=q;k=i}});if(k<0)break;const s=S.splice(k,1)[0];rejoindre(m,B,{w:s.w,r:s.r,fait:fait(m)})}
  const F9=luth&&folk.find(m=>m.id==='florimond');if(F9&&dispo(F9)&&F9.close<26)for(const e of [2.05,-2.05,2.4,-2.4]){const q=1.7,x=B.x+q*sin(w0+e),z=B.z+q*cos(w0+e);if(placeLibre(x,z,.36,F9,true)){rejoindre(F9,B,{w:w0+e,r:q,luth:1});break}}
  return B}
 X.dispo=dispo
 X.reunir=({x,z,loin=3,gens=[]})=>{if(X.bal)X.finir(false);const B=X.bal={cle:'public',public:1,x,z,loin,r:1,gens:[],b:0,b16:0,t:0,glisse:0};for(const o of gens){rejoindre(o.n,B,{w:atan2(o.x-x,o.z-z),r:hypot(o.x-x,o.z-z),fait:o.fait||'ecoute12',juge:o.juge});const q=o.n.bal12;Object.assign(o.n,{x:o.x,z:o.z,h:atan2(o.x-x,o.z-z)});q.la=1;q.t1=t}return B}
 const danseur=(n,q,d)=>{
  const B=q.B,w=q.w+(q.luth?0:B.glisse/q.r),x=B.x+q.r*sin(w),z=B.z+q.r*cos(w);q.t+=d
  if(!q.la){if(q.t<q.retard){n.reel=0;tourneVers(n,atan2(n.x-B.x,n.z-B.z),d,6);return true}if(!q.dit){q.dit=1;if(!B.geste&&rand()<.6)dire(n,mot9('viens',n.size<1?['Moi aussi ! Moi aussi !','Attendez-moi !']:q.luth?['J\u2019ai justement l\u2019air qu\u2019il faut !','En mesure, s\u2019il vous plaît !']:['Attendez-moi !','Oh, une danse !','Place, place, j\u2019arrive !']),1.7)}
   n.action='marche';if(marche(n,x,z,n.size<1?2.7:2.35,d,.20)||hypot(n.x-x,n.z-z)<.26){q.la=1;q.t1=t}else if(q.t>8||n.bute>1.6){B.gens.splice(B.gens.indexOf(q),1);rendre(n);return true}return true}
  const k=min(1,d*9);n.x=mix(n.x,x,k);n.z=mix(n.z,z,k);n.reel=n.allure=0;n.vx=n.vz=0;tourneVers(n,atan2(n.x-B.x,n.z-B.z),d,9);n.echo12={fait:q.fait||(q.luth?'joue':B.cle+'12'),de:q.t1,fin:t+.25,vif:!q.luth,ailleurs:!q.luth};return true
 }
 if(typeof vieDuJour==='function'){const v0=vieDuJour;vieDuJour=(n,d)=>{
  const q=n.bal12;if(q){if(q.B===X.bal&&!n.cause)return danseur(n,q,d);if(n.bal12)rendre(n)}
  const R9=n.echo12;if(R9&&R9.tient&&t<R9.fin&&!n.fixe&&!n.assis&&!n.dedans&&!n.glisse&&n.jour?.etat==='poste'){n.reel=0;n.vx=n.vz=0;tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,5);return true}
  return v0(n,d)}}
 const vifs=new Float32Array(cles.length)
 {const p0=poser;poser=(n,d,vite)=>{
  const R9=n.echo12;if(!R9||t>R9.fin){if(R9)n.echo12=null;p0(n,d,vite);return}
  const k=n.action,T0=n.T0,at=n.attention,w=n.wave,re=n.reel;n.action=R9.fait;n.T0=n.T-(t-R9.de);if(R9.ailleurs)n.attention=0;if(R9.vif){n.wave=0;vifs.fill(1-Math.exp(-d*20));for(let i=0;i<cles.length;i++)if((vif[cles[i]]||0)>20)vifs[i]=vite?.[i]??1}if(!n.bal12||n.bal12.la)n.reel=0
  p0(n,d,R9.vif?vifs:vite);n.action=k;n.T0=T0;n.attention=at;n.wave=max(0,w);n.reel=re}}
 let guette=0
 X.pas=d=>{
  for(let i=X.file.length-1;i>=0;i--){const o=X.file[i];if((o.q-=d)>0)continue;X.file.splice(i,1)
   if(o.p){const m=a.mime12;if(o.cle&&o.p.id&&o.p.root.visible&&!o.p.live)M.jouer(o.p,o.cle,o.danse&&m?{t0:m.x}:{});continue}
   const n=o.n;if(n.absent||n.bal12||n.cause||speech)continue;n.echo12={fait:o.fait,de:t,fin:t+o.dur,tient:1,ailleurs:o.fait==='regarde12'};n.volte=max(n.volte||0,o.dur+1.2);if(o.mot)dire(n,o.mot,2.2,true)}
  const m=a.mime12,G=m&&!m.sort&&M.liste[m.cle],B=X.bal
  if(G?.danse&&roam.active){
   if(!B){if(!roomNow&&m.x>.7&&!m.convie12){m.convie12=1;X.convier(m.cle);for(const n of folk)if(!n.bal12&&!n.absent&&n.close<10&&(n.assis||n.fixe)&&!n.cause)X.file.push({n,q:1+2*rand(),fait:'tape12',dur:14+8*rand(),mot:null});for(const p of crew)if(p.id&&!p.live&&p.root.visible&&dist(p,a)<9&&!p.ride)X.file.push({p,q:.5+.9*rand(),cle:m.cle,danse:1})}}
   else{B.t+=d;const A9=Z.airs[G.air];B.b=m.x*A9.bpm/60;B.b16=B.b%16;B.glisse=B.cle==='ronde'?-1.6*(m.o.dx||0):0;if(m.cle!==B.cle)B.cle=m.cle;if(hypot(here.x-B.x,here.z-B.z)>.9)X.finir()}
   for(const p of crew){const q=p.mime12;if(q&&!q.sort&&q.cle===m.cle&&abs(q.x-m.x)>.02)q.x=m.x}
  }else if(B?.public){B.t+=d;if(B.geste&&!B.dit&&B.t>B.attente){B.dit=1;let n=0;for(const q of B.gens){q.fait=B.rep;q.t1=t+.05+.22*rand();if(q.la&&n<2&&(n===0||rand()<.4)){n++;dire(q.n,mot9(B.geste,B.mots),2.2,true)}}}
   if(B.geste&&(B.reste=m&&!m.sort?1.8:B.reste-d)<0||hypot(here.x-B.x,here.z-B.z)>(B.loin||1.6))X.finir(false)}else if(B)X.finir()
  if((guette-=d)<0){guette=.08;const seul=m&&!m.sort&&roam.active&&(!pastime||pastime.kind==='musique')&&!sheet&&!(typeof dressage12==='object'&&dressage12.S);if(seul)X.couloir(camera.position,[a]);else if(caches.size&&!pastime&&!(typeof dressage12==='object'&&dressage12.S))X.degager()}
  if(!G?.danse)for(const p of crew){const q=p.mime12;if(q&&!q.sort&&!p.live&&M.liste[q.cle].danse)M.finir(p)}
 }
 listeners.push(name=>{if(name==='town'||name==='round'){X.file.length=0;if(X.bal)X.finir(false);for(const n of folk){n.echo12=null;if(n.bal12)rendre(n)}for(const p of crew)M.oublier(p)}})
}
//@@ roue.js
'use strict'
const cadran12={ouvert:false,vise:-1,serie:0,reseau:[],sac:[],base:['salut','coucou','reverence','rire','applaudir','ronde','assis','montrer']}
{
 const C9=cadran12,M=mimes12,X=echos12,Z=menestrel12,dom=typeof document.createElement==='function'&&!!document.body,N=M.ordre.length;C9.reseau.push(...M.ordre)
 const lecons=C9.lecons={
  gratter:{prix:20,note:'Quand on n\u2019a rien à répondre, on se gratte le heaume. Tout le monde comprend.',gagne:'Fais connaissance avec cinq habitants.',deja:()=>Object.values(souvenirs7.g).filter(m=>m.n>0).length>=5},
  pleurer:{prix:30,note:'Deux jets, bien droits. Les gens accourent, c\u2019est immanquable.',gagne:'Perds un duel. Ça arrive aux meilleurs.',deja:()=>purse.duels>purse.wins},
  bouder:{prix:30,note:'Le secret, c\u2019est le coup d\u2019\u0153il par-dessus l\u2019épaule. Il faut savoir si quelqu\u2019un regarde.',gagne:'Laisse trois duels à tes rivaux.',deja:()=>purse.duels-purse.wins>=3},
  ronfler:{prix:35,note:'Dormir debout, en armure : trente ans de métier. Ou une seule nuit de garde.',gagne:'Assieds-toi sur un banc, la nuit.',deja:()=>false},
  epee:{prix:45,note:'La lame au ciel, le menton haut. Attention aux enseignes.',gagne:'Gagne trois duels.',deja:()=>purse.wins>=3},
  gigue:{prix:60,note:'Tout est dans les talons. La tête, elle, suit comme elle peut.',gagne:'Danse la ronde avec quatre personnes.',deja:()=>false},
  ours:{prix:70,note:'Je l\u2019ai apprise d\u2019un ours. Il l\u2019avait apprise de mon oncle.',gagne:'Gagne un duel au marteau.',deja:()=>false},
  haka:{prix:90,note:'Les vieux jouteurs faisaient ça devant la lice. Les pots tremblaient jusqu\u2019au port.',gagne:'Gagne dix duels.',deja:()=>purse.wins>=10}}
 const ranger=()=>{purse.mimes=[...new Set([...C9.base,...(Array.isArray(purse.mimes)?purse.mimes:[])])].filter(k=>M.liste[k])};suitesBourse.push(ranger);ranger()
 C9.sait=k=>purse.mimes.includes(k)
 C9.apprendre=(k,comment='')=>{if(!M.liste[k]||C9.sait(k)||partie.courante==='visite')return false;purse.mimes.push(k);savePurse();repeindre();signal('mimeAppris',{k});if(comment){tone(523,784,.16,'triangle',.07);later(()=>tone(784,1046,.2,'triangle',.06),130);say('Nouveau geste : '+M.liste[k].nom.toLowerCase()+' · '+comment,3.6)}return true}
 C9.acheter=k=>{const L=lecons[k];if(!L||C9.sait(k)||purse.coins<L.prix)return false;purse.coins-=L.prix;C9.apprendre(k);return true}
 C9.tout=()=>{purse.mimes=[...M.ordre];savePurse();repeindre();return N}
 const verifier=(muet=false)=>{for(const k in lecons)if(!C9.sait(k)){let ok=false;try{ok=lecons[k].deja()}catch{}if(ok){C9.apprendre(k,muet?'':'tu l\u2019as bien gagné');if(!muet)return}}}
 C9.verifier=verifier
 listeners.push((name,e)=>{
  if(name==='end'&&bot&&e.win&&a.weapon==='hammer'&&!C9.sait('ours'))C9.apprendre('ours',roam.active?'gagné au marteau':'')
  if(name==='bal'&&e.gens>=4&&e.cle==='ronde'&&!C9.sait('gigue'))later(()=>C9.apprendre('gigue','tu l\u2019as dansée avec '+e.gens+' personnes'),1900)
  if(name==='town'&&e.open)later(()=>{if(roam.active)verifier()},2600)
  if(name==='causerie')later(()=>verifier(),1500)})
 const gagnant=()=>typeof epilogue==='object'&&epilogue.en&&epilogue.en.C.g===a&&!epilogue.en.C.nul&&!roam.active?epilogue.en:null
 const enVille=()=>roam.active&&!pastime&&!sheet&&!speech&&!veiled&&!(typeof passe!=='undefined'&&passe)&&a.k!=='fall'&&!(typeof auxGradins==='object'&&auxGradins.assis)&&!(typeof essayage==='object'&&essayage.actif)
 C9.libre=()=>!paused&&!($('#menu')?.open)&&(enVille()||!!gagnant())
 const face=cle=>{
  if(cle==='montrer')return yaw-.55;if(['salut','coucou','reverence','applaudir'].includes(cle)){let q=null,D=6;for(const n of folk)if(!n.absent&&(n.x<-60)===!!roomNow){const L=hypot(n.x-here.x,n.z-here.z);if(L<D){D=L;q=toWorld(n.x,n.z)}}for(const p of crew)if(p.id&&p.root.visible&&dist(p,a)<D){D=dist(p,a);q=p}if(q&&D>.3){const o=angleDiff(angle(a,q),yaw+PI);if(abs(o)<1.6)return yaw+PI+clamp(o,-.8,.8)}}
  const h=yaw+PI;return h+(angleDiff(a.h,h)>0?.36:-.36)}
 const plans19={montrer:{z:5,dos:1},epee:{z:5.1},haka:{z:5.2},ronde:{z:6},gigue:{z:4.9},ours:{z:5.2},assis:{z:4.2,y:-.45},ronfler:{z:4.3},reverence:{z:4.6,y:-.25}}
 roam.plan19=()=>{
  const m=a.mime12;if(!m||m.sort||C9.essai||pastime||sheet||speech||!M.ordre.includes(m.cle))return null;const q=plans19[m.cle]||{},s=m.plan19??={z:min(zoom,C9.leger?5.8:q.z||4.5),main:!!C9.leger}
  if(fingers.size||controls().strength>.1)s.main=true;if(!s.main&&s.yaw===undefined){const h=C9.cap??a.h,e=angleDiff(yaw,h+PI);s.yaw=q.dos?h+1.05:abs(e)>.85?h+PI+(e<0?-.6:.6):yaw}
  return {zoom:s.z,yaw:s.main?yaw:s.yaw,pitch:s.main?pitch:.10,y:q.y??-.10,k:2.6}}
 const filmer=(S,G,cle)=>{if(!S.plans||!(S.plan>=0))return;const L=S.plans.slice(),i=L.findIndex(p=>p.mime12),P=[max(5,(M.duree(cle)||12)+1.4),epilogue.outils.plans.heros({a0:cle==='montrer'?PI-.6:-.24,a1:cle==='montrer'?PI-.3:.26,D:4.6,D1:4.1,y:1.05,vise:.94,f:38})];P.mime12=1;if(i>=0){L.splice(i,1);if(i<=S.plan)S.plan--}L.splice(S.plan+1,0,P);S.plans=L;S.reste=0;S.libre=0;S.depart=null}
 listeners.push(name=>{if(name!=='draw'||roam.active)return;const S=gagnant(),m=a.mime12;if(!S?.mime12||!S.plans||!m||m.sort||!(S.plan>=0))return;const ici=S.plans[S.plan]?.mime12;if(ici&&!(S.mal>.5)){S.reste=max(S.reste,.5);return}if(S.libre>0||S.X<(S.re12??-9)||!ici&&S.reste<=0)return;S.re12=S.X+3;S.mal=0;filmer(S,m.G,m.cle)})
 C9.faire=(cle,{essai=false}={})=>{
  const G=M.liste[cle];if(!G)return false;const S=gagnant()
  if(S){
   const E=epilogue,s=S.suites.get(a);if(s&&s.i>=0)E.actes[s.L[s.i]?.[0]]?.fin?.(a,S);E.outils.lacher(a);if(a.k==='agonie')E.outils.debout(a);a.floor=level(a.x,a.z);if(cle!=='epee')E.outils.deposer(a);S.role(a,[['mime12',M.duree(cle)||9e3],['repos',1e6]]);S.mime12=cle;S.oisif=0;if(S.azcam!==undefined)a.h=S.azcam+PI+(cle==='montrer'?PI:.3);filmer(S,G,cle);C9.serie++;later(()=>{cheer(.6);tribunes.joie[0]=max(tribunes.joie[0],1.1)},G.danse?500:900);signal('mime',{p:a,cle});return true}
  if(!enVille()&&!essai)return false;if(a.ride&&!G.selle)dismount(a);if(a.siege)a.siege=0
  M.jouer(a,cle);C9.essai=essai;C9.leger=false;C9.cap=essai?null:face(cle);C9.t=0;C9.serie=(C9.serie+1)%1e5;goal=null
  if(!essai){if(cle==='salut'||cle==='coucou'){greeted=t+.45;later(()=>{greeted=t;signal('salute',{})},cle==='salut'?420:300)}X.repondre(cle)}
  signal('mime',{p:a,cle,essai});etiquette();return true
 }
 C9.arreter=()=>{if(a.mime12){M.finir(a);if(gagnant())a.mime12.sort=max(a.mime12.sort,.001);etiquette();return true}return false}
 C9.envoi=()=>{const i=C9.reseau.indexOf(M.de(a));return i>=0&&!C9.essai&&roam.active?C9.serie*32+i+1:0}
 C9.valable=g=>Number.isInteger(g)&&g>=0&&g<3.3e6&&(g===0||g%32>=1&&g%32<=C9.reseau.length)?g:0
 C9.recu=(p,g)=>{if(g===p.recu12)return;const premier=p.recu12===undefined;p.recu12=g;const k=g?C9.reseau[g%32-1]:null;if(!k){M.finir(p);return}const G=M.liste[k];if(premier&&G.T)return;const m=a.mime12;M.jouer(p,k,G.danse&&m&&m.cle===k?{t0:m.x}:premier?{t0:2}:{})}
 let E=null,doigt=null,pose0=[0,0],glisse=false,vuT=''
 const bati=()=>{
  if(E||!dom)return E;const o=make('div','');o.id='roue12';o.hidden=true;o.setAttribute('role','menu');o.setAttribute('aria-label','Les gestes');const d=make('div','disque12'),q=make('i','quartier12'),L=M.ordre.map((k,i)=>{const b=make('button','geste12');b.type='button';b.setAttribute('role','menuitem');const j=make('i','ico12');j.style.backgroundPosition=(i%8)/7*100+'% '+floor(i/8)/3*100+'%';b.append(j);b.onclick=()=>toucher(i);b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')viser(i)});return b}),m=make('button','moyeu12');m.type='button';const n=make('b',''),s=make('small',''),p=make('span','');m.append(n,s,p);m.onclick=()=>{const i=C9.vise,k=M.ordre[i];if(i>=0&&!C9.sait(k)){fermer();versFlorimond()}else fermer()}
  const c=make('div','sac12');d.append(q,...L,m);o.append(d,c);document.body.append(o);o.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.stopPropagation()});return E={o,d,q,L,m,n,s,p,c}}
 const repeindre=()=>{if(!E)return;M.ordre.forEach((k,i)=>{const b=E.L[i],s=C9.sait(k);b.classList.toggle('clos12',!s);b.setAttribute('aria-label',M.liste[k].nom+(s?'':' : à apprendre'))})}
 const viser=(i,bruit=true)=>{
  if(!E||C9.vise===i&&E.vu===i)return;C9.vise=E.vu=i;E.L.forEach((b,j)=>b.classList.toggle('la12',j===i));E.q.style.setProperty('--a',(i*360/N).toFixed(1)+'deg');E.q.classList.toggle('la12',i>=0);const k=M.ordre[i],G=M.liste[k],L=lecons[k],s=i>=0&&C9.sait(k);E.m.classList.toggle('clos12',i>=0&&!s)
  E.n.textContent=G?G.nom:'Un geste ?';E.s.textContent=!G?'Glisse ou touche':s?(G.T?'':'Bouge pour arrêter'):L.gagne;E.p.textContent=G&&!s?'Chez Florimond · '+L.prix:'';if(bruit&&i>=0&&typeof sonMenu==='function')sonMenu('survol')
 }
 const placer=(x,y)=>{
  const W=innerWidth,H=innerHeight,R9=min(232,(min(W,H)-14)/2),m=8,sac=E.c&&!E.c.hidden?1:0,cote=sac&&W>H,cx=clamp(x,R9+m,W-R9-m-(cote?84:0)),cy=clamp(y,R9+m,H-R9-m-(sac&&!cote?86:0)),s=E.o.style;E.c?.classList.toggle('cote12k',!!cote);s.setProperty('--R',R9.toFixed(1)+'px');s.left=cx.toFixed(1)+'px';s.top=cy.toFixed(1)+'px';C9.x=cx;C9.y=cy;C9.R=R9
  E.L.forEach((b,i)=>{const w=i*tau/N;b.style.transform=`translate(-50%,-50%) translate(${(R9*.775*sin(w)).toFixed(1)}px,${(-R9*.775*cos(w)).toFixed(1)}px)`})}
 const garnir=()=>{const L=C9.sac.filter(o=>o.si());E.c.hidden=!L.length;E.c.replaceChildren(...L.map(o=>{const b=make('button','aide12');b.type='button';b.append(make('i','ico12 i-'+o.ico),make('span','',o.nom));b.onclick=()=>{fermer();o.fait()};return b}))}
 const ouvrir=C9.ouvrir=(x=innerWidth*.5,y=innerHeight*.55)=>{if(C9.ouvert||!C9.libre()||!bati())return false;verifier(true);repeindre();C9.ouvert=true;E.o.hidden=false;C9.vise=-2;viser(-1,false);garnir();placer(x,y);E.d.classList.remove('part12');void E.d.offsetWidth;E.d.classList.add('part12');document.body.classList.add('roue12');if(typeof sonMenu==='function')sonMenu('ouvre');return true}
 const fermer=C9.fermer=()=>{if(!C9.ouvert)return;C9.ouvert=false;doigt=null;glisse=false;if(E)E.o.hidden=true;document.body?.classList.remove('roue12')}
 const toucher=C9.toucher=i=>{const k=M.ordre[i];if(!k)return false;if(!C9.sait(k)){viser(i);if(typeof sonMenu==='function')sonMenu('refus');return false}fermer();if(typeof sonMenu==='function')sonMenu('choix');return C9.faire(k)}
 const secteur=(x,y)=>{const dx=x-C9.x,dy=y-C9.y,L=hypot(dx,dy);return L<C9.R*.44||L>C9.R*1.5?-1:floorMod(Math.round(atan2(dx,-dy)/tau*N),N)}
 const tourne=()=>{const k=M.de(a);return !!k&&!M.liste[k].T&&M.ordre.includes(k)},etiquette=()=>{const b=$('#salute'),k=tourne()?'Arrêter':'Gestes';if(b&&vuT!==k){vuT=k;if(dom&&b.replaceChildren){const i=make('i','ico12 mainico12');b.replaceChildren(i,k)}else b.textContent=k}}
 let B12=null
 if(dom){
  B12=make('button','');B12.id='gestes12';B12.type='button';B12.hidden=true;B12.append(make('i','ico12 mainico12'),'Gestes');document.body.append(B12)
  const saisir=e=>{
   const b=e.target?.closest?.('#salute,#gestes12');if(!b||e.button>0||b.id==='salute'&&!roam.active)return;e.preventDefault();e.stopImmediatePropagation();enableAudio()
   if(C9.ouvert){fermer();return}if(tourne()){C9.arreter();return}if(!ouvrir(e.clientX,e.clientY))return;doigt=e.pointerId;pose0=[e.clientX,e.clientY];glisse=false}
  document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('#salute,#gestes12')){saisir(e);return}if(C9.ouvert&&!e.target?.closest?.('#roue12'))fermer()},{capture:true})
  document.addEventListener('click',e=>{if(e.target?.closest?.('#salute')&&roam.active){e.preventDefault();if(e.detail===0&&!C9.ouvert)ouvrir()}},{capture:true})
  document.addEventListener('pointermove',e=>{if(e.pointerId!==doigt||!C9.ouvert)return;if(!glisse&&hypot(e.clientX-pose0[0],e.clientY-pose0[1])>16)glisse=true;if(glisse){const i=secteur(e.clientX,e.clientY);if(i!==C9.vise){viser(i);if(i>=0)navigator.vibrate?.(6)}}},{passive:true,capture:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(e.pointerId!==doigt)return;doigt=null;if(!C9.ouvert||!glisse||n==='pointercancel')return;glisse=false;if(C9.vise>=0)toucher(C9.vise);else viser(-1,false)},{capture:true})
  document.addEventListener('keydown',e=>{
   if($('#menu').open||paused||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;const k=e.code,n=/^(Digit|Numpad)(\d)$/.exec(k)
   if(!C9.ouvert){if(k==='KeyB'&&!e.repeat&&C9.libre()){e.preventDefault();e.stopImmediatePropagation();if(!C9.arreter()||M.liste[a.mime12?.cle]?.T)ouvrir()}else if(n&&!e.repeat&&C9.libre()){const i=(+n[2]+9)%10;if(C9.sait(M.ordre[i])){e.preventDefault();e.stopImmediatePropagation();C9.faire(M.ordre[i])}}return}
   const v=C9.vise;let i=null;if(['ArrowRight','ArrowDown','KeyD','KeyS'].includes(k))i=v<0?0:(v+1)%N;else if(['ArrowLeft','ArrowUp','KeyA','KeyQ','KeyW','KeyZ'].includes(k))i=v<0?N-1:(v+N-1)%N;else if(['Enter','Space','NumpadEnter','KeyF'].includes(k)){if(v>=0)toucher(v);else fermer()}else if(['Escape','KeyB'].includes(k))fermer();else if(n){viser((+n[2]+9)%10);toucher(C9.vise)}else return
   e.preventDefault();e.stopImmediatePropagation();if(i!==null)viser(i)},{capture:true})
  globalThis.addEventListener?.('resize',()=>{if(C9.ouvert)fermer()})
 }
 {const k0=roam.key;roam.key=k=>{k0.call(roam,k);if((k==='salute'||k==='grip')&&enVille()&&!R.software){M.jouer(a,'coucou');a.salute=0;C9.leger=true;C9.cap=face('coucou');C9.t=0;C9.essai=false;C9.serie=(C9.serie+1)%1e5;signal('mime',{p:a,cle:'coucou'})}}}
 let trembleA=0,nuitee=0
 const pas12=C9.pas=d=>{
  const m=a.mime12,k=m&&!m.sort?m.cle:null
  if(m&&roam.active){
   const deRoue=M.ordre.includes(m.cle);if(!m.sort){const c=controls(),G=m.G;if(deRoue&&!C9.essai&&(sheet||speech||pastime||veiled||a.ride&&!G.selle))M.finir(a);else if(deRoue&&C9.essai&&!sheet){M.oublier(a);C9.essai=false}else if(!pastime&&c.strength>.3&&(G.sol||m.o.wp>.5||!G.T))M.finir(a,true)}
   C9.t+=d;if(deRoue&&C9.cap!==null&&C9.cap!==undefined&&C9.t<.75&&!m.sort&&!(controls().strength>.1))a.h+=angleDiff(C9.cap,a.h)*min(1,d*9)}
  if(k&&M.liste[k].danse){const G=M.liste[k];Z.suivre(G.air,m.x*Z.airs[G.air].bpm/60,m.air,{luth:X.bal?.gens.some(q=>q.luth&&q.la)?1:.6,g:.9})}
  else{let q=null,D=15;for(const p of crew){const o=p.mime12;if(p.id&&o&&!o.sort&&M.liste[o.cle].danse&&dist(p,a)<D){D=dist(p,a);q=p}}if(q){const o=q.mime12,G=M.liste[o.cle];Z.suivre(G.air,o.x*Z.airs[G.air].bpm/60,o.air,{luth:.7,g:.7,p:q})}}
  X.pas(d);M.effets(d);if(M.secousse>.02&&!(typeof gentle!=='undefined'&&gentle)){pitch-=trembleA;trembleA=.007*M.secousse*sin(t*57);pitch+=trembleA}else if(trembleA){pitch-=trembleA;trembleA=0}
  if(pastime?.kind==='banc'&&(lens.night||0)>.55&&!C9.sait('ronfler')&&(nuitee+=d)>5)C9.apprendre('ronfler','une nuit sur un banc, ça s\u2019apprend vite')
  etiquette();if(C9.ouvert&&!C9.libre())fermer()
 }
 {const s0=roam.step;roam.step=d=>{s0.call(roam,d);pas12(d)}}
 {const g0=roam.guests;roam.guests=d=>{for(const p of crew)if(p.id&&p.live)C9.recu(p,C9.valable(p.live.g));else if(p.recu12!==undefined)p.recu12=undefined;g0.call(roam,d)}}
 listeners.push((name,e)=>{
  if(name==='tick'&&gagnant()){const S=epilogue.en;M.effets(e.d);const m=a.mime12;if(m&&!m.sort&&M.liste[m.cle].danse)Z.suivre(M.liste[m.cle].air,m.x*Z.airs[M.liste[m.cle].air].bpm/60,m.air,{luth:.8,g:1});if(m){S.oisif=0;if(!m.sort&&S.plans?.[S.plan]?.mime12){S.reste=max(S.reste,1.2);if(m.x<1&&m.cle!=='montrer'&&S.azcam!==undefined)a.h+=angleDiff(S.azcam+PI+.25,a.h)*min(1,e.d*6)}}}
  if(B12&&(name==='tick'||name==='draw'||name==='round'||name==='town')){const on=!!gagnant()&&epilogue.en.X>1.2&&!paused&&!C9.ouvert;if(B12.hidden===on)B12.hidden=!on}
  if(name==='round'||name==='town'){fermer();M.oublier(a);if(b.mime12)M.oublier(b);C9.essai=false;trembleA=0;vuT=''}})
 if(typeof epilogue==='object')epilogue.actes.mime12={debut(S,p){M.jouer(p,S.mime12||'rire')},pas(S,p){return !p.mime12},fin(p){M.oublier(p);p.mine9=null}}
 wares.mimes={label:'Gestes',items:{}}
 const malle=C9.malle={id:'malle12',name:'La malle de Florimond',who:'Florimond, barde',tabs:['mimes'],say:'Un geste bien fait vaut mieux qu\u2019un long discours. Et c\u2019est moins cher.',x:6.6,z:58.3,tour:2.35,facing:0}
 {const q9=quarter;quarter='coeur';const c9=cos(malle.tour),s9=sin(malle.tour);doors.push({id:'malle12',name:'Fouiller dans la malle du barde',x:malle.x-s9*.98,z:malle.z-c9*.98,facing:malle.tour,reach:1.5,open:()=>C9.boutique()})
  if(typeof neige12==='object')neige12.secs.malle=[malle.x,malle.z,1.4,1.05,malle.tour,ground(malle.x,malle.z)+1.75]
  chantier(M=>M.at(malle.x,ground(malle.x,malle.z),malle.z,malle.tour,()=>{
   const W=.96,P=.54,H=.40,cuir=0x9a3026,sangle=0x4a2413,or=0xe0a83c,Y=.07
   for(const x of [-1,1])for(const z of [-1,1])M.ball(x*(W/2-.06),.035,z*(P/2-.06),.045,.04,.045,sangle,0,8)
   M.box(0,Y+.02,0,W-.02,.05,P-.02,0x3a1c10,3);for(const z of [-1,1])M.box(0,Y+H/2,z*(P/2-.022),W,H,.045,cuir);for(const x of [-1,1])M.box(x*(W/2-.022),Y+H/2,0,.045,H,P-.08,0x8a2920)
   for(const x of [-.30,.30])M.box(x,Y+H/2,-P/2-.006,.065,H+.012,.016,sangle);M.box(0,Y+H-.012,-P/2-.004,W+.02,.035,.018,or);M.box(0,Y+.02,-P/2-.004,W+.02,.035,.018,or);for(const x of [-1,1])for(const y of [Y+.02,Y+H-.012])M.ball(x*(W/2-.004),y,-P/2+.004,.036,.036,.03,or,0,8)
   M.box(0,Y+H-.085,-P/2-.016,.12,.13,.02,or);M.box(0,Y+H-.10,-P/2-.029,.022,.045,.006,0x2a150b)
   M.at(0,Y+H,P/2-.03,0,()=>{for(let i=0;i<7;i++){const a=(i-3)/7*1.5,y=.27+.25*sin(a),z=.075*cos(a);M.box(0,y,z,W,.088,.026,i%2?cuir:0x8a2920,0,{rx:a})}for(const x of [-1,1]){M.box(x*(W/2-.016),.27,.028,.032,.50,.085,sangle);M.box(x*.30,.27,.088,.065,.52,.02,sangle)}M.box(0,.27,-.012,W-.05,.49,.014,0xf0dcae)
    const pose=(x,f)=>M.at(x,.27,-.026,0,f);pose(-.27,()=>{M.box(0,-.035,0,.085,.09,.014,0x6f7f9a);for(let i=0;i<4;i++)M.box(-.031+i*.021,.045+.008*(i===1||i===2),0,.016,.075,.014,0x6f7f9a);M.box(.058,-.01,0,.018,.06,.014,0x6f7f9a,0,{rz:-.5});M.box(0,-.095,0,.10,.026,.018,or)})
    pose(0,()=>{M.cyl(0,0,0,.082,.082,.014,0xf6c244,0,20,{rx:PI/2});for(const x of [-1,1])M.box(x*.032,.022,-.010,.026,.012,.006,0x3a1c10,0,{rz:x*.5});M.strand([-1,-.6,0,.6,1].map(u=>[.047*u,-.018-.030*(1-u*u),-.010]),()=>.0065,0x3a1c10,0,5)})
    pose(.27,()=>{M.ball(-.026,-.048,-.004,.030,.023,.010,0xb3241b,0,10,{rz:.4});M.box(.0,.015,-.004,.011,.125,.010,0xb3241b);M.box(.024,.062,-.004,.050,.022,.010,0xb3241b,0,{rz:-.5})})},{rx:.24})
   for(const x of [-1,1])M.strand([[x*(W/2-.03),Y+H,-.02],[x*(W/2-.03),Y+H+.04,.10],[x*(W/2-.03),Y+H+.17,.29]],()=>.007,or,0,5)
   M.ball(-.20,Y+H-.10,.0,.24,.13,.20,0x5b2f86,0,12,{bump:.18});M.ball(.22,Y+H-.12,.03,.23,.12,.19,0x2f7a8c,0,12,{bump:.18});M.ball(.02,Y+H-.10,-.06,.16,.11,.15,0xe8a02c,0,10,{bump:.2})
   const masque=(x,y,z,c,ry,rx,rit)=>M.at(x,y,z,ry,()=>{M.ball(0,0,0,.115,.145,.05,c,0,14);for(const e of [-1,1]){M.ball(e*.044,.030,-.043,.024,.015,.012,0x1c100c,0,8,{rz:e*(rit?.35:-.45)});M.ball(e*.056,-.026,-.040,.020,.014,.010,0xe2564a,0,7)}M.strand([-1,-.6,0,.6,1].map(u=>[.052*u,-.062+(rit?-1:1)*.026*(1-u*u),-.050+.012*u*u]),()=>.0085,0x1c100c,0,5)},{rx})
   masque(-.25,Y+H+.10,-.12,0xf8f0e0,.18,.32,true);masque(.0,Y+H+.075,-.17,0xf2b632,-.10,.42,false)
   for(const [x,z,r,c] of [[.26,-.05,.5,0xf0e0b8],[.31,.03,.62,0xe6d09a],[.20,.06,.42,0xf6ead0]]){M.cyl(x,Y+H+.08,z,.024,.024,.36,c,0,10,{rz:-r,rx:.12});M.cyl(x,Y+H+.08,z,.027,.027,.03,0xb3241b,0,10,{rz:-r,rx:.12})}
   for(const [d,c] of [[-1,0xb3241b],[0,0xf2b632],[1,0x2f7a8c]]){const P9=[];for(let i=0;i<=6;i++){const u=i/6;P9.push([-.46+.02*d-.10*u-.03*sin(PI*u),Y+H+.05+.10*sin(PI*min(1,u*1.2))-.20*u*u,-.02+d*(.05+.11*u)])}M.strand(P9,u=>.050*(1-u)**.8+.010,c,0,8);const e=P9[6];M.ball(e[0],e[1]-.012,e[2],.022,.022,.022,or,0,8)}
   M.at(.58,.175,-.20,-.55,()=>{M.lathe(0,0,0,[[.165,-.03],[.172,-.03],[.172,.03],[.165,.03]],0x9c5f30,3,22,{rx:PI/2});M.disc(0,0,0,.166,0xf3e2c0,0,22,1);for(let i=0;i<6;i++){const a=i*tau/6+.3;M.ball(.170*sin(a),.170*cos(a),0,.019,.019,.026,or,0,7)}},{rx:-.26})
  }));post(malle.x,malle.z,.52,false,.55);quarter=q9}
 C9.boutique=()=>{const n=folk.find(n=>n.id==='florimond');openSheet({...malle,facing:angleDiff(a.h,gateAngle)})}
 const versFlorimond=()=>{const n=folk.find(n=>n.id==='florimond');if(!n)return;if(n.absent||n.jour&&n.jour.etat!=='poste'){say('Florimond dort : il joue dès dix heures',3);return}guideTo({name:'Florimond',reach:2.7,get x(){return n.x},get z(){return n.z}})}
 {const m0=menu7;menu7=(n,texte)=>{if(n.id!=='florimond'){m0(n,texte);return}const d0=dit7;dit7=(q,x,o)=>d0(q,x,[...o.slice(0,-1),['Apprends-moi un geste',()=>C9.boutique()],...o.slice(-1)]);try{m0(n,texte)}finally{dit7=d0}}}
 {const s0=speak;speak=(qui,texte,o=[],n=null)=>s0(qui,texte,n?.id==='florimond'&&!causeries.on&&!service7(n)&&!o.some(x=>/geste/.test(x[0]))?[...o.slice(0,-1),['Apprends-moi un geste',()=>C9.boutique()],...o.slice(-1)]:o,n)}
 let vu=null
 panes.mimes=(body,cta)=>{
  verifier(true);const k=M.liste[trying]?trying:vu&&M.liste[vu]?vu:M.ordre.find(k=>!C9.sait(k))||'salut',G=M.liste[k],L=lecons[k],su=C9.sait(k),manque=L?L.prix-purse.coins:0;body.className='pane mimes12'
  const g=make('div','grille12');g.append(...M.ordre.map((id,i)=>{const b=make('button','ware'+(id===k?' on':'')+(C9.sait(id)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(id===k));const j=make('i','ico12');j.style.backgroundPosition=(i%8)/7*100+'% '+floor(i/8)/3*100+'%';b.append(j,make('span','',M.liste[id].nom),make('small','',C9.sait(id)?'Tu le sais':lecons[id].prix+' pièces'));b.onclick=()=>{trying=vu=id;const y=body.scrollTop;renderSheet();body.scrollTop=y;C9.faire(id,{essai:true})};return b}));body.replaceChildren(g)
  $('#sheetNote').textContent=su?(L?L.note:'Celui-là, tu le sais depuis toujours.'):L.note+' Ou bien : '+L.gagne[0].toLowerCase()+L.gagne.slice(1);cta.hidden=false;cta.disabled=su||manque>0;cta.textContent=su?'Tu le sais':manque>0?'Il te manque '+manque+' pièces':'Apprendre · '+L.prix
  cta.onclick=()=>{if(!C9.acheter(k))return;coinSound();cheer(.5);tone(523,784,.16,'triangle',.08);C9.faire(k,{essai:true});renderSheet()}
 }
 const brancher=()=>{
  if(typeof banc10==='object'&&!C9.banc){C9.banc=1;banc10.suites.push(C9.tout)}if(typeof manette!=='object'||C9.manette)return;C9.manette=1;const base=manette.pas,avant=[0,0,0];let tenu=false,vis=false,lache=false
  const val=(g,i)=>{const b=g.buttons?.[i];return !b?0:typeof b==='number'?b:max(+b.value||0,b.pressed?1:0)}
  manette.pas=(g,d)=>{
   const la=[5,0,1].map(i=>val(g,i)>.5?1:0),[neufR,neufA,neufB]=la.map((v,i)=>v&&!avant[i]);la.forEach((v,i)=>avant[i]=v)
   if(!C9.ouvert&&neufR&&C9.libre()){if(tourne())C9.arreter();else if(ouvrir()){tenu=true;vis=false}lache=true}
   if(!C9.ouvert){tenu=false;if(lache&&!la.some(Boolean))lache=false;base(lache?{id:g.id,index:g.index,axes:g.axes,buttons:[...g.buttons].map((b,i)=>i===0||i===1||i===5?0:b)}:g,d);return}
   lache=true;if(stick==='manette'){stick=null;stickX=stickZ=0}const X9=g.axes||[],G=[[X9[0]||0,X9[1]||0],[X9[2]||0,X9[3]||0]].sort((p,q)=>hypot(...q)-hypot(...p))[0];if(hypot(...G)>.55){vis=true;viser(floorMod(Math.round(atan2(G[0],-G[1])/tau*N),N))}
   if(neufB)fermer();else if(neufA){if(C9.vise>=0)toucher(C9.vise)}else if(tenu&&!la[0]){tenu=false;if(vis&&C9.vise>=0)toucher(C9.vise)}}}
 C9.brancher=brancher;depart.quand(brancher)
}
//@@ tours.js
'use strict'
{
 const dresse=(G,P,B,k,{haut=1.02,signe=0,bat=0,avance=0}={})=>{
  const A=B.F.pattes,L=A[2].A.z-A[0].A.z,p=haut*k;G.tp+=p;G.ty+=L*sin(p)+.018*k;G.tz+=L*(1-cos(p))-avance*k;G.cp-=.52*k;G.hp-=.34*k;G.bp-=.16*k;G.qp+=.30*k
  for(const i of [0,1]){const l=A[i],s=i?1:-1;P[i]={w:k,c:1,x:l.D.x*(.92+.25*signe),y:l.D.y+.125+.055*signe+.040*sin(bat+i*PI),z:l.D.z-.055-.045*signe+.018*cos(bat+i*PI),p:-1.15+.35*signe}}
 }
 Object.assign(mimes9,{
  fier12:{d:3.4,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.05,.16,.88,.98),c=B.kind==='chien',h=B.kind==='chat';G.cp=.15*o;G.hp=.12*o+.03*sin(x*2.3)*o;G.tp=.05*o;G.oG=G.oD=(h?.25:.6)*o;G.s=.9*o;G.yG=G.yD=(h?.45+.35*bosse9(u,.4,.62):.05)*o;G.m=c?.34*o:.05*o;G.lg=c?.75*o:0;G.lp=c?.07*sin(x*19)*o:0;G.qo=(c?1.2:.4)*o;G.bl=c?.09*sin(x*15)*o:0;G.hr=s*.09*sin(x*1.7)*o}},
  patte12:{d:4.2,base:'assis',f(G,P,u,s,B,x){const m9=pic9(u,.26,.32,.64,.74),v=sin(x*8.5)*m9,w=sin(x*8.5-.7)*m9,o=pic9(u,.06,.17,.84,.96),l=B.F.pattes[0].D,c=B.kind==='chien';B.secoue12=v;P[avant9(s)]={w:o,x:s*.040,y:.300+.095*v,z:l.z-.185-.018*v,p:-.30+.30*v};G.tp=.10*o+.05*w;G.ty=.010*w;G.tr=-s*(.06*o+.05*v);G.hr=-s*.20*o+.07*w;G.hp=.16*o-.15*w;G.cp=.06*o;G.s=o;G.oG=G.oD=(c?-.15:.25)*o;G.m=(c?.30:.06)*o;G.lg=c?.6*o:0;G.qo=(c?1.1:.5)*o;G.bl=c?.10*sin(x*14)*o:0;G.yG=G.yD=(B.kind==='chat'?.5:.1)*o}},
  mort12:{d:6.2,base:'debout',f(G,P,u,s,B,x){
   const st=pic9(u,.01,.04,.09,.15),va=pic9(u,.08,.13,.21,.27),o=lisse9(.225,.315,u)*(1-lisse9(.87,.965,u)),ye=pic9(u,.60,.64,.70,.725),w=bosse9(u,.42,.455)+.8*bosse9(u,.47,.50),z=sin(x*6.2);dresse(G,P,B,.55*st);G.m=.55*st+.30*o;G.oG=G.oD=.9*st-.55*o;G.yG=.96*o*(s>0?1:1-ye)-.7*st;G.yD=.96*o*(s>0?1-ye:1)-.7*st;G.lg=1.05*o;G.lp=.5*o;G.tr=s*.32*z*va-s*2.40*o;G.bl=.22*z*va;G.br=-s*.10*o;G.hr=s*.34*o-.2*z*va;G.libre=o;G.ty+=.088*o-.02*va;G.cp+=-1.44*o;G.hp+=.46*o;G.qo=.05;G.qp+=.2*o;G.e=.25*o
   if(o>.02||va>.02)for(let i=0;i<4;i++){const l=B.F.pattes[i],q=.055*w*(i%2?1:.7);if(o>.02)P[i]={w:o,c:1,x:l.D.x*1.12,y:l.D.y+(i<2?.060:.055)+q,z:l.D.z+(i<2?-.012:.012),p:i<2?-.35:-.2}}}},
  danse12:{d:9,base:'debout',bouge:1,f(G,P,u,s,B,x){
   const o=pic9(u,.03,.09,.93,.985),b=B.temps12??x*1.85,v=sin(PI*b),h=abs(v),c=B.kind;dresse(G,P,B,o,{haut:c==='chat'?1.10:1.02,signe:.75,bat:PI*b});G.h=.045*h*o*(1-(B.figure12?.bond||0));G.tr=.17*v*o;G.br=-.12*v*o;if(B.figure12?.croise>.02&&!B.oiseau){const A=B.F.pattes,k9=B.figure12.croise*o,i=B.figure12.pied;P[i]={w:k9,c:1,x:-A[i].D.x*.62,y:A[i].D.y+.020*h,z:A[i].D.z-.050,p:-.10}}G.bl=.14*cos(PI*b)*o;G.hr=-.24*v*o;G.hl=.16*sin(PI*b/2)*o;G.m=(c==='chien'?.42:.14)*o;G.lg=c==='chien'?.8*o:0;G.s=o;G.hp+=.40*o;G.cp+=.06*o;G.oG=(.3+.3*v)*o;G.oD=(.3-.3*v)*o;G.qo=1.2*o;G.ql=.35*v*o;G.yG=G.yD=(c==='chat'?.12:-.22)*o}},
  attrape12:{d:1.5,f(G,P,u,s,B,x){const a=pic9(u,.02,.10,.20,.27),f=bosse9(u,.22,.52),o=pic9(u,.12,.22,.36,.40),m=pic9(u,.52,.58,.86,.96),r=pic9(u,.80,.86,.94,1.);G.tp=-.10*a+.46*f;G.ty=-.05*a;G.h=.19*f;G.hp=.30*pic9(u,.02,.12,.40,.52)-.10*m;G.cp=.22*f;G.m=1.05*o+.34*abs(sin(x*17))*m;G.oG=G.oD=.6*a-.5*f;G.yG=G.yD=.75*m;G.s=m;G.lg=.9*r;G.lp=.4*sin(x*14)*r;G.qo=.9;for(const i of [0,1])if(f>0){const l=B.F.pattes[i];P[i]={w:min(1,f*2),c:1,x:l.D.x*.9,y:l.D.y+.09,z:l.D.z-.05,p:-.9}}}},
  saut12:{d:1.2,base:'debout',f(G,P,u,s,B,x){const a=clamp(B.arc12??0,-1,1),m=1-a*a,av=max(0,a),ap=max(0,-a);G.tp=.40*a-.04;G.bp=-.16*av+.14*ap;G.cp=-.20*a+.05;G.hp=-.14*a+.10;G.oG=G.oD=-.9*av+.7*ap;G.qp=-.35*m+.25*ap;G.qo=.25;G.m=.34;G.lg=B.kind==='chien'?.5:0;G.s=1;G.yG=G.yD=-.3
   for(let i=0;i<4;i++){const l=B.F.pattes[i],q=i%2?1:.86;P[i]=i<2?{w:1,c:1,x:l.D.x*.82,y:l.D.y+.150*m*q+.10*av+.030*ap,z:l.D.z-(.165*m+.115*av+.110*ap)*q,p:-1.15*m-.7*av-.15*ap}:{w:1,c:1,x:l.D.x*.85,y:l.D.y+.115*m*q+.02*av+.105*ap,z:l.D.z+(.175*m+.135*av-.050*ap)*q,p:1.05*m+.75*av-.3*ap}}}},
  porte12:{d:4.6,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.04,.12,.90,.98);G.m=.24*o;G.hp=(.20+.05*sin(x*2.6))*o;G.cp=.14*o;G.hr=s*.16*sin(x*1.8)*o;G.oG=G.oD=.35*o;G.s=.9*o;G.qo=1.1*o;G.bl=B.kind==='chien'?.12*sin(x*15)*o:0}},
  refuse12:{d:3.2,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.08,.26,.82,.96),e=pic9(u,.46,.50,.62,.68);G.hl=s*.72*o;G.cl=s*.46*o;G.hp=.24*o;G.cp=.10*o;G.yG=G.yD=.92*o;G[s>0?'oD':'oG']=.95*e-.25*o;G[s>0?'oG':'oD']=.1*o;G.qo=.6*o;G.ql=.25*sin(x*3.2)*o;G.tr=-s*.03*o;G.s=.2*o}},
  calin12:{d:4.4,base:'debout',f(G,P,u,s,B,x){const o=pic9(u,.04,.14,.86,.97),v=sin(x*13);dresse(G,P,B,o,{haut:1.16,signe:1,bat:x*3,avance:.03});G.hp+=.34*o+.07*v*o;G.cp+=.20*o;G.hl=.22*sin(x*2.6)*o;G.m=(.30+.10*v)*o;G.lg=o*(.6+.4*v);G.s=o;G.oG=G.oD=-.45*o;G.qo=1.5*o;G.bl=.16*sin(x*16)*o;G.yG=G.yD=.35*o}},
  bras12:{d:4.75,base:'debout',f(G,P,u,s,B,x){const o=pic9(u,.03,.17,.86,.985),r=sin(x*2.1),l=pic9(u,.34,.38,.56,.60);G.libre=o;G.tp=(.46+.02*r)*o;G.bp=-.62*o;G.cp=(.16+.03*r)*o;G.hp=(.06+.05*r)*o+.05*sin(x*12)*l;G.hr=-.20*o;G.oG=G.oD=-.25*o;G.s=o;G.m=(.26+.10*sin(x*12)*l)*o;G.lg=o*(.55+.45*l);G.qo=1.3*o;G.qp=.10*o;G.bl=.05*sin(x*13)*o;G.yG=G.yD=(.12+.75*l)*o
   if(o>.02)for(let i=0;i<4;i++){const l9=B.F.pattes[i],q=.012*sin(x*2.1+i*1.4);P[i]=i<2?{w:o,c:1,x:l9.D.x*.80,y:l9.D.y+.135+q,z:l9.D.z-.070,p:-1.25}:{w:o,c:1,x:l9.D.x*.95,y:l9.D.y+.140+q,z:l9.D.z-.170,p:-.80}}}},
  aime12:{d:3.4,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.05,.18,.84,.97),v=sin(x*3.9),c=B.kind==='chien';G.yG=G.yD=.97*o;G.hp=(.03+.08*v)*o;G.cp=.05*o;G.hr=s*(.17+.12*sin(x*2.1))*o;G.hl=.10*sin(x*1.6)*o;G.s=o;G.oG=G.oD=(-.55+.12*v)*o;G.tr=s*.05*o;G.tp=.05*o;G.m=(c?.26:.05)*o;G.lg=c?.7*o:0;G.qo=(c?1.1:B.kind==='chat'?.5:.9)*o;G.bl=c?.09*sin(x*13)*o:0;G.e=.2*o;if(B.kind==='chat'){const i=v>0?0:1,l=B.F.pattes[i].D;P[i]={w:.8*o*abs(v),c:1,x:l.x,y:l.y+.030*abs(v),z:l.z-.018,p:-.3*abs(v)}}}},
  perche12:{d:99,base:'couche',f(G,P,u,s,B,x){G.ty=-.01;G.cp=.24+.03*sin(x*1.3);G.hp=.06;G.hl=.30*sin(x*.5);G.s=.5;G.yG=G.yD=.18;G.qp=.75;G.ql=.22*sin(x*1.9);for(const i of [0,1]){const l=B.F.pattes[i];P[i]={w:.9,c:1,x:l.D.x*1.35,y:l.D.y+.05,z:l.D.z-.07,p:.25}}for(const i of [2,3]){const l=B.F.pattes[i];P[i]={w:.9,c:1,x:l.D.x*1.5,y:l.D.y+.05,z:l.D.z-.02,p:.3}}}}})
 Object.assign(mimesH9,{
  fier12:{d:3.2,f(G,P,u,s,B,x){const o=pic9(u,.05,.16,.88,.98);G.ty=.014*o;G.hy=.018*o;G.e=.35*o;G.aG=G.aD=.10*o;G.hp=.08*o;G.hr=.10*sin(x*1.6)*o;G.yG=G.yD=(.35+.5*bosse9(u,.45,.6))*o}},
  patte12:{d:4.0,f(G,P,u,s,B,x){const m9=pic9(u,.26,.32,.64,.74),o=pic9(u,.06,.18,.84,.96),v=sin(x*8.5)*m9;B.secoue12=v;P[s<0?0:1]={w:o,x:1.25+.42*v,y:0};G.tr=s*(.12*o+.05*v);G.tp=.10*o;G[s<0?'aD':'aG']=.55*o+.06*v;G[s<0?'aG':'aD']=.18*o;G.hr=-s*.30*o;G.hp=-.10*o-.14*sin(x*8.5-.7)*m9;G.yG=G.yD=.2*o;G.ty=.010*v}},
  mort12:{d:6.0,f(G,P,u,s,B,x){const st=pic9(u,.01,.04,.08,.14),va=pic9(u,.07,.11,.17,.22),o=ease(clamp((u-.19)/.075))*(1-lisse9(.88,.965,u)),r=.10*Math.exp(-max(0,u-.265)*60)*sin(max(0,u-.265)*160)*(u>.265?1:0),ye=pic9(u,.60,.64,.70,.725),w=bosse9(u,.42,.455)+.8*bosse9(u,.47,.50);G.e=1.2*st;G.aG=G.aD=.7*st+.26*o;G.hy=.02*st;G.tr=.20*sin(x*6)*va;G.tp=(1.42+r)*o;G.ty=-(B.F.os[0].rest.y-.128)*o;G.tz=.10*o;G.hp=.14*o;G.yG=.98*o*(s>0?1:1-ye)-.5*st;G.yD=.98*o*(s>0?1-ye:1)-.5*st;G.m=.4*st+.22*o;for(const i of [0,1])P[i]={w:max(o,.01),x:.85+.35*w*(i?1:-.6),y:0}}},
  danse12:{d:9,bouge:1,f(G,P,u,s,B,x){const o=pic9(u,.03,.09,.93,.985),b=B.temps12??x*1.85,v=sin(PI*b),h=abs(v),q=.5+.5*sin(PI*b/2);G.tr=.20*v*o;G.tx=.035*v*o;G.h=.050*h*o;G.hx=-.026*v*o;G.hr=-.24*v*o;G.hl=.5*sin(PI*b/4)*o;G.aG=(.25+.55*q*h)*o;G.aD=(.25+.55*(1-q)*h)*o;P[v>0?0:1]={w:o*h*.8,x:.55,y:.5};G.e=.25*o;G.yG=G.yD=.25*o}},
  attrape12:{d:1.4,f(G,P,u,s,B,x){const f=bosse9(u,.18,.52),o=pic9(u,.12,.22,.36,.40),m=pic9(u,.52,.58,.86,.96);G.h=.16*f;G.aG=G.aD=.75*f;G.hp=.34*pic9(u,.02,.12,.38,.50)-.16*m;G.m=.9*o+.22*abs(sin(x*15))*m;G.yG=G.yD=.85*m;G.tp=.18*f;G.hy=.02*f}},
  porte12:{d:4.4,f(G,P,u,s,B,x){const o=pic9(u,.04,.12,.90,.98);G.m=.16*o;G.hp=.12*o;G.hr=s*.30*sin(x*1.5)*o;G.ty=.010*o;G.aG=G.aD=.08*o}},
  refuse12:{d:3.4,f(G,P,u,s){const o=pic9(u,.06,.22,.84,.97);G.hl=s*2.7*o;G.yG=G.yD=.9*o;G.e=.3*o}},
  calin12:{d:3.8,f(G,P,u,s,B,x){const o=pic9(u,.06,.18,.86,.97);G.hr=s*.55*o;G.hp=.10*o+.06*sin(x*5)*o;G.e=.7*o;G.yG=G.yD=.85*o;G.tr=s*.14*o;G.aG=G.aD=.12*o}},
  aime12:{d:3.4,f(G,P,u,s,B,x){const o=pic9(u,.05,.18,.84,.97),v=sin(x*3.9);G.e=1.0*o;G.yG=G.yD=.95*o;G.hp=(.12+.08*v)*o;G.hr=s*(.34+.14*sin(x*2.1))*o;G.tr=s*.08*o;G.aG=G.aD=.10*o;G.ty=.006*v*o}},
  perche12:{d:99,f(G,P,u,s,B,x){G.e=.15;G.hr=.12*sin(x*.8);G.hl=.7*sin(x*.45);G.yG=G.yD=.22}}})
 for(const T9 of [mimes9,mimesH9])for(const k in T9)if(/12$/.test(k))dureeGeste[k]=T9[k].d
 {const p0=Bete.prototype.pose;Bete.prototype.pose=function(){p0.call(this);const G=this.G;if(!this.mien||!G)return;for(const [L,i] of [['G',0],['D',1]]){const f=clamp(max(G['y'+L],this.dodo||0)),k=ease(clamp((f-.76)/.18));if(k>0){this.b['cil'+L].quaternion.setFromAxisAngle(this.F.axe[i],-1.22*f*(1+.115*k));this.b['sous'+L].quaternion.setFromAxisAngle(this.F.axe[i],.66*max(f*.85*(1+.16*k),.55*max(this.joie,G.s)))}}}}
 if(typeof Dragon==='function'){const p0=Dragon.prototype.pose;Dragon.prototype.pose=function(){p0.call(this);if(this.geste==='mort12'&&this.b.medaille)this.b.medaille.rotation.z+=.4*this.c.roule;for(const [n,i] of [['G',0],['D',1]]){const f=clamp(max(this.dodo||0,this.c?.['cil'+n]||0)),k=ease(clamp((f-.76)/.18));if(k>0){this.b['cil'+n]?.quaternion.setFromAxisAngle(this.F.axe[i],-1.12*f*(1+.17*k));this.b['sous'+n]?.quaternion.setFromAxisAngle(this.F.axe[i],.60*f*(1+.30*k))}}}}
 {const s0=Bete.prototype.sol,a0=Bete.prototype.ailes,serre=B=>{const k=B.serre12;if(k>.02){B.plie=max(B.plie,.86*k);if(B.ouvert!==undefined){B.ouvert=min(B.ouvert,1-.86*k);B.plie=1-B.ouvert}}};Bete.prototype.sol=function(x,z){return this.saut12?this.y-.36:s0.call(this,x,z)};Bete.prototype.ailes=function(d,v){a0.call(this,d,v);serre(this)};if(typeof Dragon==='function'){const d0=Dragon.prototype.ailes;Dragon.prototype.ailes=function(d,v){d0.call(this,d,v);serre(this)}}}
 const couche12={foret:[.009,0],givre:[.054,0],lanterne:[.012,.056],cristal:[.038,0]}
 const G=gestes10,L=lisse9,W=cloche10,leve=(C,i,k,x,y,z,r=-1)=>{C['p'+i]=max(C['p'+i],k);C['x'+i]=x;C['y'+i]=y;C['z'+i]=z;C['r'+i]=r},ailes=(C,o,l,a9=0)=>{C.ouvreG=C.ouvreD=o;C.leveG=C.leveD=l;C.avantG=C.avantD=a9},ferme=(C,k)=>{C.cilG=max(C.cilG,k);C.cilD=max(C.cilD,k)},ouies=(C,v)=>{C.ouieG=C.ouieD=v}
 Object.assign(G,{
  fier12:{d:3.2,appel:1,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){C.cou+=.16*k;C.tete+=.05*k;C.tangue+=.06*k;C.rire=k;C.sourcil=.5*k;ouies(C,.8*k);ailes(C,.20*k,.16*k);C.bat=.7*k;C.gueule=.16*k;C.teteZ+=.10*sin(s*2)*k;C.pupille=.3*k}},
  patte12:{d:4.0,appel:1,face:1,sage:1,fait(B,C,u,k,s){const i=B.cote<0?0:1,m9=W(.26,.32,.64,.74,u),v=sin(s*8.5)*m9,w=sin(s*8.5-.7)*m9;B.secoue12=v;leve(C,i,k,.0,.030+.105*v,-.185-.02*v,-.15+.35*v);C.teteZ+=B.cote*.26*k+.07*w;C.cou+=.06*k-.08*w;C.tete-=.06*k+.14*w;C.haut+=.012*w;C.roule-=B.cote*(.06*k+.05*v);C.rire=k;C.sourcil=.6*k;ouies(C,.4*k);C.bat=.5*k;C.gueule=.12*k;C.pupille=.35*k}},
  mort12:{d:6.4,appel:1,face:1,entre:.02,sort:.06,fait(B,C,u,k,s){
   const st=W(.01,.04,.08,.14,u),va=W(.07,.12,.19,.25,u),a9=W(.21,.31,.86,.955,u),w=W(.42,.44,.445,.47,u)+W(.48,.50,.505,.53,u),o=.50*W(.36,.40,.535,.555,u)+.58*W(.64,.68,.83,.86,u),c=B.cote,[h9,t9]=couche12[B.F.nom]||[0,0]
   C.tangue+=.40*st;C.gueule=.7*st+.26*a9;C.sourcil=1.1*st+.9*o;C.pupille=-.6*st+.4*o;ouies(C,.9*st-.5*a9);ailes(C,.9*st,.7*st);C.roule+=.22*sin(s*6)*va;C.langue=.9*a9;C.rire=.8*a9;B.fige10=a9;C['leve'+(c>0?'D':'G')]+=.42*a9;B.oeilX=c*mix(-.10,.27,L(.43,.48,u))*a9
   C.haut-=(.155-h9)*a9;C.tangue+=(.017+t9)*a9;C.roule-=c*(1.80-2*t9)*a9;C.cou-=.35*a9;C.couY-=c*.075*a9;C.couZ+=c*.354*a9;C.tete-=.288*a9;C.teteY+=c*.037*a9;C.teteZ+=c*.497*a9;for(let i=0;i<4;i++)leve(C,i,a9,.022,(i<2?-.150:-.160)-.03*w,i<2?-.030:-.010,-.35)
   C.cilG=max(C.cilG,.98*a9*(c>0?1-o:1));C.cilD=max(C.cilD,.98*a9*(c>0?1:1-o));if(u>.36&&!B.fait){B.fait=1;B.souffle10?.('naseaux')}}},
  danse12:{d:9,appel:1,face:1,entre:.05,sort:.05,vif:1.2,bouge:1,fait(B,C,u,k,s){const b=B.temps12??s*1.85,n=floor(b),v=sin(PI*b),h=abs(v);if(n!==B.fait-1&&u<.93){B.fait=n+1;B.cv.saut+=1.02;B.cv.haut-=.25}C.tangue+=.56*k;C.haut+=.010*k;C.cou-=.16*k;C.tete-=.20*k;C.roule+=.17*v*k;C.teteZ-=.30*v*k;C.teteY+=.25*sin(PI*b/2)*k;C.gueule=(.18+.22*h)*k;C.rire=k;C.bat=.8*k;ailes(C,(.55+.25*h)*k,(.30+.42*sin(PI*b*2))*k);ouies(C,(.5+.4*v)*k);if(B.figure12?.croise>.02){const i=B.figure12.pied;leve(C,i,k*B.figure12.croise,-.045,-.150,-.075,-.2)}leve(C,0,k,.035,-.075-.045*v,-.130,-.4);leve(C,1,k,.035,-.075+.045*v,-.130,-.4);C.queueX+=.45*k;C.sourcil=.5*k}},
  attrape12:{d:1.5,appel:1,face:1,sage:1,entre:.02,sort:.04,vif:1.4,fait(B,C,u,k,s){const o=W(.10,.22,.36,.41,u),m=W(.52,.58,.86,.96,u);if(u>.18&&!B.fait){B.fait=1;B.cv.saut+=2.0}C.cou+=.30*W(.02,.12,.38,.50,u);C.tete+=.26*W(.02,.12,.38,.50,u)-.10*m;C.gueule=1.05*o+.34*abs(sin(s*17))*m;C.langue=.8*W(.82,.88,.94,1,u);ferme(C,.7*m);C.rire=m;ailes(C,.6*o,.5*o);C.sourcil=.8*o;C.pupille=.7*W(0,.08,.36,.45,u)}},
  porte12:{d:4.4,appel:1,face:1,sage:1,fait(B,C,u,k,s){C.gueule=.24*k;C.cou+=.14*k;C.tete+=.10*k;C.teteZ+=.18*sin(s*1.8)*k;C.rire=.7*k;C.bat=.7*k;ouies(C,.6*k);C.sourcil=.5*k}},
  refuse12:{d:3.2,appel:1,face:1,sage:1,fait(B,C,u,k,s){C.teteY+=B.cote*.75*k;C.couY+=B.cote*.40*k;C.tete+=.12*k;ferme(C,.9*k);C.sourcil=-.4*k;C['ouie'+(B.cote>0?'D':'G')]=.9*W(.46,.50,.62,.68,u);C.bat=.3*k}},
  calin12:{d:3.8,appel:1,face:1,fait(B,C,u,k,s){C.tangue+=.30*k;C.cou+=.10*k;C.tete+=.08*sin(s*6)*k;C.teteZ+=B.cote*.35*k;ferme(C,.8*k);C.rire=k;C.langue=.6*k*(.5+.5*sin(s*11));C.gueule=.2*k;leve(C,0,k,.01,-.06,-.15,-.4);leve(C,1,k,.01,-.06,-.15,-.4);C.bat=.9*k;ailes(C,.3*k,.2*k)}},
  aime12:{d:3.4,appel:1,face:1,sage:1,entre:.10,fait(B,C,u,k,s){const v=sin(s*3.9);C.cou+=(.14+.05*v)*k;C.tete+=(.12+.08*v)*k;C.teteZ+=B.cote*(.24+.12*sin(s*2.1))*k;ferme(C,.96*k);C.rire=k;ouies(C,(-.35+.2*v)*k);C.bat=.8*k;C.roule+=-B.cote*.05*k;C.gueule=.10*k;C.croupe+=.03*sin(s*7.8)*k;if(u>.45&&!B.fait){B.fait=1;B.souffle10?.('naseaux')}}},
  cercle12:{d:3.6,appel:1,face:1,sage:1,fait(B,C,u,k,s){const a9=W(.03,.30,.36,.42,u),p=W(.38,.44,.62,.72,u),v=W(.70,.78,.92,1,u);C.tangue+=.16*a9-.06*p;C.haut+=.014*a9;C.cou+=.24*a9-.16*p+.10*v;C.tete+=.20*a9+.02*p+.14*v;C.gueule=.08*a9+.80*p;C.fronce=.6*p;C.sourcil=.5*a9-.2*p+.9*v;C.rire=v;C.pupille=.7*v;ailes(C,.35*a9+.85*p,.25*a9+.45*p);ouies(C,-.4*a9+.8*v);B.brule=.8*a9+.9*p;C.bat=.5*v;if(u>.40&&!B.fait){B.fait=1;B.cercle12?.()}}},
  allume12:{d:1.35,appel:1,face:1,sage:1,entre:.06,sort:.12,vif:1.2,fait(B,C,u,k,s){const a9=W(.02,.22,.30,.38,u),p=W(.34,.42,.54,.66,u);C.cou+=.10*a9-.14*p;C.tete+=.12*a9-.05*p;C.avance+=.03*p;C.gueule=.10*a9+.42*p;C.sourcil=.4*a9;C.pupille=.5*k;ferme(C,.35*p);B.brule=.6*a9+.8*p;C.rire=.8*L(.7,.85,u)*k;if(u>.40&&!B.fait){B.fait=1;B.flamme12?.()}}},
  looping12:{d:1.5,appel:1,vol:2,entre:.02,sort:.02,vif:1.5,bouge:1,libre:1,fin(B){const n=Math.round(B.c.tangue/tau)*tau;B.c.tangue-=n},fait(B,C,u,k,s){C.tangue=tau*(B.boucle12??ease(clamp(u*1.05)));C.rire=1;C.gueule=.5*k;ailes(C,1,.10);C.cou+=.10*k;C.tete+=.10*k;C.queueX+=.2*k;C.train=0}}})
}
//@@ complices.js
'use strict'
const complices12={seuils:[0,12,32,64,110,170],accessoires:{},tresors:[],ordre:['bandana','clochette','chapeau','ailes','armure']}
{
 const C=complices12,riche=!R.software,dom=typeof document.createElement==='function'&&!!document.body
 const entier=(v,m)=>Number.isFinite(+v)?clamp(floor(+v),0,m):0,propre=o=>{const r={p:0,su:[],ess:{},porte:'',tr:0};if(!o||typeof o!=='object')return r;r.p=entier(o.p,9999);r.su=[...new Set(Array.isArray(o.su)?o.su:[])].filter(k=>typeof k==='string'&&/^\w{2,12}$/.test(k)).slice(0,20);for(const [k,v] of Object.entries(o.ess&&typeof o.ess==='object'?o.ess:{}).slice(0,20))if(/^\w{2,12}$/.test(k))r.ess[k]=entier(v,9);r.porte=C.ordre.includes(o.porte)||o.porte==='cocarde'?o.porte:'';r.tr=entier(o.tr,999);return r}
 const ranger=()=>{const v=purse.complices,o={};if(v&&typeof v==='object')for(const k of Object.keys(v).slice(0,24))if(/^\w{2,14}$/.test(k))o[k]=propre(v[k]);purse.complices=o};suitesBourse.push(ranger);ranger()
 C.de=k=>purse.complices[k]??=propre()
 C.kind=()=>purse.worn.compagnon==='seul'?null:purse.worn.compagnon
 C.nom=(k=C.kind())=>k?(wares.compagnon.items[k]?.name||'Ton compagnon').split(',')[0].trim():''
 C.coeurs=(k=C.kind())=>{let n=0;const p=k?C.de(k).p:0;for(let i=1;i<C.seuils.length;i++)if(p>=C.seuils[i])n=i;return n}
 C.part=(k=C.kind())=>{const n=C.coeurs(k),p=C.de(k).p;return n>=5?1:clamp((p-C.seuils[n])/(C.seuils[n+1]-C.seuils[n]))}
 const annonces=['','il te présente son bandana','il a droit à sa clochette','chapeau de fête pour tout le monde','des ailes de fée, rien que pour lui','une barde d\u2019acier, à sa taille']
 const annonce9=(k,n)=>n===4&&C.nomDe('ailes',k)!==C.accessoires.ailes?.nom?'un grand n\u0153ud de satin, rien que pour lui':annonces[n]
 let dernierGain=-9
 C.gagne=(k,n,quoi='')=>{
  if(!k||!(n>0)||partie.courante==='visite')return 0;const m=C.de(k),avant=C.coeurs(k);m.p=min(9999,m.p+n);const apres=C.coeurs(k);if(t-dernierGain>1.5||apres>avant){dernierGain=t;savePurse()}
  if(apres>avant){later(()=>{if(!(typeof dressage12==='object'&&dressage12.S&&dressage12.annonce(apres,C.nom(k)+' et toi : '+annonce9(k,apres))))say(C.nom(k)+' et toi : '+apres+' c\u0153ur'+(apres>1?'s':'')+' · '+annonce9(k,apres),4.2);tone(523,784,.18,'triangle',.06);later(()=>tone(784,1046,.22,'triangle',.05),140);later(()=>tone(1046,1318,.28,'triangle',.045),300)},350);signal('complicite',{k,n:apres})}return n}
 const derniere={};C.caresse=(k,n=1)=>{if(t-(derniere[k]??-99)<12)return 0;derniere[k]=t;return C.gagne(k,n,'caresse')}
 C.tout=()=>{for(const k in wares.compagnon.items)if(k!=='seul'){const m=C.de(k);m.p=max(m.p,C.seuils[5]);m.su=[...new Set([...m.su,...(typeof dressage12==='object'?dressage12.pour(k):[])])]}savePurse();return 5}
 depart.quand(()=>{if(typeof banc10==='object'&&!C.banc){C.banc=1;banc10.suites.push(C.tout)}})
 const P9=V(),mesures=new Map()
 function peau(F){const g=F.g.attributes,D=g.dye.array,n=F.h.n,L=[],P=new Float32Array(g.position.array),N=g.normal.array,K=g.lock?.array,poilu=['chien','chat','renard','hibou'].includes(F.nom);for(let i=0;i<n;i++)if(D[i*4]<1||D[i*4]===8){L.push(i);if(K&&poilu&&D[i*4]<1){const e=K[i*4]/255*.064*.85/127;for(let j=0;j<3;j++)P[i*3+j]+=N[i*4+j]*e}}return {P,L,SI:g.skinIndex.array,SW:g.skinWeight.array}}
 function tranche(S,p0,axe,{e=.022,R9=.30,n=20,garde=()=>true}={}){
  const u=V(1,0,0),v=axe.clone().cross(u).normalize(),r=new Float32Array(n);for(const i of S.L){P9.set(S.P[i*3]-p0.x,S.P[i*3+1]-p0.y,S.P[i*3+2]-p0.z);const h=P9.dot(axe);if(abs(h)>e||!garde(i))continue;const x=P9.dot(u),y=P9.dot(v),q=hypot(x,y);if(q>R9)continue;const k=floorMod(Math.round(atan2(y,x)/tau*n),n);r[k]=max(r[k],q)}
  const plein=[...r].filter(x=>x>0),m=plein.length?plein.reduce((a9,b9)=>a9+b9,0)/plein.length:.08;for(let k=0;k<n;k++)if(!r[k]){let a9=0,b9=0;for(let j=1;j<n&&!(a9&&b9);j++){a9||=r[(k+j)%n];b9||=r[(k-j+n)%n]}r[k]=-(a9&&b9?(a9+b9)/2:m)}for(let k=0;k<n;k++)r[k]=abs(r[k])
  const l=r.map((x,k)=>.5*x+.25*(r[(k+1)%n]+r[(k+n-1)%n]));return {p0,u,v,axe,n,r:l,pt:(w,d=0,h=0)=>{const q=floorMod(w/tau*n,n),k=floor(q),f=q-k,R0=mix(l[k%n],l[(k+1)%n],f)+d;return p0.clone().addScaledVector(u,R0*cos(w)).addScaledVector(v,R0*sin(w)).addScaledVector(axe,h)}}
 }
 function mesurer(F){
  let m=mesures.get(F);if(m)return m;const S=peau(F),id=F.id,os=k=>F.os[id[k]]?.rest,te=os('tete'),co=os('cou')||os('cou1')||te.clone().setY(te.y-.05),tr=F.os[id.tronc??0].rest,oi=F.nom==='hibou',dr=F.h.v===2,tetes=i=>S.SI[i*4]===id.tete||id.machoire===S.SI[i*4]
  const axe=oi?V(0,1,-.06).normalize():te.clone().sub(co).normalize(),bas=oi?te.clone().add(V(0,-.004,0)):co.clone().lerp(te,dr?.30:.42),cou=tranche(S,bas,axe,{e:.02,R9:oi?.22:dr?.13:.16,garde:i=>oi||S.SI[i*4]!==id.oreilleG&&S.SI[i*4]!==id.oreilleD})
  let haut=null;const zc=te.z+(oi?0:dr?-.02:-.035);for(const i of S.L)if(abs(S.P[i*3])<.022&&tetes(i)&&abs(S.P[i*3+2]-zc)<.05&&(!haut||S.P[i*3+1]>haut.y))haut=V(0,S.P[i*3+1],S.P[i*3+2]);haut??=te.clone().add(V(0,.12,0));let lt=0;for(const i of S.L)if(tetes(i)&&abs(S.P[i*3+1]-te.y-.03)<.05&&abs(S.P[i*3+2]-te.z)<.05)lt=max(lt,abs(S.P[i*3]))
  const devant=(x,y)=>{let z=9;for(const i of S.L)if(abs(S.P[i*3]-x)<.028&&abs(S.P[i*3+1]-y)<.024&&!tetes(i))z=min(z,S.P[i*3+2]);return z>8?bas.z-.08:z}
  let dosMin=0,dosMax=0;if(F.pattes){dosMin=F.pattes[0].A.z;dosMax=F.pattes[2].A.z}
  m={S,F,cou,haut,lt:lt||.1,devant,te,co,tr,oi,dr,axe,dosMin,dosMax};mesures.set(F,m);return m
 }
 class Couture{
  constructor(M9){this.M=M9;this.P=[];this.C=[];this.I=[];this.A=[];this.att=null}
  pt(p,c,k=1){const q=new T.Color(c);this.P.push(p.x,p.y,p.z);this.C.push(q.r*k,q.g*k,q.b*k);this.A.push(this.att);return this.P.length/3-1}
  nappe(n,m,f,c,ferme=false){const o=this.P.length/3;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const q=c(i/n,j/m);this.pt(f(i/n,j/m),...(Array.isArray(q)?q:[q]))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a9=o+j*(n+1)+i,b9=a9+1,d=a9+n+1,e=d+1;this.I.push(a9,b9,d,b9,e,d)}return this}
  boule(p,rx,ry,rz,c,n=12){return this.nappe(n,floor(n*.6),(u,v)=>V(p.x+rx*sin(PI*v)*cos(tau*u),p.y+ry*cos(PI*v),p.z+rz*sin(PI*v)*sin(tau*u)),(u,v)=>[typeof c==='function'?c(u,v):c,1])}
  tour(p,axe,L,c,n=16){const u=abs(axe.y)>.9?V(1,0,0):V(0,1,0).cross(axe).normalize(),v=axe.clone().cross(u).normalize();return this.nappe(n,L.length-1,(a9,b9)=>{const k=min(L.length-1,Math.round(b9*(L.length-1))),[r,h]=L[k];return p.clone().addScaledVector(axe,h).addScaledVector(u,r*cos(tau*a9)).addScaledVector(v,r*sin(tau*a9))},(a9,b9)=>typeof c==='function'?c(a9,b9):c)}
  ruban(f,w,face,c,n=22){return this.nappe(n,4,(u,v)=>{const p=f(u),q=f(min(1,u+.01)).clone().sub(f(max(0,u-.01))).normalize(),s=q.cross(face(u)).normalize();return p.clone().addScaledVector(s,(v-.5)*(typeof w==='function'?w(u):w))},(u,v)=>c(u,v))}
  nue(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('color',new T.Float32BufferAttribute(this.C,3));g.setIndex(this.I);g.computeVertexNormals();return g}
  forme(B){
   const {S}=this.M,n=this.P.length/3,SI=new Uint8Array(n*4),SW=new Float32Array(n*4),tient=S.L.filter(i=>!/^(bras|avant|patte|cuisse|jambe|pied|main|doigt)/.test(this.M.F.os[S.SI[i*4]].nom)),proche=(x,y,z)=>{let k=0,D=1e9;for(const i of tient){const q=(S.P[i*3]-x)**2+(S.P[i*3+1]-y)**2+(S.P[i*3+2]-z)**2;if(q<D){D=q;k=i}}return k},memo=new Map()
   for(let i=0;i<n;i++){const A=this.A[i];let k;if(A){k=memo.get(A);if(k===undefined)memo.set(A,k=proche(A.x,A.y,A.z))}else k=proche(this.P[i*3],this.P[i*3+1],this.P[i*3+2]);let s=0;for(let j=0;j<4;j++){SI[i*4+j]=S.SI[k*4+j];SW[i*4+j]=S.SW[k*4+j];s+=SW[i*4+j]}for(let j=0;j<4;j++)SW[i*4+j]/=s||1}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('color',new T.Float32BufferAttribute(this.C,3));g.setAttribute('skinIndex',new T.BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(SW,4));g.setIndex(this.I);g.computeVertexNormals();return g}
 }
 const etoffe=riche?new T.MeshPhongMaterial({vertexColors:true,specular:0x3a2c20,shininess:14,side:T.DoubleSide}):null,brille=riche?new T.MeshPhongMaterial({vertexColors:true,specular:0xffe9b8,shininess:52,side:T.DoubleSide}):null
 C.nomDe=(k,kind=C.kind())=>{const A=C.accessoires[k];return A?A.nomVole&&(kind==='hibou'||typeof estDragon10==='function'&&estDragon10(kind))?A.nomVole:A.nom:''}
 C.ouvert=(k,kind=C.kind())=>C.coeurs(kind)>=(C.accessoires[k]?.coeur??9)
 C.porter=(kind,k)=>{const m=C.de(kind);m.porte=k&&C.ouvert(k,kind)&&m.porte!==k?k:'';savePurse();habiller();return m.porte}
 const habiller=C.habiller=()=>{const q=pals.get(a);if(q)C.vetir(q,q.essai12??(C.kind()?C.de(q.kind).porte:''))}
 let guet=0;listeners.push(name=>{if(name==='draw'&&(guet=(guet+1)%12)===0){const q=pals.get(a);if(q?.bete&&(q.bete.acc12||(q.essai12??C.de(q.kind).porte)))habiller()}})
 C.tresors=[['Une chaussette','rouge, trouée, et elle n\u2019est à personne ici.',0xb8362c,'chaussette'],['Un os ancien','enterré, déterré, réenterré. Le meilleur.',0xf1e6c8,'os'],['Un bouton doré','il brille plus que toi. Il en est très fier.',0xf2b632,'bouton'],['Une plume bleue','le pigeon va bien. Il est vexé.',0x3f7fc4,'plume'],['Une fleur mâchée','c\u2019est l\u2019intention qui compte.',0xf08fb4,'fleur'],['Une clef rouillée','elle n\u2019ouvre rien. Ou alors un secret.',0x8a5a3a,'clef'],['Un sabot','le gauche. Quelqu\u2019un cherche le gauche.',0xb98350,'sabot'],['Une pomme de pin','lancée, rapportée, relancée : il a compris le jeu.',0x7a4a26,'pigne'],['Un ruban de fête','il l\u2019a gagné, dit-il. On ne posera pas de question.',0xd8443a,'ruban'],['Un caillou','le plus beau de tous. Il l\u2019a choisi pour toi.',0x9aa3b2,'caillou']]
 const objets=new Map(),objet=k=>{let g=objets.get(k);if(g)return g;const c=C.tresors.find(o=>o[3]===k)?.[2]??0xffffff,M9=new Mason()
  if(k==='chaussette'){M9.lathe(0,-.05,0,[[.020,0],[.028,.02],[.030,.07],[.034,.10],[.030,.105]],c,9,10);M9.ball(0,-.045,-.030,.026,.024,.046,c,9,9);M9.lathe(0,.035,0,[[.033,0],[.036,.008],[.033,.018]],0xf6ead0,9,10)}
  else if(k==='os'){M9.cyl(0,0,0,.013,.013,.11,c,0,8,{rz:PI/2});for(const s of [-1,1])for(const e of [-1,1])M9.ball(s*.058,e*.013,0,.020,.018,.017,c,0,8)}
  else if(k==='bouton'){M9.cyl(0,0,0,.034,.034,.010,c,4,18,{rx:PI/2});M9.lathe(0,0,-.006,[[.028,0],[.034,.003],[.030,.006]],c,4,18,{rx:-PI/2})}
  else if(k==='plume'){M9.sheet([[0,-.07,0],[.022,-.02,.004],[.018,.05,0],[0,.09,-.004],[-.018,.04,0],[-.022,-.02,.004]],c,9);M9.cyl(0,-.05,0,.003,.002,.12,0xf6ead0,0,5)}
  else if(k==='fleur'){M9.cyl(0,-.05,0,.005,.004,.11,0x4f8a3f,0,6);for(let i=0;i<6;i++)M9.ball(.026*cos(i*tau/6),.012+.026*sin(i*tau/6),0,.017,.017,.007,c,9,7);M9.ball(0,.012,-.004,.013,.013,.009,0xf6c244,9,8)}
  else if(k==='clef'){M9.cyl(0,-.01,0,.008,.008,.11,c,0,7);M9.lathe(0,.066,0,[[.018,-.005],[.026,0],[.018,.005]],c,0,12,{rx:PI/2});for(const y of [-.055,-.035])M9.box(.014,y,0,.024,.010,.010,c)}
  else if(k==='sabot'){M9.ball(0,-.004,-.012,.034,.028,.066,c,3,11);M9.lathe(0,.012,.026,[[.027,0],[.030,.010],[.022,.012]],0x5a3a22,3,11)}
  else if(k==='pigne'){for(let j=0;j<5;j++)for(let i=0;i<6;i++){const w=i*tau/6+j*.5,r=.030*sin(PI*(j+1)/6.4);M9.ball(r*cos(w),-.036+.018*j,r*sin(w),.012,.007,.012,j%2?c:0x9a6236,3,6)}M9.ball(0,0,0,.022,.042,.022,0x5e3a1e,3,8)}
  else if(k==='ruban'){for(const s of [-1,1]){M9.ball(s*.030,.010,0,.030,.018,.010,c,9,9,{rz:s*.3});M9.sheet([[s*.004,0,0],[s*.016,-.004,0],[s*.040,-.075,.004],[s*.022,-.080,.004]],c,9)}M9.ball(0,.006,-.004,.012,.012,.010,0xa32019,9,8)}
  else M9.ball(0,0,0,.034,.026,.030,c,2,9,{bump:.12});g=M9.geometry();objets.set(k,g);return g}
 C.enGueule=(q,g,mat,ech=1)=>{const B=q?.bete;if(!B||!riche)return null;if(B.port12){B.port12.parent?.remove(B.port12);B.port12=null}if(!g)return null;const m=new T.Mesh(g,mat||cityMaterial()),F=B.F,id=F.id,j=B.b.machoire||B.b.tete,r=F.os[id.machoire??id.tete].rest;let z=1e9,y=0;const S=peau(F),mb=id.machoire??id.tete;for(const i of S.L)if(S.SI[i*4]===mb&&abs(S.P[i*3])<.03&&S.P[i*3+2]<z){z=S.P[i*3+2];y=S.P[i*3+1]}if(z>1e8){z=r.z-.1;y=r.y}m.position.set(0,y-r.y+.010,z-r.z+.022);m.rotation.set(0,0,0);m.scale.setScalar(ech);m.castShadow=true;j.add(m);B.port12=m;return m}
 C.objet=objet
 let envie=95+Math.random()*60,quete=null
 const calme=()=>roam.active&&!roomNow&&!pastime&&!sheet&&!speech&&!veiled&&!a.ride&&!a.mime12&&!(typeof escorte==='object'&&escorte.acte)&&!q12()?.epaule12&&!(typeof journees==='object'&&journees.pluie),q12=()=>pals.get(a)
 C.partirChercher=()=>{const q=q12();if(!q||quete||!C.kind())return false;const w=a.h+PI*(.7+.6*Math.random()),r=5.5+3*Math.random(),x=a.x-sin(w)*r,z=a.z-cos(w)*r,p=toTown(x,z);settle(p,.3);const o=toWorld(p.x,p.z);quete={e:'va',t:0,x:o.x,z:o.z,i:C.de(q.kind).tr%C.tresors.length};q.quete12=quete;return true}
 C.quete=()=>quete
 const finir=()=>{const q=q12();if(q){q.quete12=null;C.enGueule(q,null);q.still=0}quete=null;envie=170+160*Math.random();document.body?.classList.remove('offre12')}
 C.arreter=()=>{if(quete)finir()}
 function mener(q,d){
  const Q=quete,B=q.bete,W=B?.veut;if(!Q||q.quete12!==Q)return false;if(!calme()&&!(Q.e==='offre'&&(speech||Q.pris))||Q.t>26){finir();return false}Q.t+=d
  const pas=(x,z,v)=>{const dx=x-q.x,dz=z-q.z,L=hypot(dx,dz);q.pace=mix(q.pace||0,min(v,L*3+.3),min(1,d*7));if(L>.02){const s=min(L,q.pace*d);q.x+=dx/L*s;q.z+=dz/L*s;q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*9)}return L},vole=flyers.includes(q.kind)&&!(B instanceof Dragon&&hypot(q.x-a.x,q.z-a.z)<1.6)
  if(W)Object.assign(W,{assis:0,couche:0,dodo:0,joie:0,vol:vole&&Q.e!=='offre'?1:0});let hy=vole&&Q.e!=='offre'?.9:0
  if(Q.e==='va'){const o=route(q,{x:Q.x,z:Q.z})||Q;if(pas(o.x,o.z,5)<.5&&hypot(Q.x-q.x,Q.z-q.z)<.6||Q.t>6){Q.e='fouille';Q.q=0;q.pace=0;B?.dire(B instanceof Dragon?'flaire':B?.oiseau?'lisse':'creuse')}}
  else if(Q.e==='fouille'){Q.q+=d;q.pace=0;hy*=.3;if(Q.q>1.9){Q.e='rentre';if(B&&B.geste)B.geste='';C.enGueule(q,objet(C.tresors[Q.i][3]),null,B?.oiseau?.85:1)}}
  else if(Q.e==='rentre'){const x=a.x-sin(a.h)*.78+cos(a.h)*.82,z=a.z-cos(a.h)*.78-sin(a.h)*.82,o=route(q,{x,z})||{x,z};if(B)B.gueule=.3;if(pas(o.x,o.z,4.6)<.12&&hypot(x-q.x,z-q.z)<.3||hypot(x-q.x,z-q.z)<.2){Q.e='offre';Q.q=0;q.pace=0;B?.dire('porte12');voix9(q.kind)}}
  else{Q.q+=d;q.pace=0;q.h+=angleDiff(angle(q,a),q.h)*min(1,d*7);if(W)W.assis=B?.oiseau?0:1;if(B&&!B.geste&&!(Q.pris&&Q.q<.7))B.dire(Q.pris?'aime12':'porte12');if(!Q.pris&&(hypot(q.x-a.x,q.z-a.z)>2.6||Q.q>14)){if(!Q.pris&&hypot(q.x-a.x,q.z-a.z)<7){Q.e='rentre'}else{finir();return false}}}
  q.y=mix(q.y,level(q.x,q.z)+hy,min(1,d*(vole?4:14)));if(B)B.vise=oeillade9(B,a.x,a.floor+1.5,a.z);q.still=0;q.joy=0;q.g.visible=true;q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);if(q.air10){q.air10.mode='sol';q.air10.calme=0}return true
 }
 C.prendre=()=>{
  const q=q12(),Q=quete;if(!q||!Q||Q.e!=='offre'||Q.pris||pastime)return false;Q.pris=1;Q.q=0;const [nom,mot]=C.tresors[Q.i],k=q.kind;C.de(k).tr=min(999,C.de(k).tr+1);const neuf=C.de(k).tr<=C.tresors.length;later(()=>C.enGueule(q,null),520);C.gagne(k,3,'tresor');if(neuf)gain(2+Q.i%3,C.nom(k)+' : '+nom.toLowerCase());say(nom+' : '+mot,3.8);signal('tresor12',{k,i:Q.i})
  const cap=angle(a,q);let x=0;const fin=()=>{if(pastime===P)pastime=null;hudKey='';echos12.degager();if(mimes12.de(a)==='caresse12')mimes12.finir(a);if(quete===Q)finir()},P=pastime={kind:'tresor12',label:'',shot:{yaw:cap+PI/2-.24,zoom:3.3,pitch:.10,k:3.4,x:(q.x-a.x)*.55,y:-.46,z:(q.z-a.z)*.55},key(){fin()},end(){fin()},step(d){x+=d;el('#leavePlay',o=>o.hidden=true);echos12.couloir(camera.position,[q,a],{pres:2.4,autour:1.05});a.h+=angleDiff(cap-.45,a.h)*min(1,d*7);if(x>.28&&!P.main){P.main=1;mimes12.jouer(a,'caresse12');q.bete?.dire('aime12')}if(x>4.3||x>.8&&controls().strength>.35)fin()}};hudKey='';return true}
 {const f0=findAction;findAction=()=>{f0();const Q=quete,q=q12();if(!Q||Q.e!=='offre'||Q.pris||nearShop||pastime||sheet||speech||!q||hypot(q.x-a.x,q.z-a.z)>2.2)return;talkTo=null;guestNear=null;nearDoor={id:'tresor12',name:'Qu\u2019est-ce que tu m\u2019apportes, '+C.nom()+' ?',x:here.x,z:here.z,open:()=>C.prendre()}}}
 function blottir(q,d){
  const B=q.bete;if(!B||C.coeurs(q.kind)<2)return false;const m=a.mime12,assis=m&&!m.sort&&m.cle==='assis'&&m.x>1.4||pastime?.kind==='banc'&&pastime.time>1.6&&!pastime.leve;if(!assis){if(q.blotti12){q.blotti12=0;q.still=0;if(B.geste==='')B.veut.dodo=0}return false}
  const banc=pastime?.kind==='banc',s=q.cote12??=(q.x-a.x)*cos(a.h)-(q.z-a.z)*sin(a.h)>0?1:-1,x=a.x+cos(a.h)*s*(banc?.52:.64)-sin(a.h)*(banc?.72:.42),z=a.z-sin(a.h)*s*(banc?.52:.64)-cos(a.h)*(banc?.72:.42),dx=x-q.x,dz=z-q.z,L=hypot(dx,dz);if(!q.blotti12){q.blotti12=.001;q.cote12=s}
  if(L>.05&&q.blotti12<1){q.pace=mix(q.pace||0,min(2.2,L*2.6+.3),min(1,d*6));const p=min(L,q.pace*d);q.x+=dx/L*p;q.z+=dz/L*p;q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*8);Object.assign(B.veut,{assis:0,couche:0,dodo:0,vol:0,joie:0})}
  else{q.blotti12=min(30,max(1,q.blotti12)+d);q.pace=0;q.h+=angleDiff(a.h+s*.55,q.h)*min(1,d*3);Object.assign(B.veut,{assis:q.blotti12<2.2?1:0,couche:q.blotti12>=2.2?1:0,dodo:q.blotti12>5?1:0,vol:0,joie:0});if(q.blotti12>8&&!q.nuit12){q.nuit12=1;C.caresse(q.kind,2)}}
  q.y=mix(q.y,level(q.x,q.z),min(1,d*12));if(q.air10){q.air10.mode='sol';q.air10.calme=0;B.appui=null}B.vise=q.blotti12>4?null:oeillade9(B,a.x,a.floor+1.2,a.z);q.g.visible=true;q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);q.still=0;return true
 }
 let salle=null,accueil9=0
 function attendre(q,d){
  const k=roomNow?(roomNow===rooms.logis?'logis':'autre'):'';if(salle===null)salle=k;if(k!==salle){const vers=k==='logis'||salle==='logis'&&k==='';salle=k;if(vers&&C.coeurs(q.kind)>=3&&q.bete&&!a.ride){const w=a.h,x=a.x-sin(w)*1.5+cos(w)*.35,z=a.z-cos(w)*1.5-sin(w)*.35,p=toTown(x,z);settle(p,.25);const o=toWorld(p.x,p.z);Object.assign(q,{x:o.x,z:o.z,y:level(o.x,o.z),pace:0,h:angle({x:o.x,z:o.z},a),panier:0});q.bete.x=null;q.bete.reprendre?.();q.bete.assis=1;accueil9=2.6;q.joy=0;voix9(q.kind)}}
  if(accueil9<=0)return false;accueil9-=d;const B=q.bete;if(!B||a.ride){accueil9=0;return false}q.pace=0;q.h+=angleDiff(angle(q,a),q.h)*min(1,d*8);Object.assign(B.veut,{assis:accueil9>1.5?1:0,couche:0,dodo:0,vol:0,joie:accueil9<1.5?1:0});B.vise=oeillade9(B,a.x,a.floor+1.5,a.z);const f=accueil9<1.5?feter(q,d,level(q.x,q.z)):0;q.joy=accueil9<1.5?1:0;q.y=level(q.x,q.z);q.g.visible=true;q.g.position.set(q.x,q.y+f,q.z);q.g.rotation.set(0,q.h+(q.tour9||0),0);q.still=0;if(hypot(q.x-a.x,q.z-a.z)>3.2)accueil9=0;return true
 }
 {const suivre=palStep;palStep=function(p,d,on=true){
  if(p===a&&on&&d>0){const q=palOf(p,p.look?.compagnon||'seul');if(q&&roam.active){C.sonne(q,d);if(typeof dressage12==='object'&&dressage12.mene?.(q,d))return;if(!(typeof escorte==='object'&&escorte.acte)&&!sheet){if(attendre(q,d)||blottir(q,d)||mener(q,d))return}else accueil9=0
    if(calme()&&C.coeurs(q.kind)>=1&&(envie-=d)<0&&!quete&&(q.still||0)>2)C.partirChercher()}}
  suivre(p,d,on)}}
 listeners.push((name,e)=>{if(name==='round'||name==='town'){if(quete)finir();salle=null;accueil9=0;envie=max(envie,40);const q=q12();if(q){q.blotti12=0;q.nuit12=0}}})
 C.outils={mesurer,tranche,Couture,etoffe,brille,peau}
 if(!R.software){
  const O=new T.Object3D(),m=C.ombres=new T.InstancedMesh(new T.CircleGeometry(1,28).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x2e1830,transparent:true,opacity:.30,depthWrite:false}),12);m.frustumCulled=false;m.count=0;m.visible=false;world.add(m)
  listeners.push(name=>{if(name!=='draw')return;let n=0;for(const q of pals.values()){const p=q.g.position;if(!q.g.visible||n>11)continue;const y=level(p.x,p.z),h=p.y-y;if(h>1.15||h<-.3)continue
   const B=q.bete,k=(1-.6*clamp(h/1.15))*q.g.scale.x,w=q.kind==='hibou'?.125:B?.geste==='mort12'?.20:.150,l=q.kind==='hibou'?.13:mix(.285,.215,B?.assis||0),r=q.g.rotation.y,z=.045*(B?.assis||0)*k;O.position.set(p.x+sin(r)*z,y+.026,p.z+cos(r)*z);O.rotation.set(0,r,0);O.scale.set(w*k,1,l*k);O.updateMatrix();m.setMatrixAt(n++,O.matrix)}
   m.count=n;m.visible=n>0;if(n)m.instanceMatrix.needsUpdate=true})}
}
//@@ bourrelier.js
'use strict'
{
 const C=complices12,riche=!R.software,FER=hue.metal,LAITON=hue.brass,VIF=hue.bright,SOMBRE=hue.ink
 const X1=V(1,0,0),Y1=V(0,1,0),Z1=V(0,0,1),oct=(x,y)=>{let a9=x*2-1,b9=y*2-1;const c9=1-abs(a9)-abs(b9);if(c9<0)[a9,b9]=[(1-abs(b9))*(a9>=0?1:-1),(1-abs(a9))*(b9>=0?1:-1)];const l=hypot(a9,b9,c9);return [a9/l,b9/l,c9/l]}
 const releves=new Map()
 function relever(F){
  let S=releves.get(F);if(S)return S;const g=(F.sommets10||F.g).attributes,n=F.h.n,P=g.position.array,N=g.normal.array,D=g.dye.array,K=g.lock.array,SI=g.skinIndex.array,SW=g.skinWeight.array,dr=F.h.v===2,poil=!dr&&typeof genresPoil9==='object'&&F.nom in genresPoil9
  const long=.064*max(1,...((typeof robes9==='object'&&robes9[F.nom])||[]).filter(o=>(o.forme||'')===(F.h.forme||'')).map(o=>o.long||1)),peau=i=>{const r=D[i*4];return r===0||dr&&(r===10||r===19||r===12&&F.nom==='givre'&&/^(tronc|cou|tete)/.test(F.os[SI[i*4]].nom))||!dr&&r===8},couches=[new Float32Array(P),new Float32Array(P),new Float32Array(P)]
  for(let i=0;i<n;i++){if(!peau(i))continue;const x=P[i*3+1],z=P[i*3+2],oi=F.nom==='hibou',s=.008*(oi?1:lisse9(.24,.05,abs(z+.04)))*lisse9(.09,.19,x)*lisse9(.45,.33,x),l=poil&&D[i*4]===0?K[i*4]/255*long:0,o=l?oct(K[i*4+1]/255,K[i*4+2]/255):[0,0,0];for(let j=0;j<3;j++){const m=N[i*4+j]/127;couches[0][i*3+j]+=m*s;for(const [q,h] of [[1,.5],[2,1]])couches[q][i*3+j]+=m*(s+l*h*(1-.34*h))+o[j]*.92*l*h*h}}
  const T9=(F.tout||g0Index(F)),L=[];for(let i=0;i<n;i++)if(peau(i))L.push(i)
  S={F,n,P,N,D,SI,SW,I:T9,L,peau,couches:poil?couches:couches.slice(0,1),os:i=>F.os[SI[i*4]].nom};releves.set(F,S);return S
 }
 const g0Index=F=>F.g.index.array
 function carte(S,{o,axe,avant,h0,h1,n=48,m=24,R9=.40,garde=()=>true,lisse=2,couches=S.couches,garde2=null,doux=1}){
  const A9=axe.clone().normalize(),U=avant.clone().addScaledVector(A9,-avant.dot(A9)).normalize(),W=U.clone().cross(A9),R0=new Float32Array(n*m),ok=new Uint8Array(S.n),I=S.I,q=V();for(const i of S.L)if(garde(S.os(i),i))ok[i]=1
  for(const [iP,P] of couches.entries()){if(garde2&&iP===S.couches.length)for(const i of S.L)if(ok[i]&&!garde2(S.os(i),i))ok[i]=0;const X=new Float32Array(S.n),Y=new Float32Array(S.n),H=new Float32Array(S.n);for(const i of S.L)if(ok[i]){q.set(P[i*3]-o.x,P[i*3+1]-o.y,P[i*3+2]-o.z);X[i]=q.dot(U);Y[i]=q.dot(W);H[i]=q.dot(A9)}
   for(let k=0;k<I.length;k+=3){const a9=I[k],b9=I[k+1],c9=I[k+2];if(!ok[a9]||!ok[b9]||!ok[c9])continue;if(max(H[a9],H[b9],H[c9])<h0-.01||min(H[a9],H[b9],H[c9])>h1+.01)continue
    const e=max(hypot(X[a9]-X[b9],Y[a9]-Y[b9],H[a9]-H[b9]),hypot(X[a9]-X[c9],Y[a9]-Y[c9],H[a9]-H[c9]),hypot(X[c9]-X[b9],Y[c9]-Y[b9],H[c9]-H[b9])),s=min(9,max(1,Math.ceil(e/.006)))
    for(let i=0;i<=s;i++)for(let j=0;j<=s-i;j++){const u=i/s,v=j/s,w=1-u-v,x=u*X[a9]+v*X[b9]+w*X[c9],y=u*Y[a9]+v*Y[b9]+w*Y[c9],h=u*H[a9]+v*H[b9]+w*H[c9],r=hypot(x,y),ih=Math.round((h-h0)/(h1-h0)*(m-1));if(r>R9||ih<0||ih>=m)continue;const c=ih*n+floorMod(Math.round(atan2(y,x)/tau*n),n);if(r>R0[c])R0[c]=r}}}
  let L=R0.slice();for(let q9=0;q9<n;q9++){let vide=0;const N9=L.slice();for(let j=0;j<m;j++)for(let i=0;i<n;i++)if(!L[j*n+i]){let s=0,c=0;for(const [a9,b9] of [[1,0],[-1,0],[0,1],[0,-1]]){const y=j+b9;if(y<0||y>=m)continue;const v=L[y*n+(i+a9+n)%n];if(v){s+=v;c++}}if(c)N9[j*n+i]=s/c;else vide++}L=N9;if(!vide)break}
  const plein=L,flou=A=>{const B=new Float32Array(n*m),D9=new Float32Array(n*m);for(let j=0;j<m;j++)for(let i=0;i<n;i++)B[j*n+i]=.5*A[j*n+i]+.25*(A[j*n+(i+1)%n]+A[j*n+(i+n-1)%n]);for(let j=0;j<m;j++)for(let i=0;i<n;i++)D9[j*n+i]=.5*B[j*n+i]+.25*(B[max(0,j-1)*n+i]+B[min(m-1,j+1)*n+i]);return D9}
  for(let q9=0;q9<lisse;q9++){L=flou(flou(L));for(let i=0;i<n*m;i++)L[i]=max(L[i],plein[i])}for(let q9=0;q9<doux;q9++)L=flou(flou(L))
  const cr=(a9,b9,c9,d,t9)=>.5*(2*b9+(c9-a9)*t9+(2*a9-5*b9+4*c9-d)*t9*t9+(3*b9-a9-3*c9+d)*t9*t9*t9),ligne=(j,i,f)=>{const y=clamp(j,0,m-1)*n;return cr(L[y+(i+n-1)%n],L[y+i],L[y+(i+1)%n],L[y+(i+2)%n],f)}
  const rayon=(w,h)=>{const u=floorMod(w/tau*n,n),i=floor(u)%n,f=u-floor(u),v=clamp((h-h0)/(h1-h0)*(m-1),0,m-1),j=floor(v),e=v-j;return cr(ligne(j-1,i,f),ligne(j,i,f),ligne(j+1,i,f),ligne(j+2,i,f),e)}
  return {o,A:A9,U,W,h0,h1,rayon,pt:(w,h,d=0)=>{const r=rayon(w,h)+d;return V(o.x+A9.x*h+(U.x*cos(w)+W.x*sin(w))*r,o.y+A9.y*h+(U.y*cos(w)+W.y*sin(w))*r,o.z+A9.z*h+(U.z*cos(w)+W.z*sin(w))*r)},lieu:p=>{const x=q.copy(p).sub(o).dot(U),y=q.dot(W);return [atan2(y,x),q.dot(A9),hypot(x,y)]}}
 }
 const toises=new Map(),membres=/^(avant|patte|jambe|pied|queue|langue|cil|sous|medaille|aile|availe|main|doigt|phal|voile|tertiaire|repli|fanon)/
 function toiser(F){
  let M=toises.get(F);if(M)return M;const S=relever(F),id=F.id,os=k=>F.os[id[k]]?.rest,oi=F.nom==='hibou',dr=F.h.v===2,te=os('tete'),tr=os('tronc'),A9=F.pattes?.[0].A,B9=F.pattes?.[2].A
  const [debut,compte]=(F.h.acc?Object.values(F.h.acc)[0]:F.parts?.collier)||[0,0],V9=new Set();for(let i=debut*3;i<(debut+compte)*3;i++){const v=S.I[i];if((S.D[v*4]===5||S.D[v*4]===9)&&S.os(v)!=='medaille')V9.add(v)}
  const c=V(),p=V(),axe=oi?V(0,1,0):te.clone().sub(os('cou')||tr).normalize();if(V9.size>8){for(const v of V9)c.add(p.fromArray(S.P,v*3));c.divideScalar(V9.size);for(let q=0;q<4;q++){const u=V(0,0,-1).addScaledVector(axe,axe.z).normalize();let s=0,k=0;for(const v of V9){p.fromArray(S.P,v*3).sub(c);const x=p.dot(u);s+=p.dot(axe)*x;k+=x*x}axe.addScaledVector(u,-s/(k||1)).normalize()}}else c.copy(oi?V(0,.398,-.004):os('cou').clone().lerp(te,.45))
  M={F,S,oi,dr,te,tr,cou0:{c,axe},anneau:[...V9]};const paresseux=(k,f)=>Object.defineProperty(M,k,{configurable:true,get(){const v=f();Object.defineProperty(M,k,{value:v});return v}})
  const plier12=(P,al,be,tronc)=>{const R9=new Float32Array(P),Cx=os('cou')||tr,a9=[id.cou,id.cou2].filter(k=>k!==undefined),h9=k=>k===id.tete||k===id.machoire||/^(oreille|bout|sourcil|coin)/.test(F.os[k].nom),tourne=(y,z,o9,w)=>{const c9=cos(w),s9=sin(w),Y=y-o9.y,Z9=z-o9.z;return [Y*c9-Z9*s9+o9.y,Y*s9+Z9*c9+o9.z]};for(const i of S.L){const y=P[i*3+1],z=P[i*3+2];let Y=0,Z9=0,s9=0;for(let k=0;k<4;k++){const w=S.SW[i*4+k];if(!w)continue;const b9=S.SI[i*4+k],q=tronc?a9.includes(b9)?tourne(y,z,Cx,al):h9(b9)?tourne(...tourne(y,z,te,be),Cx,al):[y,z]:a9.includes(b9)?[y,z]:h9(b9)?tourne(y,z,te,be):tourne(y,z,Cx,-al);Y+=w*q[0];Z9+=w*q[1];s9+=w}if(s9){R9[i*3+1]=Y/s9;R9[i*3+2]=Z9/s9}}return R9},dessous=i=>(S.P[i*3+1]-c.y)*axe.y+(S.P[i*3+2]-c.z)*axe.z<.012
  paresseux('cou',()=>carte(S,{o:c,axe,avant:V(0,0,-1),h0:-.05,h1:.05,n:48,m:14,doux:3,couches:oi?S.couches:[...S.couches,...[[-.42,-.15],[.20,.12]].flatMap(([al,be])=>S.couches.map(P=>plier12(P,al,be)))],R9:oi?.24:.20,garde:(k,i)=>!membres.test(k)&&!/^(oreille|bout|machoire|bras|cuisse)/.test(k)&&(oi||k!=='tete'||dessous(i)),garde2:k=>/^(cou|tronc)/.test(k)}))
  if(!oi)paresseux('dos',()=>carte(S,{o:V(0,tr.y-.01,0),axe:Z1,avant:Y1,h0:A9.z-.07,h1:B9.z+.07,n:52,m:26,garde:(k,i)=>!membres.test(k)&&!/^(tete|machoire|oreille|bout|sourcil|coin)/.test(k)&&(!/^(cou)/.test(k)||S.P[i*3+2]>A9.z-.10&&S.P[i*3+1]<tr.y+.10)}))
  paresseux('buste',()=>carte(S,{o:V(0,0,oi?.012:A9.z+.055),axe:Y1,avant:V(0,0,-1),h0:oi?.10:.13,h1:oi?.42:c.y+.02,n:56,m:26,couches:oi?S.couches:[...S.couches,...S.couches.map(P=>plier12(P,-.42,-.15,1))],garde:(k,i)=>!membres.test(k)&&!/^(machoire|oreille|bout|sourcil|coin)/.test(k)&&(oi||k!=='tete'||dessous(i))}))
  toises.set(F,M);return M
 }
 class Couche{
  constructor(k){this.k=k;this.P=[];this.X=[];this.I=[];this.A=[];this.G=[];this.g=0;this.att=null}
  get n(){return this.P.length/3}
  pt(p,x){this.P.push(p.x,p.y,p.z);for(let i=0;i<this.k;i++)this.X.push(x[i]||0);this.A.push(this.att);this.G.push(this.g);return this.n-1}
  grille(S,T9,f,x,dehors){const o=this.n,a9=S.length;for(const t9 of T9)for(const s of S)this.pt(f(s,t9),typeof x==='function'?x(s,t9):x);for(let j=0;j<T9.length-1;j++)for(let i=0;i<a9-1;i++){const p=o+j*a9+i,q=p+1,r=p+a9,u=r+1;if(dehors)this.I.push(p,r,q,q,r,u);else this.I.push(p,q,r,q,u,r)}return this}
  boudin(L,r,x,{n=6,ferme=false,pointu=false}={}){const m=L.length,o=this.n,t9=V(),u=V(),v=V();let av=null;for(let j=0;j<m;j++){t9.copy(L[ferme?(j+1)%m:min(m-1,j+1)]).sub(L[ferme?(j+m-1)%m:max(0,j-1)]);if(t9.lengthSq()<1e-12)t9.set(0,1,0);t9.normalize();if(!av)av=abs(t9.y)<.9?V(0,1,0):V(1,0,0);u.copy(av).addScaledVector(t9,-av.dot(t9)).normalize();v.crossVectors(t9,u);av=u.clone();const R9=(typeof r==='function'?r(j/(m-1)):r)*(pointu&&(j===0||j===m-1)?.05:1);for(let i=0;i<=n;i++){const w=tau*i/n;this.pt(V(L[j].x+(u.x*cos(w)+v.x*sin(w))*R9,L[j].y+(u.y*cos(w)+v.y*sin(w))*R9,L[j].z+(u.z*cos(w)+v.z*sin(w))*R9),typeof x==='function'?x(j/(m-1),i/n):x)}}
   for(let j=0;j<(ferme?m:m-1);j++)for(let i=0;i<n;i++){const p=o+j*(n+1)+i,r9=o+((j+1)%m)*(n+1)+i;this.I.push(p,p+1,r9,p+1,r9+1,r9)}this.g++;return this}
  boule(c,rx,ry,rz,x,{n=10,m=6,e=null,v0=0,v1=1}={}){const [a9,b9,c9]=e||[X1,Y1,Z1],droit=V().crossVectors(a9,b9).dot(c9)>0;this.grille(Array.from({length:n+1},(_,i)=>i/n),Array.from({length:m+1},(_,i)=>mix(v0,v1,i/m)),(u,v)=>{const s=sin(PI*v)*rx,k=sin(PI*v)*ry,h=cos(PI*v)*rz,w=tau*u;return V(c.x+a9.x*s*cos(w)+b9.x*k*sin(w)+c9.x*h,c.y+a9.y*s*cos(w)+b9.y*k*sin(w)+c9.y*h,c.z+a9.z*s*cos(w)+b9.z*k*sin(w)+c9.z*h)},x,droit);this.g++;return this}
  normales(){const {P,I,G}=this,m=new Map(),N=new Float32Array(P.length),cle=new Int32Array(this.n);let c=0;for(let i=0;i<this.n;i++){const k=G[i]+','+Math.round(P[i*3]*2e4)+','+Math.round(P[i*3+1]*2e4)+','+Math.round(P[i*3+2]*2e4);let q=m.get(k);if(q===undefined)m.set(k,q=c++);cle[i]=q}
   const S=new Float32Array(c*3);for(let k=0;k<I.length;k+=3){const a9=I[k]*3,b9=I[k+1]*3,c9=I[k+2]*3,x=P[b9]-P[a9],y=P[b9+1]-P[a9+1],z=P[b9+2]-P[a9+2],u=P[c9]-P[a9],v=P[c9+1]-P[a9+1],w=P[c9+2]-P[a9+2],n=[y*w-z*v,z*u-x*w,x*v-y*u];for(const i of [I[k],I[k+1],I[k+2]])for(let j=0;j<3;j++)S[cle[i]*3+j]+=n[j]}
   for(let i=0;i<this.n;i++){const o=cle[i]*3,l=hypot(S[o],S[o+1],S[o+2])||1;for(let j=0;j<3;j++)N[i*3+j]=S[o+j]/l}return N}
 }
 const suite=(a9,b9,n)=>Array.from({length:n+1},(_,i)=>mix(a9,b9,i/n)),blanc=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]}
 class Atour{
  constructor(M){this.M=M;this.fer=new Couche(3);this.drap=new Couche(8);this.voile=null}
  tenir(p){this.fer.att=this.drap.att=p;return this}
  tissu(c,sorte,f){const q=typeof c==='number'?blanc(c):c;return (s,t9)=>{const r=f(s,t9);return [...(r[4]||q),r[0],r[1],r[2]??1,r[3]??0,sorte]}}
  tole(f,{n=16,m=4,ep=.012,lis=.009,rond=.0040,bords='hbgd',role=FER,filet=LAITON,ton=()=>1,dedans=true}={}){
   const Q=this.fer,L9=(g,k)=>{let l=0,p=g(0);for(let i=1;i<=k;i++){const q=g(i/k);l+=q.distanceTo(p);p=q}return l},W=L9(s=>f(s,.5,0),10),H=L9(t9=>f(.5,t9,0),8),ds=min(.2,lis/W),dt=min(.32,lis/H),b=k=>bords.includes(k),s0=b('g')?ds:0,s1=b('d')?1-ds:1,t0=b('h')?dt:0,t1=b('b')?1-dt:1
   const Si=suite(s0,s1,n),Ti=suite(t0,t1,m),peindre=(r,k=1)=>(s,t9)=>[r,ton(s,t9)*k,0],o9=f(.5,.5,0),ds9=f(.54,.5,0).sub(o9),dt9=f(.5,.54,0).sub(o9),hors9=f(.5,.5,.02).sub(o9),envers=ds9.clone().cross(dt9).dot(hors9)<0,bloc=(S9,T9,r)=>Q.grille(S9,T9,(s,t9)=>f(s,t9,0),peindre(r),envers)
   ,tranche=ds9.clone().cross(hors9).dot(dt9)<0
   bloc(Si,Ti,role);if(b('g'))bloc([0,ds],Ti,filet);if(b('d'))bloc([1-ds,1],Ti,filet);const large=[...(b('g')?[0]:[]),...Si,...(b('d')?[1]:[])];if(b('h'))bloc(large,[0,dt],filet);if(b('b'))bloc(large,[1-dt,1],filet);Q.g++
   const S9=[...new Set([0,...Si,1])],T9=[...new Set([0,...Ti,1])],tour=[...S9.map(s=>[s,0]),...T9.slice(1).map(t9=>[1,t9]),...S9.slice(0,-1).reverse().map(s=>[s,1]),...T9.slice(0,-1).reverse().map(t9=>[0,t9])]
   Q.grille(tour.map((_,i)=>i),[0,1],(i,k)=>f(tour[i][0],tour[i][1],-ep*k),(i,k)=>[role,.72-.3*k,0],tranche);Q.g++
   if(rond){const cote=(L,e)=>Q.boudin(L.map(([s,t9])=>f(s,t9,-rond*.35)),rond,[e,1.02,0],{n:6}),chemins=[];let c=null;for(const [k,L] of [['h',S9.map(s=>[s,0])],['d',T9.map(t9=>[1,t9])],['b',S9.map(s=>[1-s,1])],['g',T9.map(t9=>[0,1-t9])]])if(b(k)){if(c)c.push(...L.slice(1));else chemins.push(c=[...L])}else c=null
    for(const L of chemins)cote(L,filet)}return this}
  dehors(p,d=.007){const B=this.M.buste,[w,h,r]=B.lieu(p);if(h<B.h0+.01||h>B.h1)return p;const m=B.rayon(w,h)+d-r;return m>0?p.add(V(sin(w)*m,0,-cos(w)*m)):p}
  clou(p,nrm,r,role=LAITON){const tenu=this.fer.att;if(!tenu)this.fer.att=p.clone();const u=(abs(nrm.y)>.9?X1:Y1).clone().cross(nrm).normalize(),v=nrm.clone().cross(u);this.fer.boule(p,r,r,r*.62,[role,1.05,0],{n:9,m:4,e:[u,v,nrm],v0:0,v1:.55});this.fer.att=tenu;return this}
  sangle(K,c,l,{d=.004,ep=.006,n=26,teinte=0x7a4526,long=1}={}){
   const Q=this.drap,p=u=>{const [w,h]=c(u);return K.pt(w,h,d)},L=[];let s=0,q=p(0);for(let i=0;i<=n;i++){const r=p(i/n);s+=r.distanceTo(q);L.push(s);q=r}
   const F9=suite(0,1,n).map(u=>{const o=p(u),t9=p(min(1,u+.012)).sub(p(max(0,u-.012))).normalize(),[w,h]=c(u),nr=K.pt(w,h,d+.05).sub(o).normalize(),a9=nr.clone().addScaledVector(t9,-nr.dot(t9)).normalize(),b9=t9.clone().cross(a9).normalize();return {o,a:a9,b:b9}}),f=(i,v)=>{const {o,a:a9,b:b9}=F9[i],y=v*l/2,z=.0016*(1-v*v)-(abs(v)>.999?ep*.5:0);return o.clone().addScaledVector(b9,y).addScaledVector(a9,z)},X=this.tissu(teinte,3,(i,v)=>[L[i]*long,v*l/2,l/2*(1-abs(v)),L[i]])
   Q.grille(F9.map((_,i)=>i),[-1,-.92,-.4,0,.4,.92,1],f,X);Q.g++;for(const v of [-1,1])Q.grille(F9.map((_,i)=>i),[0,1],(i,k)=>f(i,v).addScaledVector(F9[i].a,-ep*k),(i,k)=>[...blanc(0x3a1f12),L[i],0,1,0,0]);Q.g++;return {F9,L:s}}
  boucle({F9},i,l){const {o,a:a9,b:b9}=F9[i],t9=b9.clone().cross(a9).multiplyScalar(-1),q=(x,y,z)=>o.clone().addScaledVector(t9,x).addScaledVector(b9,y).addScaledVector(a9,z),w=l/2+.0055,h=.0125,L=[];for(const [sx,sy] of [[1,1],[-1,1],[-1,-1],[1,-1]])for(let k=0;k<4;k++){const e=(sx>0?(sy>0?0:-PI/2):sy>0?PI/2:PI)+k/3*PI/2;L.push(q(sx*(h-.005)+.005*cos(e),sy*(w-.005)+.005*sin(e),.0042))}
   this.fer.boudin(L,.0025,[LAITON,1.08,0],{n:7,ferme:true});this.fer.boudin([q(-h,0,.0052),q(-h*.3,0,.0070),q(h*.5,0,.0062),q(h*1.12,0,.0050)],.0017,[LAITON,1.05,0],{n:6,pointu:true})
   const s=q(-.027,0,0);this.drap.grille(suite(-1,1,6),[-1,1],(v,k)=>q(-.029+k*.0045,v*(l/2+.0020),.0046*sqrt(max(0,1-v**6))),this.tissu(0x5c301a,3,(v,k)=>[v,k,1,0]),true);this.drap.g++;return this}
 }
 const porteurs=M=>M.porteurs??=M.S.L.filter(i=>!/^(bras|avant|patte|cuisse|jambe|pied|main|doigt|phal|voile|aile|availe|tertiaire|repli|oreille|bout|queue|machoire)/.test(M.S.os(i)))
 function mener(M,Q){
  const {S}=M,n=Q.n,SI=new Uint8Array(n*4),SW=new Float32Array(n*4),L=porteurs(M),memo=new Map(),P=S.P,proches=(x,y,z)=>{const D=[9,9,9,9],K=[0,0,0,0];for(const i of L){const a9=P[i*3]-x,b9=P[i*3+1]-y,c9=P[i*3+2]-z,q=a9*a9+b9*b9+c9*c9;if(q<D[3]){let j=3;while(j>0&&D[j-1]>q){D[j]=D[j-1];K[j]=K[j-1];j--}D[j]=q;K[j]=i}}const W=new Map();for(let j=0;j<4;j++){const e=1/(D[j]+1e-5);for(let k=0;k<4;k++){const w=S.SW[K[j]*4+k];if(w)W.set(S.SI[K[j]*4+k],(W.get(S.SI[K[j]*4+k])||0)+w*e)}}const R9=[...W].sort((p,q)=>q[1]-p[1]).slice(0,4),s=R9.reduce((p,q)=>p+q[1],0)||1;return R9.map(([i,w])=>[i,w/s])}
  for(let i=0;i<n;i++){const A=Q.A[i];let r;if(typeof A==='string')r=[[S.F.id[A]??0,1]];else if(A){r=memo.get(A);if(!r)memo.set(A,r=proches(A.x,A.y,A.z))}else{const k=Math.round(Q.P[i*3]*1e4)+','+Math.round(Q.P[i*3+1]*1e4)+','+Math.round(Q.P[i*3+2]*1e4);r=memo.get(k);if(!r)memo.set(k,r=proches(Q.P[i*3],Q.P[i*3+1],Q.P[i*3+2]))}for(let j=0;j<r.length;j++){SI[i*4+j]=r[j][0];SW[i*4+j]=r[j][1]}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Q.P,3));g.setAttribute('normal',new T.BufferAttribute(Q.normales(),3));g.setAttribute('skinIndex',new T.BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.BufferAttribute(SW,4));g.setIndex(n>65535?new T.BufferAttribute(new Uint32Array(Q.I),1):new T.BufferAttribute(new Uint16Array(Q.I),1));return g
 }
 let ferraille=null,drap=null
 C.fer12=()=>{if(ferraille)return ferraille;const d=a.cloak.userData,m=suitMaterial({palette:d.palette,motif:d.motif}),avant=m.onBeforeCompile;m.envMap=a.cloak.envMap;m.customProgramCacheKey=()=>'barde12'
  m.onBeforeCompile=function(s,r){avant.call(this,s,r);s.vertexShader=s.vertexShader.replace('int piece=int(skinIndex.x+.5);vScar=vec2(skinIndex.x,wear[piece]);','int piece=19;vScar=vec2(19.,0.);').replaceAll('skinIndex.x<.5','false')};return ferraille=m}
 C.drap12=()=>{if(drap)return drap;const m=drap=new T.MeshPhongMaterial({vertexColors:true,specular:0x37302a,shininess:18,side:T.DoubleSide});m.customProgramCacheKey=()=>'etoffe12'
  m.onBeforeCompile=s=>{s.uniforms.shine=shine
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 fil;attribute float sorte;varying vec4 vFil;varying float vSorte;').replace('#include <begin_vertex>','#include <begin_vertex>\nvFil=fil;vSorte=sorte;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    uniform float shine;varying vec4 vFil;varying float vSorte;
    float bruit12(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1.,0.),vec2(12.9,78.2)),dot(i+vec2(0.,1.),vec2(12.9,78.2)),dot(i+vec2(1.),vec2(12.9,78.2))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
    float lien12(float a,float w){return smoothstep(w+fwidth(a),w,a);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    float satin12=0.,cuir12=0.;{int k=int(vSorte+.5);vec2 q=vFil.xy;float b=vFil.z,l=vFil.w,net=clamp(1.6-length(fwidth(q))*420.,0.,1.),fin=.5+.5*sin(q.x*2600.)*sin(q.y*2600.);vec3 c=diffuseColor.rgb;
     if(k==1){vec2 p=mat2(.7071,.7071,-.7071,.7071)*q/.0245;vec2 e=fract(p)-.5;float d=length(e);c=mix(c,vec3(.93,.86,.72),smoothstep(.255+fwidth(d),.255,d));c*=mix(.96,.90+.14*fin,net);}
     else if(k==2){float f=fract(q.x),e=min(f,1.-f),g=abs(f-.5),w=fwidth(q.x)*1.2+.0001;c=mix(vec3(.93,.87,.75),c,smoothstep(.25-w,.25+w,e));float r=min(abs(e-.25),1.);c=mix(c,vec3(.92,.55,.08),smoothstep(.030+w,.030-w,r));c*=mix(.98,.94+.09*fin,net);}
     else if(k==3){float n=bruit12(q*420.)*.6+bruit12(q*1100.)*.4;c*=.80+.34*n;c*=mix(.62,1.,smoothstep(.0,.0032,b));cuir12=1.;float s=abs(b-.0046),d=abs(fract(l/.0085)-.5);c=mix(c,vec3(.80,.66,.42),smoothstep(.0011,.0006,s)*smoothstep(.34,.28,d)*clamp(2.2-length(fwidth(q))*700.,0.,1.));}
     else if(k==4){float n=bruit12(q*vec2(26.,40.));c*=.72+.46*n;}
     else if(k==5){c*=.86+.18*sin(q.x*6.2832);}
     else satin12=1.;
     if(k<2&&b<.02){float e=fwidth(b);c*=mix(1.,.80,smoothstep(.0072+e,.0060,b)*smoothstep(.0050-e,.0060,b));c*=mix(1.,1.07,smoothstep(.0056,.0050,b));float d=abs(fract(l/.0072)-.5);c=mix(c,vec3(.95,.90,.78),smoothstep(.0009+e*.5,.0004,abs(b-.0034))*smoothstep(.36,.30,d)*clamp(2.2-length(fwidth(q))*600.,0.,1.));}
     diffuseColor.rgb=c;}`)
    .replace('#include <specularmap_fragment>','float specularStrength=mix(.55,2.1,satin12)*(1.+.9*cuir12);')
    .replace('#include <opaque_fragment>',`{float r=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*r*(.22+.55*satin12)*(.35+.65*shine);}
    #include <opaque_fragment>`)};return m}
 let voile=null;C.voile12=()=>{if(voile)return voile;const m=voile=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:46,side:T.DoubleSide,transparent:true,depthWrite:false});m.forceSinglePass=true;m.customProgramCacheKey=()=>'fee12';const u=m.userData.u={uGond:{value:V()},uAxe:{value:V(0,1,0)},uBat:{value:new T.Vector2()},shine}
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
    attribute vec2 nappe;attribute vec3 aile;uniform vec3 uGond,uAxe;uniform vec2 uBat;varying vec2 vNappe;varying vec3 vAile;
    vec3 battre12(vec3 v,float w){float c=cos(w),s=sin(w);return v*c+cross(uAxe,v)*s+uAxe*dot(uAxe,v)*(1.-c);}`)
    .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nfloat coup12=aile.x*(uBat.x+uBat.y*aile.y*aile.y);objectNormal=battre12(objectNormal,coup12);')
    .replace('#include <begin_vertex>','vec3 transformed=uGond+battre12(position-uGond,coup12);vNappe=nappe;vAile=aile;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    uniform float shine;varying vec2 vNappe;varying vec3 vAile;`).replace('#include <color_fragment>',`#include <color_fragment>
    float trait12=0.,bord12=0.;{float n=vAile.z>.5?5.:7.,r=vNappe.y,x=vNappe.x*n,f=abs(fract(x)-.5),ec=.25*smoothstep(.46,1.05,r),g=abs(abs(fract(x)-.5)-ec),l=max(.12,r)/n; // f : loin de la nervure ; elle se dédouble vers le bord
     float w=fwidth(x)*.75+.0001,e=.020/max(.25,r);trait12=1.-smoothstep(e,e+w,r<.46?f:g);
     for(int i=0;i<3;i++){float y=.36+.21*float(i)+.030*cos(6.2832*x),q=abs(r-y);trait12=max(trait12,.75*(1.-smoothstep(.0045,.0045+fwidth(r)*1.2,q)));}
     bord12=smoothstep(.925,.965,r);float perle=smoothstep(.17,.12,length(vec2((fract(x)-.5)*l*n*.9,(r-.88)*3.4)));
     vec3 c=mix(vec3(1.,.42,.66),vec3(.60,.42,1.),smoothstep(.10,.62,r));c=mix(c,vec3(.25,.80,1.),smoothstep(.55,1.,r));float a9=clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.);vec3 nacre=.5+.5*cos(6.2832*(vec3(0.,.33,.67)+1.1*a9+.6*r+.25*vNappe.x));c=mix(c,nacre,.30);
     c=mix(c,vec3(1.,.97,.90),.85*perle);c=mix(c,vec3(.36,.10,.46),max(trait12*.90,bord12*.85));diffuseColor.rgb=c;diffuseColor.a=clamp(max(max(.40+.16*r,trait12*.92),max(bord12*.95,perle*.9)),0.,1.);if(vNappe.y>1.5){diffuseColor.rgb=vec3(.98,.72,.28);diffuseColor.a=1.;}}`)
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(.30+.22*shine)*(vNappe.y>1.5?.4:1.);')};return m}
 const bosse=(x,l)=>Math.exp(-((x/l)**2)),marche9=(a9,b9,x)=>ease(clamp((x-a9)/(b9-a9))),normale=(f,s,t9)=>{const e=.02,p=f(min(1,s+e),t9,0).sub(f(max(0,s-e),t9,0)),q=f(s,min(1,t9+e),0).sub(f(s,max(0,t9-e),0)),n=p.cross(q).normalize();return n.dot(f(s,t9,.02).sub(f(s,t9,0)))<0?n.negate():n}
 function lames(Q,K,{z0,z1,W,bout=()=>0,col=()=>0,arete=.007,rivets=[.62],bas=0,ep=.0125,c=0}){
  const n=W.length,L=(z1-z0)/n,R9=[];for(let j=0;j<n;j++){const h0=z0+L*j-(j?.016:0),h1=z0+L*(j+1)+.008,w0=W[j],f=(s,t9,d)=>{const x=2*s-1,w=c+x*w0,r=abs(x)**6,h=mix(h0+(j?0:col(x))+(j?0:.012*r),h1+bout(x,j)-.018*r,t9);return K.pt(w,h*1,d+.0035+(ep+.002)*t9**1.15+.0035*sin(PI*t9)+arete*bosse(w-c,.085)-.0045*abs(x)**10-bas*t9*(1-abs(x)))}
   Q.tenir(K.pt(c,(h0+h1)/2,-.012));Q.tole(f,{n:18,m:5,ep,lis:.0085,rond:.0040,bords:j?'bgd':'hbgd',ton:(s,t9)=>j?mix(.42,1,marche9(.10,.34,t9)):1});for(const r of rivets)for(const e of [-1,1]){const s=.5+e*r/2,t9=j?.56:.5;Q.clou(f(s,t9,0),normale(f,s,t9),.0058)}R9.push(f)}
  Q.tenir(null);return R9}
 function empreinte(Q,p,nr,haut,k){const tenu=Q.fer.att;Q.fer.att=p.clone();const u=haut.clone().addScaledVector(nr,-haut.dot(nr)).normalize(),v=u.clone().cross(nr),q=(x,y)=>p.clone().addScaledVector(v,x*k).addScaledVector(u,y*k),b=(x,y,rx,ry)=>Q.fer.boule(q(x,y),rx*k,ry*k,.0042,[LAITON,1.08,0],{n:12,m:5,e:[v,u,nr],v0:0,v1:.5});b(0,-.006,.0125,.0100);for(const [x,y] of [[-.0145,.0075],[-.0052,.0150],[.0052,.0150],[.0145,.0075]])b(x,y,.0046,.0060);Q.fer.att=tenu}
 function harnois(Q,M){
  const K=M.dos,B=M.buste,A9=M.F.pattes[0].A,D9=M.F.pattes[2].A,k=M.F.nom,nuque=M.cou.pt(PI,-.012,0).z,z0=max(nuque+.022,A9.z+.050),z1=D9.z+.060
  const coupe={chat:{W:[1.40,1.30,1.10],bout:(x,j)=>.020*Math.exp(-abs(x)/.20)-.010*sin(PI*min(1,abs(x)*1.15)),arete:.0075,rivets:[.70]},renard:{W:[1.46,1.36,1.16],bout:x=>.007*abs(cos(x*PI*2.5))-.004,arete:.006,rivets:[.40,.80]}}[k]||{W:[1.52,1.44,1.24],bout:x=>.006*(1-x*x),arete:.0065,rivets:[.34,.74]}
  const dos=lames(Q,K,{z0,z1,...coupe,col:x=>-.026*x*x})
  const haut=M.cou.pt(0,-.020,0).y-.012,P9=k==='chat'?1.02:1.10,yC=A9.y-(k==='chat'?.070:.082),yS=A9.y+.022,g=(s,t9,d)=>{const x=2*s-1,w=x*P9,yh=haut+.034*x*x-.004*abs(x)**8,yb=mix(yC-(k==='chat'?.014*Math.exp(-abs(x)/.10):0),yS,marche9(.20,.82,abs(x)));return B.pt(w,mix(yh,yb,t9),d+.0068+.0065*sin(PI*t9)*cos(w*.9)+.0085*bosse(w,.10)-.004*abs(x)**10)}
  Q.tole(g,{n:22,m:8,ep:.0125,lis:.0085,rond:.0042});for(const e of [-1,1])Q.clou(g(.5+e*.40,.22,0),normale(g,.5+e*.40,.22),.0058);{const p=g(.5,.63,0),nr=normale(g,.5,.63);empreinte(Q,p.addScaledVector(nr,-.0006),nr,Y1,k==='chat'?.86:1)}Q.tenir(null)
  for(const e of [-1,1]){const p=K.lieu(g(.5+e*.44,.20,-.008)),q=K.lieu(dos[0](.5+e*.30,.10,-.010));Q.sangle(K,u=>[mix(p[0],q[0],u),mix(p[1],q[1],u)],.021,{d:.0030,n:14})}
  const hs=z0+(z1-z0)*.40,w0=coupe.W[1]-.16,r=Q.sangle(K,u=>[mix(w0,tau-w0,u),hs],.026,{d:.0030,n:40});Q.boucle(r,33,.026)
 }
 function cuirasse(Q,M){
  const B=M.buste,y0=M.cou0.c.y-.030,plume=(x,n)=>-.0085*abs(sin(x*PI*n/2)),ecaille=(W,ya,yb,j,n,o={})=>{const f=(s,t9,d)=>{const x=2*s-1,w=(o.c||0)+x*W,h=mix(ya+(j?0:.010*x*x),yb+plume(x,n)+.010*abs(x)**4,t9);return B.pt(w,h,d+.0030+.0145*t9**1.15+.0045*sin(PI*t9)*cos(x*1.3)+(o.arete??.0075)*bosse(x*W,.10)-.0045*abs(x)**10)};Q.tenir(B.pt(o.c||0,(ya+yb)/2,-.012));Q.tole(f,{n:20,m:5,ep:.0125,lis:.0080,rond:.0038,bords:j?'bgd':'hbgd',ton:(s,t9)=>j?mix(.42,1,marche9(.08,.30,t9)):1});return f}
  const H=[y0,y0-.066,y0-.126,y0-.186],f=[[.86,5],[.92,6],[.80,5]].map(([W,n],j)=>ecaille(W,H[j]+(j?.018:0),H[j+1],j,n));for(const [j,g] of f.entries())for(const e of [-1,1]){const s=.5+e*.40;Q.clou(g(s,j?.58:.45,0),normale(g,s,.5),.0052)}{const p=f[0](.5,.50,0),nr=normale(f[0],.5,.50);empreinte(Q,p.addScaledVector(nr,-.0006),nr,Y1,.92)}
  const G9=[y0-.004,y0-.058,y0-.108,y0-.156].map(y=>y),d=[.40,.38,.32].map((W,j)=>ecaille(W,G9[j]+(j?.016:0),G9[j+1],j,3,{c:PI,arete:.005}));Q.tenir(null)
  for(const [y,b9] of [[y0-.040,1],[y0-.150,0]]){const r=Q.sangle(B,u=>[mix(.72,PI-.26,u),mix(y,y+.012,u)],.018,{d:.0010,ep:.005,n:18}),q=Q.sangle(B,u=>[mix(-.72,-PI+.26,u),mix(y,y+.012,u)],.018,{d:.0010,ep:.005,n:18});if(b9)Q.boucle(q,3,.018)}
 }
 function carapace(Q,M){
  const K=M.dos,B=M.buste,A9=M.F.pattes[0].A,D9=M.F.pattes[2].A,haut=M.cou.pt(0,-.020,0).y-.010,k=M.F.nom,z0=A9.z+(k==='orage'?.165:.062),L9=k==='orage'?.170:.200
  if(k==='corail')for(const e of [-1,1])lames(Q,K,{z0,z1:z0+L9,W:[.31,.30,.27],c:e*.42,bout:x=>.010*(1-x*x)-.003,arete:.006,rivets:[0]})
  else lames(Q,K,{z0,z1:z0+L9,W:[.62,.60,.54],bout:x=>.016*Math.exp(-abs(x)/.24)-.004,arete:.012,rivets:[.66]})
  const yB=A9.y-.085,L=(haut-yB)/3,f=[[.98,0],[.80,1],[.56,2]].map(([W,j])=>{const g=(s,t9,d)=>{const x=2*s-1,w=x*W,ya=haut-L*j+(j?.018:.026*x*x),yb=haut-L*(j+1)-.012*Math.exp(-abs(x)/.18)+.016*abs(x)**3;return B.pt(w,mix(ya,yb,t9),d+.0035+.0145*t9**1.15+.004*sin(PI*t9)+.0080*bosse(w,.10)-.0045*abs(x)**10)};Q.tole(g,{n:20,m:5,ep:.0125,lis:.0082,rond:.0040,bords:j?'bgd':'hbgd',ton:(s,t9)=>j?mix(.42,1,marche9(.10,.32,t9)):1});for(const e of [-1,1]){const s=.5+e*.39;Q.clou(g(s,j?.6:.45,0),normale(g,s,.5),.0056)}return g})
  {const p=f[1](.5,.62,0),nr=normale(f[1],.5,.62);empreinte(Q,p.addScaledVector(nr,-.0006),nr,Y1,1)}Q.tenir(null)
  for(const e of [-1,1]){const p=K.lieu(f[0](.5+e*.45,.22,-.008)),q=[e*.50,min(z0,A9.z+.062)+.030];Q.sangle(K,u=>[mix(p[0],q[0],u),mix(p[1],q[1],u)],.020,{d:.0030,n:16})}
  const hs=A9.z+.125,r=Q.sangle(K,u=>[mix(.50,tau-.50,u),hs],.026,{d:.0030,n:44});Q.boucle(r,34,.026)
 }
 const barder=(Q,M)=>M.oi?cuirasse(Q,M):M.dr?carapace(Q,M):harnois(Q,M)
 const tetier=(M,o,axe,{R0,H,sauf=/^(oreille|bout|cil|sous|sourcil|coin|langue)/})=>{
  const {S}=M,A9=axe.clone().normalize(),U=V(0,0,-1).addScaledVector(A9,A9.z).normalize(),W=U.clone().cross(A9),n=40,m=34,D=.0045,Z9=new Float32Array(n*m).fill(-9),id=M.F.id,q=V(),ok=new Uint8Array(S.n);for(const i of S.L){const k=S.os(i);if((k==='tete'||k==='machoire')&&S.D[i*4]!==12&&!sauf.test(k))ok[i]=1}
  for(const P of S.couches.slice(0,2)){const X=new Float32Array(S.n),Y=new Float32Array(S.n),K=new Float32Array(S.n);for(const i of S.L)if(ok[i]){q.set(P[i*3]-o.x,P[i*3+1]-o.y,P[i*3+2]-o.z);X[i]=q.dot(U);Y[i]=q.dot(W);K[i]=q.dot(A9)}
   for(let k=0;k<S.I.length;k+=3){const a9=S.I[k],b9=S.I[k+1],c9=S.I[k+2];if(!ok[a9]||!ok[b9]||!ok[c9])continue;const e=max(hypot(X[a9]-X[b9],Y[a9]-Y[b9]),hypot(X[a9]-X[c9],Y[a9]-Y[c9]),hypot(X[c9]-X[b9],Y[c9]-Y[b9])),s=min(12,max(2,Math.ceil(e/.003)));for(let i=0;i<=s;i++)for(let j=0;j<=s-i;j++){const u=i/s,v=j/s,w=1-u-v,x=u*X[a9]+v*X[b9]+w*X[c9],y=u*Y[a9]+v*Y[b9]+w*Y[c9],h=u*K[a9]+v*K[b9]+w*K[c9],r=Math.round(hypot(x,y)/D);if(r>=m||h<-.12)continue;const c=r*n+floorMod(Math.round(atan2(y,x)/tau*n),n);if(h>Z9[c])Z9[c]=h}}}
  const haut=(w,r)=>{const j=clamp(Math.round(r/D),0,m-1),i=floorMod(Math.round(w/tau*n),n);let h=-9;for(const e of [0,1,-1])for(const f of [0,1,-1])h=max(h,Z9[clamp(j+f,0,m-1)*n+(i+e+n)%n]-(e||f?.0015:0));return h},rc=h=>R0*(1-h/H),bord=[];for(let i=0;i<n;i++){const w=tau*i/n;let h=H*.6;while(h>-.075&&haut(w,rc(h))<h)h-=.0008;bord.push(h)}
  let L=bord;for(let k=0;k<2;k++)L=L.map((_,i)=>.5*L[i]+.25*(L[(i+1)%n]+L[(i+n-1)%n]));return {o,A:A9,U,W,H,rc,bord:w=>{const u=floorMod(w/tau*n,n),i=floor(u);return mix(L[i%n],L[(i+1)%n],u-i)},pt:(w,h,d=0)=>{const r=rc(h)+d;return V(o.x+A9.x*h+(U.x*cos(w)+W.x*sin(w))*r,o.y+A9.y*h+(U.y*cos(w)+W.y*sin(w))*r,o.z+A9.z*h+(U.z*cos(w)+W.z*sin(w))*r)}}}
 const chaude=M=>{const c=new T.Color((typeof robes9==='object'&&robes9[M.F.nom]?.find(o=>(o.forme||'')===(M.F.h.forme||''))?.c||pelages[M.F.nom]?.c||[0x888888])[0]);return c.r>c.b*1.9&&c.r>.12}
 function chapeau(Q,M){
  const {S,te,dr,oi}=M,k=M.F.nom,D=Q.drap,gemme=k==='cristal';let y=-9;const zc=te.z+(oi?.004:gemme?-.082:dr?-.045:k==='chien'?-.012:-.018),xc=oi||gemme?0:dr?.016:k==='chien'?.020:.0;
   for(const i of S.L)if(S.os(i)==='tete'&&S.D[i*4]!==12&&abs(S.P[i*3]-xc)<.030&&abs(S.P[i*3+2]-zc)<.034)y=max(y,S.P[i*3+1]);if(y<0)y=te.y+.12
  const R0=oi?.052:k==='chat'?.047:k==='renard'?.049:dr?.050:.056,H=R0*(gemme?3.3:2.75),axe=V(oi?.20:gemme?.05:dr?.20:k==='chien'?.26:.17,1,oi?-.10:gemme?-.10:dr?-.30:-.16).normalize(),T9=tetier(M,V(xc,y-.006,zc),axe,{R0,H}),bleu=chaude(M),c0=bleu?0x1f5fc4:0xd22f3a,or=0xf6b92c;Q.tenir('tete')
  const n=48,Sg=suite(0,1,n);D.grille(Sg,[0,.02,.12,.26,.42,.60,.80,.985],(s,t9)=>{const w=tau*s,b=T9.bord(w)-.004;return T9.pt(w,mix(b,H*.985,t9))},Q.tissu(c0,2,(s,t9)=>[s*4+t9*1.35,t9,1,0]));D.g++
  const pli=(s,r)=>.0038*sin(s*tau*17)*r;D.grille(suite(0,1,102),[0,.35,1],(s,t9)=>{const w=tau*s,b=T9.bord(w);return T9.pt(w,b+.0045+.0035*t9+pli(s,t9),.0012+.0135*t9)},Q.tissu(or,5,(s,t9)=>[s*17,t9,1,0]));D.g++;D.boudin(Sg.slice(0,-1).map(s=>T9.pt(tau*s,T9.bord(tau*s)+.0058,.0016)),.0024,[...blanc(0xfff0cf),0,0,1,0,0],{n:6,ferme:true})
  const bout=T9.pt(0,H*.985,0).lerp(T9.pt(PI,H*.985,0),.5),rp=R0*.31,L=blanc(or),C2=blanc(0xffe08a);for(let i=0;i<74;i++){const yy=1-2*(i+.5)/74,r=sqrt(1-yy*yy),w=i*2.39996,d=V(r*cos(w),yy,r*sin(w)),l=rp*(1+.22*sin(i*7.3)),u=d.clone().cross(abs(d.y)>.9?X1:Y1).normalize(),v=d.clone().cross(u),e=rp*.30,p=(a9,x,z)=>bout.clone().addScaledVector(d,a9).addScaledVector(u,x).addScaledVector(v,z),c=i%3?L:C2,o=D.n;for(const [q,f] of [[p(l*.30,-e,-e*.6),.55],[p(l*.30,e,-e*.6),.55],[p(l*.30,0,e),.55],[p(l,0,0),1.12]])D.pt(q,[...c.map(x=>x*f),i*.37,1,1,0,4]);D.I.push(o,o+1,o+3,o+1,o+2,o+3,o+2,o,o+3);D.g++}
  const menton=oi?V(0,te.y+.004,-.118):dr?V(0,te.y-.012,te.z-.075):V(0,te.y-.004,te.z-(k==='chien'?.062:.058)),bas=menton.clone().sub(T9.o).normalize(),N9=X1.clone().cross(bas).normalize(),E=carte(S,{o:T9.o.clone().addScaledVector(bas,.085),axe:N9,avant:bas.clone().negate(),h0:-.014,h1:.014,n:48,m:5,R9:.22,lisse:1,garde:q=>q==='tete'||q==='machoire'||/^cou/.test(q)||oi&&q==='tronc'}),fil9=e=>{const p=T9.pt(e*PI/2,T9.bord(e*PI/2)+.002,.002),[w]=E.lieu(p);return suite(0,1,24).map(u=>{const x=mix(w,e*PI,u),q=E.pt(x,0,.0012);return u<.12?p.clone().lerp(q,u/.12):q})}
  for(const e of [-1,1])D.boudin(fil9(e),.0021,[...blanc(bleu?0xfff0cf:0xffffff),0,0,1,0,0],{n:5});Q.tenir(null)}
 const rouler=(Q,M,l,ep,c,sorte)=>{const K=M.cou,D=Q.drap,R9=K.rayon(0,0);D.grille(suite(0,1,56),suite(0,1,9),(s,t9)=>{const w=tau*s,a9=tau*t9,f=1+.10*sin(w*7+a9*2)+.07*sin(w*13-a9);return K.pt(w,l/2*sin(a9)*f,.0012+ep*.5*(1+cos(a9))*f)},Q.tissu(c,sorte,(s,t9)=>[tau*s*R9,t9*l*2.1+.006*sin(tau*s*5),1,0]),true);D.g++}
 function foulard(Q,M){
  const K=M.cou,B=M.buste,D=Q.drap,oi=M.oi,rouge=(c=>c.r>c.g*3.5&&c.r>.15)(new T.Color(pelages[M.F.nom].c[0])),c=rouge?0x1f55b8:0xc4242c,c9=rouge?0x143a86:0x8f161e,c8=rouge?0x2a62c4:0xb01f28,e0=oi?.95:M.dr?1.02:1.12,L=oi?.108:M.dr?.118:M.F.nom==='chat'?.112:.128;if(oi)Q.tenir('tronc')
  rouler(Q,M,oi?.026:.030,.0125,c,1);const N9=s=>K.pt((2*s-1)*e0,-.006,.0045),bas=N9(.5).y-L,W=N9(1).distanceTo(N9(.5))*1.02,cote=hypot(W,L),f=(s,t9,d=0)=>{const x=2*s-1,p=N9(s),q=B.lieu(p),y=mix(p.y,bas+.010*(1-Math.exp(-abs(x)*4)),t9),z=B.pt(q[0]*(1-t9)**.92,y,d+.0055+.0055*sin(PI*min(1,t9*1.1))*cos(x*PI*1.5)**2+.0035*t9);return z.lerp(p.addScaledVector(V(sin(q[0]),0,-cos(q[0])),d),1-marche9(0,.22,t9))}
  D.grille(suite(0,1,24),suite(0,1,14),f,Q.tissu(c,1,(s,t9)=>{const x=2*s-1,b=(1-abs(x))*(1-t9)*W*L/cote;return [x*W*(1-t9)+.012,t9*L,t9>.985?0:b,t9*cote]}));D.g++;for(const e of [0,1])D.boudin(suite(0,1,16).map(t9=>f(e,t9*.995,-.0006)),.0017,[...blanc(c9),0,0,1,0,0],{n:5})
  const p=K.pt(PI,.002,.0125),n=p.clone().sub(K.pt(PI,.002,-.05)).normalize(),h=Y1.clone().addScaledVector(n,-n.y).normalize(),t0=h.clone().cross(n),q=(x,y,z)=>p.clone().addScaledVector(t0,x).addScaledVector(h,y).addScaledVector(n,z)
  for(const e of [-1,1]){const l=.056,g=(u,v)=>{const w=.0165*sin(PI*min(1,.10+.86*u))**.75*(1-.25*u),y=(2*v-1)*w;return q(e*(.006+l*u*(1-.16*u)),y-.030*u*u+.006*u,.004+.012*sin(PI*u*.9)+.0055*(1-abs(2*v-1))*(1-u*.5)-.010*u*u)};D.grille(suite(0,1,10),suite(0,1,6),g,Q.tissu(c,1,(u,v)=>[u*l,(2*v-1)*.016+.004,min(v,1-v)*.030*sin(PI*min(1,.1+.86*u)),u*l]));D.g++;D.boudin([...suite(0,1,10).map(u=>g(u,0)),...suite(0,1,10).reverse().map(u=>g(u,1))],.0014,[...blanc(c9),0,0,1,0,0],{n:5})}
  D.boule(q(0,0,.0075),.0100,.0125,.0090,Q.tissu(c8,1,(u,v)=>[u*.05,v*.03,1,0]),{n:12,m:8,e:[t0,h,n]});Q.tenir(null)}
 function clochette(Q,M){
  const K=M.cou,F9=Q.fer,oi=M.oi;if(oi)Q.tenir('tronc');const l=.024,r=Q.sangle(K,u=>[tau*u+PI,0],l,{d:.0062,ep:.0070,n:60,teinte:0x8c4a26});Q.boucle(r,43,l)
  const b=.0245*(oi?.95:1),p=K.pt(0,-.010,.0085),n=p.clone().sub(K.o).setX(0).normalize(),poil=oi||M.dr?0:.024,c=p.clone().add(V(0,-b*1.18,0)).addScaledVector(n,b*.62);if(poil)Q.dehors(c,b*.62+poil);if(!oi&&M.F.id.medaille!==undefined)Q.tenir('medaille');const or=[hue.gold,1,0],lai=[LAITON,.92,0]
  if(poil){const h=c.clone().add(V(0,b*.98,0));F9.boudin([p.clone().addScaledVector(n,.004),p.clone().lerp(h,.5).add(V(0,-.0015,0)),h],.0019,lai,{n:6})}
  F9.boudin(suite(0,1,14).slice(0,-1).map(u=>p.clone().add(V(0,-.0055+.0075*cos(tau*u),0)).addScaledVector(n,.004+.0075*sin(tau*u))),.0021,lai,{n:6,ferme:true})
  F9.boule(c,b,b,b,(u,v)=>v>.62&&(abs(((u*2+.25)%1)-.5)<.045+.02*marche9(.62,.95,v))?[SOMBRE,.5,0]:v>.47&&v<.53?[LAITON,.95,0]:or,{n:32,m:18,e:[X1,Z1,Y1.clone()]});F9.boudin(suite(0,1,28).slice(0,-1).map(u=>c.clone().add(V(b*1.012*cos(tau*u),0,b*1.012*sin(tau*u)))),.0024,lai,{n:6,ferme:true})
  F9.boudin(suite(0,1,9).slice(0,-1).map(u=>c.clone().add(V(0,b*1.02,0)).add(V(.0062*cos(tau*u),0,.0062*sin(tau*u)))),.0022,or,{n:6,ferme:true});Q.tenir(null)}
 function cocarde(Q,M,rang){
  const K=M.cou,D=Q.drap,F9=Q.fer,[c,c2,metal]=[[0xb05f28,0x7c3d16,LAITON],[0x2f6fc8,0x1b4a94,VIF],[0xc62833,0x8c141f,hue.gold]][clamp(rang,1,3)-1],w0=M.oi?-.50:-.62,p=K.pt(w0,-.016,.0125),n=p.clone().sub(K.pt(w0,-.016,-.05)).normalize().add(V(0,.16,0)).normalize(),h=Y1.clone().addScaledVector(n,-n.y).normalize(),t0=h.clone().cross(n),k=M.oi?.98:1.02,q=(x,y,z)=>p.clone().addScaledVector(t0,x*k).addScaledVector(h,y*k).addScaledVector(n,z*k)
  Q.tenir(M.oi?'tronc':null);for(const e of [-1,1]){const pan=(v,u)=>{const y=2*v-1,w=.0105+.0050*u;return Q.dehors(q(e*(.006+.020*u)+y*w,-.020-.088*u+(u>.9?.013*(1-abs(y))*(u-.9)/.1:0),.004+.006*sin(u*7+e)+.0022*e*y+.010*u),.0045+.0040*sin(u*7+e)**2)};D.grille(suite(0,1,5),suite(0,1,14),pan,Q.tissu(e>0?c:c2,0,(v,u)=>[(2*v-1)*.013,u*.09,min(v,1-v)*.024,u*.09]));D.g++}
  Q.tenir(M.oi?'tronc':K.pt(w0,-.016,-.01));
  for(const [r0,r1,z0,N9,L] of [[.016,.047,.004,26,[blanc(c),blanc(0xf6ecd6)]],[.012,.034,.0095,20,[blanc(0xf6ecd6),blanc(c2)]]]){const m=N9*4;for(let i=0;i<m;i++){const a9=tau*i/m,b9=tau*(i+1)/m,f=j=>.0032*cos(j/m*tau*N9),coul=L[floor(i/2)%2];D.grille([0,1],[0,.35,.8,1],(s,t9)=>{const w=mix(a9,b9,s),r=mix(r0,r1,t9)-(t9>.99?.0012*cos((i+s)/m*tau*N9*2):0);return q(r*cos(w),r*sin(w),z0+f(i+s)*(.25+.75*t9)+.004*sin(PI*t9*.8))},[...coul,i/m,0,1,0,0]);if(i%2)D.g++}D.g++}
  const e9=[t0,h,n];F9.boule(q(0,0,.0105),.0178*k,.0178*k,.0075,[metal,1,0],{n:26,m:7,e:e9,v0:0,v1:.5});F9.boudin(suite(0,1,28).slice(0,-1).map(u=>q(.0178*cos(tau*u),.0178*sin(tau*u),.0112)),.0026,[metal,1.1,0],{n:6,ferme:true});const pat=q(0,0,.0172);for(const [x,y,a9,b9] of [[0,-.0030,.0056,.0046],[-.0066,.0036,.0021,.0028],[-.0023,.0070,.0021,.0028],[.0023,.0070,.0021,.0028],[.0066,.0036,.0021,.0028]])F9.boule(pat.clone().addScaledVector(t0,x*k).addScaledVector(h,y*k).addScaledVector(n,-(x*x+y*y)*9),a9*k,b9*k,.0022,[metal===LAITON?hue.gold:LAITON,.62,0],{n:10,m:4,e:e9,v0:0,v1:.5});Q.tenir(null)}
 const lobe=(L,l,x)=>L*(sin(PI*clamp(x*.94+.03))**.62)*(1-l*cos(x*tau))
 function fees(Q,M){
  const K=M.dos,A9=M.F.pattes[0].A,z=A9.z+.072,p=K.pt(0,z,.0075),k=M.F.nom==='chat'?.94:M.F.nom==='renard'?.98:1.04,D=Q.drap,F9=Q.fer,rose=0xf27fb0
  const r9=Q.sangle;D.grille(suite(0,1,60),[-1,-.5,0,.5,1],(s,v)=>K.pt(tau*s,z+v*.0095,.0050-.0016*v*v),Q.tissu(rose,0,(s,v)=>[s*.7,v*.0095,.0095*(1-abs(v)),s*.7]));D.g++;for(const e of [-1,1])D.boudin(suite(0,1,60).slice(0,-1).map(s=>K.pt(tau*s,z+e*.0095,.0036)),.0013,[...blanc(0xc84f86),0,0,1,0,0],{n:4,ferme:true})
  Q.tenir(K.pt(0,z,-.012));const haut=Y1.clone(),avant=V(0,0,-1),coeur=[];for(let i=0;i<26;i++){const u=tau*i/26,x=.0165*sin(u)**3,y=.0128*cos(u)-.0050*cos(2*u)-.0020*cos(3*u)-.0010*cos(4*u);coeur.push([x,-y])}
  const q=(x,y,h)=>V(p.x+x,p.y+h,p.z+y),O9=F9.n;F9.pt(q(0,0,.0082),[hue.gold,1.1,0]);for(const [e,h,t9] of [[.55,.0070,1.05],[.92,.0040,1],[1,-.0010,.8]])for(const [x,y] of coeur)F9.pt(q(x*e,y*e,h),[hue.gold,t9,0]);for(let i=0;i<26;i++){const j=(i+1)%26;F9.I.push(O9,O9+1+i,O9+1+j);for(let r=0;r<2;r++){const a9=O9+1+r*26;F9.I.push(a9+i,a9+26+i,a9+j,a9+j,a9+26+i,a9+26+j)}}F9.g++
  const v=Q.voile=new Couche(5);v.att=Q.fer.att;Q.gond=p.clone().add(V(0,.004,0));const tilt=.40,mont=V(0,cos(tilt),sin(tilt));Q.mont=mont
  for(const e of [-1,1])for(const [bas,L,w0,w1,l,psi,dec] of [[0,.305*k,.10,1.42,.10,.62,.000],[1,.205*k,1.30,2.46,.06,.80,.010]]){
   const lat=V(e*cos(psi),0,sin(psi)),dir=w=>mont.clone().multiplyScalar(cos(w)).addScaledVector(lat,sin(w)),nor=mont.clone().cross(lat).multiplyScalar(e).normalize(),o=Q.gond.clone().add(V(e*.0045,0,dec)),pt=(s,r)=>{const w=mix(w0,w1,s),R9=lobe(L,l,s)+L*.10;return o.clone().addScaledVector(dir(w),R9*r).addScaledVector(nor,L*(.10*r*r-.055*sin(PI*s)*r+.010*sin(s*21)*r*r))}
   v.grille(suite(0,1,26),[0,.10,.22,.36,.52,.68,.82,.92,1],pt,(s,r)=>[s,r,e,r*L/.30,bas]);v.g++
   v.boudin(suite(0,1,14).map(r=>pt(.012,r)),r=>.0030*(1-.72*r),r=>[0,2,e,r*L/.30,bas],{n:6})}
  Q.tenir(null)}
 function satin(Q,M){
  const K=M.cou,D=Q.drap,oi=M.oi,c=0xe0558f,c2=0xb8326c,k=oi?.98:1.04;if(oi)Q.tenir('tronc');D.grille(suite(0,1,64),[-1,-.5,0,.5,1],(s,v)=>K.pt(tau*s,v*.0125,.0060-.0018*v*v),Q.tissu(c,0,(s,v)=>[s*.8,v*.0125,.0125*(1-abs(v)),s*.8]));D.g++
  const p=K.pt(0,-.004,.010);Q.tenir(oi?'tronc':K.pt(0,-.004,-.01));const n=V(0,oi?-.12:-.20,-1).normalize(),t0=X1.clone(),h=n.clone().cross(t0).normalize();if(h.y<0)h.negate();const q=(x,y,z)=>p.clone().addScaledVector(t0,x*k).addScaledVector(h,y*k).addScaledVector(n,z*k)
  for(const e of [-1,1]){
   const l=.108,g=(u,v,d)=>{const y=2*v-1,w=.0135+.0315*marche9(0,.86,u),fr=.0050*cos(y*PI*2.5)*(1-u)**.7*marche9(0,.10,u),gonfle=.026*sin(PI*min(1,u*.96+.02))**.8*(1-.45*y*y);return q(e*(.007+l*u-.010*y*y*u),y*w*(1-.10*u*u)+.017*u-.004*sin(PI*u),(d>0?gonfle+fr:-gonfle*.34)+.004)};for(const d of [1,-1])D.grille(suite(0,1,16),suite(0,1,14),(u,v)=>g(u,v,d),Q.tissu(d>0?c:c2,0,(u,v)=>[u*l,(2*v-1)*.04,min(v,1-v)*.09,u*l]));D.g++
   for(const v of [0,1])D.boudin(suite(0,1,14).map(u=>g(u,v,1)),.0013,[...blanc(c2),0,0,1,0,0],{n:4});D.boudin(suite(0,1,10).map(v=>q(e*(.007+l-.010*(2*v-1)**2),(2*v-1)*.045*.90+.017,.004+.004*sin(PI*v))),.0042,[...blanc(c),0,0,1,0,0],{n:7})
   Q.tenir(oi?'tronc':null)
   ;   const pan=(u,v)=>{const y=2*v-1,w=.0125+.0085*u,L=.098;return Q.dehors(q(e*(.004+.040*u+.006*sin(u*5))+y*w,-.010-L*u+(u>.92?.014*(1-abs(y))*(u-.92)/.08:0),.010+.010*sin(u*6.5+e)+.0025*y*e),.006+.0045*sin(u*6.5+e)**2)};D.grille(suite(0,1,5),suite(0,1,14),(v,u)=>pan(u,v),Q.tissu(c,0,(v,u)=>[(2*v-1)*.018,u*.1,min(v,1-v)*.034,u*.1]));D.g++;Q.tenir(oi?'tronc':K.pt(0,-.004,-.01))}
  D.grille(suite(0,1,14),suite(0,1,8),(s,t9)=>{const w=tau*s,y=2*t9-1;return q(.0135*cos(w)*(1-.12*y*y),y*.0175,.012+.0125*sin(w)*(1-.20*y*y))},Q.tissu(c2,0,(s,t9)=>[s*.05,t9*.03,1,0]));D.g++;Q.tenir(null)}
 const desserres=new WeakSet()
 function desserrer(F){
  if(desserres.has(F))return;desserres.add(F);const M=toiser(F),{S}=M,K=M.cou,n=48,id=F.id,mb=id.medaille,parties=F.h.acc?Object.values(F.h.acc):F.parts?.collier?[F.parts.collier]:[],P=S.P,p=V(),faits=new Set();let avance=0
  for(const [debut,compte] of parties){
   const bague=new Set(),pend=new Set(),libre=new Set();for(let i=debut*3;i<(debut+compte)*3;i++){const v=S.I[i];if(faits.has(v))continue;faits.add(v);if(S.SI[v*4]===mb)pend.add(v);else{const [,h,r]=K.lieu(p.fromArray(P,v*3));(abs(h)<.030&&r<K.rayon(0,h)+.04?bague:libre).add(v)}}
   if(bague.size<20)continue;const dehors=new Float32Array(n);for(const v of bague){const [w,,r]=K.lieu(p.fromArray(P,v*3)),k=floorMod(Math.round(w/tau*n),n);for(const e of [-1,0,1])dehors[(k+e+n)%n]=max(dehors[(k+e+n)%n],r)}
   let D=Float32Array.from(dehors,(r,k)=>{const w=tau*k/n;return max(0,max(K.rayon(w,-.011),K.rayon(w,0),K.rayon(w,.011))+.0052-(r||9))});for(let q=0;q<2;q++)D=D.map((_,k)=>max(D[k],.5*D[k]+.25*(D[(k+1)%n]+D[(k+n-1)%n])))
   const pousse=(v,d)=>{const [w]=K.lieu(p.fromArray(P,v*3)),c=cos(w),s=sin(w);for(const [j,k] of [[0,'x'],[1,'y'],[2,'z']])P[v*3+j]+=(K.U[k]*c+K.W[k]*s)*d};for(const v of bague){const u=floorMod(K.lieu(p.fromArray(P,v*3))[0]/tau*n,n),i=floor(u);pousse(v,mix(D[i%n],D[(i+1)%n],u-i))}
   for(const v of libre){const [w,h,r]=K.lieu(p.fromArray(P,v*3));let d=max(0,(abs(h)<.049?K.rayon(w,h):0)+.0045-r);if(d<=0){const [w2,h2,r2]=M.buste.lieu(p);d=h2>M.buste.h0&&h2<M.buste.h1?max(0,M.buste.rayon(w2,h2)+.0045-r2):0;if(d>0){const c=cos(w2),s=sin(w2);P[v*3]+=s*d;P[v*3+2]-=c*d}}else pousse(v,d)}
   const d0=D[0]+.0015;avance=max(avance,d0);for(const v of pend)for(const [j,k] of [[0,'x'],[1,'y'],[2,'z']])P[v*3+j]+=K.U[k]*d0
   if(M.oi)for(const v of bague){S.SI[v*4]=id.tronc;S.SI[v*4+1]=S.SI[v*4+2]=S.SI[v*4+3]=0;S.SW[v*4]=255;S.SW[v*4+1]=S.SW[v*4+2]=S.SW[v*4+3]=0}}
  if(mb!==undefined&&avance){const o=F.os[mb];o.rest.addScaledVector(K.U,avance);F.inverses[mb].makeTranslation(-o.rest.x,-o.rest.y,-o.rest.z);if(M.oi)o.pere=id.tronc}}
 if(typeof recevoirBete==='function'){const avant=recevoirBete;recevoirBete=F=>{try{desserrer(F)}catch(e){console.warn('collier',F.nom,e)}avant(F)}}
 const patrons=new Map(),couper=(B,k)=>{
  let L=patrons.get(B.F);if(!L)patrons.set(B.F,L={});const c=cleDe(k,B.kind);return L[c]??=(()=>{const M=toiser(B.F),Q=new Atour(M),o={};C.accessoires[k].couper(Q,M,B.kind)
   if(Q.fer.n){const g=o.fer=mener(M,Q.fer);g.setAttribute('dye',new T.Float32BufferAttribute(Q.fer.X,3))}
   if(Q.drap.n){const g=o.drap=mener(M,Q.drap),n=Q.drap.n,X=Q.drap.X,col=new Float32Array(n*3),fil=new Float32Array(n*4),so=new Float32Array(n);for(let i=0;i<n;i++){for(let j=0;j<3;j++)col[i*3+j]=X[i*8+j];for(let j=0;j<4;j++)fil[i*4+j]=X[i*8+3+j];so[i]=X[i*8+7]}g.setAttribute('color',new T.BufferAttribute(col,3));g.setAttribute('fil',new T.BufferAttribute(fil,4));g.setAttribute('sorte',new T.BufferAttribute(so,1))}
   if(Q.voile){const g=o.voile=mener(M,Q.voile),n=Q.voile.n,X=Q.voile.X,na=new Float32Array(n*2),ai=new Float32Array(n*3);for(let i=0;i<n;i++){na[i*2]=X[i*5];na[i*2+1]=X[i*5+1];for(let j=0;j<3;j++)ai[i*3+j]=X[i*5+2+j]}g.setAttribute('nappe',new T.BufferAttribute(na,2));g.setAttribute('aile',new T.BufferAttribute(ai,3));o.gond=Q.gond;o.mont=Q.mont}return o})()}
 const cleDe=(k,kind)=>k+(C.accessoires[k]?.cle?.(kind)??''),vaut=(x,B)=>typeof x==='function'?x(B):!!x
 const nues=new WeakMap(),place=B=>{const A=C.accessoires[B.acc12.k],cou=vaut(A.cou,B),dos=vaut(A.dos,B),tete=vaut(A.tete,B);if(!cou&&!dos&&!tete)return
  if(B.F.h.v===2){const p=(B.parure10||'collier dos').split(' ').filter(k=>k&&!(cou&&(k==='collier'||k==='echarpe'))&&!(dos&&(k==='dos'||k==='selle'))&&!(tete&&k==='casque')).join(' ')||' ';if(B.parure10!==p){B.parure10=p;B.m.geometry=forme10(B.F,p,B.loin10)}return}
  if(!cou||!B.F.h.acc)return;const g=B.m.geometry;if(g.userData.nue12)return;let o=nues.get(g);if(!o){o=new T.BufferGeometry();for(const k in g.attributes)o.setAttribute(k,g.attributes[k]);o.boundingSphere=g.boundingSphere;o.userData.nue12=g;o.setIndex(new T.BufferAttribute(g.index.array.slice(0,min(...Object.values(B.F.h.acc).map(v=>v[0]))*3),1));nues.set(g,o)}B.m.geometry=o}
 const rendre=B=>{if(B.F.h.v===2){const k=B.porte10;B.porte10=null;B.parure10='';B.parer?.(k)}else if(B.m.geometry.userData.nue12)B.m.geometry=B.m.geometry.userData.nue12}
 C.vetir=(q,k)=>{
  const B=q?.bete;if(!B||!riche||!B.m?.isSkinnedMesh)return null;const A=B.acc12;if(A&&(A.k!==k||A.F!==B.F||k&&A.cle!==cleDe(k,B.kind))){for(const m of A.L)m.removeFromParent();B.acc12=null;rendre(B)}
  if(!k||!C.accessoires[k]?.couper)return B.acc12=null;if(B.acc12){place(B);return B.acc12}
  const o=couper(B,k),L=[];for(const [nom,mat] of [['fer',C.fer12],['drap',C.drap12],['voile',C.voile12]]){if(!o[nom])continue;const m=new T.SkinnedMesh(o[nom],mat());m.bind(B.m.skeleton,B.m.bindMatrix);m.frustumCulled=false;m.castShadow=nom!=='voile';m.receiveShadow=nom!=='voile';m.renderOrder=nom==='voile'?2:0;m.userData.acc12=k;B.m.add(m);L.push(m)}
  if(o.voile){const u=C.voile12().userData.u;u.uGond.value.copy(o.gond);u.uAxe.value.copy(o.mont)}
  B.acc12={k,m:L[0],L,F:B.F,cle:cleDe(k,B.kind)};place(B);return B.acc12}
 let pas9=0,battue=0;C.sonne=(q,d)=>{const B=q.bete,A=B?.acc12;if(!A)return;const v=q.pace||0
  if(A.k==='clochette'&&v>.6){pas9+=d*(1.6+.8*v);if(pas9>1){pas9=0;menestrel12.dit('grelot12',q,{g:.10+.03*Math.random(),v:1.3+.1*Math.random()})}}
  else if(voile&&A.L.length&&A.k==='ailes'){const f=clamp(max(v/3,B.joie||0));battue+=d*mix(1.9,17,f);const u=voile.userData.u.uBat.value;u.set(mix(.13,.34,f)*sin(battue)-.05,mix(.06,.20,f)*sin(battue-.9))}}
 listeners.push(name=>{if(name==='draw'&&ferraille&&ferraille.envMap!==a.cloak.envMap)ferraille.envMap=a.cloak.envMap})
 Object.assign(C.accessoires,{
  bandana:{nom:'Foulard à pois',coeur:1,cou:1,couper:foulard},
  clochette:{nom:'Clochette dorée',coeur:2,cou:1,couper:clochette},
  chapeau:{nom:'Chapeau de fête',coeur:3,tete:1,couper:chapeau},
  ailes:{nom:'Ailes de fée',nomVole:'Grand n\u0153ud de satin',coeur:4,cou:B=>B.F.nom==='hibou'||B.F.h.v===2,couper:(Q,M)=>M.oi||M.dr?satin(Q,M):fees(Q,M)},
  armure:{nom:'Barde d\u2019acier',coeur:5,dos:1,couper:barder}})
 C.atelier={cocarde,relever,carte,toiser,Couche,Atour,mener,suite,blanc,normale,FER,LAITON,VIF,SOMBRE,X1,Y1,Z1,desserrer}
}
//@@ dressage.js
'use strict'
const dressage12={tours:{},ouvert:false,b:0,extra:[],crochets:[]}
{
 const D=dressage12,X=complices12,M=mimes12,Z=menestrel12,{pic,fen,bond,ecrase,met,vers,pied,glissePied}=M.outils,riche=!R.software,dom=typeof document.createElement==='function'&&!!document.body
 const dragon=k=>typeof estDragon10==='function'&&estDragon10(k),vole=k=>flyers.includes(k),bete=()=>pals.get(a)
 const T9=D.tours={
  assis:{nom:'Assis',hibou:'En boule',trace:'bas',dit:'un trait vers le bas',coeur:0},
  patte:{nom:'La patte',trace:'cote',dit:'un trait de côté',coeur:0},
  tourne:{nom:'Tourne',trace:'rond',dit:'un rond',coeur:0},
  mort:{nom:'Fais le mort',trace:'deux',dit:'deux petits coups',coeur:1},
  anneau:{nom:'Dans l\u2019anneau',trace:'arc',dit:'un pont, d\u2019un bord à l\u2019autre',coeur:1},
  cercle:{nom:'Anneau de feu',givre:'Anneau de givre',orage:'Anneau d\u2019orage',foret:'Anneau de feuilles',cristal:'Anneau de lumière',ombre:'Anneau de nuit',corail:'Anneau d\u2019écume',trace:'long',dit:'le doigt posé, sans bouger',coeur:1,dragon:1},
  danse:{nom:'Danse',trace:'zigzag',dit:'un zigzag',coeur:2},
  epaule:{nom:'Sur l\u2019épaule',chien:'Dans mes bras',trace:'haut',dit:'un trait vers le haut',coeur:2},
  bougies:{nom:'Les bougies',trace:'trois',dit:'trois petits coups',coeur:2,dragon:1},
  looping:{nom:'Looping',trace:'ronds',dit:'deux ronds sans lever le doigt',coeur:3,dragon:1}}
 D.pour=k=>k&&k!=='seul'?Object.keys(T9).filter(n=>(!T9[n].dragon||dragon(k))&&(!T9[n].si||T9[n].si(k))):[]
 D.nomDe=(n,k)=>T9[n]?.[k]||T9[n]?.nom||''
 const essais={chien:2,renard:2,chat:4,hibou:3},combien=k=>essais[k]||3
 const rates={
  chien:[['joie','fait tout, sauf ça.',1.9],['donne','te donne la patte. Ça marche toujours, d\u2019habitude.',2.4],['penche','penche la tête. Il cherche le mot dans sa mémoire.',1.9]],
  renard:[['cabriole','a une bien meilleure idée.',1.7],['flaire','cherche d\u2019abord où est la friandise.',2.2]],
  chat:[['refuse12','n\u2019a rien entendu du tout.',3.1],['toilette','a quelque chose de plus important à faire.',2.9],['refuse12','regarde ailleurs. Mais une oreille a bougé\u2026',3.1]],
  hibou:[['tourne','se demande à qui tu parles.',3.0],['triangule','mesure la distance. Au centimètre.',2.4]],
  dragon:[['eternue','\u2026 À tes souhaits !',2.6],['fete','est bien trop content pour écouter.',2.4]]}
 const ranger=()=>{const n=+purse.friandises;purse.friandises=Number.isFinite(n)?clamp(floor(n),0,9):5};suitesBourse.push(ranger);ranger()
 const gouter=k=>k==='chien'?['Un os','os']:k==='chat'?['Un petit poisson','poisson']:k==='hibou'?['Un biscuit','biscuit']:dragon(k)?['Un charbon grillé','charbon']:['Une mûre','mure']
 let S=null
 const lieu=(f,r)=>({x:S.ax-sin(S.h)*f+cos(S.h)*r,z:S.az-cos(S.h)*f-sin(S.h)*r}),sol=(x,z)=>level(x,z)
 const enVille=(H,f,r)=>toTown(a.x-sin(H)*f+cos(H)*r,a.z-cos(H)*f-sin(H)*r),clair=(H,f,r,R0=.28)=>{const p=enVille(H,f,r);return placeLibre(p.x,p.z,R0,null,true)},vueLibre=(H,f,r,y)=>{for(let i=1;i<=6;i++){const p=enVille(H,mix(.6,f,i/6),mix(0,r,i/6));if(!clearView(p.x,p.z,a.floor+y))return false}return true}
 const vues={gisant:[.52,2.70,1.36, .62,.06,.56, -.44],comedie:[.50,3.25,1.34, .60,.06,.82, -.44],face:[.14,3.05,1.12, .60,.06,.82, -.50],pres:[.42,2.46,1.04, .50,.06,.70, -.46],anneau:[-2.62,1.98,.98, .05,.64,.92, 3.50],danse:[.56,3.40,1.12, .56,.05,.94, -1.32],epaule:[.34,2.42,1.60, .18,.08,1.30, -2.05],cercle:[.34,3.50,1.12, .78,.40,.98, -.55],bras:[1.22,2.50,1.40, .24,.17,1.10, -.46],bougies:[.86,3.20,1.06, .90,0,.80, -.42],large:[.92,4.75,1.35, .92,0,1.45, -.60],remise:[1.02,2.74,1.04, .50,.10,.88, -.40],podium:[.30,4.05,1.18, .52,.05,1.12, -.70]}
 D.vues=vues
 D.peut=()=>{const q=bete();return roam.active&&!!q&&!!X.kind()&&q.kind===X.kind()&&(!!q.bete||!riche)&&!pastime&&!sheet&&!speech&&!veiled&&!a.ride&&a.k!=='fall'&&!a.siege&&!(typeof passe!=='undefined'&&passe)&&!(typeof escorte==='object'&&escorte.acte)&&!(typeof auxGradins==='object'&&auxGradins.assis)&&!paused}
 D.ouvrir=({h=null}={})=>{
  if(S||!D.peut())return false;const q=bete(),k=q.kind;let H=0,C0=1e9
  for(let i=0;i<=24;i++){const j=(i%2?1:-1)*Math.ceil(i/2),h=yaw-PI/2+j*PI/12;let c=.12*abs(j);if(!clair(h,1.12,.15))c+=4;if(!clair(h,1.75,0))c+=.8;if(!vueLibre(h,.14,3.05,1.12))c+=2.5;if(!vueLibre(h,.75,4.4,1.35))c+=.6;for(const [f,r] of [[2.7,1.02],[1.6,1.02],[.4,1.02],[-1.1,1.02]])if(!clair(h,f,r,.24))c+=.9;if(c<C0){C0=c;H=h}}
  if(h!==null)H=h;if(a.mime12)M.oublier(a);goal=null;hush();const large=h!==null||[[2.7,1.02],[1.6,1.02],[.4,1.02],[-1.1,1.02]].every(([f,r])=>clair(H,f,r,.22)),dir=camera.getWorldDirection(V());X.arreter?.()
  S=D.S={q,kind:k,ax:a.x,az:a.z,h:H,large,etat:'attend',x:0,t:0,fait:{},tour:null,vue:'face',loin:1.12,E:camera.position.clone(),C:camera.position.clone().addScaledVector(dir,3),air:{},oisif:0,gourmand:false,mot:'',haut:q.epaule12?1:0,cadre:h!==null?1:0};if(q.epaule12){q.epaule12=0;S.etat='descend'}
  guette=0;badauds=0;rond12(false);pastime={kind:'dressage',label:'',shot:null,oeil,step:pas,key(c){if(c==='leave')D.fermer()},end(){D.fermer()}};hudKey='';D.ouvert=true;q.joy=0;q.tour9=0;M.jouer(a,'veille12');voix9(k);bati();document.body?.classList?.add('dresse12');conseil();peindre();signal('dressage',{k,ouvre:1});return true}
 const rond12=oui=>{const o=a.rond11??=a.shadow?.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=oui}
 let guette=0,badauds=0
 const ecarter=d=>{
  if((guette-=d)>0||roomNow||!folk.length)return;guette=.12;echos12.couloir(S.E,[S.q,a,S.tour==='anneau'?lieu(3.1,1.1):null],{large:.85,pres:2.4,autour:1.05,gene:D.gene})
  if(!badauds&&S.t>1.2&&!echos12.bal){badauds=1;echos12.attrouper?.({h:S.h,n:3,r:2.9,luth:false,loin:12,fait:()=>'ecoute12',places:[[1.45,0],[1.95,.25],[1.02,.45],[2.35,-.05]]})}}
 const applaudir=()=>{const B=echos12.bal;if(!B?.public)return;for(const q of B.gens)q.fait='bravo12';later(()=>{for(const q of B.gens)q.fait='ecoute12'},2300)}
 D.fermer=()=>{
  if(!S)return;S.mode?.fin?.();rond12(true);echos12.degager();if(echos12.bal?.public)echos12.finir(false)
  const {q,E}=S,B=q.bete;for(const o of Object.values(props))if(o)o.visible=false;tir.length=0;for(const o of [anneauFeu,anneauFeu?.nappe,flammes])if(o)o.visible=false
  if(B){B.temps12=undefined;B.figure12=null;B.boucle12=undefined;B.serre12=0;B.saut12=0;if(/12$/.test(B.geste||'')&&!S.perche)B.geste='';B.face=B.sage=false;Object.assign(B.veut,{assis:0,couche:0,vol:0,joie:0,dodo:0})}
  if(S.perche){q.epaule12=1;if(q.air10)Object.assign(q.air10,{mode:'epaule',reste:900,cours:0,t:0,taille:PERCHOIR10.taille})}else{q.g.scale.setScalar(1.15);if(q.air10)Object.assign(q.air10,{mode:'sol',calme:0,t:0,vx:0,vy:0,vz:0,taille:1})}
  if(B?.port12)X.enGueule(q,null);if(a.mime12)M.finir(a);yaw=atan2(E.x-a.x,E.z-a.z);reach=clamp(hypot(E.x-a.x,E.z-a.z),1.4,7);S=D.S=null;D.ouvert=false;q.still=1.3;q.pace=0;if(pastime?.kind==='dressage')pastime=null;hudKey='';fantome(null);trait([]);if(U)U.hidden=true;document.body?.classList?.remove('dresse12');savePurse();signal('dressage',{ouvre:0})}
 D.entrer=m=>{if(!S)return false;S.mode=m;S.etat='mode';S.x=0;S.fait={};S.tour=null;peindre();return true}
 D.sortir=()=>{if(!S||S.etat!=='mode')return;const m=S.mode;S.mode=null;m.fin?.();fini()}
 const EE=V(),CC=V()
 function viser(d){
  const s=camera.aspect||1.4,debout=clamp((1.05-s)/.5),plat=clamp((s-1.6)/.4),k=(1+.52*clamp((1.25-s)/.75))*(1+.12*plat),p9=S.mode?.plan?.();if(p9){CC.set(...p9.c);EE.set(...p9.e).sub(CC)}else{const w=vues[S.vue]||vues.face,g=S.vue==='cercle'?.44*debout:['face','pres','gisant','comedie'].includes(S.vue)?.20*debout:0,e=lieu(w[0]+g,w[1]),c=lieu(w[3]+g,w[4]);CC.set(c.x,a.floor+w[5]-.18*debout-.12*plat,c.z);EE.set(e.x,a.floor+w[2]-.12*plat,e.z).sub(CC).multiplyScalar(k*(S.vue==='cercle'?1+.18*debout:1))}
  const L=EE.length(),h=atan2(EE.x,EE.z),p=Math.asin(clamp(EE.y/L,-1,1)),l=portee(h,p,L,CC.x,CC.y,CC.z,10);EE.multiplyScalar(max(1.15,l)/L).add(CC);if(S.vue==='large'&&!p9)CC.y+=.9*(1-min(1,l/L));if(S.cadre){S.cadre=0;S.E.copy(EE);S.C.copy(CC)}const v=1-Math.exp(-d*(S.t<.9?4.2:3.4));S.E.lerp(EE,p9?.vifE?1-Math.exp(-d*p9.vifE):v);S.C.lerp(CC,p9?.vif?1-Math.exp(-d*p9.vif):v)}
 function oeil(){if(!S||sheet)return false;camera.position.copy(S.E);camera.lookAt(S.C);return true}
 const une=(k,x,f)=>{if(S.x>=x&&!S.fait[k]){S.fait[k]=1;f()}},pose12=(k,x,L,B,f)=>{if(S.fait[k]||S.x<x)return;if(L<.07&&abs(B?.v||0)<.10||S.x>x+1.3){S.fait[k]=1;f()}},
  vers12=(p,q)=>atan2(p.x-q.x,p.z-q.z)
 const autour=(q,p,R)=>{const ax=q.x-a.x,az=q.z-a.z,bx=p.x-a.x,bz=p.z-a.z,dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz;if(L<.02)return p;const u=clamp(-(ax*dx+az*dz)/L);if(u<.02||u>.98||hypot(ax+dx*u,az+dz*u)>=R)return p;const w=atan2(ax,az),e=angleDiff(atan2(bx,bz),w),n=w+(e<0?-1:1)*min(abs(e),.62),r=max(R*1.05,min(hypot(ax,az),R*1.3));return {x:a.x+sin(n)*r,z:a.z+cos(n)*r}}
 const aller=(q,but9,v,d,{vif=8,cap=null,tourne=10}={})=>{const p=autour(q,but9,min(dragon(q.kind)?1.0:.84,hypot(but9.x-a.x,but9.z-a.z)-.03)),fait=p!==but9,dx=p.x-q.x,dz=p.z-q.z,l9=hypot(dx,dz),L=fait?l9+hypot(but9.x-p.x,but9.z-p.z):l9,W=q.bete?.veut,air=vole(q.kind)&&(L>1.3||S.air1);q.pace=mix(q.pace||0,min(v,L*3.4+.25),min(1,d*vif));const s=min(l9,q.pace*d);if(l9>.004){q.x+=dx/l9*s;q.z+=dz/l9*s}const recule=cap!==null&&!fait&&L<.75&&abs(angleDiff(atan2(-dx,-dz),cap))>1.7
  if(L>.12&&!recule)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*tourne);else if(cap!==null)q.h+=angleDiff(cap,q.h)*min(1,d*7)
  S.air1=air&&L>.5;if(W)W.vol=S.air1?1:0;q.y=mix(q.y,sol(q.x,q.z)+(S.air1?.75:0),min(1,d*(S.air1?4:9)));return L-s}
 const tenir=(q,d,loin=S.loin,cap=.34,r=.30)=>aller(q,lieu(loin,r),3.2,d,{cap:S.h+PI+cap})
 const regard=(B,ou='lui')=>{if(B)B.vise=ou==='oeil'?oeillade9(B,camera.position.x,camera.position.y,camera.position.z):oeillade9(B,a.x,a.floor+1.42,a.z)}
 const os=(B,L,v)=>{for(const n of L){const b=B?.b?.[n];if(b)return b.getWorldPosition(v)}return null},gueule=(B,v)=>{const p=B?.nez10?B.nez10(v):os(B,['machoire','tete'],v);if(p&&B&&!B.nez10)p.set(p.x-sin(B.h)*.10*B.s,p.y-.01,p.z-cos(B.h)*.10*B.s);return p}
 const J=D.jeux={
  assis:{vue:'face',mime:'bas12',dur:3.7,mene(q,x,d,B,W){tenir(q,d);if(W)W.assis=x>.45&&!B.oiseau?1:0;une('s',.72,()=>{foley(230,90,.09,.09);poudre(q,3)});une('f',.95,()=>B?.dire(B.oiseau?'ebouriffe':'fier12',-1));regard(B,x>2?'oeil':'lui')}},
  patte:{vue:'pres',mime:'tends12',dur:5.2,mene(q,x,d,B,W){const L=tenir(q,d,.80,.16,.20);if(W)W.assis=x>.35&&!B.oiseau?1:0;pose12('p',.70,L,B,()=>B?.dire('patte12',-1));une('v',2.3,()=>voix9(q.kind));regard(B)}},
  tourne:{vue:'face',mime:'rond12',dur:3.6,mene(q,x,d,B,W){tenir(q,d);const n=q.kind==='renard'?3:2,u=clamp((x-.50)/(.82*n)),e=u<.5?2*u*u:1-2*(1-u)*(1-u);regard(B);if(W)W.assis=x>2.9&&!B.oiseau?1:0;une('w',.6,()=>foley(700,240,.5,.05));une('e',.52+.82*n,()=>{if(B)B.dire(dragon(q.kind)?'fete':B.oiseau?'sautille':q.kind==='chien'?'fretille':'penche')});return [u>0&&u<1?(B?.oiseau?.11:.045)*abs(sin(PI*u*n*2)):0,tau*n*e]}},
  mort:{vue:'comedie',mime:'meurs12',dur:8.6,mene(q,x,d,B,W){const L=tenir(q,d,1.02,.50,.26);regard(B);S.vue=x>2.7&&x<6.9?'gisant':'comedie';pose12('m',.80,L,B,()=>{B?.dire('mort12',1);tone(392,196,.7,'triangle',.05)});une('b',2.35,()=>{foley(210,70,.12,.12);poudre(q,6)});une('l',3.1,()=>M.jouer(a,'penche12'));une('r',6.95,()=>{voix9(q.kind);M.jouer(a,'joie12')});if(W&&x>7.1)W.joie=1}},
  anneau:{vue:'anneau',mime:'anneau12',dur:7.2,avant(){poserAnneau()},mene(q,x,d,B,W){
   const O=S.anneau,fly=vole(q.kind),s0=2.75,A9=fly?.80:.92,creux=dragon(q.kind)?.10:{chat:.04,renard:.10}[q.kind]||0;let h=0
   if(x<1.45){aller(q,lieu(s0,O.r),fly?3.6:4.4,d,{cap:S.h+PI});if(fly&&W&&x>.5){W.vol=1;S.air1=1;q.y=mix(q.y,sol(q.x,q.z)+.95,min(1,d*3))}regard(B);une('g',1.0,()=>{if(B&&!fly)B.dire(q.kind==='chat'?'guette':q.kind==='renard'?'guette':'jeu')});S.s=s0;return}
   if(S.s>-1.40){
    const plane=1-.36*Math.exp(-(S.s/.34)*(S.s/.34)),vole9=S.s<A9&&S.s>-A9,v=4.3*ease(clamp((x-1.45)/.34))*(S.s>=A9?1:vole9?.73*plane:clamp((S.s+1.58)/.66,.20,.73)),av=S.s;S.s-=v*d;const p=lieu(S.s,O.r);q.x=p.x;q.z=p.z;q.pace=v;q.h+=angleDiff(S.h+PI,q.h)*min(1,d*12);const u=S.s/A9,bond=!fly&&abs(u)<1.03;if(B){if(bond){B.x=null;B.arc12=clamp(u,-1,1);if(B.geste!=='saut12')B.dire('saut12',1)}else if(B.geste)B.geste=''}
    if(fly){if(W)W.vol=1;const e=Math.exp(-(S.s/.95)*(S.s/.95));q.y=mix(sol(q.x,q.z)+mix(.98,O.y-.40-creux,e),q.y,Math.exp(-d*16));if(B)B.serre12=Math.exp(-(S.s/.55)*(S.s/.55))}
    else{q.y=sol(q.x,q.z);h=abs(u)<1?(.345-creux)*(1-u*u):S.s>A9&&S.s<A9+.30?-.025*sin(PI*(S.s-A9)/.30):S.s<-A9?-.030*sin(PI*clamp((-A9-S.s)/.40)):0}
    if(av>.12&&S.s<=.12){O.coup=1;foley(1500,420,.34,.09);if(S.neuf||S.su&&rand()<.5)cheer(.5);confettis(lieu(-.1,O.r),O.y,S.neuf?26:14)}if(av>A9&&S.s<=A9&&!fly)foley(500,900,.12,.05);if(av>-A9&&S.s<=-A9&&!fly){foley(260,90,.10,.10);poudre(q,5)}regard(B,'oeil');return [h,0]}
   if(B){B.serre12=0;if(B.geste==='saut12')B.geste=''}S.loin=1.12;const L=aller(q,lieu(-1.02,.50),2.4,d,{cap:S.h-2.35,tourne:7});if(L<.1){if(W)W.assis=B?.oiseau?0:1;pose12('f',4.1,L,B,()=>B?.dire('fier12',-1))}regard(B,'oeil')}},
  danse:{vue:'danse',mime:'tape12',dur:10.2,mene(q,x,d,B,W){
   const b=D.b=max(0,(x-.5)*112/60),lat=.30*(ease((b-6.0)/1.8)-ease((b-8.1)/1.8)),va=b<8.05?1:0,L=aller(q,lieu(1.05+lat,.18),3,d,{cap:S.h-PI/2+.20}),saute=(b0,h)=>{const u=(b-b0)/.92;return u>0&&u<1?h*4*u*(1-u):0}
   regard(B,'oeil');if(B){B.temps12=b;const u=(b*1)%1,p=fen(b,5.9,6.2,9.7,10);B.figure12={croise:p*sin(PI*u),pied:va?3:2,bond:b>10.7&&b<13.1?1:0}}pose12('d',.60,L,B,()=>B?.dire('danse12'));if(x<9.9)Z.suivre('ronde',b,S.air,{luth:.9,g:.9});for(let i=0;i<5;i++)une('n'+i,1.4+i*1.7,()=>signe('note',q));for(const [i,b0] of [11.92,13.02].entries())une('p'+i,.5+b0*60/112,()=>{poudre(q,4);foley(240,90,.08,.07)})
   const w=tau*(ease((b-3.3)/2.0)-ease((b-13.6)/2.2)),h=q.h,z=B?.oiseau?0:(B?.F.pattes?.[2]?.D.z||0)*q.g.scale.x*(dragon(q.kind)?.7:1);return [saute(11,.14)+saute(12.1,.19),w,z*(sin(h)-sin(h+w)),z*(cos(h)-cos(h+w))]}},
  epaule:{vue:'epaule',mime:'epaule12',get dur(){return S?.q.kind==='chien'?6.7:5.4},mene(q,x,d,B,W){
   if(q.kind==='chien'){porter(q,x,d,B);return [0,0]}
   if(x<.92){tenir(q,d,.92,.1,.10);regard(B);if(B)B.ramasse=x>.7?1:0;const g=sol(q.x,q.z);S.saut0=[q.x,g,q.z];return}
   const u=clamp((x-.92)/(vole(q.kind)?.75:.52)),e=ease(u),v=epaule(EE,q),Y=S.saut0;const large=.24*sin(PI*u);q.x=mix(Y[0],v.x,e)-cos(a.h)*large;q.z=mix(Y[2],v.z,e)+sin(a.h)*large;q.y=mix(Y[1],v.y,1-(1-u)*(1-u));q.h+=angleDiff(cape12(q),q.h)*min(1,d*(u<1?6:9));q.pace=0;q.g.scale.setScalar(1.15*mix(1,petit(q.kind),e));if(B){B.saut12=u<1&&!vole(q.kind)?1:0;if(u>=1)B.x=null;if(W)W.vol=u<1&&vole(q.kind)?1:0}
   if(u>=1){regard(B,'oeil');S.perche=1;S.haut=1;if(W){W.couche=dragon(q.kind)?1:0}une('p',1.6,()=>{B?.dire('perche12',-1);voix9(q.kind);signe('coeur',q)})}return [u>0&&u<1?.24*sin(PI*u):0,0]}},
  cercle:{vue:'cercle',mime:'souffle12',dur:6.8,mene(q,x,d,B,W){const L=aller(q,lieu(1.34,-.10),3,d,{cap:S.h-PI/2+.24});if(W)W.assis=x>.4?1:0;pose12('c',.75,L,B,()=>{if(B){B.cercle12=()=>lancerCercle(q);B.dire('cercle12',-1)}});if(anneauFeu?.visible&&B)B.vise=oeillade9(B,anneauFeu.position.x,anneauFeu.position.y,anneauFeu.position.z);else regard(B,'oeil')}},
  bougies:{vue:'bougies',mime:'compte12',dur:9.2,avant(){poserBougies()},mene(q,x,d,B,W){
   const O=props.bougies,L=aller(q,lieu(1.86,0),3,d,{cap:S.h+PI+.22});if(W)W.assis=x>.6?1:0;const i=clamp(floor((x-1.25)/1.55),0,2),c=O&&bougie(i,CC);if(B&&c)B.vise=oeillade9(B,c.x,c.y-.02,c.z);for(let j=0;j<3;j++)une('a'+j,1.25+j*1.55,()=>{if(B){B.flamme12=()=>souffler(q,j);B.geste='';B.dire('allume12',-1)}else allumer(j)})
   une('f',6.4,()=>{B?.dire('fier12',-1);M.jouer(a,'applaudir')});if(x>6.4)regard(B,'oeil')}},
  looping:{vue:'large',mime:'boucle12',dur:7.4,mene(q,x,d,B,W){
   if(W)W.vol=x>.55&&x<6.5?1:0;const [f,r,y,phi]=voltige(x);if(phi===null&&x<.55){tenir(q,d);if(B)B.ramasse=x>.35?1:0;return}const p=lieu(f,r),h0=q.h,dx=p.x-q.x,dz=p.z-q.z;q.x=p.x;q.z=p.z;q.y=a.floor+y;q.pace=min(5,hypot(dx,dz)/max(d,.004))
   if(phi!==null){q.h+=angleDiff(S.h+PI,q.h)*min(1,d*14);if(B){B.boucle12=phi;if(B.geste!=='looping12')B.dire('looping12',-1)}une('w',S.x,()=>foley(500,1500,.9,.08))}else{if(hypot(dx,dz)>.004*60*d)q.h+=angleDiff(atan2(-dx,-dz),h0)*min(1,d*7);if(B){B.boucle12=undefined;if(B.geste==='looping12')B.geste=''}}
   if(x>5.2)q.h+=angleDiff(S.h+PI+.4,q.h)*min(1,d*4);une('b',4.1,()=>{cheer(.6);M.jouer(a,'joie12')});une('p',6.6,()=>{poudre(q,8);B?.dire('fier12',-1)});if(x>6.6){tenir(q,d);if(W)W.assis=1}regard(B,x>6.6?'oeil':'lui')}}}
 const contre=(f,r)=>({x:a.x-sin(a.h)*f+cos(a.h)*r,z:a.z-cos(a.h)*f-sin(a.h)*r}),LEVE=1.25,POSE=5.15,BRAS=D.bras={f:.560,r:.035,y:.64,cap:1.80,mains:[[.165,-.03],[.05,-.15]]}
 const leve12=x=>ease((x-LEVE)/.85)*(1-ease((x-POSE)/.80))
 const porter=(q,x,d,B)=>{
  S.vue='bras';const l=leve12(x),p=contre(mix(.74,BRAS.f,l),BRAS.r),cap=a.h-BRAS.cap;if(l<=0){aller(q,p,2.6,d,{cap,tourne:9});if(B)B.saut12=0;if(x>POSE)une('f',POSE+.86,()=>{B?.dire('fretille');foley(230,90,.09,.09);poudre(q,3)})}
  else{q.x=mix(q.x,p.x,min(1,d*14));q.z=mix(q.z,p.z,min(1,d*14));q.h+=angleDiff(cap,q.h)*min(1,d*12);q.pace=0;q.y=sol(q.x,q.z)+BRAS.y*l+.012*sin(x*2.1)*l;if(B){B.x=null;B.saut12=1}}
  une('b',LEVE-.10,()=>B?.dire('bras12',1));une('v',LEVE+.55,()=>voix9(q.kind));for(const [i,u] of [2.3,3.0,3.7,4.4].entries())une('k'+i,u,()=>signe('coeur',q,.1*(i%2?1:-1)));regard(B,x>2.2&&x<POSE?'oeil':'lui')}
 const R9=.70,VOL=[[.55,1.12,.30,0, 0,-.3,1.4],[1.55,2.75,-.35,1.0, .9,-.2,.7],[2.10,2.98,.0,1.10, -.9,.5,0],[2.70,1.66,.10,1.0, -2.95,0,0]],APRES=[[4.20,1.66,.42,1.0, -2.95,.6,0],[4.75,-.35,.95,1.25, -2.2,.5,.5],[5.55,-.55,-.65,1.15, 1.2,-1.6,-.4],[6.30,.62,-.30,.55, 1.2,.5,-.9],[6.62,1.12,.30,0, .3,.1,-.3]]
 const passer=(L,x)=>{let i=0;while(i<L.length-2&&x>L[i+1][0])i++;const A=L[i],B=L[i+1],T1=B[0]-A[0],u=clamp((x-A[0])/T1),u2=u*u,u3=u2*u;return [1,2,3].map(j=>(2*u3-3*u2+1)*A[j]+(u3-2*u2+u)*T1*A[j+3]+(3*u2-2*u3)*B[j]+(u3-u2)*T1*B[j+3])}
 const voltige=x=>{if(x<2.70)return [...passer(VOL,max(.55,x)),null];if(x<4.20){const u=(x-2.70)/1.5,w=tau*u;return [1.66-R9*sin(w),.10+.32*u,1.0+R9*(1-cos(w)),u]}return [...passer(APRES,min(6.62,x)),null]}
 D.voltige=voltige
 const petit=()=>PERCHOIR10.taille,epaule=(v,q)=>percher10(a,q,v)||v.set(a.x,a.floor+1.4,a.z),cape12=q=>a.h+perchoir10(q.kind)[3],pencher12=(q,k)=>{const P=perchoir10(q.kind);q.g.rotation.order='YXZ';q.g.rotation.x=P[4]*k;q.g.rotation.z=P[5]*k}
 D.mene=(q,d)=>{
  if(sheet?.tab==='complice'&&sheet.turn!==undefined&&roam.active){q.epaule12=0;const k=sheet.tab;sheet.tab='compagnon';try{return menerIci(q,d)}finally{sheet.tab=k}}
  if(!S)return percher(q,d);if(S.q!==q){D.fermer();return false}
  const B=q.bete,W=B?.veut;if(B){B.face=B.sage=true;B.u.uAppoint.value=vers9(B.u.uAppoint.value,appoint9()*.5,3,d);if(!B.geste&&S.etat!=='attend')B.suite=max(B.suite||0,2.5);B.ramasse=0}if(W)Object.assign(W,{assis:0,couche:0,dodo:0,vol:0,joie:0});let o=null
  if(S.etat==='mode')o=S.mode.mene(q,d,B,W);else if(S.etat==='joue')o=J[S.tour].mene(q,S.x,d,B,W);else if(S.etat==='rate')o=rater(q,d,B,W);else if(S.etat==='mange')o=manger(q,d,B,W);else if(S.etat==='aime')o=aimer(q,d,B,W);else if(S.etat==='descend')o=descendre(q,d,B,W);else if(S.haut)o=surEpaule(q,d,B,W)
  else{
   const L=tenir(q,d);if(q.kind==='chien'&&L<.05&&!B.geste&&S.etat==='attend'&&S.x>.5&&S.halete!==S.oisif){S.halete=S.oisif;if(rand()<d*1.6)B.dire('halete')}if(W)W.assis=L<.14&&!B.oiseau?1:0;regard(B,S.oisif%7.5>4.4?'oeil':'lui');if(S.etat==='fete'&&W){W.assis=0;q.joy=.6;const f=feter(q,d,sol(q.x,q.z));o=[f,q.tour9||0];if(!vole(q.kind))W.vol=0}else{q.joy=0;if(q.tour9)feter(q,d,sol(q.x,q.z))}}
  q.g.visible=true;q.g.position.set(q.x+(o?.[2]||0),q.y+(o?.[0]||0),q.z+(o?.[3]||0));q.g.rotation.set(0,q.h+(o?.[1]??0),0);q.pli12=clamp((q.pli12||0)+(S.perche?5:-6)*d);if(q.pli12>0)pencher12(q,ease(q.pli12));q.still=S.etat==='attend'?1:0;q.bond9=null;if(q.air10){q.air10.mode='sol';q.air10.calme=0;q.air10.px=a.x;q.air10.pz=a.z}if(B)B.appui=S.haut?q.y:null;return true}
 const surEpaule=(q,d,B,W)=>{const v=epaule(EE,q);q.x=v.x;q.y=v.y;q.z=v.z;q.h+=angleDiff(cape12(q),q.h)*min(1,d*8);q.pace=0;if(B){B.x=null;if(B.geste!=='perche12'&&!dragon(q.kind))B.dire('perche12',-1);else if(B.gt>60)B.gt=20;if(dragon(q.kind)){W.assis=S?.oisif%14<7?1:0;W.couche=1-W.assis}}q.g.scale.setScalar(1.15*petit(q.kind));regard(B,'oeil');if(S)S.vue='epaule';return null}
 const descendre=(q,d,B,W)=>{const u=clamp(S.x/.5),e=ease(u),v=epaule(EE,q),p=lieu(1.0,0),g=sol(p.x,p.z);S.perche=0;if(u<=.02&&B){B.geste='';B.x=null}const large=.24*sin(PI*u);q.x=mix(v.x,p.x,e)-cos(a.h)*large;q.z=mix(v.z,p.z,e)+sin(a.h)*large;q.y=mix(v.y,g,u*u);q.h+=angleDiff(S.h+PI,q.h)*min(1,d*9);q.g.scale.setScalar(1.15*mix(petit(q.kind),1,e));if(B)B.saut12=u<1&&!vole(q.kind)?1:0;if(W)W.vol=vole(q.kind)&&u<1?1:0;if(u>=1){S.haut=0;poudre(q,4);foley(260,90,.09,.08);if(B)B.saut12=0;S.etat='attend';S.vue='face';S.x=0;if(S.suite){const n=S.suite;S.suite=null;D.demander(n)}}return [.18*sin(PI*u),0]}
 const percher=(q,d)=>{
  if(!q.epaule12)return false;const B=q.bete;if(!B||a.ride||sheet&&sheet.tab!=='mimes'||pastime&&!['banc','repas'].includes(pastime.kind)||typeof escorte==='object'&&escorte.acte||a.k==='fall'){q.epaule12=0;q.g.scale.setScalar(1.15);if(B&&B.geste==='perche12')B.geste='';q.x=a.x+cos(a.h)*.8;q.z=a.z-sin(a.h)*.8;return false}
  if(dragon(q.kind)){if(q.air10?.mode!=='epaule')q.epaule12=0;return false}const v=epaule(EE,q);q.x=v.x;q.y=v.y;q.z=v.z;q.h=cape12(q);q.pace=0;Object.assign(B.veut,{assis:0,couche:0,vol:0,joie:0,dodo:0});B.x=null;if(B.geste!=='perche12')B.dire('perche12',-1);else if(B.gt>60)B.gt=20;B.vise=null;q.g.visible=true;q.g.scale.setScalar(1.15*petit(q.kind));q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);q.pli12=1;pencher12(q,1);q.still=0;return true}
 const rater=(q,d,B,W)=>{const [g,,T0]=S.rate;tenir(q,d);if(W)W.assis=B.oiseau||g==='joie'||g==='cabriole'||g==='fete'?0:1;regard(B);if(g==='joie'){if(W){W.assis=0;W.joie=1}q.joy=.8;const f=feter(q,d,sol(q.x,q.z));return [f,q.tour9||0]}une('g',.25,()=>B?.dire(g,S.sens=-(S.sens||1)));if(S.x>T0-.1)S.x=max(S.x,T0);return null}
 const fini=()=>{S.mode=null;if(autreRang)rangTours();S.etat='attend';S.x=0;S.fait={};S.vue='face';S.tour=null;S.neuf=false;S.oisif=0;for(const k of ['anneau','gouter'])if(props[k])props[k].visible=false;if(S.q.bete){S.q.bete.temps12=undefined;S.q.bete.figure12=null;S.q.bete.serre12=0}M.jouer(a,'veille12');conseil();peindre()}
 function pas(d){
  if(!S)return;const q=S.q;if(sheet||speech||a.ride||!q.g.visible&&S.t>.5||hypot(a.x-S.ax,a.z-S.az)>.9){D.fermer();return}
  S.t+=d;S.x+=d;S.oisif+=d;a.x=mix(a.x,S.ax,min(1,d*5));a.z=mix(a.z,S.az,min(1,d*5));viser(d);const w=vues[S.vue]||vues.face;a.h+=angleDiff(S.mode?.cap??S.h+w[6],a.h)*min(1,d*6);if(S.etat==='mode'){S.mode.pas(d);if(!S)return}el('#leavePlay',o=>o.hidden=true)
  if(S.etat==='attend'&&!a.mime12)M.jouer(a,S.haut?'porteur12':'veille12')
  if(S.etat==='ordre'&&S.x>=S.pre){
   if(S.su||S.compris){S.etat='joue';S.x=0;S.fait={};const j=J[S.tour];S.vue=j.vue;S.neuf=!S.su;j.avant?.();if(j.mime)M.jouer(a,j.mime);if(S.kind==='chat'&&S.neuf)mot(X.nom(S.kind)+' regarde ailleurs\u2026 et le fait.')}
   else{S.etat='rate';S.x=0;S.fait={};mot(X.nom(S.kind)+' '+S.rate[1]);peindre()}}
  else if(S.etat==='rate'&&S.x>=S.rate[2]){const n=S.tour,k=S.kind;fini();mot('Encore ! '+majuscule(T9[n].dit)+' : '+D.nomDe(n,k).toLowerCase()+'.')}
  else if(S.etat==='joue'&&S.x>=J[S.tour].dur){const n=S.tour,neuf=S.neuf;if(neuf)appris(n);else{reussi(n);if(S.perche){S.etat='attend';S.x=0;S.tour=null;M.jouer(a,'porteur12');conseil();peindre()}else fini()}}
  else if(S.etat==='fete'&&S.x>1.9)fini();else if(S.etat==='mange'&&S.x>2.1)fini();else if(S.etat==='aime'&&S.x>4.1)fini()
  choses(d);ecarter(d);for(const f of D.crochets){f(d);if(!S)return}if(S.haut&&S.etat==='attend')S.vue='epaule'
 }
 const majuscule=s=>s[0].toUpperCase()+s.slice(1),dernierGain={},refus=()=>{if(typeof sonMenu==='function')sonMenu('refus')}
 const reussi=n=>{const k=S.kind;if(t-(dernierGain[k+n]??-99)>25){dernierGain[k+n]=t;X.gagne(k,1,n)}if(['anneau','cercle','danse','bougies','looping'].includes(n))applaudir();signal('tour',{k,n})}
 const appris=n=>{const k=S.kind,m=X.de(k),visite=partie.courante==='visite';S.etat='fete';S.x=0;S.fait={};S.vue=S.perche?'epaule':'face';applaudir();if(props.anneau)props.anneau.visible=false;if(!visite&&!m.su.includes(n)){m.su.push(n);delete m.ess[n]}X.gagne(k,6,n);M.jouer(a,'joie12');cheer(.55);for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f*1.01,.22,'triangle',.05),i*105);confettis(S.q,S.q.y+.7,24);signe('coeur',S.q);mot(k==='chat'?X.nom(k)+' l\u2019a fait. C\u2019était son idée, bien sûr.':X.nom(k)+' a appris un tour : '+D.nomDe(n,k).toLowerCase()+' !');if(S.perche){S.etat='attend';S.tour=null;M.jouer(a,'porteur12')}peindre();savePurse();signal('tourAppris',{k,n})}
 D.demander=n=>{
  if(!S||!T9[n])return false;if(S.etat==='mode')D.sortir();const k=S.kind,q=S.q,B=q.bete,m=X.de(k);if(!D.pour(k).includes(n)){penser('?');return false}if(S.etat==='joue'||S.etat==='ordre'||S.etat==='mange'||S.etat==='aime'||S.etat==='descend')return false
  if(S.haut&&S.etat==='attend'){S.suite=n==='epaule'?null:n;S.etat='descend';S.x=0;M.jouer(a,'veille12');return true}
  if(T9[n].fait)return T9[n].fait();const c=T9[n].coeur;if(X.coeurs(k)<c){mot('Pour ça, il faut '+c+' c\u0153ur'+(c>1?'s':'')+'. Joue encore avec '+X.nom(k)+'.');penser('?');refus();return false}
  if(n==='anneau'&&!S.large||n==='looping'&&roomNow){mot('Il manque de la place, ici. Dehors, ce sera parfait.');penser('?');return false}
  const su=m.su.includes(n);S.tour=n;S.su=su;S.etat='ordre';S.x=0;S.fait={};S.pre=su?.12:.62;S.oisif=0;S.compris=false;q.joy=0
  if(!su){const N=combien(k),e=(m.ess[n]||0)+1+(S.gourmand?1:0);S.gourmand=false;if(partie.courante!=='visite'){m.ess[n]=min(9,e);X.gagne(k,1,'essai')}S.compris=e>=N;const L=rates[dragon(k)?'dragon':k]||rates.dragon;S.rate=L[(e-1+(k==='chat'?0:Object.keys(T9).indexOf(n)))%L.length];M.jouer(a,'ordre12');mot(D.nomDe(n,k)+' !')}else mot(D.nomDe(n,k)+' !');peindre();fantome(null);return true}
 const conseil=()=>{const k=S.kind,m=X.de(k),L=D.pour(k),n=L.find(i=>!m.su.includes(i)&&X.coeurs(k)>=T9[i].coeur&&!(i==='anneau'&&!S.large)),v=L.find(i=>!m.su.includes(i));mot(S.haut?'Bien installé. Un autre tour, et il descend.':n?majuscule(T9[n].dit)+' : '+D.nomDe(n,k).toLowerCase()+'.':v?'Encore '+(X.seuils[T9[v].coeur]-m.p)+' points de complicité pour apprendre : '+D.nomDe(v,k).toLowerCase()+'.':X.nom(k)+' sait tout faire. Demande-lui ce que tu veux !')}
 D.caresser=()=>{if(S?.etat==='mode')D.sortir();if(!S||!['attend','rate','fete'].includes(S.etat)||S.haut)return false;S.etat='aime';S.x=0;S.fait={};S.vue='pres';S.oisif=0;S.q.joy=0;M.jouer(a,'caresse12');X.caresse(S.kind);mot(({chien:'Biscuit ferme les yeux. Encore ! Encore !',chat:'Ça ronronne là-dedans. Il dira que non.',renard:'Derrière les oreilles, surtout. Voilà.',hibou:'Elle gonfle ses plumes. C\u2019est très bon signe.'})[S.kind]?.replace('Biscuit',X.nom('chien'))||X.nom(S.kind)+' chauffe comme une petite marmite.');peindre();return true}
 const aimer=(q,d,B,W)=>{const L=tenir(q,d,.80,.62,.22);if(W)W.assis=B.oiseau?0:1;pose12('g',.50,L,B,()=>{B?.dire('aime12',-1);if(q.kind==='chat')for(let i=0;i<9;i++)later(()=>foley(170,120,.18,.05),i*230);else if(q.kind!=='hibou')voix9(q.kind)});for(const [i,u] of [1.1,1.8,2.5].entries())une('c'+i,u,()=>signe('coeur',q,i%2?.12:-.08));regard(B);return null}
 D.friandise=()=>{
  if(S?.etat==='mode')D.sortir();if(!S||!['attend','rate','fete'].includes(S.etat)||S.haut)return false;if(!(purse.friandises>0)){mot('Plus de friandises ! Il y en aura d\u2019autres après une promenade ou un duel.');refus();return false}if(partie.courante!=='visite'){purse.friandises--;savePurse()}
  S.etat='mange';S.x=0;S.fait={};S.vue='face';S.oisif=0;S.q.joy=0;S.gourmand=true;M.jouer(a,'lance12');X.gagne(S.kind,1,'friandise');mot(gouter(S.kind)[0]+' ! Maintenant, '+X.nom(S.kind)+' t\u2019écoute.');peindre();return true}
 const manger=(q,d,B,W)=>{tenir(q,d);if(W)W.assis=S.x<.25||S.x>1.0?(B.oiseau?0:1):0;regard(B);une('a',.33,()=>B?.dire('attrape12',-1));const g=objet('gouter');if(!g)return null;const u=(S.x-.36)/.42;if(u<0){g.visible=false;const p=paumes27.place(a,1,VA9);S.de=[p.x,p.y,p.z]}else if(u<1){const f=gueule(B,VB9)||VB9.set(q.x,q.y+.55,q.z),D9=S.de||[a.x,a.floor+1,a.z];g.visible=true;g.position.set(mix(D9[0],f.x,u),mix(D9[1],f.y,u)+.42*4*u*(1-u)*.8,mix(D9[2],f.z,u));g.rotation.set(u*7,u*4,0)}else{g.visible=false;une('m',.80,()=>{for(let i=0;i<4;i++)later(()=>foley(dragon(q.kind)?900:1500,500,.05,.09),i*130)})}return null}
 const VA9=V(),VB9=V()
 const props={},tir=[];let anneauFeu=null
 const matiere=()=>X.outils.brille||new T.MeshBasicMaterial({vertexColors:true})
 const poser9=(k,g)=>{const m=new T.Mesh(g,matiere());m.castShadow=riche;m.visible=false;world.add(m);return props[k]=m}
 function objet(k){
  if(k!=='gouter')return props[k]||null;const c=gouter(S.kind)[1],nom='gouter-'+c;for(const n in props)if(n.startsWith('gouter-')&&n!==nom)props[n].visible=false;if(props[nom])return props.gouter=props[nom]
  const Q=new X.outils.Couture(null);if(c==='os'){Q.tour(V(-.045,0,0),V(1,0,0),[[.010,0],[.009,.045],[.010,.09]],0xf3e8cc,10);for(const x of [-.05,.05])for(const y of [-.012,.012])Q.boule(V(x,y,0),.017,.015,.014,0xf3e8cc,10)}
  else if(c==='poisson'){Q.boule(V(0,0,0),.048,.021,.012,(u,v)=>v<.5?0x5f8fb5:0xe6eef2,14);Q.nappe(1,1,(u,v)=>V(.040+.030*u,(v-.5)*(.014+.040*u),0),()=>0x4f7ea6);Q.boule(V(-.030,.006,.010),.005,.005,.004,0x1a1a22,6);Q.boule(V(-.030,.006,-.010),.005,.005,.004,0x1a1a22,6)}
  else if(c==='biscuit'){Q.tour(V(0,-.008,0),V(0,1,0),[[.0,0],[.034,0],[.038,.007],[.034,.014],[0,.015]],0xd39a52,14);for(let i=0;i<5;i++)Q.boule(V(.020*cos(i*1.26),.008,.020*sin(i*1.26)),.005,.003,.005,0x5a3018,6)}
  else if(c==='charbon'){Q.boule(V(0,0,0),.034,.028,.030,(u,v)=>sin(u*40)*sin(v*23)>.35?0xff7a22:0x2a2422,12)}
  else{for(let i=0;i<13;i++){const y=1-2*(i+.5)/13,s=sqrt(1-y*y);Q.boule(V(.018*s*cos(i*2.4),.020*y,.018*s*sin(i*2.4)),.010,.010,.010,i%3?0x4a1f52:0x6b2d74,7)}Q.nappe(4,1,(u,v)=>V((u-.5)*.03,.024+.014*v,.004*sin(u*9)),()=>0x5f9a3e)}
  poser9(nom,Q.nue());return props.gouter=props[nom]}
 function poserAnneau(){
  const q=S.q,fly=vole(q.kind),R0=fly?.64:.47,k=fly?'anneau-g':'anneau-p';if(!props[k]){
   const Q=new X.outils.Couture(null),n=64,m=8,r=.021;Q.nappe(n,m,(u,v)=>{const w=tau*u,p=tau*v;return V((R0+r*cos(p))*sin(w),(R0+r*cos(p))*cos(w),r*sin(p))},(u,v)=>{const s=(u*22+v)%1;return s<.42?[0xc9302a,1]:s<.5?[0xf2b632,1]:[0xf6ead0,1]})
   for(const s of [-1,1]){const w=s*.62,x=R0*sin(w),y=R0*cos(w);for(const e of [-1,1])Q.boule(V(x+e*.036*cos(w),y-e*.036*sin(w)*s*.2+.010,.012),.034,.021,.018,0xf2b632,10);Q.boule(V(x,y+.008,.020),.014,.014,.014,0xd9931e,8);for(const e of [-1,1])Q.nappe(3,9,(u,v)=>V(x+e*(.012+.045*v)+(u-.5)*.026,y-.02-.20*v+.012*sin(v*8+e),.014+.014*sin(v*6)),(u,v)=>v>.9?0xc9302a:0xf2b632)}
   poser9(k,Q.nue())}
  for(const n of ['anneau-p','anneau-g'])if(props[n])props[n].visible=n===k;const m=props.anneau=props[k],r9=fly?1.24:1.08,y9=(fly?.30:.33)+R0,c=lieu(.02,r9),t9=lieu(.02,r9-.64*R0);S.anneau={r:r9,R:R0,y:y9,x:c.x,z:c.z,px:t9.x,pz:t9.z,py:y9+.77*R0,coup:0,k:0};m.rotation.set(0,S.h,0);m.visible=true;m.scale.setScalar(.001)}
 const poserLe=(m,O,d)=>{
  O.k=min(1,O.k+d*2.6);O.coup=max(0,O.coup-d*.9);m.scale.setScalar(max(.001,ease(O.k)*(1+.10*sin(PI*min(1,O.k)))));const f=S.x>J.anneau.dur-1.3?ease((J.anneau.dur-S.x)/.45):1;m.position.set(O.x,a.floor+O.y+(1-ease(O.k))*.3,O.z);m.rotation.set(.16*O.coup*sin(t*13),S.h,.10*O.coup*sin(t*11+1));if(S.x>J.anneau.dur-1.5)m.scale.multiplyScalar(max(.001,f))}
 const HB=[[-.17,.585],[0,.70],[.17,.585]],bougie=(i,v)=>{const m=props.bougies;if(!m)return null;return v.set(HB[i][0],HB[i][1]+.012,0).applyAxisAngle(V(0,1,0),m.rotation.y).add(m.position)}
 function poserBougies(){
  if(!props.bougies){const Q=new X.outils.Couture(null),F9=0x3a3330,F2=0x5a5048;Q.tour(V(0,0,0),V(0,1,0),[[.150,0],[.155,.010],[.090,.026],[.030,.050],[.020,.080],[.026,.20],[.015,.235],[.017,.46],[.026,.49],[.016,.52],[.018,.60]],F9,16);for(let i=0;i<3;i++){const w=i*tau/3;Q.boule(V(.140*sin(w),.012,.140*cos(w)),.030,.016,.030,F2,8)}
   for(const s of [-1,1])Q.nappe(8,18,(u,v)=>{const w=PI*v,x=s*.17*(1-cos(w))/2*1.0,y=.44-.085*sin(w)+.075*v*v,p=tau*u;return V(x,y+.009*cos(p),.009*sin(p))},()=>F9);Q.boule(V(0,.47,0),.020,.020,.020,0xb98a3a,10)
   HB.forEach(([x,y],i)=>{const b=y-.13;Q.tour(V(x,b-.028,0),V(0,1,0),[[.008,0],[.036,.012],[.040,.020],[.034,.022],[.010,.020]],F2,14);Q.tour(V(x,b-.008,0),V(0,1,0),[[.020,0],[.0205,.10],[.0195,.122],[.017,.127],[.004,.122]],(u,v)=>v>.7&&sin(u*31)>.3?0xfff4d8:0xf4e6c0,12);for(const [w,l] of [[.6,.05],[2.9,.075],[4.7,.035]])Q.boule(V(x+.021*cos(w),b+.112-l*.5,.021*sin(w)),.006,l*.5,.006,0xf8ecc8,6);Q.tour(V(x,b+.115,0),V(0,1,0),[[.0022,0],[.0018,.016]],0x2a1d18,5)});poser9('bougies',Q.nue());props.bougies.feux=[0,0,0]}
  const m=props.bougies,p=lieu(.97,.02);m.position.set(p.x,sol(p.x,p.z)+.002,p.z);m.rotation.set(0,S.h+PI/2,0);m.visible=true;m.k=0;m.feux.fill(0);m.vus=[0,0,0];poudre({x:p.x,y:m.position.y,z:p.z},6);foley(320,120,.10,.10);if(flammes)flammes.visible=true;else allumette()}
 let flammes=null
 const allumette=()=>{if(!riche)return;const g=new T.BufferGeometry(),P=new Float32Array(36),Q=new Float32Array(48),I=[];for(let i=0;i<3;i++)I.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('coin',new T.BufferAttribute(Q,4));g.setIndex(I)
  flammes=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uTemps:airs.uTime,uC:{value:V(1,.45,.1)}},vertexShader:'attribute vec4 coin;uniform float uTemps;varying vec2 q;varying float g;void main(){g=coin.z;vec3 D=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec4 w=vec4(position,1.);w.xyz+=D*coin.x*coin.w+vec3(0.,coin.y*coin.w,0.);w.xyz+=normalize(cameraPosition-w.xyz)*.03;q=vec2(sign(coin.x),coin.y>0.?1.:-.1);gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'uniform float uTemps;uniform vec3 uC;varying vec2 q;varying float g;void main(){float T=uTemps*1.6+g*17.,y=(q.y+.1)/1.1,x=q.x+.34*y*y*(sin(T*3.1)+.6*sin(T*7.3+g*5.))*.5,h=.80+.10*sin(T*5.1)+.06*sin(T*11.7+g),v=y/h,w=.30*sqrt(max(0.,v))*pow(max(0.,1.-v),.62)*2.1,d=1.-abs(x)/max(w,.001);float a=smoothstep(0.,.45,d)*step(v,1.),c=smoothstep(.25,.9,d)*smoothstep(.95,.2,v);vec3 k=mix(uC,mix(uC,vec3(1.,.95,.78),.80),c);float o=exp(-(x*x*2.2+(y-.42)*(y-.42)*5.))*.34*smoothstep(1.,.35,abs(q.x))*smoothstep(0.,.30,y)*smoothstep(1.,.62,y);gl_FragColor=vec4(k*a*1.3+uC*o,1.);\n#include <colorspace_fragment>\n}'}));flammes.frustumCulled=false;flammes.renderOrder=5;world.add(flammes)}
 const teinte=q=>souffles10[q.kind]?.c||[1,.45,.10,0]
 const allumer=j=>{const m=props.bougies;if(!m||m.feux[j])return;m.feux[j]=.01;tone([523,659,784][j],[525,661,786][j],.5,'sine',.07);foley(1800,500,.18,.06);const v=bougie(j,VA9);if(riche)for(let i=0;i<5;i++)braises.grain(2,v.x,v.y+.03,v.z,hasard9(-.4,.4),.5+hasard9(.5),hasard9(-.4,.4),.5,.012,teinte(S.q))}
 const souffler=(q,j)=>{const p=gueule(q.bete,VA9),v=bougie(j,VB9);if(!p||!v){allumer(j);return}foley(700,1900,.22,.09);tir.push({j,t:0,a:[p.x,p.y,p.z],b:[v.x,v.y+.03,v.z],q})}
 const forgerAnneau=()=>{
  const K9=[],S9=[],I=[],pt=(a9,u,s9,g,k,l)=>{K9.push(a9,u,s9,g);S9.push(k,l);return K9.length/4-1},tresse=(n,m,f)=>{const o=K9.length/4;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)f(i/n,j/m);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const b9=o+i*(m+1)+j,c=b9+m+1;I.push(b9,b9+1,c,b9+1,c+1,c)}},h=n=>{const x=sin(n*127.1+3.7)*43758.5;return x-floor(x)}
  tresse(84,6,(u,v)=>pt(tau*u,0,tau*v,0,0,1));const N=54;for(let i=0;i<N;i++){const g=h(i+1),w=tau*(i+.35*(h(i+40)-.5))/N+PI/2,haut=.5+.5*sin(w);tresse(9,6,(u,v)=>pt(w,u,tau*v,g,1,(.26+.62*haut**1.3)*(i%3===0?1:i%3===1?.70:.46)*(.86+.28*h(i+80))))}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(K9.length/4*3),3));G.setAttribute('rac',new T.Float32BufferAttribute(K9,4));G.setAttribute('sorte',new T.Float32BufferAttribute(S9,2));G.setIndex(I)
  const U9={uT:{value:0},uR:{value:.2},uF:{value:1},uA:{value:V(1,.62,.10)},uB:{value:V(1,.24,.02)},uC:{value:V(.62,.018,.004)}},m=anneauFeu=new T.Mesh(G,new T.ShaderMaterial({side:T.DoubleSide,uniforms:U9,vertexShader:`attribute vec4 rac;attribute vec2 sorte;uniform float uT,uR,uF;varying vec3 vN,vV;varying vec3 q;
   float ventre(float u){return pow(max(0.,1.-u),.74)*(.50+.80*pow(sin(1.5708*min(1.,u/.3)),1.3)-.30*smoothstep(.3,.64,u)+.34*sin(3.1416*clamp((u-.46)/.54,0.,1.)));}
   vec3 langue(float a,float u,float g,float L){vec2 r=vec2(cos(a),sin(a));float h=.5+.5*r.y;vec2 d=normalize(r*(.34+.16*h)+vec2(.16*sin(g*40.),1.));float o=.62*sin(uT*5.3-u*4.4+g*6.28)+.38*sin(uT*8.9-u*7.3+g*14.4),e=u-.10*u*u*u;
    vec3 p=vec3(r*uR,0.);p.xy+=d*L*e+vec2(-d.y,d.x)*L*u*(.13*o+.085*sin(u*6.2+g*9.));p.z+=L*u*(.12*cos(uT*4.6-u*3.9+g*10.7)+.34*(fract(g*7.3)-.5));return p;}
   void main(){float a=rac.x,u=rac.y,s=rac.z,g=rac.w;vec3 p,n;q=vec3(u,g,sorte.x);
    if(sorte.x<.5){vec3 r=vec3(cos(a),sin(a),0.);n=r*cos(s)+vec3(0.,0.,sin(s));p=r*uR*(1.+.016*sin(a*5.+uT*6.)+.010*sin(a*9.-uT*8.))+n*(.0125+.0035*sin(a*13.-uT*7.))*min(1.,uF*1.4);}
    else{float L=sorte.y*uR*(.80+.20*sin(uT*7.3+g*50.))*uF;vec3 c=langue(a,u,g,L),t=normalize(langue(a,min(1.,u+.04),g,L)-langue(a,max(0.,u-.04),g,L)+vec3(0.,1e-5,0.)),b=normalize(cross(t,vec3(.2,0.,1.))),f=cross(b,t);n=b*cos(s)+f*sin(s);p=c+(b*cos(s)+f*sin(s)*.72)*ventre(u)*L*.150;}
    vec4 w=modelViewMatrix*vec4(p,1.);vN=normalMatrix*n;vV=-w.xyz;gl_Position=projectionMatrix*w;}`,
   fragmentShader:`uniform float uT;uniform vec3 uA,uB,uC;varying vec3 vN,vV,q;
   vec3 feu(float c){vec3 o=mix(uC*.62,uC,smoothstep(0.,.14,c));o=mix(o,uB,smoothstep(.16,.42,c));o=mix(o,uA,smoothstep(.44,.74,c));return mix(o,mix(uA,vec3(1.,.95,.80),.72)*1.25,smoothstep(.76,1.02,c));}
   void main(){float f=abs(dot(normalize(vN),normalize(vV))),o=.5+.25*(sin(q.x*9.-uT*7.3+q.y*6.28)+sin(q.x*17.-uT*11.1+q.y*17.));gl_FragColor=vec4(q.z<.5?feu(.86+.22*f):feu(1.02-.86*q.x+(f*f-.62)*.60+(o-.5)*.34),1.);
#include <colorspace_fragment>
}`}));m.visible=false;m.frustumCulled=false;m.renderOrder=5;world.add(m)
  const H9=new T.Mesh(new T.RingGeometry(.001,1,56,1),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{uR:U9.uR,uF:U9.uF,uB:U9.uB,uT:U9.uT},vertexShader:'uniform float uR;varying vec2 q;void main(){q=position.xy*(uR+.42);gl_Position=projectionMatrix*modelViewMatrix*vec4(q.x,q.y,-.03,1.);}',fragmentShader:'uniform float uR,uF,uT;uniform vec3 uB;varying vec2 q;void main(){float r=length(q),e=r-uR,g=exp(-e*e*(e>0.?46.:120.))*smoothstep(uR+.42,uR+.12,r);gl_FragColor=vec4(uB*g*.30*uF*(.92+.08*sin(uT*11.)),1.);\n#include <colorspace_fragment>\n}'}));H9.frustumCulled=false;H9.renderOrder=4;m.add(H9)
  const N9=m.nappe=new T.Mesh(new T.CircleGeometry(1,40).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.MultiplyBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uF:U9.uF,uB:U9.uB,uT:U9.uT},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uF,uT;uniform vec3 uB;varying vec2 q;void main(){float r=length(q),k=pow(max(0.,1.-r),1.35)*uF*(.94+.06*sin(uT*13.+q.x*4.));gl_FragColor=vec4(mix(vec3(1.),mix(vec3(1.),pow(max(uB,vec3(.04)),vec3(.34)),.92),k),1.);}'}));N9.renderOrder=-1;N9.visible=false;world.add(N9)}
 D.feu=()=>{if(!anneauFeu)forgerAnneau();return anneauFeu}
 let pretee=null;const eclairer12=()=>{
  const m=anneauFeu,k=m?.visible?m.material.uniforms.uF.value*min(1,m.material.uniforms.uR.value/.35):0,l=pretee||(b.root.visible&&b.accents?.lamp?.visible?b:a).accents?.lamp;if(!l)return
  if(k<.01){if(pretee){pretee=null;l.color.setHex(0xffad33);if(!(airs.uGlow.value>.001)){l.intensity=0;l.distance=3.8;l.decay=2;l.position.set(0,1,-1.03)}}return}
  if(k<.14&&l.intensity>.01&&!pretee){l.intensity*=1-k/.14;return}
  const o=m.o,c=teinte(o.q),f=1+.07*sin(o.t*23)+.05*sin(o.t*41);pretee=l;l.color.setRGB(c[0],mix(c[1],.42,.35),c[2]);l.distance=6.5;l.decay=2;l.intensity=6.5*k*f;l.position.set(m.position.x+sin(o.h)*.12,m.position.y+.06,m.position.z+cos(o.h)*.12);if(l.parent!==world){l.parent.updateWorldMatrix(true,false);l.parent.worldToLocal(l.position)}}
 if(riche)listeners.push(name=>{if(name==='view'&&(pretee||anneauFeu?.visible))eclairer12()})
 const lancerCercle=q=>{
  const p=gueule(q.bete,VA9)||VA9.set(q.x,q.y+.6,q.z),h=q.h;foley(420,1400,.7,.13);foley(180,90,.8,.10);if(!riche)return;if(!anneauFeu)forgerAnneau()
  const c=teinte(q),U9=anneauFeu.material.uniforms,vif=c[0]>=c[2];if(vif&&c[1]<.6){U9.uA.value.set(1,.62,.10);U9.uB.value.set(1,.24,.02);U9.uC.value.set(.62,.018,.004)}else{U9.uA.value.set(...c.slice(0,3).map(v=>mix(v,1,.62)));U9.uB.value.set(c[0],c[1],c[2]);U9.uC.value.set(...c.slice(0,3).map(v=>v*v*.45))}anneauFeu.visible=true;anneauFeu.o={t:0,x:p.x,y:p.y,z:p.z,h,q,g:0};anneauFeu.rotation.set(0,h,0);cheer(.4)}
 const poudre=(p,n)=>{if(riche)fumees.poussiere?.(p.x,p.y+.03,p.z,{n,v:.9,taille:.22,force:.40,haut:.4,rayon:.14})}
 const fete9=[0xd92b2b,0xffc83c,0xf6ead0,0x2f8f6a,0x2f6fd0,0xff7ab0].map(h=>{const c=new T.Color(h);return [c.r,c.g,c.b,1]})
 const confettis=(p,y,n)=>{if(!riche||typeof braises.grain!=='function')return;for(let i=0;i<n;i++){const w=i*2.4,v=.6+hasard9(1.3);braises.grain(11,p.x+.1*sin(w),y,p.z+.1*cos(w),sin(w)*v,1.1+hasard9(1.6),cos(w)*v,1.7+hasard9(.7),.020+hasard9(.012),fete9[i%6])}}
 D.confettis=confettis
 function choses(d){
  const A9=props.anneau;if(A9?.visible&&S.anneau)poserLe(A9,S.anneau,d);const m=props.bougies
  if(m?.visible){m.k=min(1,(m.k||0)+d*3);m.scale.setScalar(max(.001,ease(m.k)));for(let j=0;j<3;j++)if(m.feux[j])m.feux[j]=min(1,m.feux[j]+d*2.4);if(S.etat==='joue'&&S.tour!=='bougies')m.reste=min(m.reste??9,.01);if(!(S.etat==='joue'&&S.tour==='bougies')&&(m.reste=(m.reste??9)-d)<0){m.visible=false;m.reste=9;if(flammes)flammes.visible=false;poudre({x:m.position.x,y:m.position.y,z:m.position.z},5)}else if(S.etat==='joue'&&S.tour==='bougies')m.reste=9
   if(flammes&&m.visible){flammes.visible=true;const P=flammes.geometry.attributes.position,Q=flammes.geometry.attributes.coin,c=teinte(S.q);flammes.material.uniforms.uC.value.set(c[0],c[1]*.9,c[2]);for(let i=0;i<3;i++){const v=bougie(i,VA9),f=m.feux[i],k=f?ease(f)*(1+.5*sin(PI*min(1,f))):0;for(let j=0;j<4;j++){P.setXYZ(i*4+j,v.x,v.y,v.z);Q.setXYZW(i*4+j,[-1,1,1,-1][j]*.066,[-.018,-.018,.155,.155][j],i*.37,k)}}P.needsUpdate=Q.needsUpdate=true}}
  for(let i=tir.length-1;i>=0;i--){const o=tir[i];o.t+=d/.30;const u=min(1,o.t);if(riche)for(let j=0;j<2;j++){const w=min(1,u+j*.05);braises.grain(4,mix(o.a[0],o.b[0],w),mix(o.a[1],o.b[1],w)+.05*sin(PI*w),mix(o.a[2],o.b[2],w),(o.b[0]-o.a[0])*1.2,.15,(o.b[2]-o.a[2])*1.2,.22,.050,teinte(o.q))}if(u>=1){allumer(o.j);tir.splice(i,1)}}
  if(anneauFeu?.visible){const o=anneauFeu.o,U9=anneauFeu.material.uniforms;o.t+=d;const e=1-Math.exp(-o.t*2.3),l=.12+1.05*e;anneauFeu.position.set(o.x-sin(o.h)*l,o.y+.10*e+.10*o.t,o.z-cos(o.h)*l);anneauFeu.rotation.set(0,o.h,0);U9.uT.value=o.t;U9.uR.value=.05+.47*(1-Math.exp(-o.t*2.6));U9.uF.value=min(1,.35+o.t*2.2)*(1-ease((o.t-2.1)/.6))
   if((o.g+=d*34)>1&&o.t<2.3){o.g%=1;const w=hasard9(tau),R0=U9.uR.value,x=cos(w)*R0,y=sin(w)*R0;braises.grain(2,anneauFeu.position.x+cos(o.h)*x,anneauFeu.position.y+y,anneauFeu.position.z-sin(o.h)*x,cos(o.h)*x*.5+hasard9(.3)-.15,.55+hasard9(.75),-sin(o.h)*x*.5+hasard9(.3)-.15,.55+hasard9(.6),.010+hasard9(.008),teinte(o.q))}
   if(o.t>1.9&&!o.fin){o.fin=1;const R0=U9.uR.value,c=teinte(o.q);for(let i=0;i<22;i++){const w=i*tau/22,x=cos(w)*R0,y=sin(w)*R0;braises.grain(2,anneauFeu.position.x+cos(o.h)*x,anneauFeu.position.y+y,anneauFeu.position.z-sin(o.h)*x,cos(o.h)*x*1.3,y*1.3+.5,-sin(o.h)*x*1.3,.8+hasard9(.5),.016,c)}}if(o.t>2.75)anneauFeu.visible=false
   const N9=anneauFeu.nappe,p9=anneauFeu.position;N9.visible=anneauFeu.visible;if(N9.visible){const [gx,gz]=groundTilt(p9.x,p9.z);N9.position.set(p9.x,level(p9.x,p9.z)+.03,p9.z);N9.rotation.set(gx,0,gz);N9.scale.setScalar(.4+1.5*min(1,U9.uR.value/.45))}}
 }
 let lettres=null
 const forme=k=>{
  const P=[],I=[],K=[],ajoute=(L,c,z,e=1)=>{const o=P.length/3,q=new T.Color(c);let x=0,y=0;for(const [u,v] of L){x+=u;y+=v}x/=L.length;y/=L.length;P.push(x,y,z);K.push(q.r,q.g,q.b);for(const [u,v] of L){const l=hypot(u-x,v-y)||1;P.push(u+(u-x)/l*(e-1),v+(v-y)/l*(e-1),z);K.push(q.r,q.g,q.b)}for(let i=0;i<L.length;i++)I.push(o,o+1+i,o+1+(i+1)%L.length)},N9=0x2c1510
  const coeur=s=>Array.from({length:26},(_,i)=>{const w=tau*i/26;return [s*.60*Math.pow(sin(w),3),s*(.50*cos(w)-.19*cos(2*w)-.075*cos(3*w)-.035*cos(4*w)+.03)]}),rond=(x,y,r,e=1,w0=0,w1=tau,n=16)=>Array.from({length:n},(_,i)=>{const w=mix(w0,w1,i/n);return [x+r*cos(w),y+r*e*sin(w)]}),rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]
  if(k==='coeur'){ajoute(coeur(1),N9,0,1.12);ajoute(coeur(1),0xe8384c,.01);ajoute(rond(-.26,.20,.11,.8),0xffc2ca,.02)}
  else if(k==='note'){for(const [z,e,c] of [[0,1.11,N9],[.01,1,0xffcf4a]]){ajoute(rond(-.22,-.36,.20,.78),c,z,e);ajoute(rect(-.08,-.36,.03,.48),c,z+.001,e);ajoute([[-.08,.48],[.03,.48],[.34,.22],[.34,.02],[.03,.24]],c,z+.002,e)}}
  else{for(const [z,e,c] of [[0,1.11,N9],[.01,1,0xffe9a8]]){const A9=[];for(let i=0;i<=12;i++){const w=PI*(1.0-1.25*i/12);A9.push([.27*cos(w),.24+.27*sin(w)])}for(let i=0;i<12;i++){const p=A9[i],q=A9[i+1],l=hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/l*.085,ny=(q[0]-p[0])/l*.085;ajoute([[p[0]+nx,p[1]+ny],[q[0]+nx,q[1]+ny],[q[0]-nx,q[1]-ny],[p[0]-nx,p[1]-ny]],c,z+.0005*i,e)}ajoute(rect(-.085,-.24,.085,.06),c,z+.01,e);ajoute(rond(0,-.44,.11),c,z+.01,e)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g}
 const signe=D.signe=(k,q,dx=0)=>{if(!riche)return;lettres??={};let L=lettres[k];if(!L){const m=new T.InstancedMesh(forme(k),new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,fog:false,depthWrite:false}),6);m.frustumCulled=false;m.renderOrder=6;m.count=0;m.visible=false;world.add(m);L=lettres[k]={m,L:[]}}const v=os(q.bete,['tete'],VA9)||VA9.set(q.x,q.y+.6,q.z);L.L.push({x:v.x+dx*cos(yaw),y:v.y+.24,z:v.z-dx*sin(yaw),t:0,g:.118,s:L.L.length%2?1:-1});if(L.L.length>6)L.L.shift()}
 const penser=c=>{signe('?',S.q);S.q.bete?.dire('penche')},zo=new T.Object3D()
 const voler=d=>{if(!lettres)return;for(const k in lettres){const {m,L}=lettres[k];if(!L.length){m.visible=false;continue}for(let i=L.length-1;i>=0;i--)if((L[i].t+=d)>1.6)L.splice(i,1);m.visible=L.length>0;m.count=L.length;L.forEach((z,i)=>{const u=z.t/1.6,g=z.g*ease(min(1,u*6))*(1+.25*sin(PI*min(1,u*4)))*(1-ease((u-.72)/.28));zo.position.set(z.x+.05*sin(z.t*4)*z.s,z.y+.42*ease(u*.9),z.z);zo.quaternion.copy(camera.quaternion);zo.rotateZ(.16*sin(z.t*3.4)*z.s);zo.scale.setScalar(max(.001,g));zo.updateMatrix();m.setMatrixAt(i,zo.matrix)});if(L.length)m.instanceMatrix.needsUpdate=true}}
 {const e0=M.effets;M.effets=d=>{e0(d);voler(d)}}
 const but=V(),mainA=(o,i,x,y,z,k)=>{but.set(x,y,z);a.body.updateWorldMatrix(true,false);a.body.worldToLocal(but);const f=i?1:-1,dx=but.x-f*.435,dy=but.y-.47,dz=but.z,L=hypot(dx,dy,dz),m=min(1,.80/max(L,.01));vers(i?o.b:o.a,f*.435+dx*m,.47+dy*m,dz*m,k);o[i?'vb':'va']=k}
 const suis=(o,k,haut=0)=>{const q=bete();if(!q)return;o.ty=clamp(angleDiff(angle(a,q),a.h),-1.05,1.05)*k;const p=atan2(q.y+.42-(a.floor+1.40),max(.4,hypot(q.x-a.x,q.z-a.z)));o.tx=clamp(p*.62-o.rx*.5+haut,-.62,.34)*k},campe=(o,k,e=.27)=>{for(const i of [0,1]){const f=i?1:-1;glissePied(o,i,f*e,f*.03+(i?.05:-.03),k,0,-.14*f,.03)}},genoux=(o,k,h=0)=>{vers(o.a,-.30,-.04+h,-.44,k);vers(o.b,.30,-.04+h,-.44,k);if(k>.3){o.ca=[-1,.15,.25];o.cb=[1,.15,.25]}}
 Object.assign(M.liste,{
  veille12:{nom:'Attendre',T:0,fait(o,x){const k=ease(x/.45),r=sin(x*1.7);o.bas=(.135-.006*r)*k;o.rx=(-.23+.012*r)*k;o.pz=.05*k;genoux(o,k);campe(o,k);suis(o,k);o.tz=.09*sin(x*.6)*k},mine:()=>'sourire'},
  ordre12:{nom:'Demander',T:1.5,fait(o,x){const k=fen(x,.04,.24,1.1,1.45),j=pic(x,.34,.60)+pic(x,.62,.88);genoux(o,1);vers(o.b,.26,.50+.10*j,-.66-.03*j,k);if(k>.3)o.cb=[1,-.5,.1];o.bas=.135-.03*j;o.rx=-.20+.05*k;o.pz=.05;campe(o,1);suis(o,1,.05*k)},bruit(p,x,une){une('h',.34,()=>Z.dit('hein12',p,{g:.30,v:1.12}))},mine:()=>'sourire'},
  bas12:{nom:'Assis',T:2.4,fait(o,x){const k=fen(x,.02,.20,1.7,2.2),j=ease((x-.36)/.26);genoux(o,1);vers(o.b,.24,mix(.78,.04,j),-.64,k);if(k>.3)o.cb=[1,-.4,.2];o.bas=.10+.16*j*k;o.rx=-.14-.16*j*k;o.pz=.05;campe(o,1);suis(o,1)},mine:()=>'sourire'},
  tends12:{nom:'La patte',T:0,elan:{y:0,t:-9,v:0},fait(o,x){const k=ease(x/.5),q=bete(),B=q?.bete,bas=B?.oiseau?1:0;o.bas=(.315+.055*bas)*k;o.rx=-(.36+.16*bas)*k;o.pz=(.10-.03*bas)*k;genoux(o,k,.02);campe(o,k,.30);suis(o,k,.06);const v=x>.95&&os(B,['patteG','piedG'],VA9);if(v){const E=this.elan,d=t-E.t;if(d>0){E.v=d<.1?mix(E.v,(v.y-E.y)/d,.55):0;E.y=v.y;E.t=t}mainA(o,0,v.x,v.y-.035+clamp(E.v,-2,2)*.060,v.z,ease((x-.7)/.4))}else{const s=q?q.h:a.h+PI;mainA(o,0,(q?q.x:a.x)-sin(s)*.30,a.floor+.34,(q?q.z:a.z)-cos(s)*.30,ease((x-.2)/.4))}o.ca=[-1,-.3,.2];const w=B?.geste==='patte12'?B.secoue12||0:0;o.rz-=.075*w;o.ry+=.05*w;o.py+=.012*w;o.tx+=.13*w;o.tz+=.05*w},mine:()=>'rire'},
  rond12:{nom:'Tourne',T:2.5,fait(o,x){const k=fen(x,.05,.25,1.9,2.4),w=tau*1.25*(x-.2);genoux(o,1);vers(o.b,.26+.15*cos(w),.40,-.66+.15*sin(w),k);if(k>.3)o.cb=[1,-.2,.2];o.bas=.13+.02*sin(w);o.rx=-.20;o.pz=.05;o.px=.03*cos(w)*k;campe(o,1);suis(o,.8)},mine:()=>'rire'},
  meurs12:{nom:'Faire le mort',T:2.9,fait(o,x){const k=fen(x,.04,.34,1.7,2.3),v=sin(x*5.2)*pic(x,.3,1.8);vers(o.b,.12,.90,-.50,k);if(k>.3)o.cb=[1,.1,.1];vers(o.a,-.80,.30+.10*v,.05,k);o.rx=.20*k;o.rz=.12*v;o.px=.08*v;o.tx=.20*k;o.tz=.16*v+.10*k;o.bas=.05*k+.06*pic(x,1.5,2.4);campe(o,1)},bruit(p,x,une){une('h',.3,()=>Z.dit('hein12',p,{g:.42,v:.80}))},mine:()=>'aie'},
  penche12:{nom:'Regarder de près',T:3.7,fait(o,x){const k=fen(x,.05,.6,3.0,3.6),p=pic(x,1.5,1.9)+pic(x,2.0,2.4);genoux(o,1,.02);o.bas=.16+.12*k;o.rx=-.22-.28*k;o.pz=.05+.08*k;campe(o,1);suis(o,1,.04);o.tz=.20*sin(x*1.6)*k;const q=bete();if(q)mainA(o,0,q.x,q.y+.40+.05*p,q.z,ease((x-1.2)/.3)*(1-ease((x-2.6)/.4)));o.ca=[-1,-.3,.1]},mine:()=>'surpris'},
  joie12:{nom:'Bravo',T:1.8,fait(o,x){const k=fen(x,.10,.30,1.30,1.72),e=bond(x,.24,.40,.17)+bond(x,.72,.36,.11);o.haut=e;o.bas=.10*pic(x,0,.26)+.12*ecrase(x,.64)+.08*ecrase(x,1.08);vers(o.a,-.79,1.01,-.17,k);vers(o.b,.79,1.01,-.17,k);o.ca=[-1,-.7,.1];o.cb=[1,-.7,.1];o.rx=.10*k;o.tx=.10*k;for(const i of [0,1])pied(o,i,(i?1:-1)*.26,.6*e,(i?1:-1)*.04,-1.6*e);o.vif=1.7},bruit(p,x,une){une('c',.26,()=>Z.dit('cri12',p,{g:.34,v:1.18}));une('p',.64,()=>Z.dit('pietine12',p,{g:.26}))},mine:()=>'rire'},
  anneau12:{nom:'Tenir l\u2019anneau',T:0,fait(o,x){const O=S?.anneau,k=ease(x/.55),c=O?.coup||0;o.bas=.06*k;o.rx=-.05*k;o.rz=.05*k;if(O)mainA(o,0,O.px,a.floor+O.py+.012*c*sin(t*13),O.pz,k);if(k>.3)o.ca=[-1,-.5,.1];const v=S&&S.s<.2?ease((.2-S.s)/.5):0;vers(o.b,.40,-.02,-.20,k);vers(o.b,.62,1.02,-.22,v*(1-ease((x-4.7)/.5)));if(v>.3)o.cb=[1,-.3,.1];o.px=.03*c*sin(t*12);campe(o,k,.28);suis(o,k,.10)},mine:()=>S&&S.s<.2?'rire':'calme'},
  tape12:{nom:'Marquer la mesure',T:0,fait(o,x){const b=D.b,k=ease(x/.4),f=.5+.5*cos(tau*b),s=sin(PI*b),l=abs(s);vers(o.a,-(.10+.16*(1-f)),.52,-.62,k);vers(o.b,.10+.16*(1-f),.52,-.62,k);o.ca=[-1,-.4,.1];o.cb=[1,-.4,.1];o.bas=.03+.07*(1-l);o.px=.10*s*k;o.rz=-.10*s*k;o.tz=.13*s*k;o.rx=-.04-.03*f;o.ry=.08*s;suis(o,.7,.05);o.tz=.12*s;for(const i of [0,1]){const g=i?1:-1,u=max(0,-g*s);pied(o,i,g*.25,.13*u,g*.03,-.5*u,-.10*g)}o.vif=1.8},bruit(p,x,une){const n=floor(D.b);if(n>0&&n<40)une('t'+n,x,()=>Z.dit('gant12',p,{g:.26,v:.96+.05*(n%2)}))},mine:()=>'rire'},
  epaule12:{nom:'Monte',T:0,fait(o,x){const k=fen(x,.04,.24,.88,1.12),p=pic(x,.24,.46)+pic(x,.46,.68),r=ecrase(x,1.44,.16),la=ease((x-1.1)/.4);vers(o.b,-.24,.62-.08*p,-.24,k);if(k>.3)o.cb=[1,-.2,-.2];o.bas=.10*k+.12*r;o.rz=.09*k+.05*la;o.rx=-.05*k;o.tz=-.10*la;o.ty=.42*la*(1-ease((x-3.4)/.5));o.tx=.05*la;vers(o.b,-.16,.56,-.40,la*(1-ease((x-3.6)/.5)));if(la>.3)o.cb=[1,-.4,0];campe(o,1)},bruit(p,x,une){une('t',.42,()=>Z.dit('gant12',p,{g:.26,v:1.05}));une('u',.64,()=>Z.dit('gant12',p,{g:.26,v:1.1}));une('r',1.46,()=>Z.dit('bord12',p,{g:.2}))},mine:x=>x>1.4?'rire':'sourire'},
  porteur12:{nom:'Porter',T:0,fait(o,x){const k=ease(x/.5),r=sin(x*1.6),c=x%7,v=fen(c,1.2,1.6,3.4,3.9);o.bas=(.02-.008*r)*k;o.rx=(.03+.012*r)*k;vers(o.a,-.50,.02,-.12,k);vers(o.b,.48,.05,-.12,k);if(k>.3)o.cb=[1,.05,.42];o.ty=.50*v*k;o.tx=.06*v*k;o.tz=-.06*k+.10*v;o.rz=.04*k;campe(o,k,.25)},mine:()=>'sourire'},
  souffle12:{nom:'Souffler',T:5.6,fait(o,x){const k=fen(x,.05,.30,1.55,1.9),i=fen(x,.15,.62,.80,.95),s=fen(x,.90,1.05,1.40,1.6),w=ease((x-2.2)/.4)*(1-ease((x-5)/.5));vers(o.a,-.20,.80,-.56,k);vers(o.b,.20,.80,-.56,k);if(k>.3){o.ca=[-1,-.4,.1];o.cb=[1,-.4,.1]}o.rx=.14*i-.20*s;o.tx=.12*i-.06*s+.10*w;o.py=.04*i;o.pz=-.05*s;o.bas=.04+.05*s;vers(o.a,-.60,.62,-.42,w);vers(o.b,.60,.62,-.42,w);if(w>.3){o.ca=[-.6,-1,.2];o.cb=[.6,-1,.2]}campe(o,1);const F9=anneauFeu?.visible?anneauFeu.position:null;o.ty=F9?clamp(angleDiff(angle(a,F9),a.h),-1,1)*w:0},bruit(p,x,une){une('s',.95,()=>foley(1500,2600,.35,.05))},mine:x=>x>2?'surpris':'sourire'},
  compte12:{nom:'Montrer les bougies',T:0,fait(o,x){const i=clamp(floor((x-1.0)/1.55),0,2),u=(x-1.0)-i*1.55,k=ease((x-.5)/.3)*(1-ease((x-5.7)/.4)),v=bougie(i,VB9),j=pic(u,.05,.35);genoux(o,1);o.bas=.27;o.rx=-.28;o.pz=.07;campe(o,1,.29);if(v){mainA(o,1,v.x-(v.x-a.x)*.34,v.y+.05-.05*j,v.z-(v.z-a.z)*.34,k);o.ty=clamp(angleDiff(angle(a,v),a.h),-.8,.8);o.tx=-.10}o.cb=[1,-.3,.2]},mine:x=>x>2.4?'rire':'surpris'},
  boucle12:{nom:'Un looping',T:3.6,fait(o,x){const k=fen(x,.04,.26,2.9,3.4),w=tau*clamp((x-.3)/.9)*2-PI/2;vers(o.b,.42+.22*cos(w),.86+.32*sin(w),-.30,k);o.cb=[1,-.4,.1];o.px=.05*cos(w)*k;o.rx=.10*k;campe(o,1);const q=bete();if(q){o.ty=clamp(angleDiff(angle(a,q),a.h),-1,1)*.9;o.tx=clamp(atan2(q.y+.3-(a.floor+1.4),max(.5,hypot(q.x-a.x,q.z-a.z)))*.6,-.4,.45)}},mine:()=>'rire'},
  caresse12:{nom:'Caresser',T:4.2,fait(o,x){const k=ease(x/.5)*(1-ease((x-3.7)/.45)),q=bete(),i9=!S&&q&&(q.x-a.x)*cos(a.h)-(q.z-a.z)*sin(a.h)>.12?1:0,v=os(q?.bete,['tete'],VA9),c=.5-.5*cos((x-.6)*3.9);o.bas=.325*k;o.rx=-.40*k;o.pz=.11*k;genoux(o,1,.02*k);campe(o,1,.30);suis(o,1,.08);o.tz=.16*k+.05*sin(x*2)*k;if(v){const h=q.h,l=.075+.15*c;mainA(o,i9,v.x+sin(h)*l,v.y+.180-.05*c*c,v.z+cos(h)*l,ease((x-.35)/.45)*(1-ease((x-3.6)/.4)))}if(k>.3)o[i9?'cb':'ca']=[i9?1:-1,-.2,.1]},mine:()=>'sourire'},
  epingle12:{nom:'Épingler',T:2.7,fait(o,x){const k=ease(x/.5)*(1-ease((x-2.2)/.45)),q=bete(),v=os(q?.bete,['cou','tete'],VA9),j=pic(x,1.05,1.5),l=ease((x-1.5)/.3)*k;o.bas=.32*k;o.rx=-.36*k+.10*l;o.pz=.10*k;genoux(o,1,.02*k);campe(o,1,.30);suis(o,1,.05);o.tz=.16*l;o.tx+=.10*l;if(v){const h=q.h,m=ease((x-.35)/.45)*(1-ease((x-1.95)/.4));for(const i of [0,1]){const s=i?1:-1;mainA(o,i,v.x-sin(h)*(.19+.05*j)+cos(h)*s*.075,v.y-.03-.02*j,v.z-cos(h)*(.19+.05*j)-sin(h)*s*.075,m)}}o.ca=[-1,-.5,.1];o.cb=[1,-.5,.1]},mine:x=>x>1.5?'rire':'sourire'},
  lance12:{nom:'Lancer',T:1.3,fait(o,x){const k=fen(x,0,.10,.95,1.25),a9=fen(x,0,.18,.20,.34),j=ease((x-.22)/.16);genoux(o,1);vers(o.b,.52,-.12,.26,k*(1-j));vers(o.b,.30,.46,-.74,k*j);o.ry=-.16*a9+.18*j*k;o.bas=.13+.04*a9;o.rx=-.20;o.pz=.05;campe(o,1);suis(o,1)},bruit(p,x,une){une('l',.30,()=>foley(900,300,.10,.06))},mine:()=>'sourire'}})
 for(const k of ['meurs12','souffle12'])M.liste[k].touche=1
 {const F0=M.liste.epaule12.fait;M.liste.epaule12.fait=(o,x,X9)=>{if(bete()?.kind!=='chien'){F0(o,x,X9);return}
  const l=leve12(x),p=ease((x-.55)/.5)*(1-ease((x-6.05)/.4)),s=sin(x*2.1)*l,t9=ease((x-.80)/.35)*(1-ease((x-6.0)/.25)),q=bete(),v=os(q?.bete,['tronc'],VA9),w=os(q?.bete,['bassin'],VB9);o.bas=(.34*(1-l)+.03)*p+.03*pic(x,LEVE+.7,LEVE+1.1);o.rx=(-.30*(1-l)+.09*l)*p+.012*s;o.pz=(.10*(1-l)-.035*l)*p;o.rz=.035*s;o.px=.03*s;genoux(o,ease(x/.4)*(1-t9));campe(o,1,.29)
  if(v&&w&&t9>.01){const c=cos(q.h),n=sin(q.h);const [[d1,h1],[d0,h0]]=D.bras.mains;mainA(o,1,v.x-c*d1-n*.04,v.y+h1+.015*s,v.z+n*d1-c*.04,t9);mainA(o,0,w.x-c*d0+n*.02,w.y+h0,w.z+n*d0+c*.02,t9)}
  o.ca=[-1,-.35,.05];o.cb=[1,-.35,.05];suis(o,1-l,.05);o.ty+=-.20*l+.05*s;o.tz=-.13*l+.03*s;o.tx+=.05*l};M.liste.epaule12.mine=x=>bete()?.kind==='chien'?x>1.4&&x<5.4?'rire':'sourire':x>1.4?'rire':'sourire'}
 D.lire=L=>{
  if(L.length<2)return 'touche';let long=0,tour=0,rev=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,pa=null;const G=[L[0]];for(const p of L){x0=min(x0,p[0]);x1=max(x1,p[0]);y0=min(y0,p[1]);y1=max(y1,p[1])}const w=x1-x0,h=y1-y0,D9=hypot(w,h);if(D9<16)return 'touche';if(D9<38)return null
  const lisse=L.map((p,i)=>i&&i<L.length-1?[(L[i-1][0]+2*p[0]+L[i+1][0])/4,(L[i-1][1]+2*p[1]+L[i+1][1])/4]:p);for(const p of lisse){const q=G[G.length-1];if(hypot(p[0]-q[0],p[1]-q[1])>max(6,D9*.055))G.push(p)}
  for(let i=1;i<G.length;i++){const dx=G[i][0]-G[i-1][0],dy=G[i][1]-G[i-1][1],k=atan2(dy,dx);long+=hypot(dx,dy);if(pa!==null){const e=angleDiff(k,pa);if(abs(e)<1.9)tour+=e}pa=k}
  for(const [j,E9] of [[0,w],[1,h]]){let sens=0,ax=L[0][j],n=0;for(const p of G){const e=p[j]-ax;if(sens===0){if(abs(e)>E9*.18){sens=Math.sign(e);ax=p[j]}}else if(e*sens>0)ax=p[j];else if(abs(e)>E9*.30){sens=-sens;n++;ax=p[j]}}if(E9>max(30,D9*.22))rev=max(rev,n)}
  const A=L[0],B=L[L.length-1],dx=B[0]-A[0],dy=B[1]-A[1],net=hypot(dx,dy);if(abs(tour)>9.6&&min(w,h)>D9*.24)return 'ronds';if(abs(tour)>4.3&&min(w,h)>D9*.24)return 'rond';if(rev>=2&&abs(tour)<4.6)return 'zigzag'
  if(w>50&&abs(dy)<w*.45&&net>w*.55){const base=G.map(p=>p[1]-(A[1]+dy*(p[0]-A[0])/(dx||1))),c=min(...base);if(-c>w*.20&&-c>max(...base)*1.8)return 'arc'}
  if(net<long*.62)return null;return abs(dy)>abs(dx)*1.25?(dy>0?'bas':'haut'):abs(dx)>abs(dy)*1.1?'cote':null}
 const parTrace=c=>S&&D.pour(S.kind).find(n=>T9[n].trace===c)||null
 D.tracer=c=>{if(!S||!c)return false;const n=parTrace(c);if(!n){if(c==='touche')S.q.bete?.dire(dragon(S.kind)?'penche':'penche');else{mot(X.nom(S.kind)+' ne connaît pas ce geste-là.');penser('?')}return false}return D.demander(n)}
 const bout=V();function surBete(x,y){const q=S?.q;if(!q)return false;bout.set(q.g.position.x,q.g.position.y+.42*q.g.scale.x,q.g.position.z);const L=bout.distanceTo(camera.position);bout.project(camera);const X9=(bout.x*.5+.5)*innerWidth,Y9=(.5-bout.y*.5)*innerHeight,r=.50*q.g.scale.x*innerHeight/(L*.911);return bout.z<1&&hypot((x-X9)*.95,y-Y9)<max(46,r)}
 let doigt=null,L9=[],frotte=0,coups=0,quand=-9,tenu=0,surElle=false
 const poseDoigt=(id,x,y)=>{doigt=id;L9=[[x,y,t]];surElle=surBete(x,y);frotte=0;tenu=t;trait(L9)}
 const bougeDoigt=(x,y)=>{const p=L9[L9.length-1],l=hypot(x-p[0],y-p[1]);if(l<2)return;L9.push([x,y,t]);if(L9.length>240)L9.shift();if(surElle&&S.etat!=='mode'&&surBete(x,y)){frotte+=l;if(frotte>max(150,innerHeight*.26)&&D.caresser()){frotte=-1e6;L9=[];trait([])}}else surElle=surElle&&frotte>30;trait(L9)}
 const leveDoigt=()=>{if(S?.etat==='mode'){const L=L9;doigt=null;trait([],1);L9=[];coups=0;tenu=0;S.mode.trait?.(L);return}const c=L9.length?D.lire(L9):null;doigt=null;trait([],1);if(frotte<-1e5||tenu<0){tenu=0;return}if(c==='touche'){if(t-quand>.55)coups=0;coups++;quand=t;return}coups=0;if(surElle&&frotte>60){D.caresser();return}if(c)D.tracer(c);else if(L9.length>3){penser('?')}}
 const guetter=()=>{if(!S||S.etat==='mode')return;if(doigt!==null&&tenu>0&&L9.length&&t-tenu>.80){const A=L9[0],loin=L9.reduce((m,p)=>max(m,hypot(p[0]-A[0],p[1]-A[1])),0);if(loin<18){tenu=-1;L9=[];trait([]);if(dragon(S.kind))D.tracer('long')}}
  if(coups&&doigt===null&&t-quand>.38){const n=coups;coups=0;if(n>=3&&parTrace('trois'))D.tracer('trois');else if(n>=2)D.tracer('deux');else if(surElle)D.caresser();else D.tracer('touche')}}
 {const p0=pas;pas=function(d){p0(d);guetter()}}
 const dessin={bas:'M24 8V35',cote:'M8 24H36',haut:'M24 40V13',rond:'M35 14A15 15 0 1 0 38.500 26',deux:'',trois:'',jet:'M8 38C12 18 25 10 38 12',arc:'M8 35C10 7 36 7 39 32',zigzag:'M6 15L15 34 24 15 33 34 42 15',long:'',ronds:'M38 14A17 17 0 1 0 40.500 26M31 18A8.500 8.500 0 1 0 32.500 26'},pointes={jet:'M30.500 4.500l8.500 7.500-8 8.500',bas:'M15 27l9 11 9-11',cote:'M29 15l11 9-11 9',haut:'M15 21l9-11 9 11',rond:'M26 13.500l10 1.500 1.500-10.500',arc:'M31 25l8.500 9 5-11',ronds:'M29 13l10 2 1-10.500',zigzag:'',deux:'',trois:'',long:''}
 const signeDe=n=>{const c=T9[n].trace,pts=c==='deux'?[17,31]:c==='trois'?[10.500,24,37.500]:c==='long'?[24]:[];return `<svg viewBox="0 0 48 48" aria-hidden="true">${pts.map(x=>`<circle class="plein12k" cx="${x}" cy="24" r="4.800"/>`).join('')}${c==='long'?'<circle cx="24" cy="24" r="13"/>':''}${dessin[c]?`<path d="${dessin[c]}${pointes[c]}"/>`:''}</svg>`}
 let U=null,TR=null,FA=null,motT=''
 function bati(){
  if(!dom)return;if(!U){
   U=make('div','');U.id='dresse12';const h=make('div','tete12k'),n=make('b',''),c=make('span','coeurs12k'),m=make('p','mot12');for(let i=0;i<5;i++)c.append(make('i',''));h.append(n,c,m);const T1=make('div','tours12'),K=make('div','aides12');U.append(h,T1,K);Object.assign(U,{n,c,m,T1,K});U.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.stopPropagation()});document.body.append(U)
   const bouton=(cle,ico,nom,f)=>{const b=make('button','aide12');b.type='button';b.dataset.k=cle;let i;if(ico==='croix'){b.classList.add('fin12');i=make('i','rond12');i.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 14L34 34M34 14L14 34"/></svg>'}else i=make('i','ico12 i-'+ico);const s=make('span','',nom);b.append(i,s);b.onclick=f;K.append(b);return b}
   U.car=bouton('caresse','patte','Caresse',()=>D.caresser());U.fri=bouton('friandise','friandise','Friandise',()=>D.friandise());U.com=make('em','');U.fri.append(U.com);for(const o of D.extra)U['x-'+o.cle]=bouton(o.cle,o.ico,o.nom,o.fait);U.car9=bouton('carnet','coeur','Carnet',()=>D.carnet());U.fin=bouton('fin','croix','Terminer',()=>D.fermer());U.fin.classList.add('fermer')
   const NS='http://www.w3.org/2000/svg';TR=document.createElementNS(NS,'svg');TR.id='trait12';TR.setAttribute('aria-hidden','true');for(const k of ['ombre12','or12b']){const p=document.createElementNS(NS,'path');p.setAttribute('class',k);TR.append(p)}FA=make('div','');FA.id='fantome12';FA.hidden=true;document.body.append(TR,FA)}
  U.hidden=false;rangTours()}
 let autreRang=false
 const rangTours=D.rangTours=()=>{autreRang=false;if(!U||!S)return;const k=S.kind;U.T1.replaceChildren(...D.pour(k).map((n,i)=>{const b=make('button','tour12');b.type='button';b.dataset.t=n;const d=make('span','rond12');d.innerHTML=signeDe(n);const s=make('small','',D.nomDe(n,k)),p=make('span','points12k');b.append(d,p,s);b.onclick=()=>{if(!X.de(k).su.includes(n)&&X.coeurs(k)>=T9[n].coeur)fantome(n);D.demander(n)};return b}))}
 D.rang=L=>{autreRang=true;if(!U||!S)return;U.T1.replaceChildren(...L.map(o=>{const b=make('button','tour12 jouet12'+(o.on?' su12':''));b.type='button';const r=make('span','rond12');if(o.trait)r.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+o.trait+'</svg>';else r.append(make('i','ico12 i-'+o.ico));b.append(r,make('span','points12k'),make('small','',o.nom));b.onclick=o.fait;return b}))}
 function peindre(){
  if(!U||!S)return;const k=S.kind,m=X.de(k),c=X.coeurs(k),f=X.part(k);U.n.textContent=X.nom(k);[...U.c.children].forEach((o,i)=>{o.style.setProperty('--p',(i<c?100:i===c?f*100:0).toFixed(0)+'%')});U.c.setAttribute('aria-label',c+' c\u0153urs sur 5');U.com.textContent=purse.friandises;U.fri.classList.toggle('vide12k',!(purse.friandises>0));const occupe=!['attend','rate','fete','mode'].includes(S.etat);U.classList.toggle('occupe12',occupe)
  if(S.etat==='mode')return;for(const b of U.T1.children){const n=b.dataset.t;if(!n)continue;const su=m.su.includes(n),clos=c<T9[n].coeur,N=combien(k);b.classList.toggle('su12',su);b.classList.toggle('clos12',clos);b.classList.toggle('la12',S.tour===n&&occupe);const p=b.children[1];p.textContent=clos?'\u2665 '+T9[n].coeur:su?'':'';if(!clos&&!su){p.replaceChildren(...Array.from({length:N},(_,i)=>{const o=make('i','');if(i<(m.ess[n]||0))o.className='fait12k';return o}))}b.setAttribute('aria-label',D.nomDe(n,k)+(su?' : il sait le faire':clos?' : à partir de '+T9[n].coeur+' c\u0153urs':' : '+T9[n].dit))}}
 function mot(s){if(S)S.mot=s;if(U&&motT!==s){motT=s;U.m.textContent=s;U.m.classList.remove('neuf12k');void U.m.offsetWidth;U.m.classList.add('neuf12k')}}
 D.mot=mot
 D.annonce=(n,texte)=>{if(!U||!S)return false;if(typeof concours12==='object'&&concours12.en){concours12.apres=texte;return true}
  const o=make('div','annonce12');const c=make('span','coeurs12k grand12k');for(let i=0;i<5;i++){const h=make('i','');h.style.setProperty('--p',(i<n?100:0)+'%');if(i===n-1)h.className='neuf12c';c.append(h)}o.append(c,make('b','',texte));U.append(o);setTimeout(()=>o.remove(),3600);return true}
 function trait(L,part=0){if(!TR)return;if(L.length>1){let s='M'+L[0][0].toFixed(0)+' '+L[0][1].toFixed(0);for(let i=1;i<L.length;i++)s+='L'+L[i][0].toFixed(0)+' '+L[i][1].toFixed(0);for(const p of TR.children)p.setAttribute('d',s);TR.classList.remove('part12b');TR.classList.add('la12')}else if(part)TR.classList.add('part12b');else{TR.classList.remove('la12')}}
 let fantomeT=0;function fantome(n){if(!FA)return;clearTimeout?.(fantomeT);if(!n){FA.hidden=true;return}FA.innerHTML=signeDe(n);FA.hidden=false;FA.classList.remove('vu12');void FA.offsetWidth;FA.classList.add('vu12');fantomeT=setTimeout(()=>{if(FA)FA.hidden=true},1500)}
 if(dom&&typeof document.addEventListener==='function'){
  const mien=e=>S&&e.target===R.domElement
  document.addEventListener('pointerdown',e=>{if(!mien(e)||e.button>0)return;e.preventDefault();e.stopImmediatePropagation();enableAudio();if(doigt!==null)return;poseDoigt(e.pointerId,e.clientX,e.clientY)},{capture:true})
  document.addEventListener('pointermove',e=>{if(!S||e.pointerId!==doigt)return;e.stopImmediatePropagation();for(const p of e.getCoalescedEvents?.()||[e])bougeDoigt(p.clientX,p.clientY)},{capture:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(e.pointerId!==doigt)return;if(S)e.stopImmediatePropagation();if(!S||n==='pointercancel'){doigt=null;L9=[];trait([]);return}leveDoigt()},{capture:true})
  document.addEventListener('keydown',e=>{
   if($('#menu').open||paused||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;const k=e.code
   if(!S){if(k==='KeyN'&&!e.repeat&&D.peut()){e.preventDefault();e.stopImmediatePropagation();D.ouvrir()}return}
   const n=/^(Digit|Numpad)(\d)$/.exec(k);if(k==='KeyN'||k==='Escape')D.fermer();else if(n){const L=D.pour(S.kind),i=(+n[2]+9)%10;if(L[i])D.demander(L[i])}else if(k==='KeyC')D.caresser();else if(k==='KeyF')D.friandise();else{const o=D.extra.find(o=>o.touche===k);if(!o)return;o.fait()}
   e.preventDefault();e.stopImmediatePropagation()},{capture:true})}
 let rond=null
 if(dom)el('#cityTools',o=>{if(typeof o.append!=='function')return;rond=make('button','');rond.id='patte12';rond.type='button';rond.hidden=true;rond.setAttribute('aria-label','Jouer avec ton compagnon');rond.innerHTML='<svg viewBox="0 0 32 32"><path d="M16 17c-4 0-7 4-7 7 0 2.500 2 3.500 3.700 3 1.200-.300 2-.700 3.300-.700s2.100.400 3.300.700c1.700.500 3.700-.500 3.700-3 0-3-3-7-7-7zM7.500 14.500c-1.500-1.500-1.800-4-.500-4.800s3.200.700 3.600 2.800-1.500 3.600-3.100 2M13 10.500c-1.400-1.500-1.500-5 .300-5.600s3 2.200 2.600 4.300-1.600 2.700-2.900 1.300M24.500 14.500c1.500-1.500 1.800-4 .500-4.800s-3.200.700-3.600 2.800 1.500 3.600 3.100 2M19 10.500c1.400-1.500 1.500-5-.300-5.600s-3 2.200-2.600 4.300 1.600 2.700 2.900 1.300"/></svg>';rond.onclick=()=>{if(!D.ouvrir()&&X.kind())say(a.ride?'Descends d\u2019abord de cheval':X.nom()+' arrive\u2026',1.6)};o.append(rond)})
 {const f0=findAction;findAction=()=>{f0();const q=bete();if(nearShop||nearDoor||talkTo||guestNear||S||!D.peut()||q.quete12||q.epaule12||a.mime12)return;const L=hypot(q.x-a.x,q.z-a.z);if(L<1.9&&L>.4&&abs(angleDiff(angle(a,q),a.h))<.55&&(q.still||0)>.9)nearDoor={id:'dressage12',name:'Jouer avec '+X.nom(),x:here.x,z:here.z,open:()=>D.ouvrir()}}}
 depart.quand(()=>{if(typeof manette!=='object'||D.manette)return;D.manette=1;manette.plans.unshift(()=>S?U:null);const p0=manette.pas;let av=0;manette.pas=(g,d)=>{const b=g.buttons?.[15],v=(typeof b==='number'?b:b?.pressed?1:0)>.5?1:0,neuf=v&&!av;av=v;if(neuf&&!S&&D.peut()&&!$('#menu').open){D.ouvrir();return}p0(g,d)}})
 wares.complice={label:'Complicité',items:{}}
 D.carnet=()=>{const k=X.kind();if(!k)return false;D.fermer();openSheet({id:'carnet12',name:'Le carnet de '+X.nom(k),who:X.nom(k)+' et toi',tabs:['complice'],say:'Tout ce que vous savez faire à deux.',x:here.x,z:here.z,facing:angleDiff(a.h,gateAngle)});return true}
 panes.complice=(body,cta)=>{
  const k=X.kind();cta.hidden=true;if(!k){body.replaceChildren(make('p','','Aucun compagnon pour l\u2019instant. La Ménagerie est au bord de la grande place.'));return}
  const m=X.de(k),c=X.coeurs(k),P=[];body.className='pane complice12';const h=make('div','coeurs12k grand12k');for(let i=0;i<5;i++){const o=make('i','');o.style.setProperty('--p',(i<c?100:i===c?X.part(k)*100:0).toFixed(0)+'%');h.append(o)}P.push(h,make('p','phrase12',c>=5?'Vous vous comprenez sans un mot.':'Encore '+(X.seuils[c+1]-m.p)+' points pour le prochain c\u0153ur. Jouer, caresser, apprendre un tour : tout compte, et rien ne se perd.'))
  P.push(make('h3','','Ses tours'));const g=make('div','liste12');g.append(...D.pour(k).map(n=>{const su=m.su.includes(n),b=make('div','ligne12k'+(su?' su12':''));const r=make('span','rond12');r.innerHTML=signeDe(n);b.append(r,make('b','',D.nomDe(n,k)),make('small','',su?majuscule(T9[n].dit):c<T9[n].coeur?'À partir de '+T9[n].coeur+' c\u0153ur'+(T9[n].coeur>1?'s':''):majuscule(T9[n].dit)+' · '+(m.ess[n]||0)+' essai'+((m.ess[n]||0)>1?'s':'')+' sur '+combien(k)));return b}));P.push(g)
  P.push(make('h3','','Ce qu\u2019il porte'));const w=make('div','porte12k');w.append(...[...X.ordre,...(X.accessoires.cocarde?['cocarde']:[])].map(n=>{const A9=X.accessoires[n],ouvre=X.ouvert(n,k),on=m.porte===n,b=make('button','ware'+(on?' on':'')+(ouvre?' mine':''));b.type='button';b.disabled=!ouvre;b.append(make('span','',X.nomDe(n,k)),make('small','',on?'Il le porte':ouvre?'Lui mettre':A9.si?'À gagner sur la place':'À '+A9.coeur+' c\u0153urs'));b.onclick=()=>{const y=body.scrollTop;X.porter(k,n);voix9(k);renderSheet();body.scrollTop=y};return b}));P.push(w)
  const nt=min(m.tr,X.tresors.length);P.push(make('h3','','Ce qu\u2019il t\u2019a rapporté · '+nt+' sur '+X.tresors.length));if(!nt)P.push(make('p','phrase12',c<1?'Rien encore. Il lui faut un premier c\u0153ur pour partir en chasse.':'Rien encore. Promène-toi en ville : un jour, il reviendra avec quelque chose dans la gueule.'));else{const u=make('ul','tresors12');u.append(...X.tresors.slice(0,nt).map(([n,s])=>{const l=make('li','');l.append(make('b','',n),' : '+s);return l}));P.push(u)}
  body.replaceChildren(...P);$('#sheetNote').textContent='Rien de tout cela n\u2019aide en duel. C\u2019est entre vous.'}
 D.outils={lieu,aller,tenir,regard,os,gueule,mainA:(...x)=>mainA(...x),suis,campe,genoux,poudre,confettis,signe,mot,peindre,fini,une,trait,combien,appris:n=>appris(n),reussi,majuscule,matiere,epaule,petit}
 const remplir=n=>{if(partie.courante==='visite')return;const v=clamp((purse.friandises||0)+n,0,9);if(v!==purse.friandises){purse.friandises=v;savePurse()}}
 let guet=0,rappel=false
 listeners.push((name,e)=>{
  if(name==='town'&&e.open&&!rappel)later(()=>{if(roam.active&&X.kind()&&!S&&!rappel&&!Object.values(purse.complices).some(m=>m.p>0)&&!sheet&&!speech&&!pastime){rappel=true;say('Touche la patte : '+X.nom()+' veut jouer',4)}},9000)
  if(name==='end'&&bot)remplir(3);if(name==='town'&&e.open)remplir(2);if((name==='round'||name==='town')&&S)D.fermer();if(name==='round'){const q=bete();if(q?.epaule12){q.epaule12=0;q.g.scale.setScalar(1.15)}}
  if(name==='draw'&&rond&&(guet=(guet+1)%15)===0){const on=!!X.kind()&&!sheet;if(rond.hidden===on)rond.hidden=!on}})
}
//@@ balle.js
'use strict'
const balle12={sorte:null,etat:'',jouets:{}}
{
 const J=balle12,D=dressage12,X=complices12,M=mimes12,Z=menestrel12,O=D.outils,{pic,fen,met,vers,glissePied}=M.outils,riche=!R.software
 Object.assign(J.jouets,{
  balle:{nom:'La balle',ico:'balle',r:.062,g:11.5,rebond:.62,frein:1.1,air:.05,son:()=>foley(340,120,.07,.13)},
  baton:{nom:'Le bâton',ico:'baton',r:.030,g:11.5,rebond:.34,frein:3.4,air:.10,son:()=>{foley(900,420,.05,.12);later(()=>foley(780,380,.05,.08),70)}},
  pelote:{nom:'La pelote',ico:'pelote',r:.075,g:10.5,rebond:.40,frein:1.5,air:.12,son:()=>foley(220,90,.08,.09)},
  plume:{nom:'La plume',ico:'plume',r:.05,g:2.1,rebond:.0,frein:6,air:1.9,son:()=>foley(2600,1800,.05,.02)}})
 J.favori=k=>({chien:'baton',chat:'pelote',renard:'balle',hibou:'plume'})[k]||'balle'
 {const r=+0;const ranger=()=>{if(!J.jouets[purse.jouet])purse.jouet=''};suitesBourse.push(ranger);ranger()}
 const mailles={};let brulee=false
 function maille(k){
  const nom=k==='balle'&&brulee?'cendre':k;if(mailles[nom])return mailles[nom];const Q=new X.outils.Couture(null)
  if(nom==='balle'||nom==='cendre'){const r=.062,c=nom==='cendre'?[0x2c2422,0x4a3b36,0x6b5a50]:[0xc23a2c,0xf3e2bd,0xe8b03a];Q.nappe(24,14,(u,v)=>V(r*sin(PI*v)*cos(tau*u),r*cos(PI*v),r*sin(PI*v)*sin(tau*u)),(u,v)=>{const s=(u*6)%1,b=abs(s-.5)>.455||abs(v-.5)<.022;return b?[c[2],1.05]:[floor(u*6)%2?c[0]:c[1],.92+.10*sin(PI*s)]})
   for(const s of [-1,1])Q.boule(V(0,s*r*.985,0),.013,.006,.013,c[2],8)}
 else if(k==='baton'){const n=16,prise=u=>clamp((abs(u-.5)-.15)/.26)**1.4,pl=u=>{const k=prise(u);return V((u-.5)*.40,k*(.016*sin(u*7)+.012*sin(u*3.1)),k*.016*cos(u*5))},r=u=>.0148+(.0030+.0025+.0035*sin(u*23)+.0025*sin(u*41))*prise(u);Q.nappe(9,n,(u,v)=>{const p=pl(v),w=tau*u;return V(p.x,p.y+r(v)*cos(w),p.z+r(v)*sin(w))},(u,v)=>sin(v*34+u*9)>.55?0x6b4326:sin(u*tau*2+v*11)>.5?0x9a6a3c:0x84552e);for(const e of [0,1]){const p=pl(e);Q.boule(p,.007,.0178,.0178,0xe8cf9c,9)}Q.nappe(1,5,(u,v)=>V(.128+(u-.5)*.004+.03*v,.012+.05*v,(u-.5)*.012),()=>0x7a4e2a);Q.nappe(4,5,(u,v)=>V(.162+(u-.5)*.034*sin(PI*min(.98,v+.04)),.060+.046*v,.010*sin(u*PI)),(u,v)=>abs(u-.5)<.08?0x4f8a3f:0x7fb84a)}
  else if(k==='pelote'){const r=.075;Q.nappe(30,18,(u,v)=>{const s=sin(u*tau*3+v*31)*.5+sin(u*tau*2-v*27+1)*.5,q=r*(1+.030*s);return V(q*sin(PI*v)*cos(tau*u),q*cos(PI*v),q*sin(PI*v)*sin(tau*u))},(u,v)=>{const s=sin(u*tau*3+v*31),w=sin(u*tau*2-v*27+1);return [s>.55?0x8a3f8f:w>.6?0xd9a0dc:0xb765bd,.86+.18*max(s,w)]});Q.ruban(u=>V(.05+.10*u,-r*.6-.012*sin(u*9)-.004,.05+.05*sin(u*4)),.007,()=>V(0,1,0),()=>0xd9a0dc,12)}
  else{Q.nappe(2,10,(u,v)=>V((u-.5)*.008,.0+(v-.5)*.34,.018*sin(v*3)),()=>0xf6ead0);for(const s of [-1,1])Q.nappe(5,14,(u,v)=>{const l=.052*sin(PI*Math.pow(v,.7))*(.86+.14*sin(v*37));return V(s*u*l,-.075+.245*v-.030*u,.018*sin((v*.8+.25)*3)+.010*u)},(u,v)=>v>.80?0xf2b632:sin(v*30+u*4)>.5?0x2f8fb8:0x3fa9cf);Q.boule(V(0,-.17,0),.011,.011,.011,0xf2b632,8)}
  const m=new T.Mesh(Q.nue(),X.outils.etoffe||O.matiere());m.castShadow=riche;m.visible=false;world.add(m);return mailles[nom]=m}
 J.maille=maille
 const libreVers=(h,L9=10)=>{for(let r=1.2;r<=L9;r+=.5){const p=toTown(a.x-sin(h)*r,a.z-cos(h)*r);if(!placeLibre(p.x,p.z,.30,null,true))return r-.5}return L9}
 const choisir=()=>{const v=camera.getWorldDirection(V()),h0=atan2(-v.x,-v.z);let H=h0,B=-9;for(let i=0;i<24;i++){const j=(i%2?1:-1)*Math.ceil(i/2),h=h0+j*PI/12,s=libreVers(h)-.35*abs(j);if(s>B){B=s;H=h}}return H}
 let G=null
 const v1=V(),v2=V(),main=(v=v1)=>paumes27.place(a,1,v),tour9=new T.Quaternion()
 const auCreux=()=>{const g=G;if(!g||g.e!=='main'&&g.e!=='lance')return;const s=J.sorte,m=maille(s);if(m.visible&&paumes27.tient(a,1,m,s==='baton'?'manche':s==='plume'?'pince':'boule',s==='baton'||s==='plume'?0:J.jouets[s]?.r||.062,s==='plume'?tour9.setFromAxisAngle(v2.set(0,0,1),PI/2):null))g.p=[m.position.x,m.position.y,m.position.z]}
 const manies={chien:['garde','L\u2019a ! \u2026 Et il la garde.'],chat:['snobe','regarde la pelote. Puis toi. Va la chercher, alors.'],renard:['cache','l\u2019a cachée quelque part. Très fière.'],hibou:['pese','l\u2019a pesée, mesurée, et laissée là.'],dragon:['oublie','a couru très vite. Sans la balle.']}
 const genre=()=>{const n=J.sorte;return n==='baton'?'le bâton':n==='pelote'?'la pelote':n==='plume'?'la plume':'la balle'}
 const M9={
  get cap(){return G?.h},plan(){const c=G,p=c.p,h=c.h,haut=camera.aspect<.8,q=D.S.q,r=cos(h),n=-sin(h),pt=(av,co)=>[a.x-sin(h)*av+r*co,a.z-cos(h)*av+n*co];
   if(c.va==='rend'&&c.e!=='main'){const E9=haut?pt(-.7,4.0):pt(-.45,2.65),C9=haut?pt(.62,-.1):pt(.58,.02);return {e:[E9[0],a.floor+(haut?1.5:1.24),E9[1]],c:[C9[0],a.floor+(haut?.66:.78),C9[1]],vif:3.4}}
   if(c.e==='main'||c.e==='lance'||c.va==='attend'){const E9=haut?pt(-4.9,.75):pt(-3.9,1.7),C9=pt(2.3,haut?.05:.30);return {e:[E9[0],a.floor+(haut?2.7:2.15),E9[1]],c:[C9[0],a.floor+.62,C9[1]],vif:3.4}}
   if(c.va==='andouille'){const E9=pt(haut?-2.4:-1.6,haut?4.6:3.9),C9=pt(.5,0);return {e:[E9[0],a.floor+1.75,E9[1]],c:[C9[0],a.floor+.62,C9[1]],vif:3.4}}
   const av=-(q.x-a.x)*sin(h)-(q.z-a.z)*cos(h),co=(q.x-a.x)*r+(q.z-a.z)*n,de=av-(haut?3.3:2.6),E9=pt(de,co+mix(1.6,.75,clamp((de-.2)/1.4))),k=c.tient?0:.28,vol=max(0,q.y-level(q.x,q.z)),v9=.09*(q.pace||0),X9=q.x-sin(q.h)*v9,Z9=q.z-cos(q.h)*v9;return {e:[E9[0],a.floor+(haut?1.5:1.02)+.3*vol,E9[1]],c:[mix(X9,p[0],k),a.floor+.40+vol,mix(Z9,p[2],k)],vif:10,vifE:4.6}},
  mene:(q,d,B,W)=>mener(q,d,B,W),pas:d=>pas(d),trait:L=>jet(L),fin(){if(!G)return;for(const k in mailles)mailles[k].visible=false;const q=D.S?.q||pals.get(a);if(q)X.enGueule(q,null);if(q?.bete){q.bete.saut12=0;q.bete.gueule=0}G=null;J.etat=''}}
 J.ouvrir=()=>{
  const S=D.S;if(!S||S.haut)return false;if(roomNow&&!roomNow.cour&&!roomNow.ciel&&libreVers(a.h,6)<3.4&&libreVers(choisir(),6)<3.4){O.mot('Pas ici : on va casser quelque chose. Dehors, ou dans la cour !');return false}
  const k=S.kind;J.sorte=purse.jouet||J.favori(k);brulee=false;G={e:'main',x:0,h:choisir(),p:[a.x,a.floor+1,a.z],v:[0,0,0],r:0,w:0,n:0,tours:0};D.entrer(M9);J.etat='main';if(!paumes27.apres.includes(auCreux))paumes27.apres.push(auCreux);rang();prendre();conseil();voix9(k);return true}
 const conseil=()=>O.mot(D.S&&!X.de(D.S.kind).su.includes('rapporte')?'Glisse vers le haut et lâche : on va lui apprendre à rapporter.':'Glisse vers le haut et lâche. Un long trait, elle va loin !')
 const rang=()=>D.rang([{nom:'Lancer',ico:'main',fait:()=>jet(null),on:true},...Object.entries(J.jouets).map(([k,o])=>({nom:o.nom,ico:o.ico,on:J.sorte===k,fait:()=>{if(!G||G.e!=='main')return;mailles[J.sorte]&&(mailles[J.sorte].visible=false);J.sorte=k;purse.jouet=k===J.favori(D.S.kind)?'':k;savePurse();brulee=false;prendre();rang();foley(900,500,.06,.07)}})),{nom:'Ranger',ico:'patte',fait:()=>D.sortir()}])
 const prendre=()=>{G.e='main';G.x=0;J.etat='main';M.jouer(a,'vise12');X.enGueule(D.S.q,null);const m=maille(J.sorte);for(const k in mailles)mailles[k].visible=mailles[k]===m}
 const jet=J.jeter=L=>{
  if(!G||G.e!=='main'||G.x<.25)return false;let c=0,f=.62;if(L){if(L.length<3)return false;const A9=L[0],B9=L[L.length-1],dx=B9[0]-A9[0],dy=B9[1]-A9[1],n=hypot(dx,dy);if(n<34)return false;c=clamp(atan2(dx,-dy),-1.25,1.25);f=clamp(n/(innerHeight*.50),.22,1);const T9=max(.05,B9[2]-A9[2]);f=clamp(f*.75+.25*min(1,n/innerHeight/T9/2.2),.22,1)}
  G.h-=c*.72;G.f=f;G.e='lance';G.x=0;J.etat='lance';M.jouer(a,'jette12');O.mot('Va chercher !');const B=D.S.q.bete;if(B)B.geste='';return true}
 const partir=()=>{
  const K=J.jouets[J.sorte],h=G.h,L=min(libreVers(h,12),mix(2.8,9.2,G.f)),p=main();G.p=[p.x,p.y,p.z];const lent=J.sorte==='plume',T9=lent?.9:mix(.62,1.05,G.f),v=(lent?L*.55:L*.70)/T9;G.v=[-sin(h)*v*(lent?1.7:1),lent?3.4:K.g*T9*.5-(p.y-a.floor)/T9*.6,-cos(h)*v*(lent?1.7:1)];G.r=0;G.w=lent?2:9;G.e='vol';G.x=0;G.n=0;J.etat='vol';G.va='attend';G.reac=.16+.14*rand();foley(1300,380,.16,.10);G.but=null;G.saute=0;G.niais=0;G.tours++}
 const vole=d=>{
  const K=J.jouets[J.sorte],p=G.p,v=G.v,lent=J.sorte==='plume';for(let n=0,h=d/2;n<2;n++){
   v[1]-=K.g*h;for(const i of [0,1,2])v[i]*=Math.exp(-K.air*h);if(lent){v[1]=max(v[1],-.62);v[0]+=.9*sin(G.x*3.1)*h*cos(G.h);v[2]+=.9*sin(G.x*3.1)*h*-sin(G.h)}p[0]+=v[0]*h;p[1]+=v[1]*h;p[2]+=v[2]*h
   const q=toTown(p[0],p[2]),de={x:q.x,z:q.z};let mur=false;for(const s of pres(q.x,q.z)){if(!s.tall&&p[1]-ground(q.x,q.z)>.95)continue;if(horsDe(s,q,K.r+.03))mur=true}if(!zones.some(z=>inside(z,q.x,q.z,-.05))){settle(q,K.r+.03);mur=mur||hypot(q.x-de.x,q.z-de.z)>.002}
   if(mur){const nx=q.x-de.x,nz=q.z-de.z,l=hypot(nx,nz);if(l>1e-4){const w=toWorld(q.x,q.z),N=toWorld(nx/l,nz/l),s=v[0]*N.x+v[2]*N.z;p[0]=w.x;p[2]=w.z;if(s<0){v[0]-=1.5*s*N.x;v[2]-=1.5*s*N.z;if(-s>.9){K.son();G.w*=-.6}}}}
   const sol=level(p[0],p[2])+K.r;if(p[1]<sol){p[1]=sol;if(v[1]<-.9&&K.rebond){const u=-v[1];v[1]=u*K.rebond;v[0]*=.80;v[2]*=.80;if(u>1.2){K.son();G.n++}if(J.sorte==='baton')G.w=(rand()-.5)*16}else{v[1]=0;const k=Math.exp(-K.frein*h);v[0]*=k;v[2]*=k;G.w*=k;if(hypot(v[0],v[2])<.10)v[0]=v[2]=0}G.sol=1}else G.sol=0}
  G.r+=d*(J.sorte==='baton'?G.w:hypot(v[0],v[2])/max(.04,K.r)*.7)}
 const visee=q=>{const v=G.v,L=hypot(G.p[0]-q.x,G.p[2]-q.z),u=min(.55,L/7);return {x:G.p[0]+v[0]*u,z:G.p[2]+v[2]*u}}
 const VIT={chien:7.0,renard:7.0,chat:6.0,hibou:6.4}
 const court=(q,p,v,d,air)=>{const B=q.bete,W=B?.veut,fly=flyers.includes(q.kind)&&air!==false,o=fly?p:route(q,p)||p,dx=o.x-q.x,dz=o.z-q.z,L=hypot(dx,dz);q.pace=mix(q.pace||0,min(v,L*4+.5),min(1,d*7));const s=min(L,q.pace*d);if(L>.004){q.x+=dx/L*s;q.z+=dz/L*s}if(L>.10)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*10);const T9=toTown(q.x,q.z);if(!fly){settle(T9,.16);const w=toWorld(T9.x,T9.z);q.x=w.x;q.z=w.z}if(W)W.vol=fly&&hypot(p.x-q.x,p.z-q.z)>.5?1:0;q.y=mix(q.y,level(q.x,q.z)+(W?.vol?.55:0),min(1,d*(W?.vol?5:10)));return hypot(p.x-q.x,p.z-q.z)}
 const attrape=q=>{const m=maille(J.sorte);m.visible=false;G.tient=1;const g=m.geometry,B=q.bete;X.enGueule(q,g,m.material,1/1.15*(J.sorte==='plume'?.85:1));if(B?.port12&&J.sorte==='plume')B.port12.rotation.set(0,0,1.3);foley(1200,500,.06,.12)}
 const mener=(q,d,B,W)=>{
  const S=D.S,k=q.kind,g=G;if(!g)return null;const sait=X.de(k).su.includes('rapporte'),cible=()=>{if(B)B.vise=oeillade9(B,g.p[0],g.p[1],g.p[2])};let saut=0
  if(g.e==='main'||g.e==='lance'){
   const c=cos(g.h),n=sin(g.h),L=court(q,{x:a.x-n*1.15+c*.42,z:a.z-c*1.15-n*.42},3.4,d,false);if(L<.14){q.h+=angleDiff(g.e==='lance'?g.h:angle(q,a),q.h)*min(1,d*7);if(W)W.assis=g.x<.9&&!B?.oiseau?1:0;if(B&&!B.geste&&g.x>.9&&g.e==='main')B.dire({chien:'jeu',renard:'guette',chat:'guette',hibou:'sautille'}[k]||'fete')}cible();return null}
  if(g.va==='attend'){cible();if((g.reac-=d)<0){g.va='court';if(B)B.geste='';O.poudre(q,5);if(k==='chien')voix9(k)}return null}
  if(g.va==='court'){
   if(!sait&&k==='chat'){
    g.va='niais';g.y=0;B?.dire('refuse12',1);g.snob=1;return null}
   const p=visee(q),L=court(q,p,VIT[k]||6.6,d),h=g.p[1]-level(g.p[0],g.p[2]),pres9=hypot(g.p[0]-q.x,g.p[2]-q.z);cible();if(B)B.gueule=pres9<1.4?.5:.15
   if(!g.saute&&sait&&X.coeurs(k)>=2&&!flyers.includes(k)&&g.v[1]<0&&h>.42&&h<1.05&&pres9<.80&&g.but===null){g.but=rand()<.6;if(g.but){g.saute=.001}}
   if(g.saute){g.saute+=d;const u=g.saute/.44;saut=.40*4*u*(1-u);if(u>.42&&!g.tient){attrape(q);cheer(.45);O.confettis(q,q.y+.7,8);g.vol12=1}if(u>=1){g.saute=0;g.va='prend';g.y=.3;O.poudre(q,4)}return [saut,0]}
   if(pres9<.34&&h<.45||g.x>7&&pres9<1.2){g.va='prend';g.y=0;g.v[0]*=.2;g.v[2]*=.2;q.pace*=.3}return null}
  if(g.va==='prend'){g.y+=d;q.pace=0;if(W)W.vol=0;cible();if(!g.tient&&g.y>.16)attrape(q);if(!g.tient){const f=.25;q.x=mix(q.x,g.p[0]+sin(q.h)*f,min(1,d*8));q.z=mix(q.z,g.p[2]+cos(q.h)*f,min(1,d*8))}
   if(g.y>.42){if(!sait){g.va='niais';g.y=0;g.mal=1}else{const r=rand();g.va=r<.32?'andouille':'rentre';g.y=0;if(g.va==='andouille'&&dragonne(k)&&J.sorte!=='baton'){B?.dire('eternue')}else if(g.va==='andouille')B?.dire({chien:'fretille',renard:'cabriole',chat:'roule',hibou:'tourne'}[k]||'fete')}}return null}
  if(g.va==='niais')return niais(q,d,B,W)
  if(g.va==='andouille'){
   g.y+=d;q.pace=mix(q.pace,0,min(1,d*8));if(B&&g.y<2.2)B.vise=oeillade9(B,a.x,a.floor+1.4,a.z);if(k==='chien'){const w=(g.w0??=atan2(q.x-a.x,q.z-a.z))+g.y*2.3,r=2.5,p={x:a.x+sin(w)*r,z:a.z+cos(w)*r},t9=toTown(p.x,p.z);if(placeLibre(t9.x,t9.z,.2,null,true))court(q,p,6.4,d);if(g.y>2.6){g.va='rentre';g.w0=undefined}return null}
   if(dragonne(k)&&J.sorte!=='baton'&&g.y>1.35&&!brulee){brulee=J.sorte==='balle';if(brulee){attrape(q);O.mot('Oups. Elle est un peu grillée.');if(riche)fumees.poussiere?.(q.x,q.y+.6,q.z,{n:7,v:.5,taille:.3,force:.5,haut:1})}}if(g.y>2.3){g.va='rentre';if(B)B.geste=''}return null}
  if(g.va==='rentre'){const p={x:a.x-sin(g.h)*.98,z:a.z-cos(g.h)*.98},L=court(q,p,k==='chat'?3.2:5.8,d);if(B){B.vise=oeillade9(B,a.x,a.floor+1.4,a.z);B.gueule=.3}if(L<.16){g.va='rend';g.y=0;B?.dire('porte12',-1);voix9(k)}return null}
  if(g.va==='rend'){g.y+=d;q.pace=0;q.h+=angleDiff(angle(q,a),q.h)*min(1,d*8);if(W)W.assis=B?.oiseau?0:1;if(B)B.vise=oeillade9(B,a.x,a.floor+1.3,a.z);if(!g.pris&&g.y>.45){g.pris=1;M.jouer(a,'prend12')}if(g.tient&&g.y>1.15){g.tient=0;X.enGueule(q,null);if(B)B.geste='';rendu(q)}if(g.y>1.9){g.pris=0;prendre();conseil2()}return null}
  return null}
 const dragonne=k=>typeof estDragon10==='function'&&estDragon10(k)
 const conseil2=()=>O.mot(['Encore ?','Il attend. Il attendra toute la journée s\u2019il le faut.','Un long trait, elle va loin. Un petit, elle tombe à ses pieds.','Encore une. Rien qu\u2019une.'][(G.tours-1)%4])
 const rendu=q=>{const k=q.kind;X.gagne(k,1,'balle');signal('balle',{k,vol:!!G.vol12});if(G.vol12){O.mot('Au vol ! Quel saut !');G.vol12=0;for(const [i,f] of [784,1046].entries())later(()=>tone(f,f*1.01,.18,'triangle',.05),i*90)}O.signe('coeur',q)}
 const niais=(q,d,B,W)=>{
  const g=G,k=q.kind,[f,dit]=manies[dragonne(k)?'dragon':k]||manies.dragon;g.y+=d;q.pace=0;if(W)W.vol=0;if(!g.dit){g.dit=1;O.mot(X.nom(k)+' '+(k==='chien'?dit[0].toLowerCase()+dit.slice(1):dit))}
  if(f==='garde'){const w=g.y*1.9,p={x:g.cx??=q.x,z:g.cz??=q.z};if(g.y<2.1)court(q,{x:p.x+sin(w)*1.2,z:p.z+cos(w)*1.2},4.6,d);else{if(W)W.couche=1;if(B)B.vise=oeillade9(B,a.x,a.floor+1.4,a.z)}}
  else if(f==='snobe'){if(W)W.assis=1;if(g.y>3.0&&B&&B.geste!=='toilette')B.dire('toilette')}
  else if(f==='cache'){if(g.y>.2&&g.y<1.8&&B&&B.geste!=='creuse')B.dire('creuse');if(g.y>1.5&&g.tient){g.tient=0;X.enGueule(q,null);O.poudre(q,7)}if(g.y>1.9){court(q,{x:a.x-sin(g.h)*1.1,z:a.z-cos(g.h)*1.1},5,d);if(g.y>3.2){q.h+=angleDiff(angle(q,a),q.h)*min(1,d*7);if(W)W.assis=1}}}
  else if(f==='pese'){if(g.y>.3&&g.y<2.4&&B&&B.geste!=='triangule')B.dire('triangule');if(g.y>1.1&&g.tient){g.tient=0;X.enGueule(q,null);const m=maille(J.sorte);m.visible=true}if(g.y>2.5)court(q,{x:a.x-sin(g.h)*1.1,z:a.z-cos(g.h)*1.1},4.5,d)}
  else{if(g.tient&&g.y>.1){g.tient=0;X.enGueule(q,null);maille(J.sorte).visible=true}if(g.y>.2){court(q,{x:a.x-sin(g.h)*1.0,z:a.z-cos(g.h)*1.0},6.6,d);if(g.y>2)q.h+=angleDiff(angle(q,a),q.h)*min(1,d*7)}}
  if(g.y>4.2)essai(q);return null}
 const essai=q=>{const k=q.kind,m=X.de(k),N=O.combien(k),e=(m.ess.rapporte||0)+1;if(partie.courante!=='visite'){m.ess.rapporte=min(9,e);X.gagne(k,1,'essai')}G.y=0;G.dit=0;G.cx=G.cz=undefined
  if(e>=N){if(partie.courante!=='visite'&&!m.su.includes('rapporte')){m.su.push('rapporte');delete m.ess.rapporte}X.gagne(k,6,'rapporte');savePurse();signal('tourAppris',{k,n:'rapporte'});O.mot(k==='chat'?'Il se lève\u2026 il y va\u2026 il la rapporte ! On n\u2019a rien vu, promis.':X.nom(k)+' a compris : il faut la rapporter !');cheer(.5);for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f*1.01,.22,'triangle',.05),i*105);O.signe('coeur',q);if(!G.tient)attrape(q);G.va='rentre'}
  else{G.tient=0;X.enGueule(q,null);O.mot('Encore ! '+(N-e>1?'Il commence à comprendre.':'Il a presque compris.'));prendre()}}
 const pas=d=>{
  const g=G;if(!g)return;g.x+=d;const m=maille(J.sorte);if(g.e==='main'||g.e==='lance'){if(g.e==='lance'&&g.x>.20){partir();return}const p=main();g.p=[p.x,p.y+.02,p.z];m.visible=true;m.position.set(p.x,p.y+.02,p.z);m.rotation.set(0,a.h+PI/2,J.sorte==='baton'?.3:0);return}
  if(!g.tient&&['attend','court','prend'].includes(g.va)||!g.tient&&g.va==='niais')vole(d);if(!g.tient){m.position.set(...g.p);if(J.sorte==='baton')m.rotation.set(0,g.h+g.r,g.sol?0:.4*sin(g.r));else if(J.sorte==='plume')m.rotation.set(1.2*(g.sol?1.2:sin(g.x*3)),g.h+g.x,1.1*sin(g.x*2.3));else m.rotation.set(-g.r,g.h,0)}else m.visible=false
  if(['court','prend','niais'].includes(g.va)&&!a.mime12)M.jouer(a,'suit12')
  if(g.x>16&&g.va!=='rend'){g.tient=0;X.enGueule(D.S.q,null);prendre();conseil()}}
 const suivreBalle=(o,k)=>{if(!G)return;o.ty=clamp(angleDiff(atan2(a.x-G.p[0],a.z-G.p[2]),a.h),-1,1)*k;o.tx=clamp(atan2(G.p[1]-(a.floor+1.4),max(.6,hypot(G.p[0]-a.x,G.p[2]-a.z)))*.6,-.5,.4)*k}
 Object.assign(M.liste,{
  vise12:{nom:'Viser',T:0,fait(o,x){const k=ease(x/.35),s=sin(x*3.4);vers(o.b,.80,.70+.03*s,.22,k);o.cb=[.8,-.8,.5];vers(o.a,-.30,.52,-.62,k);if(k>.3)o.ca=[-1,-.4,.1];o.ry=-.30*k;o.ty=.26*k;o.rx=.05*k;o.pz=.05*k;o.bas=(.07+.012*s)*k;o.rz=-.04*k;glissePied(o,0,-.22,-.20,k,0,.05);glissePied(o,1,.27,.20,k,0,-.42)},mine:()=>'sourire'},
  jette12:{nom:'Jeter',T:1.1,fait(o,x){const a9=fen(x,0,.10,.12,.22),j=ease((x-.12)/.12),f=1-ease((x-.62)/.42);vers(o.b,.76,.84,.28,a9);vers(o.b,.26,.52-.35*ease((x-.26)/.25),-.92,j*f);o.cb=[1,-.5,.3];vers(o.a,-.62,.10,.20,j*f);o.ry=(-.42*a9+.42*j)*f;o.rx=(.10*a9-.26*j)*f;o.pz=(-.12*j+.08*a9)*f;o.bas=(.08+.07*j)*f;glissePied(o,0,-.24,-.30,f,0,.04,.05);glissePied(o,1,.24,.24,f,-.5*j*f,-.2,.03);suivreBalle(o,.8*f);o.vif=2},bruit(p,x,une){une('h',.12,()=>Z.dit('hein12',p,{g:.34,v:1.08}))},mine:()=>'dents'},
  suit12:{nom:'Regarder courir',T:0,fait(o,x){const k=ease(x/.4),s=sin(x*5.2);o.bas=(.08+.03*abs(s))*k;o.rx=-.12*k;vers(o.a,-.34,.02,-.42,k);vers(o.b,.34,.02,-.42,k);o.ca=[-1,.1,.3];o.cb=[1,.1,.3];o.pz=.03*k;o.rz=.03*s*k;for(const i of [0,1])glissePied(o,i,(i?1:-1)*.27,0,k,0,0,.02);suivreBalle(o,k)},mine:()=>'rire'},
  prend12:{nom:'Reprendre',T:1.35,fait(o,x){const k=fen(x,.02,.34,.95,1.3),B=D.S?.q.bete,p=O.gueule(B,v2);o.bas=.31*k;o.rx=-.34*k;o.pz=.10*k;O.genoux(o,k,.02);O.campe(o,k,.30);O.suis(o,k,.05);if(p&&x<.85)O.mainA(o,1,p.x,p.y-.02,p.z,ease((x-.12)/.3));else vers(o.b,.34,.40,-.50,1-ease((x-1.1)/.25));o.cb=[1,-.3,.2]},mine:()=>'rire'}})
 const T0=D.tours,neuf={};for(const k in T0){neuf[k]=T0[k];if(k==='tourne')neuf.rapporte={nom:'Rapporte',trace:'jet',dit:'lance-lui sa balle',coeur:0,fait:()=>J.ouvrir()};}for(const k in T0)delete T0[k];Object.assign(T0,neuf);D.jeux.rapporte={vue:'face',mime:'vise12',dur:0,mene(){}}
 D.extra.push({cle:'balle',ico:'balle',nom:'Jouer',touche:'KeyX',fait:()=>{if(D.S?.etat==='mode'){J.jeter(null);return}J.ouvrir()}})
 J.partie=()=>G
}
//@@ luthier.js
'use strict'
const luthier12={instruments:{},airs:['berceuse','marche','port','ronde','ours','gigue'],jeu:null,coup:[0,0],b:0}
{
 const L=luthier12,Z=menestrel12,M=mimes12,X=echos12,{pic,fen,met,vers,pied,glissePied}=M.outils,riche=!R.software,dom=typeof document.createElement==='function'&&!!document.body
 Object.assign(L.instruments,{
  luth:{nom:'Le luth',prix:120,ico:'luth',mime:'luth12',note:'Cinq cordes, une caisse en érable, et des années de voisins patients.'},
  flute:{nom:'La flûte',prix:80,ico:'flute',mime:'flute12',note:'On souffle doucement. Même sous un heaume, ça passe.'},
  tambour:{nom:'Le tambour',prix:60,ico:'tambour',mime:'tambour12',note:'Impossible de jouer faux. Impossible aussi de le faire discrètement.'}})
 const ranger=()=>{purse.instruments=[...new Set(Array.isArray(purse.instruments)?purse.instruments:[])].filter(k=>L.instruments[k]);const o=purse.airs,r={};if(o&&typeof o==='object')for(const k of L.airs)if(Number.isFinite(+o[k])&&+o[k]>0)r[k]=clamp(floor(+o[k]),1,3);purse.airs=r;if(!L.instruments[purse.instrument])purse.instrument=''};suitesBourse.push(ranger);ranger()
 L.a=k=>purse.instruments.includes(k)
 L.acheter=k=>{const o=L.instruments[k];if(!o||L.a(k)||purse.coins<o.prix||partie.courante==='visite')return false;purse.coins-=o.prix;purse.instruments.push(k);purse.instrument=k;savePurse();signal('instrument',{k});return true}
 L.tout=()=>{purse.instruments=Object.keys(L.instruments);savePurse();return 3}
 depart.quand(()=>{if(typeof banc10==='object'&&!L.banc){L.banc=1;banc10.suites.push(L.tout)}})
 L.partition=(k,ins='luth',serre=.36)=>{
  const A=Z.lire(k),spb=60/A.bpm,N=[],tours=A.N*spb<26?2:1;if(ins==='tambour'){let nD=0,nt=0;for(let n=0;n<tours*A.N/A.tamN;n++)for(const o of A.tam){const q=o.q+n*A.tamN;N.push({q,d:.5,n:0,c:o.c==='D'?nD++%2:o.c==='t'?2+nt++%2:4})}
   if(N.length/(tours*A.N*spb)<1)for(let q=0;q<tours*A.N;q++)if(!N.some(o=>abs(o.q-q)<.4))N.push({q,d:.5,n:0,c:2+q%2})}
  else{const S=[...new Set(A.notes.map(o=>o.n))].sort((p,q)=>p-q);for(let n=0;n<tours;n++)for(const o of A.notes)N.push({q:o.q+n*A.N,d:o.d,n:o.n,c:min(4,floor(S.indexOf(o.n)*5/S.length))})}
  N.sort((p,q)=>p.q-q.q);let der=-9;for(const o of N){const fort=abs(o.q-Math.round(o.q))<.01;o.pouce=(o.q-der)*spb>=serre-(fort?.02:0)&&(fort||o.d>=.5&&(o.q-der)*spb>=serre*1.35);if(o.pouce)der=o.q}
  return {k,ins,N,bpm:A.bpm,fin:tours*A.N,total:N.filter(o=>o.pouce).length}}
 const mailles={}
 function forger(k){
  if(mailles[k])return mailles[k];const Q=new complices12.outils.Couture(null)
  if(k==='luth'){
   const w=v=>.150*Math.pow(max(0,sin(PI*Math.pow(clamp(v),.66))),.62)*(1-.10*v),y0=-.21,y1=.215,y=v=>mix(y0,y1,v)
   Q.nappe(54,18,(u,v)=>{const a9=(u-.5)*PI,W=w(v);return V(W*sin(a9),y(v),.016+.80*W*cos(a9))},(u,v)=>{const i=floor(u*9);return abs(u*9-i-.5)>.44?0x3a1f10:i%2?0xa8642e:0x7c4420});Q.nappe(46,62,(u,v)=>V(w(v)*(1-2*u),y(v),.016-.006*sin(PI*v)),(u,v)=>{const x=w(v)*(1-2*u),Y=y(v),r=hypot(x,Y-.035);return r<.040?(sin(atan2(Y-.035,x)*8)*sin(r*230)>-.1?0x2a150b:0x8a5226):r<.050?0xf2b632:w(v)-abs(x)<.009?0x5a3018:abs(Y+.125)<.009&&abs(x)<.07?0x2a150b:sin(x*260)>.7?0xd9ab68:0xe6bf80})
   Q.nappe(8,2,(u,v)=>{const p=tau*u;return V(.022*cos(p),mix(.19,.52,v),.006+.018*max(-.5,sin(p)))},(u)=>u>.5?0x24130b:0x8a5226);for(let i=0;i<6;i++)Q.nappe(2,1,(u,v)=>V((u-.5)*.046,.24+i*.044+(v-.5)*.005,-.0045),()=>0xf2d58a)
   Q.nappe(6,3,(u,v)=>{const p=tau*u;return V(.024*cos(p),.52+.10*v,.008+.012*sin(p)+.070*v*v+.015*v)},()=>0x6b3a1c);for(let i=0;i<5;i++){const s=i%2?-1:1,Y=.535+.019*i,z=.008+.070*(i/5)**2+.012*i/5;Q.tour(V(s*.022,Y,z),V(s,0,0),[[.0045,0],[.0045,.028],[.009,.031],[.010,.044],[.004,.050]],0xe8cf9c,7)}
   for(let i=0;i<5;i++){const x=(i-2)*.0085,X9=(i-2)*.020;Q.nappe(1,1,(u,v)=>V(mix(X9,x,v)+(u-.5)*.0028,mix(-.125,.522,v),-.0135+.003*v),()=>0xfff0c0)}}
  else if(k==='flute'){const T9=[[.0085,-.245],[.0150,-.243],[.0155,-.20],[.0190,-.195],[.0190,-.180],[.0150,-.176],[.0155,-.02],[.0165,.10],[.0205,.108],[.0205,.125],[.0165,.130],[.0170,.21],[.0150,.232],[.0085,.250],[.0045,.252]];Q.tour(V(0,0,0),V(0,1,0),T9.map(([r,y])=>[r,y]),(u,v)=>{const y=mix(-.245,.252,v);return abs(y+.188)<.012||abs(y-.116)<.014?0xf2b632:sin(u*tau*3+y*60)>.6?0x8a4f26:0x9c5f30},14);for(let i=0;i<5;i++)Q.boule(V(0,.060-.050*i,-.0155),.0052,.0062,.003,0x140a05,8);Q.boule(V(0,.178,-.0158),.008,.0045,.003,0x140a05,8)}
  else{const r=.165,h=.075;Q.nappe(112,14,(u,v)=>V(r*sin(tau*u),mix(-h,h,v),-r*cos(tau*u)),(u,v)=>{const s=(u*14)%1,d=abs(s-.5)*2,l=abs(d-(v*2%1<0?0:abs(v*2-1)));return v<.14||v>.86?0xb3241b:l<.12?0xf6ead0:floor(u*14)%2?0x2f5f9e:0x2a5590});for(const s of [-1,1]){Q.nappe(28,8,(u,v)=>V(r*.985*v*sin(tau*u),s*(h+.004+.004*(1-v)),-r*.985*v*cos(tau*u)*1),(u,v)=>v>.93?0x7a4a2a:v<.38?0xd9b98a:0xf3e2c0);Q.tour(V(0,s*h,0),V(0,1,0),[[r,-.010],[r+.010,-.006],[r+.010,.006],[r,.010]],0xf2b632,28)}
   Q.ruban(u=>V(r*1.0*cos(PI*(.12+.76*u)),h*.4+.40*sin(PI*u),.10+.22*sin(PI*u)),.022,()=>V(0,.3,1).normalize(),()=>0x7a4326,20)}
  const m=new T.Mesh(Q.nue(),complices12.outils.brille||new T.MeshBasicMaterial({vertexColors:true}));m.castShadow=riche;m.visible=false;return mailles[k]=m}
 const levres=(p,q)=>{const m=p.face?.visible&&p.fig?.masque;if(m)q.set(0,.1+tailleTete*m.my,tailleTete*m.exact(0,m.my,0)[2]).applyEuler(p.face.rotation).add(p.face.position);else q.set(0,.765,-.500);return q}
 const eL=new T.Euler(),pL=V(),qL=new T.Quaternion(),sL=V();L.lieu=(p,k,M9)=>{const v=p.mime12?.X.v||.42;if(k==='luth'){pL.set(.09,.05,-(v+.15));eL.set(-.12,.16,1.04);sL.setScalar(1.34)}else if(k==='flute'){levres(p,pL);const h=.17;pL.y-=cos(h)*.372;pL.z-=.014+sin(h)*.372;eL.set(h,0,0);sL.setScalar(1.5)}else{pL.set(0,.05,-(v+.24));eL.set(.42,0,0);sL.setScalar(1.22)}return M9.compose(pL,qL.setFromEuler(eL),sL)}
 const mL=new T.Matrix4(),tenir=(p,k)=>{const m=forger(k);if(m.parent!==p.body)p.body.add(m);m.visible=true;L.lieu(p,k,mL).decompose(m.position,m.quaternion,m.scale)}
 const poserTout=()=>{for(const k in mailles)mailles[k].visible=false}
 const bercer=(o,k,f=1)=>{const b=L.b,v=sin(PI*b/2),w=.5+.5*cos(tau*b);o.rz=-.05*v*k*f;o.px=.035*v*k*f;o.tz=.09*v*k*f;o.ry=.07*sin(PI*b/4)*k*f;o.bas=(.03+.028*w*f)*k;o.tx=(-.04-.05*w*f)*k;pied(o,0,-.24,0,-.03);const u=max(0,sin(tau*b));pied(o,1,.27,0,-.05,.26*u*k*f,-.22);o.vif=1.2}
 Object.assign(M.liste,{
  luth12:{nom:'Jouer du luth',T:0,fait(o,x,X9){const k=ease(x/.5),c=L.coup[0],g=L.case||0;bercer(o,k);vers(o.b,.19+.012*c,.10-.075*c,-(X9.v+.20),k);vers(o.a,-.40+.055*g,.25-.028*g+.012*sin(L.b*3.1),-(X9.v+.14),k);if(k>.3){o.cb=[1,-.35,.25];o.ca=[-1,-.55,.10]}o.ty=(.16+.10*sin(L.b*.4))*k},mine:()=>L.fier?'rire':'sourire'},
  flute12:{nom:'Jouer de la flûte',T:0,touche:1,fait(o,x,X9){const k=ease(x/.5),c=L.coup[0];bercer(o,k,1.25);vers(o.a,-.075,.60+.010*c,-(X9.c+.20),k);vers(o.b,.075,.47-.010*c,-(X9.c+.27),k);if(k>.3){o.ca=[-1,-.55,.1];o.cb=[1,-.55,.1]}o.rx+=.03*sin(PI*L.b/2)*k;o.tx=(-.10-.05*c)*k},mine:()=>'calme'},
  tambour12:{nom:'Jouer du tambour',T:0,fait(o,x,X9){const k=ease(x/.4),[g,d]=L.coup;bercer(o,k,1.5);vers(o.a,-.14,.42-.24*g,-(X9.v+.24),k);vers(o.b,.14,.42-.24*d,-(X9.v+.24),k);if(k>.3){o.ca=[-1,-.1,.2];o.cb=[1,-.1,.2]}o.bas+=.02*(g+d)*k;o.vif=2.2},mine:()=>'rire'}})
 C12reseau()
 function C12reseau(){for(const k in L.instruments)cadran12.reseau.push(L.instruments[k].mime)}
 let G=null
 const gamme=[62,65,67,69,72],tons=['#d9483c','#ef9f2f','#e6cf49','#4fae6a','#4391d2'],duree=q=>q*60/G.P.bpm
 L.peut=()=>roam.active&&!pastime&&!sheet&&!speech&&!veiled&&!a.ride&&a.k!=='fall'&&!paused&&!(typeof passe!=='undefined'&&passe)&&!(typeof auxGradins==='object'&&auxGradins.assis)
 const choisir=()=>{let B=1e9,Y=yaw;for(let i=0;i<=20;i++){const j=(i%2?1:-1)*Math.ceil(i/2),y=yaw+j*PI/12;let c=.22*abs(j);for(let n=1;n<=10;n++){const l=mix(.75,6.4,n/10),p=toTown(a.x+sin(y)*l,a.z+cos(y)*l);if(!clearView(p.x,p.z,a.floor+1))c+=3;if(!placeLibre(p.x,p.z,.16,null,true))c+=n<9?1.6:.6}if(c<B){B=c;Y=y}}return Y}
 const cadrer=()=>{const s=camera.aspect||1.4,o=pastime?.shot;if(!o||pastime.kind!=='musique')return;const h=innerHeight,bas=(H2||.43*h)+16,haut=innerWidth<h?100:4,F9=clamp(1-(bas+haut)/h,.34,1),D=clamp(2.04/(.94*F9*.911),3.6,7.2);o.zoom=D/(1+.3*clamp((.85-s)/.4));o.y=1.19-(.5-haut/h-F9/2)*.911*D-1.217}
 L.ouvrir=k=>{
  k=L.a(k)?k:L.a(purse.instrument)?purse.instrument:purse.instruments[0];if(!k||G||!L.peut())return false;const h=choisir()-PI-.30;goal=null;hush();purse.instrument=k
  G=L.jeu={k,h,mode:'libre',air:L.airs.find(n=>!purse.airs[n])||'ronde',t:0,P:null,b:0,x:0,V:[0,0,0,0,0],tenus:new Map(),ardeur:0,E:{},mots:[],n:0,der:-9,gagne:0,flash:[0,0,0,0,0],yaw0:yaw}
  pastime={kind:'musique',label:'',shot:{yaw:h+PI+.30,zoom:5.3,pitch:.2,k:3.4,x:0,y:-1.1,z:0},step:pas,key(c){if(c==='leave')L.fermer()},end(){L.fermer()}};hudKey='';M.jouer(a,L.instruments[k].mime);bati();cadrer();document.body?.classList?.add('luth12');signal('musique',{k,ouvre:1});return true}
 L.fermer=()=>{if(!G)return;const g=G;for(const r of g.tenus.values())r?.lacher?.();G=L.jeu=null;poserTout();if(X.bal?.public)X.finir(g.n>8);if(a.mime12)M.finir(a);if(pastime?.kind==='musique')pastime=null;hudKey='';if(U)U.hidden=true;document.body?.classList?.remove('luth12');if(g.gagne)savePurse();signal('musique',{ouvre:0})}
 L.changer=k=>{if(!G||!L.a(k))return false;poserTout();G.k=k;purse.instrument=k;M.jouer(a,L.instruments[k].mime);if(G.mode!=='libre')L.libre();fond=null;peindreBords();return true}
 L.libre=()=>{if(!G)return;G.mode='libre';G.P=null;G.res=null;G.b=0;peindreBords()}
 L.suivre=k=>{if(!G||!L.airs.includes(k))return false;G.air=k;G.P=L.partition(k,G.k);G.mode='air';G.b=-4.5;G.E={};G.res=null;G.bons=G.juste=0;G.suite=0;G.compte=-5;for(const o of G.P.N)o.fait=0;peindreBords();return true}
 const coup=c=>{L.coup[G.k==='tambour'?(G.n%2):0]=1;L.case=c-2;G.V[c]=1;G.n++;G.der=G.t}
 const son=(c,haut,force=1,n=null,tient=0)=>{
  if(G.k==='tambour'){const [m,v,g]=[['peau12',.88,.95],['peau12',1.12,.8],['bord12',.95,.62],['bord12',1.28,.55],['grelot12',1,.95]][c];if(audioOn())grenier.voix(m,{g:g*force,v});return null}
  const m=n??gamme[c]+(haut?12:0)+(G.k==='flute'?12:0);if(G.k==='flute')return Z.souffler(min(m,91),.62*force,0,tient);return Z.pincer(m,.95*force)}
 L.frapper=(c,haut=false,glisse=false)=>{
  if(!G||c<0||c>4)return null;if(G.mode!=='air'||G.b<-.6){coup(c);G.ardeur=min(1,G.ardeur+.045);return son(c,haut,glisse?.8:1)}
  let q=null,D=.34;for(const o of G.P.N)if(o.pouce&&!o.fait&&o.c===c){const e=abs(duree(o.q-G.b));if(e<D){D=e;q=o}else if(o.q>G.b+2)break}
  if(!q){coup(c);G.suite=0;son(c,false,.28);return null}
  q.fait=1;coup(c);const e=D<.10?2:D<.20?1:0;G.bons++;G.juste+=[.6,.85,1][e];G.suite++;G.flash[c]=1;G.mots.push({c,t:0,s:['Presque !','Bien !','Parfait !'][e],e});G.ardeur=min(1,G.ardeur+.05+.02*e);L.fier=e===2;return son(c,false,1,q.n,G.k==='flute'?max(.16,duree(q.d)*.92):0)}
 function pas(d){
  if(!G)return;const g=G;if(sheet||speech||a.ride){L.fermer();return}g.t+=d;g.x+=d;el('#leavePlay',o=>o.hidden=true);a.h+=angleDiff(g.h,a.h)*min(1,d*6);if(!a.mime12||a.mime12.cle!==L.instruments[g.k].mime)M.jouer(a,L.instruments[g.k].mime);tenir(a,g.k)
  for(const i of [0,1])L.coup[i]*=Math.exp(-d*(g.k==='tambour'?13:9));for(let i=0;i<5;i++){g.V[i]*=Math.exp(-d*3.2);g.flash[i]*=Math.exp(-d*6)}for(let i=g.mots.length-1;i>=0;i--)if((g.mots[i].t+=d)>.7)g.mots.splice(i,1)
  if(g.mode==='air'){
   const spb=60/g.P.bpm;g.b+=d/spb;const n=floor(g.b);if(n!==g.compte){g.compte=n;if(n<0&&n>=-4&&audioOn())grenier.voix('bord12',{g:.6,v:n===-4?1.2:1})}
   if(g.b>=-.2)Z.suivre(g.air,max(0,g.b),g.E,{flute:g.k==='tambour'?.9:0,luth:g.k==='luth'?.45:.85,tambour:g.k==='tambour'?0:.75,g:.8});L.b=g.b
   for(const o of g.P.N){if(o.q>g.b+.2)break;if(o.fait)continue;if(!o.pouce&&o.q<=g.b){o.fait=1;if(g.k!=='tambour'){son(o.c,false,g.suite?.7:.3,o.n,g.k==='flute'?duree(o.d)*.9:0);g.V[o.c]=max(g.V[o.c],.5)}else son(o.c,false,g.suite?.6:.25)}else if(o.pouce&&duree(g.b-o.q)>.36){o.fait=-1;g.suite=0;g.ardeur=max(0,g.ardeur-.035);L.fier=false}}
   if(g.b>g.P.fin+1)finir()}
  else L.b+=d*1.6
  g.ardeur=max(0,g.ardeur-d*(g.mode==='air'?.012:g.t-g.der>3?.10:.02));public9(d);jeter(d);dessiner()}
 function public9(d){
  const B=X.bal;if(B?.public){B.b=max(0,L.b);B.b16=B.b%16;if(G.ardeur<.02&&G.mode==='libre'&&G.t-G.der>7)X.finir(false)}
  else if(!B&&!roomNow&&G.ardeur>.22&&(G.appel=(G.appel||0)-d)<0){G.appel=6;const danse=G.mode==='air'&&['ronde','gigue','ours'].includes(G.air);X.attrouper({h:G.h+.20,n:9,r:2.35,places:[[1.30,0],[-1.30,0],[1.72,.10],[-1.72,.10],[2.14,.20],[-2.14,.20],[2.58,.25],[-2.58,.25],[1.10,1.0],[-1.10,1.0],[1.50,1.05],[-1.50,1.05]],fait:n=>n.size<1?(danse?G.air+'12':'ronde12'):G.air==='berceuse'&&G.mode==='air'?'ecoute12':danse&&rand()<.35?G.air+'12':rand()<.3?'ecoute12':'tape12'})}
  if(B?.public&&B.t>2.5&&(G.sou=(G.sou??3)-d)<0&&G.ardeur>.45){G.sou=entre2(1.6,3.4);const q=B.gens.filter(q=>q.la&&!q.luth);if(q.length)lancer(q[floor(rand()*q.length)].n)}}
 const etoiles=r=>r>=.90?3:r>=.70?2:r>=.40?1:0
 function finir(){
  const g=G,r=g.P.total?g.juste/g.P.total:0,e=etoiles(r),avant=purse.airs[g.air]||0,neuf=e>avant,visite=partie.courante==='visite',gens=X.bal?.gens.filter(q=>q.la).length||0;if(neuf&&!visite)purse.airs[g.air]=e
  const tard=(L.paye??={})[g.air];let n=visite?0:e?min(9,e*2+min(3,floor(gens/2))):0;if(tard!==undefined&&t-tard<300)n=min(n,1);L.paye[g.air]=t;if(neuf&&!visite)n+=3*(e-avant);g.gagne+=n;if(n)gain(n,'La quête');for(let i=0;i<min(n,8);i++){const q=X.bal?.gens.filter(q=>q.la&&!q.luth);if(q?.length)later(()=>G&&lancer(q[i%q.length].n),i*140)}
  g.res={e,n,neuf,r,gens};g.mode='fin';cheer(.3+.25*e);L.fier=e>1;savePurse();for(const [i,f] of [523,659,784].slice(0,max(1,e)).entries())later(()=>tone(f,f*1.01,.25,'triangle',.05),i*150);signal('air',{k:g.air,ins:g.k,e});peindreBords()}
 let sous=null;const vols=[],zo=new T.Object3D()
 const lancer=n=>{if(!riche||!n)return;if(!sous){const g=new T.CylinderGeometry(.034,.034,.009,12);sous=new T.InstancedMesh(g,new T.MeshPhongMaterial({color:0xf2b632,specular:0xfff0b0,shininess:60}),12);sous.frustumCulled=false;sous.castShadow=false;sous.count=0;world.add(sous)}const w=toWorld(n.x,n.z),y=ground(n.x,n.z),A9=[w.x,y+.95*n.size,w.z],T9=.62+.12*rand(),B9=[a.x+(rand()-.5)*1.1-sin(a.h)*.8,a.floor+.012,a.z+(rand()-.5)*1.1-cos(a.h)*.8];vols.push({a:A9,b:B9,t:0,T:T9,w:rand()*9});if(vols.length>12)vols.shift();later(()=>{if(typeof coinSound==='function'&&G)tone(1760+300*rand(),2100,.09,'triangle',.03)},T9*1000)}
 function jeter(d){if(!sous)return;for(let i=vols.length-1;i>=0;i--)if((vols[i].t+=d)>4)vols.splice(i,1);sous.count=vols.length;sous.visible=vols.length>0;vols.forEach((o,i)=>{const u=min(1,o.t/o.T),v=clamp((o.t-o.T)/.32),h=.75*4*u*(1-u)+(u>=1?.10*4*v*(1-v):0);zo.position.set(mix(o.a[0],o.b[0],u),mix(o.a[1],o.b[1],u)+h,mix(o.a[2],o.b[2],u));zo.rotation.set((1-u)*11+(u>=1?0:o.w),o.w,(1-u)*7);zo.scale.setScalar(o.t>3.6?max(.001,(4-o.t)/.4):1);zo.updateMatrix();sous.setMatrixAt(i,zo.matrix)});if(vols.length)sous.instanceMatrix.needsUpdate=true}
 let U=null,C2=null,W2=0,H2=0,E2=1,fond=null
 const tailler=()=>{const w=min(620,innerWidth-(innerWidth>700?300:12)),h=Math.round(clamp(innerHeight*(innerWidth<innerHeight?.36:.43),176,350));if(w===W2&&h===H2)return;W2=w;H2=h;cadrer();E2=min(2,globalThis.devicePixelRatio||1);C2.width=Math.round(w*E2);C2.height=Math.round(h*E2);C2.style.width=w+'px';C2.style.height=h+'px';fond=null}
 function bati(){
  if(!dom)return;if(!U){
   U=make('div','');U.id='luth12';const h=make('div','tete12k'),n=make('b',''),e=make('span','etoiles12'),m=make('p','mot12');h.append(n,e,m);C2=make('canvas','planche12');const g=make('div','aides12 gauche12'),K=make('div','aides12');U.append(h,g,C2,K);Object.assign(U,{n,e,m,g,K});document.body.append(U)
   U.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.stopPropagation()});const lieu=e=>{const r=C2.getBoundingClientRect();return [floor((e.clientX-r.left)/r.width*5),(e.clientY-r.top)/r.height]}
   C2.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();enableAudio();if(!G)return;C2.setPointerCapture?.(e.pointerId);const [c,y]=lieu(e);G.tenus.set(e.pointerId,Object.assign(L.frapper(clamp(c,0,4),y<.46)||{},{c12:clamp(c,0,4)}))})
   C2.addEventListener('pointermove',e=>{const o=G?.tenus.get(e.pointerId);if(!o||G.mode==='air')return;const [c0,y]=lieu(e),c=clamp(c0,0,4);if(c===o.c12||G.k==='tambour')return;o.lacher?.();G.tenus.set(e.pointerId,Object.assign(L.frapper(c,y<.46,true)||{},{c12:c}))})
   for(const n of ['pointerup','pointercancel','lostpointercapture'])C2.addEventListener(n,e=>{const o=G?.tenus.get(e.pointerId);if(!o)return;if(G.mode!=='air')o.lacher?.();G.tenus.delete(e.pointerId)})}
  U.hidden=false;W2=0;tailler();peindreBords()}
 const bouton=(ico,nom,f,on)=>{const b=make('button','aide12'+(on?' su12':''));b.type='button';if(ico==='croix'){b.classList.add('fin12');const i=make('i','rond12');i.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 14L34 34M34 14L14 34"/></svg>';b.append(i)}else b.append(make('i','ico12 i-'+ico));b.append(make('span','',nom));b.onclick=f;return b}
 function peindreBords(){
  if(!U||!G)return;const g=G,A9=Z.airs[g.air],r=g.res;U.n.textContent=g.mode==='libre'?L.instruments[g.k].nom:A9.nom;const e=g.mode==='fin'?r.e:purse.airs[g.air]||0;U.e.replaceChildren(...(g.mode==='libre'?[]:[1,2,3].map(i=>make('i',i<=e?'la12':''))))
  U.m.textContent=g.mode==='libre'?(g.k==='tambour'?'Tape où tu veux. À gauche c\u2019est grave, à droite ça tinte.':'Joue ce que tu veux : tout va ensemble. En haut, c\u2019est plus aigu.'):g.mode==='air'?A9.sous:(r.e===3?'Superbe ! On t\u2019a entendu jusqu\u2019au port.':r.e===2?'Très joli ! Florimond a hoché la tête.':r.e===1?'Bien joué ! Encore une fois, et ce sera parfait.':'L\u2019air est sauvé, c\u2019est l\u2019essentiel. On recommence ?')+(r.n?' · '+r.n+' pièces':'')
  const i=L.airs.indexOf(g.air),suivant=L.airs[(i+1)%L.airs.length];U.g.replaceChildren(...purse.instruments.map(k=>bouton(L.instruments[k].ico,L.instruments[k].nom.split(' ')[1],()=>L.changer(k),k===g.k)))
  U.K.replaceChildren(g.mode==='libre'?bouton('note','Un air',()=>L.suivre(g.air)):bouton('note',g.mode==='fin'?'Encore':'Reprendre',()=>L.suivre(g.air)),bouton('plume','Air suivant',()=>{g.air=suivant;g.mode==='libre'?(g.mode='choix',L.suivre(suivant)):L.suivre(suivant)}),...(g.mode==='libre'?[]:[bouton('main','Jeu libre',()=>L.libre())]),Object.assign(bouton('croix','Terminer',()=>L.fermer()),{className:'aide12 fin12 fermer'}))}
 const alea=n=>{let s=n;return ()=>(s=s*16807%2147483647)/2147483647}
 function peindreFond(){
  const c=make('canvas','');c.width=C2.width;c.height=C2.height;const x=c.getContext('2d'),W=c.width,H=c.height,u=E2,r=alea(G.k.length*977+5),k=G.k,rr=(X9,Y,w,h,q)=>{x.beginPath();x.moveTo(X9+q,Y);x.arcTo(X9+w,Y,X9+w,Y+h,q);x.arcTo(X9+w,Y+h,X9,Y+h,q);x.arcTo(X9,Y+h,X9,Y,q);x.arcTo(X9,Y,X9+w,Y,q);x.closePath()}
  rr(2*u,2*u,W-4*u,H-4*u,20*u);x.save();x.clip();const g=x.createLinearGradient(0,0,0,H),T9=k==='luth'?['#e9c283','#c98f4c']:k==='flute'?['#8a4f28','#5e3115']:['#f1e0bd','#d6b787'];g.addColorStop(0,T9[0]);g.addColorStop(1,T9[1]);x.fillStyle=g;x.fillRect(0,0,W,H)
  if(k!=='tambour'){for(let i=0;i<110;i++){const a9=r()*W;x.strokeStyle=`rgba(${k==='luth'?'110,60,20':'30,12,4'},${.05+.13*r()})`;x.lineWidth=(.6+1.6*r())*u;x.beginPath();x.moveTo(a9,0);x.bezierCurveTo(a9+(r()-.5)*16*u,H*.3,a9+(r()-.5)*16*u,H*.7,a9+(r()-.5)*10*u,H);x.stroke()}}else for(let i=0;i<60;i++){x.fillStyle=`rgba(140,90,40,${.03+.05*r()})`;x.beginPath();x.ellipse(r()*W,r()*H,(20+60*r())*u,(10+26*r())*u,r()*3,0,7);x.fill()}
  if(k==='luth'){const cx=W/2,cy=H*.40,R0=min(W,H)*.27;for(const [q,cl] of [[1.10,'#3a1f10'],[1.04,'#e8b545'],[.98,'#2a150b']]){x.fillStyle=cl;x.beginPath();x.arc(cx,cy,R0*q,0,7);x.fill()}x.strokeStyle='#8a5a2c';x.lineWidth=2.4*u;for(let i=0;i<16;i++){const w=i*PI/8;x.beginPath();x.moveTo(cx+R0*.16*cos(w),cy+R0*.16*sin(w));x.quadraticCurveTo(cx+R0*.6*cos(w+.5),cy+R0*.6*sin(w+.5),cx+R0*.94*cos(w),cy+R0*.94*sin(w));x.moveTo(cx+R0*.16*cos(w),cy+R0*.16*sin(w));x.quadraticCurveTo(cx+R0*.6*cos(w-.5),cy+R0*.6*sin(w-.5),cx+R0*.94*cos(w),cy+R0*.94*sin(w));x.stroke()}x.fillStyle='#a9713c';x.beginPath();x.arc(cx,cy,R0*.17,0,7);x.fill()}
  const ligne=H*.80;if(k==='flute'){const g2=x.createLinearGradient(0,ligne-H*.17,0,ligne+H*.17);g2.addColorStop(0,'#6b3a1a');g2.addColorStop(.28,'#d39a5c');g2.addColorStop(.6,'#a4672f');g2.addColorStop(1,'#3f1f0c');x.fillStyle=g2;x.fillRect(0,ligne-H*.16,W,H*.32);for(const X9 of [.018,.965]){x.fillStyle='#e8b545';x.fillRect(W*X9,ligne-H*.17,W*.018,H*.34)}}
  if(k==='luth'){x.fillStyle='#2a150b';x.fillRect(0,ligne-5*u,W,10*u);x.fillStyle='#f3e2bd';x.fillRect(0,ligne-5*u,W,2.4*u)}
  for(let i=0;i<5;i++){const X9=(i+.5)*W/5,q=min(W/5*.36,H*.13);if(k==='flute'){x.fillStyle='#1c0c05';x.beginPath();x.ellipse(X9,ligne,q*.72,q*.62,0,0,7);x.fill();x.strokeStyle='#f0c78a66';x.lineWidth=2*u;x.beginPath();x.ellipse(X9,ligne+1.5*u,q*.76,q*.66,0,.2,2.9);x.stroke()}else if(k==='tambour'){const s=[1.0,.92,.84,.76,.68][i];x.fillStyle='#7a4a2a';x.beginPath();x.arc(X9,ligne-H*.04,q*1.32*s,0,7);x.fill();x.fillStyle='#f6ead0';x.beginPath();x.arc(X9,ligne-H*.04,q*1.16*s,0,7);x.fill();x.strokeStyle='#e8b545';x.lineWidth=3*u;x.beginPath();x.arc(X9,ligne-H*.04,q*1.25*s,0,7);x.stroke()}
   x.fillStyle=tons[i];x.globalAlpha=.9;x.beginPath();x.arc(X9,H-13*u,5*u,0,7);x.fill();x.globalAlpha=1}
  if(k!=='tambour'&&G.mode==='libre'){x.strokeStyle='#e8b54588';x.lineWidth=1.6*u;x.setLineDash([7*u,6*u]);x.beginPath();x.moveTo(12*u,H*.46);x.lineTo(W-12*u,H*.46);x.stroke();x.setLineDash([])}
  const o=x.createLinearGradient(0,0,0,H);o.addColorStop(0,'#1a0a0655');o.addColorStop(.16,'#1a0a0600');o.addColorStop(.9,'#1a0a0600');o.addColorStop(1,'#1a0a0677');x.fillStyle=o;x.fillRect(0,0,W,H);x.restore();x.lineWidth=5*u;x.strokeStyle='#2a140a';rr(3*u,3*u,W-6*u,H-6*u,19*u);x.stroke();x.lineWidth=2*u;x.strokeStyle='#e0ac48';rr(5.5*u,5.5*u,W-11*u,H-11*u,17*u);x.stroke();fond={c,mode:G.mode==='libre'}}
 function dessiner(){
  if(!C2||!G)return;tailler();if(!fond||fond.mode!==(G.mode==='libre'))peindreFond();const x=C2.getContext('2d'),W=C2.width,H=C2.height,u=E2,g=G,ligne=H*.80,v=H*.235,R0=min(W/5*.30,H*.115);x.clearRect(0,0,W,H);x.drawImage(fond.c,0,0)
  for(let i=0;i<5;i++){const X9=(i+.5)*W/5;if(g.k==='luth'){const A9=g.V[i]*7*u*sin(g.t*92+i),e=(4.2-.55*i)*u;for(const [w,c] of [[e+2.4*u,'#2a150b99'],[e,'#f7e3a4']]){x.lineWidth=w;x.strokeStyle=c;x.beginPath();x.moveTo(X9,6*u);x.quadraticCurveTo(X9+A9,H*.45,X9,ligne);x.lineTo(X9,H-22*u);x.stroke()}}
   else if(g.k==='flute'&&g.V[i]>.03){x.globalAlpha=min(1,g.V[i]);const q=x.createRadialGradient(X9,ligne,2*u,X9,ligne,R0*1.7);q.addColorStop(0,'#fff3c8');q.addColorStop(1,'#ffcf6a00');x.fillStyle=q;x.fillRect(X9-R0*2,ligne-R0*2,R0*4,R0*4);x.globalAlpha=1}
   else if(g.k==='tambour'&&g.V[i]>.03){x.globalAlpha=g.V[i]*.8;x.lineWidth=4*u;x.strokeStyle=tons[i];x.beginPath();x.arc(X9,ligne-H*.04,R0*(1+1.1*(1-g.V[i])),0,7);x.stroke();x.globalAlpha=1}
   if(g.mode==='air'){x.lineWidth=3*u;x.strokeStyle=tons[i];x.globalAlpha=.75+.25*g.flash[i];x.beginPath();x.arc(X9,ligne-(g.k==='tambour'?H*.04:0),R0*(1.05+.35*g.flash[i]),0,7);x.stroke();x.globalAlpha=1}}
  if(g.mode==='air'){const L0=ligne-(g.k==='tambour'?H*.04:0)
   for(const o of g.P.N){if(!o.pouce||o.fait===1)continue;const y=L0-(o.q-g.b)*v;if(y<-R0*2)break;if(y>H+R0)continue;const X9=(o.c+.5)*W/5,m=o.fait<0?.28:1;x.globalAlpha=m;if(o.d>1.4&&g.k!=='tambour'){x.fillStyle=tons[o.c]+'88';const h=(o.d-.4)*v;x.fillRect(X9-R0*.30,y-h,R0*.60,h)}x.fillStyle='#24100a';x.beginPath();x.arc(X9,y,R0*.98,0,7);x.fill();x.fillStyle=tons[o.c];x.beginPath();x.arc(X9,y,R0*.84,0,7);x.fill();x.fillStyle='#fff8';x.beginPath();x.ellipse(X9-R0*.26,y-R0*.34,R0*.28,R0*.17,-.6,0,7);x.fill();x.globalAlpha=1}
   if(g.b<0){x.fillStyle='#fff1c4';x.strokeStyle='#2a0c06';x.lineWidth=7*u;x.font=`${H*.34}px Rocker,Georgia,serif`;x.textAlign='center';x.textBaseline='middle';const s=String(max(1,min(4,Math.ceil(-g.b))));x.strokeText(s,W/2,H*.40);x.fillText(s,W/2,H*.40)}
   x.font=`${max(17,H2*.085)*u}px Germania,sans-serif`;x.textAlign='center';for(const o of g.mots){const k=o.t/.7;x.globalAlpha=1-k*k;x.lineWidth=5*u;x.strokeStyle='#2a0c06';x.fillStyle=o.e===2?'#ffe38a':o.e?'#fff1d0':'#e8c9a4';const X9=(o.c+.5)*W/5,y=L0-R0*1.7-26*u*k,bord=x.measureText(o.s).width/2+16*u,X8=clamp(X9,bord,W-bord);x.strokeText(o.s,X8,y);x.fillText(o.s,X8,y)}x.globalAlpha=1}}
 const touches=['Digit1','Digit2','Digit3','Digit4','Digit5'],autres=['KeyD','KeyF','KeyG','KeyH','KeyJ'],voie=k=>{const i=touches.indexOf(k);return i>=0?i:autres.indexOf(k)}
 if(dom&&typeof document.addEventListener==='function'){
  document.addEventListener('keydown',e=>{
   if($('#menu').open||paused||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;const k=e.code;if(!G){if(k==='KeyL'&&!e.repeat&&purse.instruments.length&&L.peut()){e.preventDefault();e.stopImmediatePropagation();enableAudio();L.ouvrir()}return}
   const c=voie(k);if(c>=0){if(!e.repeat){G.tenus.get(k)?.lacher?.();G.tenus.set(k,L.frapper(c,e.shiftKey)||{})}}else if(k==='Escape'||k==='KeyL')L.fermer();else if(k==='Enter'||k==='Space')L.suivre(G.air);else if(k==='ArrowRight'||k==='ArrowLeft'){const i=L.airs.indexOf(G.air);L.suivre(L.airs[floorMod(i+(k==='ArrowRight'?1:-1),L.airs.length)])}else return
   e.preventDefault();e.stopImmediatePropagation()},{capture:true});document.addEventListener('keyup',e=>{if(!G)return;const o=G.tenus.get(e.code);if(o){if(G.mode!=='air')o.lacher?.();G.tenus.delete(e.code)}},{capture:true})}
 depart.quand(()=>{if(typeof manette!=='object'||L.manette)return;L.manette=1;const p0=manette.pas,avant=new Array(17).fill(0),V9=[[14],[12,13],[15],[2],[0]];manette.pas=(g,d)=>{const la=i=>{const b=g.buttons?.[i];return (typeof b==='number'?b:b?max(+b.value||0,b.pressed?1:0):0)>.5?1:0},et=avant.map((_,i)=>la(i));if(!G||$('#menu').open){et.forEach((v,i)=>avant[i]=v);p0(g,d);return}
   V9.forEach((L9,c)=>{const v=L9.some(i=>et[i]),w=L9.some(i=>avant[i]),k='m'+c;if(v&&!w){enableAudio();G.tenus.get(k)?.lacher?.();G.tenus.set(k,L.frapper(c,et[5]||et[4])||{})}else if(!v&&w){if(G.mode!=='air')G.tenus.get(k)?.lacher?.();G.tenus.delete(k)}});const neuf=i=>et[i]&&!avant[i];if(neuf(1))L.fermer();else if(neuf(3)){const i=L.airs.indexOf(G.air);L.suivre(G.mode==='libre'?G.air:L.airs[(i+1)%L.airs.length])}else if(neuf(9))togglePause();et.forEach((v,i)=>avant[i]=v)}})
 wares.instruments={label:'Instruments',items:{}};if(!cadran12.malle.tabs.includes('instruments'))cadran12.malle.tabs.push('instruments')
 let vu=null
 panes.instruments=(body,cta)=>{
  const k=L.instruments[trying]?trying:vu||Object.keys(L.instruments).find(k=>!L.a(k))||'luth',o=L.instruments[k],su=L.a(k),manque=o.prix-purse.coins;body.className='pane mimes12';const g=make('div','grille12 trois12');g.append(...Object.entries(L.instruments).map(([id,q])=>{const b=make('button','ware'+(id===k?' on':'')+(L.a(id)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(id===k));b.append(make('i','ico12 i-'+q.ico),make('span','',q.nom),make('small','',L.a(id)?'À toi':q.prix+' pièces'));b.onclick=()=>{trying=vu=id;const y=body.scrollTop;renderSheet();body.scrollTop=y;essayer(id)};return b}))
  const l=make('div','airs12');l.append(make('h3','','Les airs que l\u2019on joue ici'),...L.airs.map(n=>{const p=make('div','air12');const e=make('span','etoiles12');for(let i=1;i<4;i++)e.append(make('i',i<=(purse.airs[n]||0)?'la12':''));p.append(make('b','',Z.airs[n].nom),e,make('small','',Z.airs[n].sous));return p}));body.replaceChildren(g,l)
  $('#sheetNote').textContent=o.note;cta.hidden=false;cta.disabled=su||manque>0;cta.textContent=su?'À toi':manque>0?'Il te manque '+manque+' pièces':'Acheter · '+o.prix;cta.onclick=()=>{if(!L.acheter(k))return;coinSound();cheer(.5);essayer(k);renderSheet()}}
 const essayer=k=>{poserTout();M.jouer(a,L.instruments[k].mime);L.essai={k,t:0,n:0};L.coup=[0,0]}
 {const s0=roam.step;roam.step=d=>{s0.call(roam,d);const e=L.essai;if(e){if(!sheet||sheet.tab!=='instruments'){L.essai=null;poserTout();if(!G&&a.mime12&&/^(luth|flute|tambour)12$/.test(a.mime12.cle))M.oublier(a)}else{e.t+=d;L.b=e.t*1.9;L.coup[0]*=Math.exp(-d*9);L.coup[1]*=Math.exp(-d*13);tenir(a,e.k);const n=floor((e.t-.35)/.26);if(n>=0&&n<8&&n!==e.der){e.der=n;const c=[0,2,3,4,3,2,1,0][n];L.coup[e.k==='tambour'?n%2:0]=1;L.case=c-2;if(e.k==='tambour'){const [m,v]=[['peau12',.9],['bord12',1],['bord12',1.2],['grelot12',1]][n%4];if(audioOn())grenier.voix(m,{g:.8,v})}else if(e.k==='flute')Z.souffler(gamme[c]+12,.55,0,.24);else Z.pincer(gamme[c],.9)}}}}}
 cadran12.sac.push(...Object.entries(L.instruments).map(([k,o])=>({cle:k,ico:o.ico,nom:o.nom,si:()=>L.a(k)&&roam.active,fait:()=>L.ouvrir(k)})))
 listeners.push(name=>{if((name==='round'||name==='town')){if(G)L.fermer();poserTout();L.essai=null}})
 {const p0=M.effets;M.effets=d=>{p0(d);for(const p of crew){const k=p.mime12?.cle,i=/^(luth|flute|tambour)12$/.exec(k||'')?.[1];if(p.id&&i&&!G&&!p.mime12.sort)tenir(p,i)}}}
}
//@@ gantelet.js
'use strict'
const gantelet27={}
{
 const G=gantelet27,H=mains27,{sin,cos,max,min,hypot,abs}=Math,DEC=joints.length
 if(H.faire&&H.moule&&!R.software&&typeof hue==='object'){
  const styles=new WeakMap(),formes=new Map(),nomsH=Object.fromEntries(Object.entries(hue).map(([k,v])=>[v,k]))
  G.style=p=>{const g=p.suit?.geometry;if(!g?.attributes?.dye||p.outfit!=='armure')return null;let s=styles.get(g);if(s!==undefined)return s
   const J=g.attributes.skinIndex,D=g.attributes.dye,os=joints.indexOf('fistR'),n={};for(let i=0;i<J.count;i++)if(J.getX(i)===os){const k=nomsH[Math.round(D.getX(i))];n[k]=(n[k]||0)+1}
   const L=Object.entries(n).sort((x,y)=>y[1]-x[1]);s=L.length?n.metal?'fer':L[0][0]:null;styles.set(g,s);return s}
  const moins=(x,y)=>[x[0]-y[0],x[1]-y[1],x[2]-y[2]],croix=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],norme=v=>{const l=hypot(...v)||1;return v.map(q=>q/l)},doux=(a9,b9,v)=>{const u=min(1,max(0,(v-a9)/(b9-a9)));return u*u*(3-2*u)}
  function forger(style){
   const P=[],N=[],D=[],J=[],W=[],I=[],m=H.moule(false,paumes27.fin),A=m.attributes,NV=5*9*7,NI=5*8*6*6,ongles=style==='peau',nv=A.position.count-(ongles?0:NV),ni=m.index.count-(ongles?0:NI),role=hue[style==='fer'?'leather':style],ton={fer:.50,leather:1.10,mail:1.02,peau:.96}[style]??1
   for(let i=0;i<nv;i++){const n=[A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i)],e=ongles?0:style==='mail'?.006:.003;P.push(A.position.getX(i)+n[0]*e,A.position.getY(i)+n[1]*e,A.position.getZ(i)+n[2]*e);N.push(...n);D.push(role,ton*(.55+.45*A.color.getY(i)),0);for(let k=0;k<4;k++){J.push(DEC+A.skinIndex.getComponent(i,k));W.push(A.skinWeight.getComponent(i,k))}}
   for(let i=0;i<ni;i++)I.push(m.index.getX(i))
   if(style==='fer'){
    const lame=(nu,nv9,f,os,matiere,t9)=>{const d0=P.length/3,Q=[];for(let j=0;j<=nv9;j++)for(let i=0;i<=nu;i++)Q.push(f(i/nu,j/nv9));const q=(i,j)=>Q[j*(nu+1)+i]
     for(let j=0;j<=nv9;j++)for(let i=0;i<=nu;i++){const du=moins(q(min(nu,i+1),j),q(max(0,i-1),j)),dv=moins(q(i,min(nv9,j+1)),q(i,max(0,j-1)));P.push(...q(i,j));N.push(...norme(croix(du,dv)));D.push(hue[matiere],t9(i/nu,j/nv9),0);J.push(DEC+os,0,0,0);W.push(1,0,0,0)}
     for(let j=0;j<nv9;j++)for(let i=0;i<nu;i++){const e=d0+j*(nu+1)+i,g=e+nu+1;I.push(e,e+1,g,e+1,g+1,g)}}
    const profil=[[0,.0015],[.06,.0060],[.40,.0078],[.86,.0092],[.95,.0104],[1,.0050]],bord=[[0,-.0020],[.02,.0088],[.40,.0090],[.86,.0096],[.95,.0106],[1,.0050]],dehors=(y,h,off)=>{const s=sin(h),c=-cos(h);let r=.19;for(let k=0;k<40;k++){const d=H.forme(s*r,y,c*r)-off;if(d<.0004)break;r-=max(.0006,d*.9)}return [s*r,y,c*r]}
    const eclat=(u,v,bas=.58)=>{const cote=abs(u*2-1);return (bas+(1.02-bas)*doux(.0,.35,v))*(1-.42*cote**2.4)*(v>.8?1.24:1)}
    const dos=(y0,y1,large,matiere,rab)=>lame(14,5,(u,v)=>{const [a9,o]=profil[Math.round(v*5)],h=(u*2-1)*large*(1-.10*a9);return dehors(y0+(y1-y0)*a9-(rab?.010*(1-abs(u*2-1)**2):0)*a9,h,o+.0015)},0,matiere,eclat)
    dos(.112,.040,1.28,'trim',0);dos(.054,-.041,1.20,'metal',1)
    const toit=(x,y,off)=>{let z=-.2;for(let k=0;k<40;k++){const d=H.forme(x,y,z)-off;if(d<.0004)break;z+=max(.0006,d*.9)}return z}
    H.chaines.forEach((c,q)=>{const pouce=q===4,n=c.n,k0=pouce?1:0
     for(let j=k0;j<3;j++){const O=c.J[j],D9=c.d[j],L=hypot(...moins(c.J[j+1],O)),k=n[0]*D9[0]+n[1]*D9[1]+n[2]*D9[2],e0=norme([n[0]-D9[0]*k,n[1]-D9[1]*k,n[2]-D9[2]*k]),la=croix(e0,D9),bout=j===2,s0=j===k0?(pouce?-.004:.009):-.007,s1=bout?L:L+.007,os=1+q*3+j,larg=pouce?1.35:1.42
      const ou=(h,s,r)=>[0,1,2].map(t9=>O[t9]+D9[t9]*s+(-e0[t9]*cos(h)+la[t9]*sin(h))*r),rayon=s=>c.r[j]+(c.r[j+1]-c.r[j])*min(1,max(0,s/L))
      lame(8,bout?8:5,(u,v)=>{const h=(u*2-1)*larg;if(!bout){const [a9,o]=(j===k0?bord:profil)[Math.round(v*5)],s=s0+(s1-s0)*a9;return ou(h,s,rayon(s)+o*.92)}
        const w=v*8;if(w<=4){const [a9,o]=[[0,.0015],[.10,.0058],[.5,.0072],[.8,.0076],[1,.0076]][Math.round(w)],s=s0+(s1-s0)*a9;return ou(h,s,rayon(s)+o*.92)}
        const f=(w-4)/4*PI/2,R9=c.r[3]+.0076;return ou(h*(1+.12*(w-4)/4),s1+R9*sin(f),R9*cos(f))},os,j%2^(pouce?1:0)?'trim':'metal',(u,v)=>eclat(u,bout?v*.7:v))}
     if(!pouce){const b=c.J[0],r=.0148,x9=b[0]*.93,y9=b[1]+.019,C=[x9,y9,toit(x9,y9,.0072)];lame(10,4,(u,v)=>{const h=tau*u,f=v*1.45;return [C[0]+r*cos(f)*sin(h),C[1]+r*cos(f)*cos(h),C[2]-r*.92*sin(f)]},0,'gold',(u,v)=>.72+.52*v)}})}
   const cote=gauche=>{const p=Float32Array.from(P),n=Float32Array.from(N),i9=Uint16Array.from(I);if(gauche){for(let i=0;i<p.length;i+=3){p[i]*=-1;n[i]*=-1}for(let i=0;i<i9.length;i+=3){const x=i9[i];i9[i]=i9[i+1];i9[i+1]=x}}
    const g=new T.BufferGeometry();for(const [k,x,w] of [['position',p,3],['normal',n,3],['dye',Float32Array.from(D),3],['skinIndex',Uint16Array.from(J),4],['skinWeight',Float32Array.from(W),4]])g.setAttribute(k,new T.BufferAttribute(x,w));g.setIndex(new T.BufferAttribute(i9,1));g.boundingSphere=new T.Sphere(new T.Vector3(0,-.04,.02),.42);return g}
   return [cote(true),cote(false)]}
  let anneau=null;const evase=y=>.0826+.150*max(0,y)
  const cercler=()=>{const P=[],N=[],D=[],I=[],n9=(v,p,q)=>{const l=hypot(...v)||1;P.push(...p);N.push(...v.map(x=>x/l));D.push(...q)}
   const grille=(nu,nv,f,role,ton)=>{const d0=P.length/3,Q=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)Q.push(f(i,j));const q=(i,j)=>Q[j*(nu+1)+i];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)n9(croix(moins(q(i===nu?1:i+1,j),q(i?i-1:nu-1,j)),moins(q(i,min(nv,j+1)),q(i,max(0,j-1)))),q(i,j),[hue[role],ton(i/nu,j/nv),0]);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const e=d0+j*(nu+1)+i,g=e+nu+1;I.push(e,e+1,g,e+1,g+1,g)}}
   const tour=(L,role,ton,n=28)=>grille(n,L.length-1,(i,j)=>{const h=tau*(i%n)/n,[r,y]=L[L.length-1-j];return [r*sin(h),y,-r*cos(h)]},role,ton)
   tour([[.060,-.006],[.0752,-.012],[.0790,-.0165],[.0824,-.0140],[.0838,-.004],[evase(.028)+.0010,.028],[evase(.060)+.0014,.060],[evase(.068)-.0002,.068],[evase(.069)-.0070,.069]],'leather',(u,v)=>.86+.10*sin(u*tau*5+v*3))
   for(const y of [-.0062,.0602])tour([[evase(y)+.0002,y-.0034],[evase(y)+.0034,y-.0014],[evase(y)+.0034,y+.0014],[evase(y)+.0002,y+.0034]],'leather',()=>.42)
   const corde=(A,B,C,r)=>grille(5,2,(i,j)=>{const c=[A,B,C][j],h=tau*(i%5)/5,t9=norme(moins(C,A)),n=[0,0,-1],b=norme(croix(t9,n));return [0,1,2].map(k=>c[k]+r*(cos(h)*n[k]*1+sin(h)*b[k]))},'lin',()=>1)
   for(let i=0;i<5;i++){const y=.001+i*.013,z=-evase(y);for(const k of [-1,1])corde([k*.021,y-.004,z+.0030],[0,y,z-.0036],[-k*.021,y+.004,z+.0030],.0026)
    for(const k of [-1,1])grille(6,3,(a9,b9)=>{const h=tau*(a9%6)/6,f=b9/3*PI/2;return [k*.0225+.0034*cos(f)*sin(h),y+.004*k+.0034*cos(f)*cos(h),z+.0032-.0034*sin(f)]},'gold',()=>1)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('dye',new T.Float32BufferAttribute(D,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(Array.from({length:P.length/3*4},(_,i)=>i%4?0:DEC),4));g.setIndex(I);g.computeBoundingSphere();return g}
  G.bracelet=p=>{if(!p.suit?.material)return null;const m=new T.Mesh(anneau??=cercler(),p.suit.material);m.castShadow=true;return m}
  G.forme=(style,i)=>{let L=formes.get(style);if(!L)formes.set(style,L=forger(style));return L[i]}
  G.prendre=p=>{const s=G.style(p);if(!s)return null
   const L=[0,1].map(i=>{const {os,sq}=H.squelette(!i),m=new T.SkinnedMesh(G.forme(s,i),p.suit.material);m.add(os[0]);m.bind(new T.Skeleton([...Array(DEC).fill(os[0]),...os],[...Array(DEC).fill(sq.boneInverses[0]),...sq.boneInverses]),new T.Matrix4());m.frustumCulled=false;m.castShadow=true;Object.assign(m,{os,gauche:!i});p.body.add(m);H.plier(m,'poing');m.visible=false
    return {i,m,b:group(p.body),la:false,W:new T.Vector3(),E:new T.Vector3(),O:new T.Vector3(),Q:new T.Quaternion(),neuf:true}});L.gants=s;return p.mains27=L}
 }else{G.style=()=>null;G.prendre=()=>null;G.bracelet=()=>null}
}
//@@ paumes.js
'use strict'
const paumes27={on:true,gestes:{},fin:.012,apres:[],place(p,i,v){const l=p.hands[i],o=p.mains27?.[i],b=l.hand.parent;b.updateWorldMatrix(true,false);return b.localToWorld(v.copy(o?.la&&o.voulu27||l.hand.position))},tient:()=>false}
{
 const P=paumes27,H=mains27,{min,max,abs,sin,cos,exp,acos,floor}=Math
 if(H.poser&&H.gestes&&H.preparer&&!R.software){
  const D4=(e,a,b,c,d=0)=>[0,1,2,3].map(i=>[e,a+d*i,b+d*i*.6,c])
  Object.assign(H.gestes,{
   repos:{d:[[.40,.24,.34,.20],[.30,.33,.42,.25],[.30,.41,.49,.29],[.42,.47,.54,.31]],p:[.14,-.18,.10,.24,.20]},
   ouverte:{d:D4(1.18,-.07,.05,.04),p:[-.12,.26,-.26,.02,.02]},
   jointe:{d:D4(.10,-.03,.05,.03),p:[.12,-.24,.06,.18,.14]},
   claque:{d:D4(.34,.03,.09,.07),p:[.0,-.02,.0,.10,.08]},
   pointe:{d:[[.10,-.04,.05,.03],[.05,1.26,1.46,.66],[.05,1.34,1.54,.72],[.05,1.38,1.58,.74]],p:[.50,-.86,.34,.52,.52]},
   patte:{d:D4(.95,.10,.95,.62),p:[-.02,.10,-.10,.50,.46]},
   accord:{d:[[.10,.66,1.02,.46],[.05,.74,1.10,.52],[.05,.78,1.12,.54],[.15,.84,1.08,.50]],p:[.46,-.62,.26,.16,.12]},
   pincer:{d:[[.25,.34,.66,.34],[.15,.40,.70,.36],[.15,.46,.74,.38],[.25,.54,.78,.40]],p:[.16,-.34,.10,.14,.10]},
   gratte:{d:[[.25,.72,.92,.50],[.15,.80,.96,.52],[.15,.86,1.0,.54],[.25,.70,.90,.46]],p:[.34,-.58,.18,.26,.20]},
   boule:{d:D4(.46,.40,.66,.40,.02),p:[.10,-.30,.10,.20,.16]},
   crochet:{d:[[.10,.26,1.18,.74],[.05,.26,1.22,.76],[.05,.30,1.24,.76],[.15,.86,1.38,.72]],p:[.52,-.80,.26,.40,.34]},
   trous:{d:[[.22,.20,.34,.20],[.12,.24,.36,.22],[.12,.26,.38,.22],[.24,.24,.34,.20]],p:[.62,-.92,.30,.10,.06]}})
  Object.assign(H.creux,{accord:[0,-.074,.050],pincer:[.004,-.150,.084],gratte:[.004,-.150,.084],trous:[.002,-.128,.052],boule:[0,-.066,.044],claque:[0,-.075,.044],crochet:[-.060,-.098,.058]})
  const G=P.gestes,fen=(x,a9,b9,c,d)=>ease((x-a9)/(b9-a9))-ease((x-c)/(d-c)),dans=(x,a9,b9)=>x>=a9&&x<b9
  const met=(w,g,px,py,pz,vx,vy,vz)=>{w.g=g;w.p.set(px,py,pz);if(vx===undefined)w.libre=true;else{w.libre=false;w.v.set(vx,vy,vz)}}
  const hanche=w=>met(w,'poing',-w.f,0,.25),haut=(w,g='ouverte',s=0)=>met(w,g,0,.04,-1,w.f*.12+s,1,.05),ciel=w=>met(w,'plat',0,1,-.12,w.f*.72,.10,-.68)
  const claquer=(w,k=1)=>{met(w,'claque',-w.f,.06,.10,-w.f*.05,.80+.05*w.f,-.60);w.o.x=-w.f*.062*k}
  const doigt=(w,vx,vy,vz)=>met(w,'pointe',-w.f*.55,-.83,0,vx,vy,vz)
  const armer=w=>{const s=typeof balle12==='object'?balle12.sorte:'';met(w,s==='baton'?'manche':s==='plume'?'pince':'boule',-.25,.55,-.80,.20,.80,.56)}
  Object.assign(G,{
   salut(w,f,x){if(f<0)return;if(dans(x,.16,1.22))met(w,'jointe',-.36,-.40,-.84,-.66,.74,-.06);else if(dans(x,1.22,1.72))met(w,'ouverte',-.10,.10,-1,.45,.85,-.25)},
   reverence(w,f,x){if(dans(x,.04,.46))met(w,'ouvre',0,.75,-.65);else if(f>0&&dans(x,.46,2.3))met(w,'pose',0,.05,1,-1,.16,0);else if(f<0&&dans(x,.46,2.4))met(w,'ouvre',0,.95,-.2)},
   rire(w,f,x){if(dans(x,.26,1.6)||f<0&&dans(x,1.6,2.9))met(w,'pose',-f*.12,0,1,-f,-.12,0);else if(f>0&&dans(x,1.6,2.86))met(w,'claque',-.1,-1,.1,-.25,-.15,-1);else if(f>0&&dans(x,2.86,3.4))met(w,'frotte',-.35,0,1,-.35,1,0)},
   applaudir(w,f,x){if(dans(x,.04,2.9))claquer(w)},
   coucou(w,f,x){const s=sin(tau*2.5*(x-.3)-.5)*.42;if(f>0&&dans(x,.12,2.5)||f<0&&dans(x,1.36,2.4))haut(w,'ouverte',s)},
   montrer(w,f,x){if(f<0){if(dans(x,.04,.88))met(w,'jointe',.05,-.94,-.12,1,.12,-.10);else if(x>1.0)hanche(w)}else if(dans(x,.84,2.6))doigt(w)},
   assis(w,f,x){const c=x%11,dos=x>6?fen(c,5.2,5.9,8.6,9.3):0;if(x<.3)return;if(dos>.5)met(w,'appui',0,-1,.05,f*.35,0,1);else met(w,'pose',-f*.1,-.95,.25,-f*.22,-.45,-1)},
   gratter(w,f,x){if(dans(x,2.04,2.95)){ciel(w);return}if(f<0){if(x>.2&&x<2.04)hanche(w);return}if(dans(x,.12,1.8)){const g=.5+.5*sin(tau*5.4*x)*fen(x,.36,.5,1.56,1.7);w.m='griffe';w.n='souple';w.u=1-g*.8;met(w,null,-1,-.18,.22,-.25,1,.05)}},
   pleurer(w,f,x){if(dans(x,.14,3.45)){met(w,'coupe',f*.10,0,1,-f*.22,1,-.04);w.o.set(-f*.075,.115,.015)}else if(f>0&&dans(x,3.45,4.05))met(w,'frotte',-.30,0,1,-.5,.9,0)},
   bouder(w,f,x){if(x>.12)met(w,f>0?'pose':'souple',0,.06,1,-f,.14*f+.10,.05)},
   ronfler(w,f,x){const c=x<.5?0:(x-.5)%8.4;if(dans(c,6.12,7.8))haut(w,'ouverte');else met(w,'souple',-f,0,.25)},
   epee(w,f,x){if(f<0&&dans(x,.2,3))hanche(w)},
   haka(w,f,x){const b=(x-.1)/.56,un=(t9,l=.5)=>b>t9-l&&b<t9+.45
    if(b<3.6)met(w,'claque',-f*.1,-.55,.85,-f*.12,-.85,-.5);else if(b<5.75)met(w,'ouverte',0,.06,-1,f*.1,1,-.12);else if(b<7.9)met(w,'poing',0,0,1)
    else if(b<9.95){const g=un(8.3)?-1:un(9.3)?1:0;if(g===f)met(w,'poing',0,0,1);else if(g)met(w,'claque',-f*.75,-.5,.3,-f*.5,.55,-.6)}
    else if(b<12.75)haut(w,'ouverte',.12*sin(tau*2.4*b));else if(b<15)met(w,'patte',-f*.35,-.12,-.92,-f*.15,.85,-.5)},
   ronde(w,f,x){const b=(x*112/60)%16;if(b<7.9)met(w,'anse',0,.1,-1);else if(b<11.6)f>0?haut(w,'ouverte',.3*sin(tau*b)):hanche(w);else if(b<13.7)claquer(w);else if(b>14.05)haut(w)},
   gigue(w,f,x){const b=(x*2)%16;if(b<7.8)hanche(w);else if(b<11.9)haut(w,'ouverte',.2*f*sin(tau*b));else if(b<14)met(w,'pose',0,.05,1,-f,.2,0);else met(w,'ouverte',0,.35,-.94,f*.7,.7,-.2)},
   ours(w,f,x){const b=(x*88/60)%16;if(dans(b,4,7.8))met(w,'pose',0,-.05,1,-f,-.15,0);else met(w,'patte',-f*.15,-.18,-.95,f*.1,.92,-.35)},
   veille12(w,f){met(w,'pose',-f*.1,-.9,.35,-f*.2,-.6,-.9)},
   ordre12(w,f,x){if(f>0&&dans(x,.06,1.3))doigt(w,-.1,-.25,-1);else G.veille12(w,f)},
   bas12(w,f,x){if(f>0&&dans(x,.04,1.95))met(w,'jointe',0,-1,.05,-.2,.05,-1);else G.veille12(w,f)},
   tends12(w,f){if(f<0)met(w,'plat',0,1,0,.12,-.05,-1);else G.veille12(w,f)},
   rond12(w,f,x){if(f>0&&dans(x,.08,2.1))doigt(w,-.05,-.72,-.70);else G.veille12(w,f)},
   meurs12(w,f,x){if(f>0&&dans(x,.08,2.0))met(w,'souple',.1,.12,-1,-1,.35,.05);else if(f<0&&dans(x,.08,2.0))met(w,'ouverte',0,.2,-1,-.9,.45,0)},
   penche12(w,f,x){if(f<0&&dans(x,1.2,2.9))met(w,'souple',0,-1,0,.1,-.2,-1);else G.veille12(w,f)},
   joie12(w,f,x){if(dans(x,.12,1.5))haut(w,'ouverte',.25*sin(x*22))},
   anneau12(w,f,x){if(f<0)met(w,'manche',-f,0,.2);else if(mimes12.de&&w.haut)haut(w)},
   tape12(w,f,x){if(x>.1)claquer(w)},
   epaule12(w,f,x){if(f>0&&dans(x,.06,1.0))met(w,'claque',-.2,-.95,.2,-1,.05,.25)},
   porteur12(w,f){hanche(w)},
   souffle12(w,f,x){if(dans(x,.1,1.7))met(w,'coupe',-f*.86,.05,.50,-f*.12,.62,-.78);else if(dans(x,2.3,5.2))ciel(w)},
   compte12(w,f){if(f>0)doigt(w);else G.veille12(w,f)},
   boucle12(w,f,x){if(f>0&&dans(x,.08,3.1))met(w,'pointe',0,0,-1,0,1,-.25)},
   caresse12(w,f,x){if(dans(x,.3,3.8)&&w.loin)met(w,'souple',0,-1,.05,-f*.1,-.12,-1);else G.veille12(w,f)},
   epingle12(w,f,x){if(dans(x,.3,2.2))met(w,'pince',-f*.7,-.5,-.25,-f*.25,-.2,-1);else G.veille12(w,f)},
   lance12(w,f,x){if(f>0)x<.26?met(w,'anse',0,.2,-1):met(w,'ouverte',0,-.75,-.65,-.1,.15,-1)},
   vise12(w,f){if(f>0)armer(w);else met(w,'ouverte',.10,-.55,-.84,.12,.60,-.78)},
   jette12(w,f,x){if(f<0)return;if(x<.17)armer(w);else met(w,'ouverte',-.2,-.8,-.6,-.1,.1,-1)},
   suit12(w,f){G.veille12(w,f)}})
  const mI=new T.Matrix4(),rI=new T.Matrix4(),prise=()=>({cle:'',geste:'',P:new T.Vector3(),D:new T.Vector3(),vers:new T.Vector3(),O:new T.Vector3(),Q:new T.Quaternion(),y:new T.Vector3(),paume:false,libre:false}),LL=typeof luthier12==='object'?luthier12:null
  const la=(q,x,y,z)=>q.P.set(x,y,z).applyMatrix4(mI),sens=(v,x,y,z)=>v.set(x,y,z).applyMatrix4(rI).normalize(),saisir=(w,k,p,geste,paume)=>{LL.lieu(p,k,mI);rI.extractRotation(mI);const q=w.tenue;q.cle=k;q.geste=geste;q.paume=paume;q.libre=false;q.plie=.9;w.q=q;w.g=geste;return q}
  if(LL?.lieu)Object.assign(G,{
   luth12(w,f,x,S,o,p){if(x<.12)return;const c=LL.coup[0],g=LL.case||0
    if(f<0){const q=saisir(w,'luth',p,'accord',false);la(q,0,.385-.040*g+.004*sin(x*5),.004);sens(q.D,0,1,0);w.pole=[-.75,-.95,.25];for(let i=0;i<4;i++)w.doigts[i]=i===(g+2)%4?-.10:.16+.05*sin(x*2+i)}
    else{const q=saisir(w,'luth',p,'pincer',true);la(q,-.012-.030*c,-.030,-.0150);sens(q.D,.10,0,1);sens(q.vers,-.86,.50,0);w.pole=[1,-.25,.35];w.g=null;w.m='pincer';w.n='gratte';w.u=min(1,c*1.4)}},
   flute12(w,f,x,S,o,p){if(x<.12)return;const c=LL.coup[0],g=LL.case||0,q=saisir(w,'flute',p,'trous',true);la(q,0,f<0?.062:-.108,-.0165);sens(q.D,0,0,1);sens(q.vers,-f,f<0?.10:.16,.02);w.pole=[f*.95,-.75,.15];for(let i=0;i<4;i++)w.doigts[i]=(f<0?i+1:i-1)===g+2-(f<0?0:2)&&c>.05?.42*min(1,c*2):0},
   tambour12(w,f,x,S,o,p){if(x<.12)return;const c=LL.coup[f<0?0:1],q=saisir(w,'tambour',p,'claque',true),h=.018+.40*c*(1-c);la(q,f*.078,.0850+h,.006);sens(q.D,f*.06,-1,-.30-h*2);sens(q.vers,-f*.16,.12+h*3,-1);w.pole=[f*.95,-.55,.35]}})
  const T9=P.tenues={},tenir=(w,cle,geste,B,x,y,z)=>{const q=w.tenue;q.cle=cle;q.geste=geste;q.paume=q.libre=false;q.plie=.9;w.base.copy(B);q.P.copy(B);q.P.x+=x;q.P.y+=y;q.P.z+=z;w.q=q;w.g=geste;return q}
  const vB=new T.Vector3(),vC=new T.Vector3(),b0=new T.Vector3(),qB=new T.Quaternion(),B1=()=>b0;T9.peche=(w,f,p)=>{const j=pastime,c=pecheur.prise,B=B1(p);if((j.lift||0)>.3){met(w,'plat',f*.10,1,.10,-f*.45,-.05,-1);return}if((j.arrive||0)<.35)return
   if(f>0){const q=tenir(w,'canne','manche',B,...c.droite);q.D.set(...c.axe);w.pole=[.9,-.75,.25];w.objet=rod;return}
   if(j.state==='vol')return
   if(j.state==='lutte'&&held){c.bouton(vB);const q=tenir(w,'tour','pince',B,vB.x,vB.y,vB.z);q.paume=true;q.D.set(.55,-.45,-.70);q.vers.set(.62,-.05,-.78);w.pole=[-.9,-.75,.2]}else{const q=tenir(w,'canne','manche',B,...c.gauche);q.D.set(...c.axe);w.pole=[-.9,-.8,.2]}}
  T9.banc=(w,f,p)=>{const k=p.siege||0,l=p.legs?.[f>0?1:0];if(k<.6||!l?.knee)return;p.body.updateWorldMatrix(true,false);l.knee.updateWorldMatrix(true,false);const q=w.tenue,K=p.body.worldToLocal(vB.setFromMatrixPosition(l.knee.matrixWorld));q.cle='banc';q.geste='pose';q.paume=true;q.libre=false;q.P.set(K.x+f*.010,K.y+.098,K.z+.085);q.D.set(f*.10,-1,-.10);q.vers.set(-f*.22,-.20,-1);w.q=q;w.g='pose';w.pole=[f*1,-.25,.45]}
  T9.hamac12=T9.banc
  T9.coffre12=(w,f,p)=>{const j=pastime;if(!(j.tient>.2))return;const q=tenir(w,'coffre','bord',b0,0,0,0);q.paume=true;p.body.worldToLocal(vB.copy(j.prises[f>0?1:0]));q.P.copy(vB);p.body.getWorldQuaternion(qB).invert();q.D.copy(j.Y).applyQuaternion(qB);q.vers.copy(j.Z).applyQuaternion(qB);w.pole=[f*.9,-.5,.35]}
  T9.arc=(w,f,p)=>{const j=pastime,A=j.arc,k=j.leve?.x||0;if(!j.O||!A||(j.arrive||0)<.6)return;p.body.updateWorldMatrix(true,false);mI.copy(p.body.matrixWorld).invert().multiply(town.matrixWorld).multiply(A.g.matrix);rI.extractRotation(mI)
   if(f<0){const q=tenir(w,'arc','manche',vB.set(0,archerie12.main,.004).applyMatrix4(mI),0,0,0);sens(q.D,0,1,0);w.pole=[-.9,-.6,.25];return}
   if(j.suit>0){met(w,'ouvre',-.75,-.1,-.6,0,.12,-1);return}if(j.prend>0&&j.prend<.97){met(w,j.prend<.5?'ouvre':'pince',-.8,-.3,-.4,.1,j.prend<.5?-.7:.2,-.9);return}
   const q=tenir(w,'corde','crochet',vB.set(0,0,A.coche.z).applyMatrix4(mI),0,0,0),h9=1.05*(1-ease(clamp(k*1.25))),c9=cos(h9),s9=sin(h9);q.paume=true;sens(q.D,-c9,0,s9);sens(q.vers,-s9,0,-c9);w.pole=[.9,mix(-.7,.25,k),.45]}
  T9.jardin=(w,f,p)=>{const j=pastime,x=j.x||0
   if(j.geste==='semer'){if(!dans(x,.14,1.66))return;if(f<0)met(w,'coupe',0,1,-.08,.42,.02,-.90);else{w.m='pince';w.n='ouvre';w.u=.30+.30*sin(x*21);met(w,null,-.12,-.98,-.12,-.26,-.34,-.90);w.u=clamp(w.u)}return}
   if(j.geste==='cueillir'){if(x<.40)met(w,'ouvre',-f*.8,-.5,-.2,-f*.05,-.75,-.65);else if(x<.80)met(w,'manche',-f*.8,-.5,-.2,-f*.05,-.75,-.65);else if(x<1.08)met(w,'coupe',-f*.55,.82,-.1,f*.05,.10,-1);else if(f<0){if(x<2.3)hanche(w)}else if(x<2.36)met(w,'coupe',-.12,.95,-.28,-.16,.42,-.88);return}
   if(j.geste==='soulever'){const e=potager12.enlace?.();if(!e||x>3.94){if(x<4.5)met(w,'ouverte',-f*.9,-.25,-.35,f*.05,-.2,-.98);return}
    if(x<.26){met(w,'ouvre',-f,-.1,-.05,0,-.45,-.89);return}
    p.body.updateWorldMatrix(true,false);const q=tenir(w,'courge','panse',p.body.worldToLocal(vC.copy(e.c)),0,0,0),R=e.R,u=e.u,c=cos(p.h),s=sin(p.h),l=f*mix(.95*R,.44,u),y=mix(.60*R,.055,u),r=mix(.29*R,.0,u);q.paume=true
    vB.set(e.c.x+c*l+s*r,e.c.y+y,e.c.z-s*l+c*r);p.body.worldToLocal(vB);q.P.copy(vB);p.body.getWorldQuaternion(qB).invert()
    q.D.set(-f*mix(.93,.90,u),mix(.10,.36,u),mix(-.30,.0,u)).normalize();vB.set(c*q.D.x+s*q.D.z,q.D.y,-s*q.D.x+c*q.D.z).applyQuaternion(qB);q.D.copy(vB)
    q.vers.set(-f*mix(.22,.20,u),mix(-.22,.95,u),mix(-.95,-.12,u)).normalize();vB.set(c*q.vers.x+s*q.vers.z,q.vers.y,-s*q.vers.x+c*q.vers.z).applyQuaternion(qB);q.vers.copy(vB)
    w.pole=[f*.9,-.6,.2]}}
  T9.jardin.avant=()=>potager12.suivreMains?.()
  T9.arrosoir=(w,f)=>{const k=potager12.verse.k,h=.06+.66*k,s=sin(h),c=cos(h),en=(q,x,y,z)=>q.P.set(b0.x+x*1.3,b0.y+(y*c+z*s)*1.3,b0.z+(z*c-y*s)*1.3)
   if(f>0){const q=tenir(w,'arrosoir','anse',b0,0,0,0);en(q,0,.002,.022);q.D.set(0,s,c);w.pole=[.92,-.90,.30];return}
   if(k>.25)met(w,'souple',.10,-.94,-.20,.30,-.10,-1)}
  T9.arrosoir.avant=()=>potager12.suivreOutil?.()
  T9.bras=(w,f,p)=>{const j=pastime;if(!j.main||j.time<.12)return;const m=clamp(j.mv,-1,1),h=m*1.12,c=cos(h),s=sin(h),q=tenir(w,'bras',f>0?'anse':'pose',b0,0,0,0),tour=(v,x,y,z)=>v.set(x*c-y*s,x*s+y*c,z).normalize();q.paume=true
   if(f>0){q.P.copy(p.body.worldToLocal(vB.copy(j.main)));tour(q.D,-.90,-.04,-.42);tour(q.vers,-.30,.62,-.72);w.pole=[.35,-1,.10]}
   else{q.P.copy(p.body.worldToLocal(vB.copy(j.table)));q.D.set(0,-1,-.04);q.vers.set(.30,.02,-.95);w.pole=[-.9,-.35,.5]}}
  T9.patin=(w,f)=>{const s=patinage12.sorte;if(s&&s!=='arabesque'&&patinage12.u>.45)met(w,'pose',f*.05,0,1,-f*.94,.30,.05);else met(w,'ouvre',0,-.96,-.26,f*.96,.10,-.22)}
  T9.quilles=(w,f,p)=>{const j=pastime;if(!(j.kb>.3))return;if(!quilles12.main?.(vB)){if(f>0&&j.jet>0)met(w,'ouverte',-.2,.75,-.62,-.05,.62,-.78);return}
   p.body.worldToLocal(vB);const R=quilles12.RB,u=ease(j.arme.x||0),q=tenir(w,'boule','ouvre',b0,0,0,0);q.paume=true
   if(f<0){if(u>.25)return;q.D.set(.62,.60,-.50);q.vers.set(.45,-.05,-.89)}else{const e=j.jet>0?1:ease(clamp(u*2.5)),h=Math.atan2(-b0.z,.50-b0.y);q.D.set(-.30*(1-e),mix(.72,sin(h),e),mix(-.62,-cos(h),e));q.vers.set(-.45*(1-e),mix(-.05,-cos(h),e),mix(-.89,-sin(h),e))}
   q.D.normalize();q.P.copy(vB).addScaledVector(q.D,-R*.99);w.pole=[f*.95,-.45,.35]}
  T9.quilles.avant=()=>quilles12.suivre?.()
  T9.boules=(w,f,p)=>{const B=boules12;if(f<0){if(B.ramasse>0)met(w,'coupe',.55,.55,-.6,.3,-.55,-.78);else if(B.vise>0)met(w,'ouverte',.10,-.62,-.78,.12,.55,-.82);return}
   if(B.ramasse>0)met(w,'coupe',-.55,.55,-.6,-.3,-.55,-.78);else if(B.vise>0||B.geste>.22)met(w,'boule',-.25,.55,-.80,.20,.80,.56);else if(B.geste>0)met(w,'ouverte',-.05,-.72,-.69,-.08,.12,-.99);else if(B.mains)met(w,'boule',-.62,.35,-.70,-.25,-.70,-.67)}
  T9.colis=(w,f,p)=>{if(f>0)return;const k=courrier12.tenu,B=p.mains27[0].voulu27
   if(k==='lettre'||k==='ruban'){const q=tenir(w,'colis','pince',B,0,k==='lettre'?-.062:-.066,0);q.paume=true;q.D.set(.96,0,-.28);q.vers.set(.24,-.94,-.22)}
   else if(k==='oeufs'){const q=tenir(w,'colis','anse',B,0,-.062,0);q.D.set(0,0,-1)}
   else{const q=tenir(w,'colis','manche',B,0,-.060,0);q.D.set(.10,.98,-.10)}
   w.pole=[-.75,-.5,.45]}
  T9.colis.avant=()=>courrier12.suivre?.()
  const auMonde=(p,v)=>v.applyQuaternion(p.body.getWorldQuaternion(qB).invert()),sol=(w,p,g,dx,dz,haut9=-1)=>{const c=cos(p.h),s=sin(p.h);met(w,g,0,0,0,0,0,0);auMonde(p,w.p.set(0,haut9,0));auMonde(p,w.v.set(dx*c+dz*s,0,-dx*s+dz*c))},buste=(w,f,y=.14,z=.05)=>{met(w,'pose',0,.05,1,-f,y,.05);w.o.z=z}
  const PORTRAIT={
   fiere:hanche,bras:(w,f)=>buste(w,f,f>0?.22:-.02),coeur:(w,f)=>{if(f>0)buste(w,f,.26)},songe:(w,f)=>{if(f<0)buste(w,f,.10);else met(w,'pense',-.25,.05,1,-.22,1,.02)},salut:(w,f)=>f>0?haut(w):hanche(w),viens:(w,f)=>f>0?met(w,'ouvre',-.15,1,-.25,-.25,.22,-1):hanche(w),dos:hanche,
   hercule:(w,f)=>met(w,'poing',-f,0,.10),rire:(w,f)=>buste(w,f,-.12),victoire:(w,f)=>met(w,'poing',-f*.35,0,-1),bond:w=>haut(w),course:(w,f)=>met(w,'poing',-f,0,.05),danse:(w,f)=>f>0?haut(w,'souple',-.2):met(w,'souple',0,-1,.1,.75,.05,-.6),vol:(w,f)=>met(w,'ouverte',0,-1,-.05,f,.12,-.10),
   heros:(w,f,p)=>f>0?sol(w,p,'appui',-.2,-1):met(w,'ouverte',0,-.6,.7,-1,.2,.3),ciel:hanche,epaule:hanche,plante:hanche,garde:(w,f)=>met(w,'poing',-f,0,-.1),fente:(w,f)=>met(w,'ouverte',0,-1,0,f*.6,.1,.6),serment:hanche,
   assise:(w,f,p)=>f>0?sol(w,p,'pose',-.25,-1):sol(w,p,'appui',-.5,.8),tailleur:(w,f,p)=>sol(w,p,'pose',-f*.15,-1),boude:(w,f)=>buste(w,f,f>0?.22:-.02),repos:(w,f,p)=>sol(w,p,'appui',f*.35,.9),sieste:(w,f)=>buste(w,f,-.10,.03),ventre:(w,f,p)=>{sol(w,p,'coupe',-f*.35,-.8,1)},endormie:(w,f,p)=>sol(w,p,'souple',-f*.1,-1),
   dosados:(w,f)=>buste(w,f,f>0?.22:-.02),amis:(w,f,p)=>f>0?sol(w,p,'souple',.35,-.9):hanche(w),amis2:(w,f,p)=>f<0?sol(w,p,'souple',-.35,-.9):hanche(w),tope:(w,f)=>f>0?met(w,'claque',0,.05,-1,.05,1,.10):hanche(w),ronde:(w,f)=>met(w,'anse',0,-.95,-.2,-f*.15,.1,-1),caresse:(w,f,p)=>sol(w,p,f>0?'souple':'pose',-f*.1,-1),calin:(w,f)=>{met(w,'pose',-f*.55,.12,.80,-f*.75,.30,-.35)}}
  T9.peintre12=(w,f,p)=>{if(p.ride)return;PORTRAIT[peintre12.actif?.pose]?.(w,f,p)}
  T9.peintre12.garde=true
  T9.remis=(w,f,p)=>{const g=quete13.placer?.(),coupe=quete13.montre==='coupe';if(!g||!coupe&&f<0)return;p.body.updateWorldMatrix(true,false)
   const q=tenir(w,'remis',coupe?'manche':'pince',p.body.worldToLocal(g.localToWorld(vB.set(coupe?f*.200:0,coupe?.105:.262,0))),0,0,0);if(coupe)q.D.set(0,1,0);else{q.paume=true;q.D.set(-.80,-.05,.39);q.vers.set(-.30,.80,-.52)}w.pole=[f*.9,-.65,.2]}
  P.libre=p=>p!==a?null:typeof potager12==='object'&&potager12.verse?T9.arrosoir:typeof boules12==='object'&&boules12.on?T9.boules:typeof courrier12==='object'&&courrier12.tenu?T9.colis:typeof quete13==='object'&&(quete13.montre==='clef'||quete13.montre==='coupe')?T9.remis:null
  const prendre0=H.prendre,lacher0=H.lacher,grain=(p,h)=>{for(const o of p.mains27||[]){const g=H.moule(!o.i,h);if(o.m.geometry!==g)o.m.geometry=g}}
  const nue=P.nue=(p,i)=>{const l=p.hands[i];return !!p.corps9&&!!l.nu&&!l.perdu&&!p.nippes?.gants&&(!l.decouvert||l.decouvert[1]>2)}
  const tient=(p,i)=>{const h=p.hands[i].hand;for(let k=1;k<h.children.length;k++)if(h.children[k].visible)return true;return false}
  const pres=p=>p===a?roam.active:p.mime12?dist(p,a)<14:typeof mannequin==='object'&&p===mannequin&&p.root.visible,veut=p=>P.on&&!!p.corps9&&pres(p)&&(nue(p,0)||nue(p,1))
  const gante=p=>P.on&&!!(p.mime12||p===a&&(pastime?P.tenues[pastime.kind]:P.libre(p)))&&p.outfit==='armure'&&pres(p)&&!nue(p,0)&&!nue(p,1)&&!!gantelet27.style(p)
  H.prendre=p=>{if(p.mains27?.gants)lacher0(p);const L=prendre0(p);if(L){p.pris27=true;grain(p,.0085)}return L}
  H.lacher=p=>{p.pris27=false;if(p.mains27&&P.on&&H.pret(P.fin)&&veut(p)){grain(p,P.fin);for(const o of p.mains27)o.Q27=null;return}lacher0(p)}
  const V=()=>new T.Vector3(),W={g:null,p:V(),v:V(),o:V(),libre:true,f:1,m:null,n:null,u:0,loin:false,haut:false,q:null,tenue:null,pole:null,doigts:[0,0,0,0],base:V(),objet:null},pc=V(),leve={d:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],p:[0,0,0,0,0]},u0=V(),F9=V(),A9=V(),M9=V(),po=V(),OO=V(),Q9=new T.Quaternion(),LIM=.80
  const cacher=(p,i)=>{const o=p.mains27[i];if(!o.la)return;o.la=false;o.Q27=null;o.m.visible=o.b.visible=false;p.hands[i].b.fist.scale.setScalar(1)}
  P.suivre=(p,d)=>{
   if(p.pris27)return;const fer=gante(p);if(!fer&&!veut(p)||!H.pret(P.fin)){if(p.mains27)lacher0(p);return}
   if(p.mains27&&!!p.mains27.gants!==fer)lacher0(p)
   if(!p.mains27){if(!(fer?gantelet27.prendre(p):prendre0(p)))return;if(!fer)grain(p,P.fin)}
   const m=p.mime12&&!p.mime12.sort?p.mime12:null
   const jeu=p===a&&!m?pastime?P.tenues[pastime.kind]:P.libre(p):null
   for(let i=0;i<2;i++)(p.mains27[i].voulu27??=V()).copy(p.hands[i].hand.position)
   if(jeu){b0.copy(p.hands[1].hand.position);jeu.avant?.(p,d)}
   for(let i=0;i<2;i++){
    const l=p.hands[i],o=p.mains27[i],f=l.f;if(l.perdu||!fer&&!nue(p,i)||(!jeu||jeu.garde)&&tient(p,i)){cacher(p,i);continue}
    A9.copy(l.shoulder.position);M9.copy(l.hand.position);u0.subVectors(M9,l.elbow.position).normalize()
    W.f=f;W.m=W.n=W.q=W.pole=W.objet=null;W.tenue=o.tenue27??=prise();W.doigts.fill(0);W.o.set(0,0,0);W.base.set(0,0,0);W.loin=M9.z<-.42;W.haut=M9.y>.7;met(W,fer?'poing':p.ride?'manche':'repos',-f,0,.25);if(m)G[m.cle]?.(W,f,m.x,m.X,m.o,p);else if(jeu)jeu(W,f,p,d)
    if(W.libre)F9.copy(u0);else{F9.copy(W.v).normalize();const c=clamp(F9.dot(u0),-1,1),w=acos(c);if(w>LIM){const s=sin(w)||1,k=LIM/w;F9.multiplyScalar(sin(k*w)/s).addScaledVector(u0,sin((1-k)*w)/s).normalize()}}
    if(p.ride&&!m)Q9.copy(l.b.fist.quaternion);else H.poserA(W.p,F9,Q9)
    const neuf=!o.Q27,k=neuf?1:1-exp(-d*15);if(neuf){o.Q27=Q9.clone();o.O27=W.o.clone()}else{o.Q27.slerp(Q9,k);o.O27.lerp(W.o,k)}
    po.copy(l.elbow.position).sub(OO.copy(A9).add(M9).multiplyScalar(.5));if(po.lengthSq()<1e-5)po.set(f*.8,-.5,.2);po.normalize();OO.copy(M9).add(o.O27);Q9.copy(o.Q27);let g=W.g?H.gestes[W.g]:H.meler(W.m,W.n,W.u)
    o.pr27=clamp((neuf?0:o.pr27||0)+(W.q?d*3.4:-d*4));if(W.q){H.chercher(A9,pc.set(...(W.pole||[f*.9,-.6,.2])),f,W.q);o.dit27=W.q;(o.base27??=V()).copy(W.base);for(let k=0;k<4;k++){for(let j=0;j<4;j++)leve.d[k][j]=g.d[k][j];leve.d[k][1]-=W.doigts[k]}for(let k=0;k<5;k++)leve.p[k]=g.p[k];g=leve}
    if(o.pr27>0&&o.dit27){const e=ease(o.pr27),q=o.dit27;pc.copy(q.O).sub(o.base27);if(!o.Oq27){o.Oq27=pc.clone();o.Qq27=q.Q.clone()}else{const z=1-exp(-d*26);o.Oq27.lerp(pc,z);o.Qq27.slerp(q.Q,z)}OO.lerp(pc.copy(o.Oq27).add(o.base27),e);Q9.slerp(o.Qq27,e);po.lerp(q.pole,e).normalize()}else o.Oq27=null
    H.poser(p,i,OO,Q9,[po.x,po.y,po.z],neuf?0:d);if(W.objet)W.objet.position.copy(M9).sub(l.hand.position);H.plier(o.m,g,neuf?1:1-exp(-d*(W.q?24:18)))}
   if(p===a)for(const f of P.apres)f(p,d)}
  const c0=V(),q0=new T.Quaternion();P.tient=(p,i,o,pose='boule',r=0,q)=>{const m=p.mains27?.[i];if(!m?.la)return false;p.body.updateWorldMatrix(true,false);m.m.updateWorldMatrix(false,false);const [x,y,z]=H.creux[pose];o.position.copy(m.m.localToWorld(c0.set(x,y,z+r)));m.m.getWorldQuaternion(q0);o.quaternion.copy(q?q0.multiply(q):q0);return true}
  {const anime=animate;animate=function(p,d){anime(p,d);if(p.mains27||p.mime12||p===a&&(pastime||P.libre(p))||veut(p))P.suivre(p,d)}}
  let commence=false;const commencer=()=>{if(commence||H.pret(P.fin))return;commence=true;etaler(H.preparer(P.fin),'paumes27')};if(typeof later==='function')listeners.push((name,e)=>{if(name==='town'&&e?.open||name==='room')later(commencer,name==='room'?300:2600)})
 }
}
//@@ concours.js
'use strict'
const concours12={en:null,medailles:['','bronze','argent','or']}
{
 const K=concours12,D=dressage12,X=complices12,M=mimes12,Z=menestrel12,E9=echos12,O=D.outils,riche=!R.software,dom=typeof document.createElement==='function'&&!!document.body
 const ranger=()=>{const o=purse.concours,r={};if(o&&typeof o==='object')for(const k in wares.compagnon.items)if(k!=='seul'&&+o[k]>0)r[k]=clamp(floor(+o[k]),1,3);purse.concours=r};suitesBourse.push(ranger);ranger()
 K.medaille=(k=X.kind())=>purse.concours[k]||0
 const C0=K.lieu={x:9.6,z:66.5,panneau:[13.6,70.4]},T2=(u,v)=>({x:C0.x+u,z:C0.z+v}),W2=(u,v)=>toWorld(C0.x+u,C0.z+v),cap=(du,dv)=>gateAngle+atan2(-du,-dv)
 const BLEU=0x2a4f9e,ROUGE=0xb3241b,CREME=0xf6ead0,OR=0xf0b43a,BOIS=0x8a5a2f
 let decor=null,agres=null,barres=null,marque=null;const pancartes=[],bz=new T.Object3D()
 const V1=-1.55,V2=.05,V3=1.65,poteaux=[-2.6,-1.5,-.4,.7,1.8],haies=[1.9,.2,-1.5],cerceau=-.5,estrade=2.55
 function batir(){
  if(decor)return;decor=group(town);agres=group(town);decor.visible=agres.visible=false;const M9=new Mason(),r=dice(77)
  M9.at(C0.x+3.95,0,C0.z,0,()=>{M9.box(0,.56,0,.62,.05,3.5,BOIS,3);M9.box(-.30,.29,0,.03,.54,3.46,BLEU,9);M9.box(-.318,.06,0,.012,.05,3.46,OR);M9.box(-.318,.50,0,.012,.03,3.46,OR);for(const s of [-1,1])M9.box(0,.29,s*1.73,.60,.54,.03,BLEU,9);for(let i=0;i<9;i++)M9.ball(-.322,.10,-1.6+i*.4,.016,.030,.030,OR,0,7)
   M9.lathe(.02,.585,0,[[.075,0],[.078,.015],[.030,.030],[.022,.085],[.050,.105],[.105,.17],[.118,.27],[.110,.275],[.095,.18],[.020,.115]],OR,4,20);for(const s of [-1,1])M9.strand([[.02,.82,s*.11],[.02,.83,s*.17],[.02,.76,s*.175],[.02,.70,s*.09]],()=>.010,OR,0,6)
   for(const z of [-1.15,1.15]){M9.cyl(.02,.60,z,.040,.034,.05,0x5f8f6a,0,10);M9.ball(.02,.66,z,.055,.05,.055,0x6f9a45,6,8,{bump:.2});for(let i=0;i<5;i++)M9.ball(.02+.04*sin(i*1.26),.69+.012*(i%2),z+.04*cos(i*1.26),.018,.018,.018,i%2?0xf08fb4:0xffd86a,0,6)}})
  for(const s of [-1,1]){M9.cyl(C0.x+5.05,1.35,C0.z+s*2.15,.055,.045,2.7,BOIS,3,9);M9.ball(C0.x+5.05,2.75,C0.z+s*2.15,.085,.085,.085,OR,4,10)}
  M9.at(C0.x+5.03,2.18,C0.z,0,()=>{M9.box(0,0,0,.03,.80,3.9,ROUGE,9);for(const y of [-.37,.37])M9.box(-.018,y,0,.012,.045,3.9,OR);for(const s of [-1,1])M9.sheet([[0,-.40,s*1.95],[0,-.40,s*1.15],[0,-.72,s*1.55]],ROUGE,9);const p=(y,z,ry,rz)=>M9.ball(-.022,y,z,.012,ry,rz,CREME,0,14);p(-.06,0,.13,.165);for(const [y,z,a,b] of [[.13,-.20,.075,.055],[.20,-.075,.085,.058],[.20,.075,.085,.058],[.13,.20,.075,.055]])p(y,z,a,b);for(const s of [-1,1])for(let i=0;i<5;i++){const w=i*tau/5;M9.ball(-.022,.045*cos(w)*2.0,s*1.05+.045*sin(w)*2.0,.010,.030,.030,OR,0,7)}})
  const P=[[-4.7,-1.2],[-4.7,.8],[-4.7,2.5],[-2.6,2.62],[-.4,2.62],[1.8,2.62],[3.5,2.62]],Q=[[-1.8,-2.45],[.2,-2.45],[2.0,-2.45],[3.5,-2.45]];for(const L of [P,Q])L.forEach(([u,v],i)=>{const {x,z}=T2(u,v);M9.cyl(x,.22,z,.042,.036,.44,i%2?ROUGE:CREME,0,9);M9.ball(x,.47,z,.055,.055,.055,OR,4,9);if(i){const q=T2(...L[i-1]),pt=[];for(let j=0;j<=7;j++){const k=j/7;pt.push([mix(q.x,x,k),.38-.12*4*k*(1-k),mix(q.z,z,k)])}M9.strand(pt,()=>.016,0xd9b98a,0,6)}})
  for(const [p,q] of [[[-4.7,2.5],[5.05,2.15]],[[5.05,-2.15],[3.5,-2.45]]]){const A9=T2(...p),B9=T2(...q);M9.cyl(A9.x,1.25,A9.z,.035,.03,2.5,BOIS,3,8);craft.bunting(M9,[A9.x,2.42,A9.z],[B9.x,2.62,B9.z],.55,r)}
  M9.cyl(C0.x+.3,.012,C0.z,1.75,1.75,.022,CREME,9,40);M9.cyl(C0.x+.3,.016,C0.z,1.60,1.60,.022,BLEU,9,40);M9.cyl(C0.x+.3,.020,C0.z,1.18,1.18,.022,CREME,9,36);M9.cyl(C0.x+.3,.024,C0.z,1.08,1.08,.022,ROUGE,9,36)
  M9.build(decor)
  const A9=new Mason();poteaux.forEach((u,i)=>{const {x,z}=T2(u,V1);A9.cyl(x,.03,z,.13,.10,.06,BOIS,3,12);for(let j=0;j<6;j++)A9.cyl(x,.14+j*.17,z,.028,.028,.17,j%2?ROUGE:CREME,0,9);A9.sheet([[x,1.09,z],[x,.90,z],[x+.24,.995,z+.02]],i%2?OR:BLEU,9)})
  haies.forEach((u,i)=>{const {x,z}=T2(u,V2);for(const s of [-1,1]){A9.cyl(x,.02,z+s*.56,.12,.10,.04,BOIS,3,10);A9.cyl(x,.23,z+s*.56,.038,.034,.42,i%2?BLEU:ROUGE,0,9);A9.ball(x,.47,z+s*.56,.05,.05,.05,OR,4,9);A9.box(x-.045,.27,z+s*.53,.05,.02,.08,OR)}})
  {const {x,z}=T2(cerceau,V3);A9.lathe(x,.63,z,[[.415,-.022],[.462,-.022],[.462,.022],[.415,.022],[.415,-.022]],CREME,0,36,{rz:PI/2});for(let i=0;i<26;i++){const w=i*tau/26;A9.ball(x+.012*(i%2?1:-1),.63+.44*cos(w),z+.44*sin(w),.040,.040,.040,[0x6f9a45,0xf08fb4,0x86ad4e,0xffd86a][i%4],i%2?0:6,7)}for(const s of [-1,1]){A9.cyl(x,.33,z+s*.47,.024,.022,.66,BOIS,3,8);A9.cyl(x,.02,z+s*.47,.12,.10,.04,BOIS,3,10)}}
  {const {x,z}=T2(estrade,V3);A9.cyl(x,.17,z,.60,.56,.34,ROUGE,9,28);A9.cyl(x,.335,z,.60,.60,.03,OR,0,28);A9.cyl(x,.03,z,.63,.62,.05,OR,0,28);for(let i=0;i<10;i++){const w=i*tau/10;A9.ball(x+.585*sin(w),.17,z+.585*cos(w),.032,.032,.032,CREME,0,7)}}
  A9.build(agres)
  if(riche){const g=new X.outils.Couture(null);for(let i=0;i<6;i++)g.tour(V(0,0,-.54+i*.18),V(0,0,1),[[.021,0],[.021,.18]],i%2?0xd8443a:0xf8efdc,10);barres=new T.InstancedMesh(g.nue(),new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide}),3);barres.frustumCulled=false;barres.castShadow=true;town.add(barres)
   marque=new T.Mesh(new T.RingGeometry(.86,1,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffd86a,transparent:true,opacity:.95,depthWrite:false,fog:false}));marque.visible=false;marque.renderOrder=4;town.add(marque)
   for(let i=0;i<3;i++){const c=document.createElement('canvas');c.width=c.height=160;const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;const s=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(.52,.52),new T.MeshBasicMaterial({map:x,transparent:true,fog:false}));s.add(m,new T.Mesh(new T.CylinderGeometry(.014,.014,.42,8).translate(0,-.42,-.01),new T.MeshPhongMaterial({color:0x8a5a2f})));s.visible=false;world.add(s);pancartes.push({s,c,x,k:0,n:null})}}
 }
 const chiffre=(p,n)=>{const x=p.c.getContext('2d'),c=80;x.clearRect(0,0,160,160);for(const [q,f] of [[78,'#3a1c10'],[73,'#f0b43a'],[65,'#7a2018'],[61,'#f8ecd0']]){x.fillStyle=f;x.beginPath();x.arc(c,c,q,0,7);x.fill()}x.font='92px Rocker,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle=n>=10?'#b3241b':'#3a1c10';x.fillText(String(n),c,c+7);p.x.needsUpdate=true}
 const envies=[['odile','isaure','clarisse','anselme','brune','maelle'],['perrine','jehanne','colas','basile','thibaud','mahaut'],['lison','milo','nine','ysee']]
 const mots=[
  {10:'Je n\u2019ai rien à redire. C\u2019est très désagréable.',9:'Du beau travail. J\u2019ai vu une oreille de travers.',8:'C\u2019est bien. J\u2019attendais mieux de cette queue.',7:'Il manque un peu de tenue. Et de peigne.',0:'Hum. On travaillera.'},
  {10:'J\u2019ai pleuré dans mon tablier !',9:'Quel amour ! On peut le caresser ?',8:'Oh, la bonne bête. Oh, la bonne bête !',0:'Il a essayé de tout son c\u0153ur, et ça se voit.'},
  {10:'DIX ! Dix, dix, dix !',9:'Neuf, parce que dix c\u2019est pour quand il me lèchera.',0:'Moi je mets huit. Je ne sais pas compter plus bas.'}]
 const phrase=(i,n)=>{const L=mots[i];for(const s of Object.keys(L).map(Number).sort((p,q)=>q-p))if(n>=s)return L[s];return ''}
 const inviter=()=>{const loin=n=>hypot(n.x-C0.x,n.z-C0.z),venir=n=>{const e=n.jour;if(n.id==='florimond'||!e||n.x<-60||n.fixe0||n.cause||n.service12||e.dedans||!['chez','sort','va'].includes(e.etat))return false;auPoste7(n);return E9.dispo(n,99)},
   libres=folk.filter(n=>E9.dispo(n,99)&&n.id!=='florimond');for(const id of envies.flat()){if(libres.length>=10)break;const n=folk.find(n=>n.id===id);if(n&&!libres.includes(n)&&venir(n))libres.push(n)}libres.sort((p,q)=>loin(p)-loin(q));const J9=[];for(const L of envies){const n=L.map(id=>libres.find(n=>n.id===id&&!J9.includes(n))).find(Boolean)||libres.filter(n=>!J9.includes(n))[0];if(n)J9.push(n)}
  const gens=J9.map((n,i)=>({n,...T2(4.55,(i-1)*1.12),fait:'ecoute12',juge:i})),reste=libres.filter(n=>!J9.includes(n));for(const [u,v] of [[-2.7,3.15],[2.05,3.2],[-1.75,3.4],[3.1,3.1],[-5.35,1.5],[-3.7,3.2],[-5.45,.1]]){const p=T2(u,v),n=reste[0];if(!n)break;if(!placeLibre(p.x,p.z,.3,n,true))continue;reste.shift();gens.push({n,...p,fait:'ecoute12'})}
  E9.reunir({x:C0.x+.3,z:C0.z,loin:6,gens});return J9}
 const publicFait=(f,s=2.4)=>{const B=E9.bal;if(!B?.public)return;for(const q of B.gens)q.fait=f;later(()=>{for(const q of B.gens)q.fait='ecoute12'},s*1000)}
 const pret=k=>k?X.de(k).su.filter(n=>D.tours[n]&&!D.tours[n].fait):[]
 K.inscrire=()=>{
  const k=X.kind(),L=pret(k),n=X.nom(k),m=K.medaille(k);if(!k){speak('Le concours des compagnons','Trois épreuves, trois juges. Il ne te manque qu\u2019un compagnon : la Ménagerie est au bout de la place.',[['J\u2019y cours',hush]]);return false}
  if(L.length<3){speak('Le concours des compagnons',n+' connaît '+(L.length?L.length+' tour'+(L.length>1?'s':''):'encore zéro tour')+'. Il en faut trois pour entrer en piste. Touche la patte, en haut, pour lui en apprendre.',[['D\u2019accord',hush]]);return false}
  speak('Le concours des compagnons',m?n+' a déjà la cocarde '+(m===3?'d\u2019or':m===2?'d\u2019argent':'de bronze')+'. On recommence, pour le plaisir'+(m<3?' et pour mieux':'')+' ?':'Trois épreuves, trois juges, et du public. '+n+' est prêt ?',[['En piste !',()=>{hush();K.ouvrir()}],['Plus tard',hush]]);return true}
 K.ouvrir=()=>{
  if(K.en||!roam.active||roomNow||pretManque())return false;veil(()=>{
   closeSheet();hush();if(D.S)D.fermer();if(a.ride)dismount(a,true);batir();const p=W2(.3,-.55);Object.assign(a,{x:p.x,z:p.z,h:cap(0,1)});here=T2(.3,-.55);a.floor=ground(here.x,here.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.();yaw=cap(1,0);const q=pals.get(a),w=W2(.0,.75);if(q){Object.assign(q,{x:w.x,z:w.z,y:level(w.x,w.z),pace:0,epaule12:0});if(q.bete){q.bete.x=null;q.bete.geste=''}}
   if(!D.ouvrir({h:cap(0,1)})){say('Reviens quand '+X.nom()+' sera disponible',3);return}
   libererPiste();decor.visible=true;agres.visible=false;airs.uSec18?.value.set(C0.x+.3,C0.z,1,3.2);K.en={k:X.kind(),e:'intro',t:0,ep:0,notes:[],vus:new Set(),pts:[],juges:inviter(),lance:0};E9.bal&&(E9.bal.loin=6);panneaux();O.mot('Le concours commence ! Première épreuve : le bon élève.');roulement();signal('concours',{ouvre:1,k:K.en.k})});return true}
 const pretManque=()=>pret(X.kind()).length<3,roulement=()=>{for(let i=0;i<7;i++)later(()=>grenier.voix?.('peau12',{g:.5+.06*i,v:1+.04*(i%2)}),i*95)}
 K.fermer=()=>{const C=K.en;if(!C)return;K.en=null;K.montre=0;if(K.apres){const s=K.apres;K.apres='';later(()=>say(s,4.2),700)}{const q=pals.get(a);if(q){q.essai12=undefined;X.habiller()}}if(decor)decor.visible=agres.visible=false;airs.uSec18?.value.set(0,0,0,0);if(barres)barres.visible=false;if(marque)marque.visible=false;for(const p of pancartes){p.s.visible=false;p.n=null}if(U2)U2.hidden=true;if(E9.bal?.public)E9.finir(false);alleger();signal('concours',{ouvre:0})}
 listeners.push((name,e)=>{if(name==='dressage'&&!e.ouvre&&K.en)K.fermer()})
 const dedans=(x,z)=>x>C0.x-4.9&&x<C0.x+5.3&&z>C0.z-2.7&&z<C0.z+2.85;D.gene=n=>!!K.en&&dedans(n.x,n.z)
 const libererPiste=()=>{let i=0;for(const p of crew)if(p!==a){const q=toTown(p.x,p.z);if(dedans(q.x,q.z)){const w=W2(-3.6+1.3*i++,3.5);p.x=w.x;p.z=w.z;for(const l of p.legs){l.px=null;l.swing=null}p.cape?.reset?.()}}}
 {const d0=D.demander,t0=D.tracer,c0=D.caresser,f0=D.friandise;let pouce=false;D.tracer=c=>{pouce=true;try{return t0(c)}finally{pouce=false}};D.caresser=()=>K.en?false:c0();D.friandise=()=>{if(K.en){O.mot('Pas de friandise en piste : les juges regardent.');return false}return f0()}
  D.demander=n=>{const C=K.en,S=D.S;if(!C)return d0(n);if(C.passe===n){C.passe=null;return d0(n)}if(!S||S.etat!=='attend'||C.lance||!['demande','numero'].includes(C.e))return false
   const haut=S.haut;if(!X.de(C.k).su.includes(n)||D.tours[n]?.fait)return false;if(!d0(n))return false;if(haut)C.passe=n;C.lance=1;C.fini=0
   if(C.e==='demande'){const ok=n===C.n;C.pts.push(ok?(C.reste>4.8?10:8.6)-(pouce?0:.8):5.5);C.bon=ok;if(!ok)O.mot('Ce n\u2019était pas ça\u2026 Mais c\u2019était joli.')}
   else C.pts.push(clamp(7.2+D.tours[n].coeur+(pouce?.3:0)-(C.vus.has(n)?1.3:0)-(C.choix.includes(n)?3:0),4,10)),C.choix.push(n)
   C.vus.add(n);return true}}
 const demande=()=>{const C=K.en,L=pret(C.k).filter(n=>n!=='epaule'&&!C.vus.has(n)),T9=L.length?L:pret(C.k).filter(n=>n!=='epaule');C.n=T9[floor(rand()*T9.length)];C.e='demande';C.t=0;C.reste=9;C.lance=0;C.bon=null;O.mot('« '+D.nomDe(C.n,C.k)+' ! » demande '+(C.juges[C.pts.length%C.juges.length]?.name||'la juge')+'.')}
 const moyenne=L=>L.length?L.reduce((s,v)=>s+v,0)/L.length:4,juger=b=>[clamp(b>=9.55?10:Math.round(b-.75),3,10),clamp(Math.ceil(b+.15),4,10),b>=6.2?10:rand()<.5?9:8]
 K.juger=juger
 const noter=()=>{const C=K.en,b=moyenne(C.pts);C.notes.push(juger(b));C.pts=[];C.e='notes';C.t=0;C.montre=0;C.lance=0;agres.visible=false;if(barres)barres.visible=false;if(marque)marque.visible=false;if(D.S?.etat==='mode')D.sortir();D.entrer(VUEJ);O.mot(['Les juges ont vu. Les juges se penchent. Les juges chuchotent\u2026','Quel parcours ! Les juges comptent sur leurs doigts\u2026','Le public retient son souffle\u2026'][C.ep])}
 const VUEJ={get cap(){return cap(1,.05)},plan(){const s=camera.aspect||1.4,L=s>1?1:1.96,e=W2(4.5-3.35*L,s>1?-1.35:-3.05),c=W2(4.55,s>1?.05:-.14);return {e:[e.x,s>1?1.62:1.95,e.z],c:[c.x,1.28,c.z],vif:3.2}},mene(q,d,B,W){const p=W2(.75,.45),L=O.aller(q,p,3,d,{cap:cap(1,.1)});if(W)W.assis=L<.12&&!B.oiseau?1:0;const j=W2(4.5,0);if(B)B.vise=oeillade9(B,j.x,1.5,j.z);return null},pas(){},trait(){}}
 const chemin=(()=>{const P=[],aj=(u,v)=>P.push([u,v]);for(let u=-3.9;u<=3.3;u+=.1){const i=(u+3.15)/1.1,k=ease(clamp((u+3.3)/.5))*(1-ease(clamp((u-2.1)/.6)));aj(u,V1+.36*k*sin(PI*i))}for(let i=0;i<=16;i++){const w=-PI/2+PI*i/16;aj(3.3+.8*cos(w),(V1+V2)/2+.8*sin(w))}for(let u=3.2;u>=-2.9;u-=.1)aj(u,V2);for(let i=0;i<=16;i++){const w=-PI/2+PI*i/16;aj(-2.9-.8*cos(w),(V2+V3)/2+.8*sin(w))}for(let u=-2.8;u<=estrade+.001;u+=.1)aj(u,V3)
  let s=0;const S=[0];for(let i=1;i<P.length;i++)S.push(s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return {P,S,L:s}})()
 const ou=s=>{const {P,S}=chemin,i=clamp(S.findIndex(v=>v>=s),1,P.length-1),k=clamp((s-S[i-1])/max(1e-4,S[i]-S[i-1]));return {u:mix(P[i-1][0],P[i][0],k),v:mix(P[i-1][1],P[i][1],k),du:P[i][0]-P[i-1][0],dv:P[i][1]-P[i-1][1]}}
 const sDe=(u,v)=>{let b=0,D9=1e9;chemin.P.forEach((p,i)=>{const e=hypot(p[0]-u,p[1]-v);if(e<D9){D9=e;b=chemin.S[i]}});return b}
 const sauts=K.sauts=[...haies.map((u,i)=>({k:'haie',i,s:sDe(u,V2),l:.62,h:.40})),{k:'cerceau',i:0,s:sDe(cerceau,V3),l:.66,h:.36},{k:'estrade',i:0,s:chemin.L-.02,l:.52,h:.34}]
 K.chemin=chemin;K.ou=ou
 let G=null
 const mots2=['Raté\u2026 mais quel style !','Bien !','Parfait !']
 const PARC={get cap(){const q=D.S?.q;return G?.dir??(q?angle(a,q):a.h)},plan(){
   const s=camera.aspect||1.4,L=s>1?1:1.42,q=D.S.q,g=G,p=toTown(q.x,q.z),u=p.x-C0.x,v=p.z-C0.z,av=g?.av??1,fini=g&&(g.e==='fin'||g.e==='rentre'),D9=(fini?2.5:3.0)*L,x=u+av*(fini?.9:1.35),e=W2(v<-.7?min(x,1.8):x,v-D9),c=W2(u+av*.62*(fini?.3:1),v+.10),y=max(0,q.y-level(q.x,q.z));return {e:[e.x,s>1?(fini?.98:.78):(fini?1.45:2.15),e.z],c:[c.x,.46+.45*y+.12*(L-1),c.z],vif:8,vifE:6}},
  mene(q,d,B,W){
   const g=G;if(!g)return null;if(g.e==='place'||g.e==='compte'){const o=ou(0),p=W2(o.u,o.v),L=O.aller(q,p,3.6,d,{cap:cap(o.du,o.dv)});if(L<.1){if(W)W.assis=g.e==='place'&&!B?.oiseau?1:0;if(B){B.vise=oeillade9(B,a.x,a.floor+1.4,a.z);if(g.e==='compte'&&!B.geste&&!B.oiseau)B.dire({chien:'jeu',chat:'guette',renard:'guette'}[C9()]||'fete')}}g.la=L<.12;return null}
   if(g.e==='fin'){const p=W2(estrade,V3);q.x=mix(q.x,p.x,min(1,d*8));q.z=mix(q.z,p.z,min(1,d*8));q.y=mix(q.y,level(q.x,q.z)+.35,min(1,d*14));q.pace=0;q.h+=angleDiff(cap(-1,-.6),q.h)*min(1,d*6);if(B){B.appui=q.y;if(!g.fier){g.fier=1;B.geste='';B.dire('fier12',1)}}if(W)W.assis=B?.oiseau?0:1;O.regard(B,'oeil');return null}
   const fly=flyers.includes(q.kind),n=sauts[g.n],u=n?(g.s-n.s)/n.l:9,vite=g.s<7?2.7:3.35;g.v=mix(g.v,vite*(g.tombe>0?.35:1),min(1,d*5));g.tombe=max(0,g.tombe-d);const s0=g.s;g.s=min(chemin.L,g.s+g.v*d);const o=ou(g.s),p=W2(o.u,o.v);let h=0
   if(n&&u>-1&&u<1){if(!g.saut){g.saut=1;foley(700,300,.10,.06)}h=n.h*(1-u*u)+(n.k==='estrade'?.34*ease(clamp((u+1)/.9)):0)}
   q.x=p.x;q.z=p.z;q.pace=g.v;q.h+=angleDiff(cap(o.du,o.dv),q.h)*min(1,d*13);const sol=level(q.x,q.z);q.y=fly?mix(q.y,sol+.42,min(1,d*6)):sol;if(W)W.vol=fly?1:0;if(B){if(!fly&&g.saut&&u<1){B.x=null;B.arc12=clamp(-u,-1,1);if(B.geste!=='saut12')B.dire('saut12',1)}else if(B.geste==='saut12')B.geste='';B.vise=n?(()=>{const w=ou(min(chemin.L,g.s+1.2)),z=W2(w.u,w.v);return oeillade9(B,z.x,.5,z.z)})():null}
   if(n&&s0<n.s&&g.s>=n.s-.001||n&&n.k==='estrade'&&g.s>=chemin.L-.001){
    const e=g.touche;g.notes.push(e===2?10:e===1?8.3:5);O.mot(e?mots2[e]:n.k==='estrade'?'Un peu court ! Il grimpe quand même.':n.k==='haie'?'Patatras ! La barre est tombée. Il continue !':'Il a frôlé les fleurs\u2026');if(e===2){cheer(.4);O.confettis({x:q.x,z:q.z},q.y+.5,10);for(const [i,f] of [784,1046].entries())later(()=>tone(f,f*1.01,.14,'triangle',.05),i*70)}else if(!e&&n.k==='haie'){g.barre[n.i]=.001;foley(900,300,.10,.16);later(()=>foley(700,260,.09,.12),240);g.tombe=.35}else foley(1200,420,.08,.06);g.n++;g.saut=0;g.touche=null
    if(g.n>=sauts.length){g.e='fin';g.x=0;O.poudre({x:q.x,y:.34,z:q.z},5);voix9(q.kind);cheer(.6);publicFait('bravo12')}}
   return [h,0]},
  trait(){K.sauter()},
  pas(d){
   const g=G,C=K.en;if(!g||!C)return;g.x+=d;g.av=mix(g.av??1,g.e==='court'?clamp(ou(min(chemin.L,g.s+.5)).du*12,-1,1):1,min(1,d*2.2));for(let i=0;i<3;i++)if(g.barre[i])g.barre[i]=min(1,g.barre[i]+d*3.2);const S=D.S
   if(g.e==='place'){
    const p=W2(1.02,2.72),dx=p.x-S.ax,dz=p.z-S.az,L=hypot(dx,dz),v=min(L,2.1*d);g.dir=L>.35?atan2(-dx,-dz):undefined;if(L>.02){S.ax+=dx/L*v;S.az+=dz/L*v}else if(g.la||g.x>5){g.e='compte';g.x=0;g.c=-1}}
   else if(g.e==='compte'){const n=floor(g.x/.62);if(n!==g.c){g.c=n;if(n<3){O.mot(['Trois\u2026','Deux\u2026','Un\u2026'][n]);tone(392,394,.12,'triangle',.06)}else{g.e='court';g.x=0;O.mot('Partez !');tone(784,790,.3,'triangle',.07);cheer(.35);const B=S.q.bete;if(B)B.geste='';M.jouer(a,'encourage12')}}}
   else if(g.e==='court'){if(!a.mime12)M.jouer(a,'encourage12')}
   else if(g.e==='fin'){if(!g.joie){g.joie=1;M.jouer(a,'joie12')}if(g.x>2.4){C.pts=g.notes;g.e='rentre';g.x=0}}
   else if(g.e==='rentre'){const p=W2(.3,-.55),dx=p.x-S.ax,dz=p.z-S.az,L=hypot(dx,dz),v=min(L,2.4*d);g.dir=L>.35?atan2(-dx,-dz):undefined;if(L>.02){S.ax+=dx/L*v;S.az+=dz/L*v}else{G=null;S.q.bete&&(S.q.bete.appui=null);noter();return}}
   bouger()},fin(){G=null;if(marque)marque.visible=false}}
 const C9=()=>K.en?.k
 K.sauter=()=>{const g=G;if(!g||g.e!=='court')return false;const n=sauts[g.n];if(!n||g.touche!==null&&g.touche!==undefined)return false;const e=(n.s-n.l-g.s)/max(.5,g.v);if(e>.62)return false;g.touche=abs(e)<.10?2:abs(e)<.24?1:0;Z.dit('mains12',a,{g:.6});return true}
 const bouger=()=>{
  const g=G;if(!g||!riche)return;const n=sauts[g.n];if(g.e==='court'&&n&&(g.touche??null)===null){const e=(n.s-n.l-g.s)/max(.5,g.v),o=ou(n.s-n.l);marque.visible=e<1.1&&e>-.25;const k=clamp(e/1.1),r=.34+.85*k;marque.position.set(C0.x+o.u,.035,C0.z+o.v);marque.scale.set(r,1,r);marque.material.color.setHex(abs(e)<.10?0xffffff:abs(e)<.24?0xffe9a0:0xf0b43a);marque.material.opacity=.35+.6*(1-k)}else marque.visible=false
  haies.forEach((u,i)=>{const k=g.barre[i],p=T2(u,V2),e=ease(k);bz.position.set(p.x+.16*e,mix(.29,.03,k*k),p.z+.05*e);bz.rotation.set(0,.35*e,0);bz.updateMatrix();barres.setMatrixAt(i,bz.matrix)});barres.instanceMatrix.needsUpdate=true}
 const parcourir=()=>{G={e:'place',x:0,s:0,v:0,n:0,saut:0,touche:null,notes:[],barre:[0,0,0],tombe:0};K.parcours=()=>G;agres.visible=true;K.monte=0;if(barres)barres.visible=true;if(a.mime12)M.finir(a);if(D.S?.etat==='mode')D.sortir();D.entrer(PARC);O.poudre({...W2(0,0),y:.05},8);foley(320,110,.16,.12);D.rang([{nom:'Saute !',trait:'<path d="M7 33C11 10 33 7 40 26"/><path d="M31.500 22.500L40.500 27.500L43.500 17.500"/><path d="M17 43V32M31 43V32M14 36H34"/>',on:true,fait:()=>K.sauter()}]);O.mot('Deuxième épreuve : le parcours. Touche quand le cercle se ferme !')}
 let tenue19='';const alleger=()=>{const C=K.en,v=!C?'':['demande','numero','parcours'].includes(C.e)?'piste12k':'piste12k muet12k';if(v===tenue19||!dom)return;tenue19=v;const P=$('#dresse12');if(!P?.classList)return;P.classList.remove('piste12k','muet12k');if(!C)P.classList.remove('prix12k');if(v)P.classList.add(...v.split(' '))}
 D.crochets.push(d=>{
  const C=K.en,S=D.S;if(!C||!S)return;alleger();C.t+=d;if(agres.visible&&K.monte<1){K.monte=min(1,K.monte+d*2.6);agres.scale.set(1,ease(K.monte)*(1+.12*sin(PI*K.monte)),1);if(barres)barres.scale.copy(agres.scale)}
  if(C.e==='intro'){if(C.t>2.8)demande()}
  else if(C.e==='demande'){if(!C.lance){if(S.etat==='attend')C.reste-=d;if(C.reste<0){C.lance=2;C.fini=0;C.pts.push(4.4);S.q.bete?.dire('penche');O.mot(X.nom(C.k)+' attendait ton geste. On passe à la suite.')}}
   else if(S.etat==='attend'&&!C.passe&&(C.fini+=d)>(C.lance===2?1.8:.45)){if(C.pts.length>=3)noter();else demande()}}
  else if(C.e==='notes'){
   const L=C.notes[C.ep],n=floor((C.t-1.3)/1.15);while(C.montre<=n&&C.montre<3){const i=C.montre++,v=L[i];O.mot('« '+phrase(i,v)+' »');lever(i,v);tone([523,587,659][i]*(v>=10?1.26:1),0,.22,'triangle',.06);if(v>=10){cheer(.3);publicFait('bravo12',1.6)}peindreNotes()}
   for(const p of pancartes)if(p.n!==null)p.k=min(1,p.k+d*4);if(C.t>6.0){for(const p of pancartes){p.n=null;p.s.visible=false}C.ep++;D.sortir();if(C.ep===1){C.e='parcours';parcourir()}else if(C.ep===2){C.e='numero';C.t=0;C.choix=[];C.lance=0;D.rangTours();O.mot('Dernière épreuve : le grand numéro. Deux tours, à toi de choisir !')}else terminer()}}
  else if(C.e==='numero'){if(!C.lance&&S.etat==='attend'&&(C.seul=(C.seul||0)+d)>14){
    C.seul=0;const L=pret(C.k).filter(n=>!C.choix.includes(n)&&n!=='epaule'),n=L[floor(rand()*L.length)];if(n&&D.demander(n)){C.pts[C.pts.length-1]=6;O.mot(X.nom(C.k)+' en a assez d\u2019attendre. '+X.nom(C.k)+' improvise !')}else C.pts.push(4),C.lance=1,C.fini=0}
   if(C.lance&&S.etat==='attend'&&!C.passe&&(C.fini+=d)>.5){C.lance=0;C.seul=0;if(C.pts.length>=2){noter()}else O.mot('Et pour finir ? Garde le plus beau pour la fin.')}}
  else if(C.e==='fin'){while(C.fil?.length&&C.t>=C.fil[0][0])C.fil.shift()[1]();if(C.t>8.6){C.e='';D.fermer();return}}
  const B=E9.bal;for(const [i,p] of pancartes.entries()){if(p.n===null)continue;const q=B?.gens.find(q=>q.juge===i)?.n,o=q?toWorld(q.x,q.z):W2(4.5,(i-1)*1.12),k=ease(p.k)*(1+.2*sin(PI*p.k));p.s.visible=true;p.s.position.set(o.x,(q?1.86*q.size*(q.hauteur||1):1.8)+.46*k-.1,o.z);p.s.scale.setScalar(max(.01,k));p.s.quaternion.copy(camera.quaternion);p.s.rotateZ(.06*sin(t*3+i))}
 })
 const lever=(i,v)=>{const p=pancartes[i];if(!p)return;p.n=v;p.k=0;chiffre(p,v)}
 const terminer=()=>{
  const C=K.en,k=C.k,T9=C.notes.flat().reduce((s,v)=>s+v,0),m=T9>=80?3:T9>=66?2:1,avant=K.medaille(k),neuf=m>avant,visite=partie.courante==='visite';C.total=T9;C.m=m;C.e='fin';C.t=0;if(neuf&&!visite)purse.concours[k]=m;K.montre=m
  const tot=t-(K.paye??-999)<240;K.paye=t;let n=visite?0:tot?2:[0,4,7,12][m];if(neuf&&!visite)n+=10*(m-avant);if(n)gain(n,'Le concours');X.gagne(k,tot?2:8,'concours');savePurse()
  const S=D.S,B=S.q.bete;S.vue='remise';S.loin=.92;if(a.mime12)M.finir(a);M.jouer(a,'epingle12');if(B)B.geste='';C.fil=[
   [1.30,()=>{S.q.essai12='cocarde';X.habiller();O.confettis(S.q,S.q.y+.5,8);foley(1900,900,.05,.12);tone(1046,1568,.22,'triangle',.07);O.signe('coeur',S.q);if(neuf&&!visite&&!X.de(k).porte)X.de(k).porte='cocarde';savePurse();signal('cocarde',{k,m,total:T9})}],
   [1.75,()=>{O.mot(['','Une cocarde de bronze ! Le public l\u2019adore déjà.','Une cocarde d\u2019argent ! '+X.nom(k)+' marche sur des nuages.','La cocarde d\u2019or ! La place entière est debout !'][m]);annoncer(m,T9);cheer(.5+.25*m);for(const [i,f] of [523,659,784,1046,1318].slice(0,3+m-1).entries())later(()=>tone(f,f*1.01,.26,'triangle',.06),i*130)}],
   [2.10,()=>B?.dire('fier12',-1)],[2.75,()=>{S.vue='podium';S.loin=1.02;M.jouer(a,'joie12');publicFait('vivat12',4);for(let i=0;i<2+m;i++)later(()=>D.S&&O.confettis(D.S.q,D.S.q.y+.9,22),i*420)}],[4.7,()=>{S.vue='remise';S.loin=.98}]]}
 let U2=null
 const panneaux=()=>{if(!dom)return;const P=$('#dresse12');if(!P)return;if(!U2){U2=make('div','notes12');P.append(U2)}U2.hidden=false;peindreNotes()}
 const peindreNotes=()=>{if(!U2||!K.en)return;const C=K.en;U2.replaceChildren(...['Le bon élève','Le parcours','Le numéro'].map((n,j)=>{const b=make('div','note12n'+(j===C.ep?' la12':'')),L=C.notes[j]||[],vu=j<C.ep?3:j===C.ep&&C.e==='notes'?C.montre:0;b.append(make('small','',n),make('b','',vu?String(L.slice(0,vu).reduce((s,v)=>s+v,0)):'·'));return b}))}
 const annoncer=(m,T9)=>{const P=dom&&$('#dresse12');if(!P)return;peindreNotes();P.classList.add('prix12k');const o=make('div','annonce12 cocarde12 m'+m);o.append(make('i','ico12 i-coupe'),make('b','',['','Cocarde de bronze','Cocarde d\u2019argent','Cocarde d\u2019or'][m]),make('span','',T9+' points sur 90'));P.append(o);setTimeout(()=>{o.remove();P.classList.remove('prix12k')},5200)}
 M.liste.encourage12={nom:'Encourager',T:0,fait(o,x){const k=ease(x/.35),b=x*2.1,s=sin(PI*b),l=abs(s);M.outils.vers(o.a,-.42-.10*s,.62+.34*max(0,s),-.44,k);M.outils.vers(o.b,.42-.10*s,.62+.34*max(0,-s),-.44,k);if(k>.3){o.ca=[-1,-.4,.1];o.cb=[1,-.4,.1]}o.haut=.05*l*k;o.bas=(.10-.05*l)*k;o.rz=-.05*s*k;o.rx=-.05*k;o.tz=.10*s*k;o.vif=1.9;for(const i of [0,1]){const g=i?1:-1;M.outils.pied(o,i,g*.27,.07*max(0,g*s),0,-.35*max(0,g*s),-.12*g)}const q=pals.get(a);if(q)o.ty=clamp(angleDiff(angle(a,q),a.h),-1,1)*k},bruit(p,x,une){const n=floor(x/2.6);une('a'+n,n*2.6+.4,()=>Z.dit('cri12',p,{g:.22,v:1.1+.08*(n%2)}))},mine:()=>'rire'}
 X.accessoires.cocarde={nom:'La cocarde du concours',coeur:9,si:k=>K.medaille(k)>0,cle:k=>K.montre||K.medaille(k),couper:(Q,M,k)=>X.atelier.cocarde(Q,M,K.montre||K.medaille(k)||1)}
 {const o0=X.ouvert;X.ouvert=(k,kind=X.kind())=>X.accessoires[k]?.si?!!X.accessoires[k].si(kind):o0(k,kind)}
 {const q9=quarter;quarter='coeur';const [px,pz]=C0.panneau,ry=.64;doors.push({id:'concours12',name:'Le concours des compagnons',x:px-sin(ry)*.95,z:pz-cos(ry)*.95,facing:ry,reach:1.5,open:()=>K.inscrire()})
  chantier(M9=>M9.at(px,ground(px,pz),pz,ry,()=>{
   for(const s of [-1,1]){M9.box(s*.40,.58,.0,.055,1.18,.05,BOIS,3,{rx:-.10});M9.box(s*.36,.52,.24,.05,1.08,.045,0x7a4d2c,3,{rx:.24})}
   M9.at(0,.70,-.045,0,()=>{M9.box(0,0,0,.92,.74,.035,0xf0dfb4,3);for(const y of [-.36,.36])M9.box(0,y,-.022,.96,.05,.03,ROUGE);for(const x of [-.455,.455])M9.box(x,0,-.022,.05,.76,.03,ROUGE)
    const p=(x,y,a,b,c=0x5a2f1c)=>M9.ball(x,y,-.024,a,b,.012,c,0,12);p(-.17,-.07,.095,.080);for(const [x,y,a,b] of [[-.29,.05,.034,.045],[-.215,.105,.034,.050],[-.125,.105,.034,.050],[-.05,.05,.034,.045]])p(x,y,a,b)
    for(let i=0;i<14;i++){const w=i*tau/14;p(.22+.095*cos(w),.07+.095*sin(w),.030,.030,i%2?OR:0xfff0c4)}p(.22,.07,.070,.070,0xb3241b);p(.22,.07,.036,.036,OR);for(const s of [-1,1])M9.box(.22+s*.045,-.13,-.022,.045,.22,.012,s>0?OR:0xb3241b,0,{rz:s*.16})
    M9.box(0,-.265,-.022,.62,.022,.010,0x5a2f1c)},{rx:-.10})
   M9.ball(-.40,1.20,-.06,.045,.045,.045,OR,4,9);M9.ball(.40,1.20,-.06,.045,.045,.045,OR,4,9)}))
  post(px,pz,.50,false,.62);quarter=q9}
}
//@@ manieres.js
'use strict'
const manieres12={
 liste:{
  nette:{nom:'Image nette',mot:'Comme dans un miroir',r:[['eclat','Éclat',.5],['chaleur','Chaleur',.5]]},
  huile:{nom:'Huile',mot:'De vrais coups de brosse',r:[['brosse','Brosse',.4],['pate','Épaisseur',.55]]},
  aquarelle:{nom:'Aquarelle',mot:'Des lavis et un crayon',r:[['eau','Eau',.5],['crayon','Crayon',.5]]},
  enluminure:{nom:'Enluminure',mot:'De l\u2019or et des fleurs',r:[['or','Or du fond',.5],['encre','Encre',.5]]},
  gravure:{nom:'Gravure',mot:'Des traits au burin',r:[['trait','Finesse',.6],['couleur','Couleur',.4]]}},
 pret:false,peindre:()=>false,optique:()=>false,reunir:()=>false,ambiance(){},plier(){}
}
if(!R.software&&R.capabilities.isWebGL2){
 const M=manieres12,plein=new T.PlaneGeometry(2,2),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1),scene=new T.Scene(),carreau=new T.Mesh(plein,null);carreau.frustumCulled=false;scene.add(carreau);scene.matrixWorldAutoUpdate=false
 const droit='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const outils=`
 float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 vec3 h3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
 float nuee(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+17.1;a*=.5;}return s/.9375;}
 float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
 vec3 satur(vec3 c,float k){float l=lum(c);return clamp(l+(c-l)*k,0.,1.);}
 vec3 teinter(vec3 c,float a){float k=.57735,o=cos(a);return max(c*o+cross(vec3(k),c)*sin(a)+vec3(k)*dot(vec3(k),c)*(1.-o),0.);} // la même clarté, une teinte à côté
 `
 const sens='uniform sampler2D tSens;vec2 sensA(vec2 u){vec2 z=textureLod(tSens,u,0.).xy*2.-1.;float a=.5*atan(z.y,z.x);return vec2(cos(a),sin(a));}'
 const mat=(u,fragmentShader,o={})=>new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,blending:T.NoBlending,uniforms:Object.fromEntries(Object.entries(u).map(([k,v])=>[k,{value:v}])),vertexShader:droit,fragmentShader:'precision highp float;precision highp int;varying vec2 u;'+outils+fragmentShader,...o})
 const v2=(x=1,y=1)=>new T.Vector2(x,y),X={}
 X.tenseur=mat({tSrc:null,uPas:v2(),uNiv:0},`uniform sampler2D tSrc;uniform vec2 uPas;uniform float uNiv;vec3 q(float x,float y){return textureLod(tSrc,u+vec2(x,y)*uPas,uNiv).rgb;}
 void main(){vec3 a=q(-1.,1.),b=q(0.,1.),c=q(1.,1.),d=q(-1.,0.),f=q(1.,0.),g=q(-1.,-1.),h=q(0.,-1.),i=q(1.,-1.),X=(c+2.*f+i)-(a+2.*d+g),Y=(a+2.*b+c)-(g+2.*h+i);
  float E=dot(X,X),F=dot(X,Y),G=dot(Y,Y),m=min(1.,sqrt(E+G)*.62);vec2 v=vec2(E-G,2.*F)/max(E+G,1e-5)*m;gl_FragColor=vec4((v*127.+128.)/255.,m,1.);}`)
 X.sens=mat({tTen:null,uGraine:0,uRap:1,uBase:0},`uniform sampler2D tTen;uniform float uGraine,uRap,uBase;
 void main(){vec2 v=vec2(0.);float w=1.,d=0.;for(int k=0;k<8;k++){vec4 q=textureLod(tTen,u,float(k)+uBase);vec2 z=(q.xy*255.-128.)/127.;v+=z*w*(1.+float(k)*.55);w*=.80;}for(int k=0;k<3;k++)d=max(d,textureLod(tTen,u,float(k)).z*(1.-.12*float(k)));
  float a=6.2832*(.33+.30*nuee(vec2(u.x*uRap,u.y)*1.7+uGraine));v-=.030*vec2(cos(a),sin(a));float L=length(v);v=L>1e-4?-v/L:vec2(1.,0.);gl_FragColor=vec4(v*.5+.5,d,min(1.,L));}`)
 X.aplat=mat({tSrc:null,tSens:null,uPas:v2(),uRayon:6,uNiv:0},sens+`uniform sampler2D tSrc;uniform vec2 uPas;uniform float uRayon,uNiv;
 void main(){vec2 t=sensA(u);float k=textureLod(tSens,u,0.).z,e=1.+.9*smoothstep(.02,.4,k);vec2 A=t*uRayon*e,B=vec2(-t.y,t.x)*uRayon/e;vec3 o=textureLod(tSrc,u,uNiv).rgb,S=vec3(0.);float W=0.;
  for(int s=0;s<8;s++){float a=.7854*float(s);vec3 m=o*.7,q=o*o*.7;float w=.7;for(int j=0;j<6;j++){float r=j<1?.34:j<3?.64:.98,z=a+(j==1?-.26:j==2?.26:j==3?-.36:j==5?.36:0.);vec3 c=textureLod(tSrc,u+(A*cos(z)+B*sin(z))*r*uPas,uNiv).rgb;float g=1.15-r*.5;m+=c*g;q+=c*c*g;w+=g;}
   m/=w;q=abs(q/w-m*m);float v=1./(1.+pow(900.*(q.r+q.g+q.b),4.));S+=m*(v+1e-6);W+=v+1e-6;}gl_FragColor=vec4(S/W,textureLod(tSrc,u,uNiv).a);}`)
 X.creux=mat({tSrc:null,tSens:null,uPas:v2(),uGros:1.2},sens+`uniform sampler2D tSrc;uniform vec2 uPas;uniform float uGros;
 void main(){vec2 t=sensA(u),n=vec2(-t.y,t.x)*uPas;float a=0.,b=0.,wa=0.,wb=0.;for(int i=-6;i<=6;i++){float x=float(i)*uGros*.62,l=lum(textureLod(tSrc,u+n*x,0.).rgb),p=exp(-x*x/(2.*uGros*uGros)),q=exp(-x*x/(5.12*uGros*uGros));a+=l*p;wa+=p;b+=l*q;wb+=q;}
  gl_FragColor=vec4(vec3(clamp(.5+(a/wa-.985*b/wb)*3.2,0.,1.)),1.);}`)
 X.contour=mat({tCreux:null,tSens:null,uPas:v2(),uGros:1.2,uSeuil:.5,uDur:9},sens+`uniform sampler2D tCreux;uniform vec2 uPas;uniform float uGros,uSeuil,uDur;
 void main(){float s=textureLod(tCreux,u,0.).r,w=1.;for(int f=0;f<2;f++){vec2 x=u,t=sensA(u)*(f>0?-1.:1.);for(int i=1;i<=7;i++){x+=t*uPas*uGros*.9;vec2 z=sensA(x);if(dot(z,t)<0.)z=-z;t=z;float g=exp(-float(i*i)*.055);s+=textureLod(tCreux,x,0.).r*g;w+=g;}}
  s/=w;gl_FragColor=vec4(vec3(clamp((uSeuil-s)*uDur,0.,1.)),1.);}`)

 X.gamme=mat({tSrc:null,uNiv:0},`uniform sampler2D tSrc;uniform float uNiv;
 void main(){vec4 t=textureLod(tSrc,u,uNiv);vec3 c=t.rgb,f=textureLod(tSrc,u,uNiv+5.2).rgb,m=textureLod(tSrc,vec2(.5),20.).rgb;float loin=1.-smoothstep(.30,.92,t.a);
  c=clamp(c+(c-f)*mix(.26,.08,loin),0.,1.2);float l=lum(c);c=mix(c,l*vec3(1.05,1.,.90),.50*smoothstep(.70,1.,l));
  c*=mix(vec3(.90,.92,1.17),vec3(1.06,1.005,.905),smoothstep(.06,.62,l));c=satur(c,1.10+.10*smoothstep(.75,.35,l));
  c=mix(c,mix(l*vec3(.96,.99,1.07),m*(.45+1.05*l),.55),.24*loin);vec3 n=vec3(.082,.050,.066);c=n+c*(1.-n);gl_FragColor=vec4(clamp(c,0.,1.),t.a);}`)

 const crans=5,ruban=(()=>{const P=[],I=[],n=crans*2;for(let i=0;i<=n;i++)for(const s of [-1,1])P.push(i/n*2-1,s,0);for(let i=0;i<n;i++){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.instanceCount=1;return g})()
 const marche=`uniform sampler2D tSrc;uniform vec2 uTaille;uniform ivec4 uSemis;uniform vec4 uCoup;uniform float uGraine,uEcart,uNiv;
 vec2 Mi,Di;float Fin;
 // Le n-ième coup : une case tirée dans le désordre, pour que rien ne se recouvre en rangs.
 vec3 semer(out vec2 p){int N=uSemis.x*uSemis.y,i=int((uint(gl_InstanceID)*uint(uSemis.z)+uint(uSemis.w))%uint(N));vec2 c=vec2(float(i%uSemis.x),float(i/uSemis.x));vec3 al=h3(c*1.37+uGraine*7.1+float(uSemis.w)*.013);p=(c+.5+(al.xy-.5)*uCoup.w)*uTaille/vec2(uSemis.xy);return al;}
 // Part de p, marche de L points de chaque côté ; au cran f (de -1 à 1), rend la place Mi, le sens Di, et Fin : la part du chemin faite avant un bord.
 void suivre(vec2 p,vec2 d0,vec3 col,float L,float f,float tourne){
  float S=f<0.?-1.:1.,pas=L/float(${crans}),E=0.,co=cos(tourne),si=sin(tourne);vec2 d=d0*S,x=p,P[${crans+1}],D[${crans+1}];P[0]=p;D[0]=d;
  for(int k=1;k<=${crans};k++){vec2 z=sensA(x/uTaille);z=vec2(co*z.x-si*z.y,si*z.x+co*z.y);if(dot(z,d)<0.)z=-z;d=normalize(mix(d,z,.75));vec2 y=x+d*pas;vec3 c=textureLod(tSrc,y/uTaille,uNiv).rgb;if(distance(c,col)>uEcart&&k>1){break;}x=y;P[k]=x;D[k]=d;E=float(k);}
  float q=abs(f)*E;int i=int(q);float r=q-float(i);if(i>=${crans}){i=${crans-1};r=1.;}if(float(i)+1.>E){i=max(0,int(E)-1);r=E>0.?1.:0.;}
  Mi=mix(P[i],P[i+1],E>0.?r:0.);Di=normalize(mix(D[i],E>0.?D[i+1]:D[i],r))*S;Fin=E/float(${crans});}
 `
 const matRuban=(u,vertexShader,fragmentShader,o={})=>new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,side:T.DoubleSide,blending:T.NoBlending,uniforms:Object.fromEntries(Object.entries({tSrc:null,tSens:null,uTaille:v2(),uSemis:new T.Vector4(1,1,1,0),uCoup:new T.Vector4(),uGraine:0,uEcart:.3,uNiv:0,...u}).map(([k,v])=>[k,{value:v}])),
  vertexShader:'precision highp float;precision highp int;'+outils+sens+marche+vertexShader,fragmentShader:'precision highp float;'+outils+fragmentShader,...o})
 X.brosse=matRuban({uDetail:0,uVif:1,uHaut:0,uBout:.5,uLoin:1,uPres:1,uEclat:0},`uniform float uDetail,uVif,uHaut,uLoin,uPres,uEclat;varying vec2 q;varying vec3 c,c2,al;varying float ep;
 void main(){vec2 p;al=semer(p);vec2 w=p/uTaille;vec4 S9=textureLod(tSrc,w,uNiv);float pres=smoothstep(.30,.92,S9.a),R9=uCoup.x*(.74+.58*al.z)*mix(uLoin,uPres,pres),d=textureLod(tSens,w,0.).z;c=S9.rgb;
  // Les petites brosses ne viennent que là où il y a quelque chose à dire : le chevalier d'abord.
  if(uDetail>0.&&d<uDetail*(.45+.95*al.x)*mix(2.1,1.,pres)){gl_Position=vec4(2.,2.,2.,1.);return;}
  // Les rehauts : seulement sur ce qui brille plus que son voisinage.
  if(uEclat>0.){vec2 z=uCoup.x*3.4/uTaille;float l=lum(c),v=max(max(lum(textureLod(tSrc,w+vec2(z.x,0.),uNiv).rgb),lum(textureLod(tSrc,w-vec2(z.x,0.),uNiv).rgb)),max(lum(textureLod(tSrc,w+vec2(0.,z.y),uNiv).rgb),lum(textureLod(tSrc,w-vec2(0.,z.y),uNiv).rgb)));if(l<.70||pres<.85||al.y>.62||l-v<uEclat*(.6+.9*al.x)){gl_Position=vec4(2.,2.,2.,1.);return;}c=mix(c*1.10+.03,vec3(1.,.965,.86),.22);}
  float L=R9*uCoup.y*(.62+.76*al.y)*(1.-.35*smoothstep(.1,.6,d));suivre(p,sensA(w),S9.rgb,L,position.x,(al.z-.5)*mix(.62,.34,pres));
  float f=position.x,large=R9*(1.-.30*f*f*f*f)*(.92+.16*sin(f*3.+al.x*9.))*mix(.7,1.,Fin);vec2 x=Mi+vec2(-Di.y,Di.x)*position.y*large+Di*sign(f)*step(.999,abs(f))*large*.55;
  // Deux couleurs dans la même brosse, l'une plus chaude, l'autre plus froide ; de loin en loin, au fond, une touche franchement chaude ou froide, de la même clarté.
  float va=mix(.62,.30,pres),l=lum(c);if(al.y>.90&&uEclat<=0.)c=mix(c,l*(al.x>.5?vec3(1.34,.95,.58):vec3(.70,.96,1.36)),mix(.42,.16,pres));
  c=satur(teinter(c,(al.x-.5)*va*.55),uVif)*(1.+mix(.26,.13,pres)*(al.y-.5));c2=teinter(c,(al.z-.5)*va*1.9)*(1.+.30*(al.x-.5));q=position.xy;ep=uHaut;gl_Position=vec4(x/uTaille*2.-1.,0.,1.);}`,
 `varying vec2 q;varying vec3 c,c2,al;varying float ep;uniform float uBout;
 void main(){float poils=n2(vec2(q.y*9.+al.x*61.,q.x*1.3+al.y*37.)),fin=n2(vec2(q.y*23.+al.z*83.,q.x*2.1+al.x*19.)),b=.62*poils+.38*fin,bord=1.-abs(q.y);
  // Le début est rond et chargé, la fin s'effile : les poils se séparent.
  float s=bord*3.4-(b-.35)*1.5,tete=1.-smoothstep(.80,1.02,-q.x+.18*q.y*q.y),queue=(1.-q.x)*2.1-smoothstep(.1,1.,b)*uBout*2.4;if(s<.25||tete<.5||q.x>.35&&queue<.18)discard;
  float creme=smoothstep(.0,.30,bord)*(1.-.55*smoothstep(.30,.75,bord)),h=ep+.30*b+.20*creme+.12*smoothstep(-.4,-.95,q.x);vec3 o=mix(c,c2,.62*smoothstep(.42,.74,fin*.55+poils*.45));gl_FragColor=vec4(clamp(o*(.90+.20*b)+.035*(creme-.4),0.,1.),h);}`)
 const tourne=sens+`uniform sampler2D tS;uniform vec2 uPas;uniform float uAngle;vec2 fil(vec2 x){vec2 z=sensA(x);float c=cos(uAngle),s=sin(uAngle);return vec2(c*z.x-s*z.y,s*z.x+c*z.y);}`
 X.semis=mat({uGraine:0},`uniform float uGraine;void main(){gl_FragColor=vec4(vec3(h1(gl_FragCoord.xy*.731+uGraine*13.7)),1.);}`)
 X.long=mat({tS:null,tSens:null,uPas:v2(),uAngle:0},tourne+`
 void main(){float s=textureLod(tS,u,0.).r-.5,w=1.;for(int f=0;f<2;f++){vec2 x=u,t=fil(u)*(f>0?-1.:1.);for(int i=1;i<=5;i++){x+=t*uPas*1.35;vec2 z=fil(x);if(dot(z,t)<0.)z=-z;t=z;float g=exp(-float(i*i)*.075);s+=(textureLod(tS,x,0.).r-.5)*g;w+=g;}}gl_FragColor=vec4(vec3(s/w+.5),1.);}`)
 X.travers=mat({tS:null,tSens:null,uPas:v2(),uAngle:0,uGain:3.4},tourne+`uniform float uGain;
 void main(){vec2 t=fil(u),n=vec2(-t.y,t.x)*uPas;float s=0.,w=0.;for(int i=-7;i<=7;i++){float x=float(i),g=exp(-x*x*.0556);s+=(textureLod(tS,u+n*x,0.).r-.5)*g*cos(x*1.2566);w+=g;}gl_FragColor=vec4(vec3(clamp(s/w*uGain+.5,0.,1.)),1.);}`)

 X.fond=mat({tSrc:null,uNiv:4,uTaille:v2()},`uniform sampler2D tSrc;uniform float uNiv;uniform vec2 uTaille;void main(){vec3 c=textureLod(tSrc,u,uNiv).rgb;float n=nuee(u*uTaille/uTaille.y*26.);c=mix(c*(.80+.24*n),vec3(.47,.30,.16),.20);gl_FragColor=vec4(c,.05+.08*n);}`)
 X.vernis=mat({tPate:null,uPas:v2(),uTaille:v2(),uRelief:1,uTrame:1,uEch:1},`uniform sampler2D tPate;uniform vec2 uPas,uTaille;uniform float uRelief,uTrame,uEch;
 float trame(vec2 p){vec2 q=p/3.3;q+=(vec2(n2(vec2(q.x*.7,q.y*.045)),n2(vec2(q.x*.045,q.y*.7)+9.))-.5)*1.3;vec2 c=floor(q),f=(fract(q)-.5)*2.;float a=1.-f.x*f.x,b=1.-f.y*f.y,s=step(.5,fract((c.x+c.y)*.5));return mix(a*(.45+.55*b),b*(.45+.55*a),s)*(.55+.9*n2(p*.05));}
 float hau(vec2 w){float h=texture2D(tPate,w).a;return h+uTrame*.15*(1.-smoothstep(.10,.46,h))*trame(w*uTaille/uEch);}
 void main(){vec4 o=texture2D(tPate,u);vec2 e=uPas*max(1.,uEch);float x=hau(u+vec2(e.x,0.))-hau(u-vec2(e.x,0.)),y=hau(u+vec2(0.,e.y))-hau(u-vec2(0.,e.y));vec3 n=normalize(vec3(-x*uRelief*2.6,-y*uRelief*2.6,1.)),l=normalize(vec3(-.58,.66,.62));
  float d=dot(n,l)/l.z,s=pow(max(0.,dot(n,normalize(l+vec3(0.,0.,1.)))),46.),k=lum(o.rgb);vec3 c=o.rgb*(1.+.60*(d-1.)*(.70+.30*smoothstep(.02,.30,k)));
  c+=s*.10*uRelief*(.35+.65*k)-.10*uRelief*.42*smoothstep(.0,.25,k);c=mix(c,c*vec3(1.045,1.0,.93),.45);vec2 v=u*2.-1.;c*=1.-.13*smoothstep(.55,1.7,dot(v,v));gl_FragColor=vec4(clamp(c,0.,1.),1.);}`)
 X.lavis=mat({tAplat:null,tTrait:null,tSrc:null,uPas:v2(),uTaille:v2(),uEau:.5,uCrayon:.5,uGraine:0,uEch:1,uAvance:1},`uniform sampler2D tAplat,tTrait,tSrc;uniform vec2 uPas,uTaille;uniform float uEau,uCrayon,uGraine,uEch,uAvance;
 float papier(vec2 p){float a=n2(p*.30),b=n2(p*.13+7.),c=n2(p*.72+3.);return .45*b+.35*a+.20*c;}
 vec3 dense(vec3 c,float d){return clamp(c-(c-c*c)*(d-1.),0.,1.);} // plus ou moins de pigment, sans jamais salir la couleur
 void main(){vec2 p=u*uTaille/uEch,r=vec2(uTaille.x/uTaille.y,1.);float P=papier(p);vec2 tr=vec2(n2(p*.055+uGraine),n2(p*.055+31.+uGraine))-.5,tf=vec2(n2(p*.22+5.),n2(p*.22+77.))-.5;vec2 w=u+(tr*mix(5.,11.,uEau)+tf*2.6)*uPas*uEch;
  vec4 A9=texture2D(tAplat,w);vec3 c=A9.rgb,g=vec3(0.);float pres=smoothstep(.34,.90,A9.a);vec2 e=uPas*uEch*mix(2.2,3.4,uEau);vec3 X=texture2D(tAplat,w+vec2(e.x,0.)).rgb-texture2D(tAplat,w-vec2(e.x,0.)).rgb,Y=texture2D(tAplat,w+vec2(0.,e.y)).rgb-texture2D(tAplat,w-vec2(0.,e.y)).rgb;float b=min(1.,sqrt(dot(X,X)+dot(Y,Y))*1.35);
  c=1.-pow(1.-c,vec3(mix(1.55,1.24,pres)));c=satur(c,mix(1.42,1.14,pres));float l=lum(c);c=mix(c,vec3(1.),mix(.10,.28,uEau)+.30*smoothstep(.70,.96,l)+.16*(1.-pres));
  // Le tour de la feuille : le pinceau s'arrête avant le bord, en baies et en pointes, et laisse filer quelques gouttes.
  vec2 z=(.5-abs(u-.5))*r;float dB=min(z.x,z.y),ro=1.-smoothstep(0.,.20,length(max(vec2(.13)-z,0.))),B=dB-mix(.052,.022,pres)-mix(.150,.030,pres)*nuee(u*r*3.3+uGraine)-.020*n2(u*r*17.+uGraine*3.)+.016*ro,feuille=smoothstep(-.0035,.0045,B),ourlet=feuille*(1.-smoothstep(.0,.020,B));
  float nuage9=nuee(u*r*2.4+uGraine+tr*.3)-.5,flaque=smoothstep(.46,.50,nuee(u*r*4.3+uGraine*1.7))-smoothstep(.50,.57,nuee(u*r*4.3+uGraine*1.7)),d=.94+mix(.75,1.35,uEau)*nuage9+.92*b*(1.-.45*(1.-l))+.75*ourlet+mix(.10,.42,uEau)*flaque+.85*(P-.47)*(1.1-l*.5);
  vec3 blanc=vec3(.985,.968,.930),o=dense(c,max(.15,d));
  // Quelques gouttes, de la couleur du lavis le plus proche.
  vec2 cz=floor(u*r*15.);vec3 gz=h3(cz+uGraine*5.);vec2 gc=(cz+.2+.6*gz.xy)/15.;float gr=mix(.0015,.0105,gz.z*gz.z*gz.z),gd=length(u*r-gc),goutte=(1.-feuille)*step(.80,h1(cz+9.+uGraine))*smoothstep(gr,gr*.72,gd);vec3 gcol=dense(mix(texture2D(tAplat,mix(gc/r,vec2(.5),.22)).rgb,vec3(1.),.18),1.05+.6*smoothstep(gr*.55,gr*.95,gd));
  float front=.62*nuee(u*r*2.2+uGraine*2.3)+.52*length((u-vec2(.46,.58))*r),av=(uAvance-.24)*1.75,mouille=uAvance>.999?1.:smoothstep(-.02,.05,av-front);o=mix(o*(1.-.22*smoothstep(.09,.0,av-front)*step(uAvance,.999)),vec3(1.),1.-mouille);
  vec3 q=mix(vec3(1.),o,feuille);q=mix(q,gcol,goutte*mouille);
  float t=texture2D(tTrait,u+tf*uPas*1.1*uEch).r,mine=smoothstep(.30,.72,P+.22*n2(p*.5+11.))*.7+.3,cr=t*mine*uCrayon*smoothstep(-.02,.06,uAvance*3.6-(u.x*.55+(1.-u.y)*.75+.25*n2(u*r*4.)))*(.35+.65*smoothstep(-.03,.03,B+.018));q*=1.-cr*vec3(.80,.80,.76);
  float re=papier(p+vec2(.9,-.9))-papier(p-vec2(.9,-.9));q*=blanc*(1.+.16*re);gl_FragColor=vec4(clamp(q,0.,1.),1.);}`)
 X.valeurs=mat({tSrc:null,tAplat:null,uFin:1},`uniform sampler2D tSrc,tAplat;uniform float uFin;float cl(vec3 c){return mix(lum(c),max(c.r,max(c.g,c.b)),.38);}void main(){vec4 A9=textureLod(tAplat,u,0.);float pres=smoothstep(.30,.92,A9.a),l=mix(cl(textureLod(tSrc,u,uFin).rgb),cl(A9.rgb),.50*pres),a=cl(textureLod(tSrc,u,uFin+3.5).rgb),b=cl(textureLod(tSrc,u,6.5).rgb);l=l+mix(.95,.42,pres*smoothstep(.50,.84,l))*(l-a)+.30*(a-b);l=clamp((l-.03)/.90,0.,1.);gl_FragColor=vec4(vec3(pow(l,.94)),1.);}`)
 X.tirage=mat({tUn:null,tDeux:null,tVal:null,uFil:.5,tTrait:null,tAplat:null,uPas:v2(),uTaille:v2(),uCouleur:.3,uGraine:0,uEch:1,uAvance:1},`uniform sampler2D tUn,tDeux,tVal,tTrait,tAplat;uniform vec2 uPas,uTaille;uniform float uCouleur,uGraine,uEch,uFil,uAvance;
 // Un sillon de largeur w (0 : rien, 1 : tout noir), aux bords nets.
 float taille(sampler2D t,vec2 x,float k,float gros){if(k<=0.)return 0.;float w=(.155+(gros-.155)*pow(min(1.,k),1.25))*smoothstep(0.,.055,k),s=(textureLod(t,x,0.).r-.5)*2.12;return smoothstep(-uFil,uFil,s-cos(3.1416*w))*smoothstep(0.,.03,k);}
 void main(){vec2 p=u*uTaille/uEch,r=vec2(uTaille.x/uTaille.y,1.);float f=n2(p*vec2(.06,.9))*.5+n2(p*vec2(.9,.06)+9.)*.5,g=n2(p*.42),ta=nuee(u*r*1.6+uGraine);
  vec3 pap=vec3(.957,.918,.832)*(1.+.045*(f-.5)+.05*(g-.5))*mix(vec3(1.),vec3(.93,.88,.78),smoothstep(.52,.88,ta)*.55);
  vec2 z=(.5-abs(u-.5))*r;float dB=min(z.x,z.y),m=dB-.046,cuv=smoothstep(.0,.0022,m)-smoothstep(.0022,.0062,m);pap*=1.-.055*step(0.,m)*.6;pap*=1.-.16*cuv+.07*(smoothstep(-.005,-.001,m)-smoothstep(-.001,.0004,m)); // la plaque a pressé le papier
  float im=smoothstep(.0,.0030,m-.018-.0015*(n2(p*.2)-.5));
  vec4 A9=texture2D(tAplat,u+(vec2(n2(p*.06),n2(p*.06+40.))-.5)*7.*uPas*uEch);float pres=smoothstep(.30,.92,A9.a);vec3 c=satur(A9.rgb,1.25);float l=lum(c);c=mix(c/max(l,.18)*.78,c,.35);c=mix(vec3(1.),clamp(c,0.,1.),im*uCouleur*smoothstep(.62,1.,uAvance)*(.80+.35*(nuee(u*r*5.+uGraine)-.5)+.16*(g-.5)));
  float vient=uAvance>.999?1.:smoothstep(-.05,.30,uAvance*1.75-(1.-u.y)*.95-.40*n2(u*r*3.+uGraine)),no=(1.-textureLod(tVal,u,0.).r+.10*(n2(p*.11+4.)-.5)+.05*(g-.5)-.045*(1.-pres))*mix(.45,1.,vient)-(1.-vient)*.45,e=max(taille(tUn,u,(no-.085)/.80,.74),taille(tDeux,u,(no-.58)/.40,.50)),t=texture2D(tTrait,u+(vec2(n2(p*.3),n2(p*.3+9.))-.5)*uPas*uEch).r,en=im*max(e,t*(.78+.4*g)*mix(.66,1.06,pres)*(1.-.45*pres*smoothstep(.55,.88,textureLod(tVal,u,1.).r))*smoothstep(.0,.35,vient))*(.90+.18*g);
  float ca=smoothstep(.0011,.0004,abs(m-.0145))*(.75+.25*g);en=max(en,ca*.85);vec3 o=pap*c;o=mix(o,vec3(.115,.085,.080),clamp(en,0.,1.)*.94);gl_FragColor=vec4(o,1.);}`)
 X.nette=mat({tSrc:null,uEclat:.5,uChaleur:.5,uTaille:v2(),uAvance:1},`uniform sampler2D tSrc;uniform float uEclat,uChaleur,uAvance;uniform vec2 uTaille;void main(){vec3 c=texture2D(tSrc,u).rgb,f=textureLod(tSrc,u,3.).rgb;float k=(uEclat-.5)*2.,w=(uChaleur-.5)*2.;c+=(c-f)*max(0.,k)*.35;c=mix(c,smoothstep(-.02,1.02,c),.5*k);c=satur(c,1.+.34*k);c*=mix(vec3(1.),w>0.?vec3(1.075,1.0,.86):vec3(.90,.985,1.10),abs(w));vec2 v=u*2.-1.;c*=1.-(.10+.10*max(0.,k))*smoothstep(.6,1.9,dot(v,v));c=mix(vec3(.955,.93,.87),c,smoothstep(0.,.45,uAvance*1.75-lum(c)*.85-.35*n2(u*vec2(5.,6.))));gl_FragColor=vec4(clamp(c,0.,1.),1.);}`)
 X.ambiance=mat({tSrc:null,uTrou:new T.Vector4(0,0,1,1),uTaille:v2()},`uniform sampler2D tSrc;uniform vec4 uTrou;uniform vec2 uTaille;
 float boite(vec2 p,vec2 c,vec2 h){vec2 q=abs(p-c)-h;return length(max(q,0.))+min(max(q.x,q.y),0.);}
 vec4 bois(vec2 p,vec2 a,vec2 b,float l){vec2 d=b-a,e=p-a;float L=length(d),k=clamp(dot(e,d)/(L*L),0.,1.);vec2 n=e-d*k;float s=dot(n,vec2(d.y,-d.x)/L),m=length(n),f=n2(vec2(s*1.7,k*L*.035+a.x))*.6+n2(vec2(s*.5,k*L*.012))*.4,r=clamp(s/l,-1.,1.),lu=.55+.45*r*sign(d.y+.001);return vec4(mix(vec3(.17,.095,.05),vec3(.50,.31,.16),f*.75+.25)*(.35+.95*lu),smoothstep(.8,-.8,m-l));}
 void main(){vec2 p=u*uTaille,h=uTrou.zw*.5,c=uTrou.xy+h;float H=uTaille.y,e=H/800.;vec2 w=(p-c)/(h*2.);
  vec3 a=textureLod(tSrc,clamp(w*.62+.5,.02,.98),6.).rgb*.6+textureLod(tSrc,clamp(w*.8+.5,.02,.98),5.).rgb*.4;float n=nuee(p*.010/e)*.6+n2(p*.21/e)*.22+n2(p*.9/e)*.18;vec3 o=mix(vec3(.255,.190,.140),a*.62,.42)*(.74+.42*n);
  float r=length((p-c-vec2(0.,h.y*.55))*vec2(1.,.92))/(H*.98);o*=mix(1.55,.30,smoothstep(.08,1.05,r));
  float pied=c.y-h.y,som=c.y+h.y;vec4 b;
  b=bois(p,vec2(c.x,som-20.*e),vec2(c.x,som+H*.22),9.*e);o=mix(o,b.rgb*(1.-.5*r),b.a);
  b=bois(p,vec2(c.x-h.x*.42,pied),vec2(c.x-h.x*.66,pied-H*.6),10.*e);o=mix(o,b.rgb*.72,b.a);b=bois(p,vec2(c.x+h.x*.42,pied),vec2(c.x+h.x*.66,pied-H*.6),10.*e);o=mix(o,b.rgb*.72,b.a);
  float d=boite(p-vec2(9.,-15.)*e,c,h);o*=1.-.70*exp(-max(d,0.)/(26.*e));
  b=bois(p,vec2(c.x-h.x*.82,pied-9.*e),vec2(c.x+h.x*.82,pied-9.*e),9.*e);o=mix(o,b.rgb*1.05,b.a);
  gl_FragColor=vec4(o,1.);}`)
 X.copie=mat({tSrc:null,uNiv:0},`uniform sampler2D tSrc;uniform float uNiv;void main(){gl_FragColor=vec4(textureLod(tSrc,u,uNiv).rgb,1.);}`)

 X.optique=mat({tSrc:null,tFond:null,uTaille:v2(),uPlan:v2(.1,100),uNet:4,uFlou:0,uBrume:0,uVoile:new T.Color(.8,.85,.9),uSombre:0,uInv:new T.Matrix4(),uSol:0,uOr:new T.Vector4()},`uniform sampler2D tSrc;uniform highp sampler2D tFond;uniform vec2 uTaille,uPlan;uniform float uNet,uFlou,uBrume,uSombre,uSol;uniform vec3 uVoile;uniform mat4 uInv;uniform vec4 uOr;
 float loin(vec2 w){float z=textureLod(tFond,w,0.).r*2.-1.;return 2.*uPlan.x*uPlan.y/(uPlan.y+uPlan.x-z*(uPlan.y-uPlan.x));}
 float disque(float d){float k=(d-uNet)/max(d,.2);return clamp(abs(k)*1.95-.20,0.,1.)*(k<0.?.8:1.);}
 void main(){float d0=loin(u),c0=disque(d0),R9=.030*uFlou*uTaille.y;vec3 o=textureLod(tSrc,u,0.).rgb,s=o;float w=1.;
  if(uFlou>.01){float a=h1(gl_FragCoord.xy)*6.28;s=o*o;for(int i=0;i<44;i++){float r=sqrt((float(i)+.5)/44.);a+=2.39996;vec2 q=u+vec2(cos(a),sin(a))*r*R9/uTaille;float d=loin(q),c=disque(d);if(d>d0+.05)c=min(c,c0*1.6);float k=smoothstep(r-.12,r+.02,c);vec3 z=textureLod(tSrc,q,log2(max(1.,c*R9*.16))).rgb;k*=1.+3.5*smoothstep(.72,1.,max(z.r,max(z.g,z.b)));s+=z*z*k;w+=k;}s=sqrt(s/w);}
  if(uBrume>.01){vec4 m=uInv*vec4(u*2.-1.,textureLod(tFond,u,0.).r*2.-1.,1.);float y=m.y/m.w-uSol,b=uBrume*(1.-exp(-max(0.,d0-uNet*.7)*.075))*mix(1.,.42,smoothstep(.6,7.,y));b=max(b,uBrume*.62*smoothstep(1.5,-.1,y)*smoothstep(uNet*.6,uNet*1.5,d0));s=mix(s,uVoile,clamp(b*.92,0.,.94));}
  vec2 v=u*2.-1.;s*=1.-uSombre*smoothstep(.30,1.35,length(v*vec2(.92,.86)));s=1.-(1.-s)*(1.-uOr.rgb*uOr.a*exp(-1.5*length(v-vec2(-.85,.95))));float x=max(0.,d0-uNet-1.7)/4.;gl_FragColor=vec4(clamp(s,0.,1.),mix(.22,1.,1./(1.+pow(x,1.3)))*(1.-smoothstep(52.,62.,d0)));}`)
 X.calque=mat({tSrc:null,uNiv:0},`uniform sampler2D tSrc;uniform float uNiv;void main(){gl_FragColor=vec4(vec3(textureLod(tSrc,u,uNiv).a),1.);}`)
 X.reunir=mat({tSrc:null,tCal:null,uCal:0,uPas:v2()},`uniform sampler2D tSrc,tCal;uniform float uCal;uniform vec2 uPas;
 void main(){vec3 c=textureLod(tSrc,u,0.).rgb;float a=1.;if(uCal>.5){float s=0.,w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 q=u+vec2(float(x),float(y))*uPas*.8;vec3 z=textureLod(tSrc,q,2.).rgb-c;float g=exp(-float(x*x+y*y)*.28-dot(z,z)*42.);s+=textureLod(tCal,q,0.).r*g;w+=g;}a=s/max(w,1e-4);}gl_FragColor=vec4(c,a);}`)

 const toiles=new Map(),toile=(nom,L,H,o={})=>{L=max(4,Math.round(L));H=max(4,Math.round(H));let q=toiles.get(nom);if(q&&(q.width!==L||q.height!==H)){q.dispose();q=null}if(!q){q=new T.WebGLRenderTarget(L,H,{depthBuffer:false,generateMipmaps:!!o.mip,minFilter:o.mip?T.LinearMipmapLinearFilter:T.LinearFilter,magFilter:T.LinearFilter,samples:o.n||0});toiles.set(nom,q)}return q}
 M.toile=toile;M.plier=()=>{for(const q of toiles.values())q.dispose();toiles.clear()}
 const regler=(m,o)=>{for(const k in o){const q=m.uniforms[k],v=o[k];if(!q)continue;if(Array.isArray(v))q.value.set(...v);else q.value=v}return m}
 const tirer=(m,cible,o)=>{carreau.material=regler(m,o);const a9=R.autoClear,om=R.shadowMap.autoUpdate;R.autoClear=false;R.shadowMap.autoUpdate=false;R.setRenderTarget(cible);try{R.render(scene,oeil)}finally{R.setRenderTarget(null);R.autoClear=a9;R.shadowMap.autoUpdate=om}return cible}
 const rubans=new T.Scene(),porteur=new T.Mesh(ruban,X.brosse);porteur.frustumCulled=false;rubans.add(porteur);rubans.matrixWorldAutoUpdate=false
 const semer=(m,cible,L,H,pas,o,plus=0,part=1)=>{const nx=max(1,Math.round(L/pas)),ny=max(1,Math.round(H/pas)),N=nx*ny,A=N%48611?48611:39979;ruban.instanceCount=max(1,Math.round(N*part));porteur.material=regler(m,{uTaille:[L,H],uSemis:[nx,ny,A,plus],...o});const a9=R.autoClear;R.autoClear=false;R.setRenderTarget(cible);try{R.render(rubans,oeil)}finally{R.setRenderTarget(null);R.autoClear=a9}M.coups=(M.coups||0)+N}
 const pas9=(L,H)=>[1/L,1/H]
 const lireSens=(src,L,H,h0,g,base=0)=>{const k=min(1,640/max(L,H)),l=L*k,h=H*k,t9=toile('tenseur',l,h,{mip:true}),s=toile('sens',l,h);tirer(X.tenseur,t9,{tSrc:src,uPas:pas9(l,h),uNiv:max(0,Math.log2(1/k))});tirer(X.sens,s,{tTen:t9.texture,uGraine:g,uRap:L/H,uBase:base});return s.texture}
 M.sujet=r=>{const q=r?.reglages?.sujet;return Number.isFinite(q)?clamp(q):.35}
 M.lire=(r,k)=>{const q=r?.reglages?.[k];if(Number.isFinite(q))return clamp(q);for(const [n,,d] of M.liste[r?.maniere]?.r||[])if(n===k)return d;return .5}
 M.peindre=(src,r,cible,{L,H,h0=H,vite=false,avance=1})=>{
  const k=M.liste[r.maniere]?r.maniere:'nette',v=n=>M.lire(r,n),g=(r.graine||0)%97,n0=max(0,Math.log2((src.image?.height||src.source?.data?.height||H)/H));M.coups=0
  if(k==='nette'){tirer(X.nette,cible,{tSrc:src,uEclat:v('eclat'),uChaleur:v('chaleur'),uTaille:[L,H],uAvance:avance});return true}
  const s=lireSens(src,L,H,h0,g,k==='gravure'?1.6:0),e=h0/1000
  if(k==='huile'){
   const q=vite?1:min(1.5,Math.sqrt(5.2e6/(L*H))),l=Math.round(L*q),h=Math.round(H*q),p=toile('pate',l,h),b=mix(.55,1.75,v('brosse')),u=h0*q,gm=toile('gamme',L,H,{mip:true}),niv=x=>max(0,Math.log2(x*H/h)),R0=[.040*b,.0200*b,.0100*b**.6,.0051*b**.35,.0048*b**.3].map(x=>x*u)
   tirer(X.gamme,gm,{tSrc:src,uNiv:n0});tirer(X.fond,p,{tSrc:gm.texture,uNiv:niv(R0[0]*.9),uTaille:[l,h]})
   const jeu=[[R0[0],1.06,3.1,0,.42,.0,1.55,0],[R0[1],1.00,3.5,0,.34,.10,1.45,0],[R0[2],.98,3.7,.075,.24,.19,1.25,0],[R0[3],.92,4.2,.17,.17,.25,1.1,0],[R0[4],.95,1.9,0,.5,.36,1,.105]]
   const temps=[[0,.24],[.14,.48],[.36,.76],[.62,.92],[.86,1]]
   jeu.forEach(([R9,pas,long,detail,ecart,haut,loin,eclat],i)=>{if(R9<1.05||vite&&i===3&&R9<2.2)return;const part=avance>=1?1:clamp((avance-temps[i][0])/(temps[i][1]-temps[i][0]));if(part<=0)return;semer(X.brosse,p,l,h,max(2.4,R9*pas),{tSrc:gm.texture,tSens:s,uCoup:[R9,long,0,1.15],uGraine:g,uEcart:ecart,uNiv:niv(max(1,R9*(i===4?.5:i>1?.26:.42))),uDetail:detail,uVif:1.07,uHaut:haut,uBout:.55,uLoin:loin,uPres:i?clamp(mix(.5,1,(M.sujet(r)-.12)/.24),.5,1):1,uEclat:eclat},i*977,part)})
   tirer(X.vernis,cible,{tPate:p.texture,uPas:pas9(L,H),uTaille:[L,H],uRelief:mix(.22,1.3,v('pate')),uTrame:mix(1.25,.8,v('pate')),uEch:max(.55,e*1.05)});return true}
  const eau=k==='aquarelle',page=k==='enluminure',ka=min(1,(eau?620:560)/max(L,H)),la=Math.round(L*ka),ha=Math.round(H*ka),a9=toile('aplat',la,ha),a8=toile('aplat2',la,ha),ra=max(2,h0*ka*(eau?mix(.0095,.0165,v('eau')):page?.0085:.011)),nA=max(0,Math.log2((src.image?.height||H)/ha)-.4)
  tirer(X.aplat,a8,{tSrc:src,tSens:s,uPas:pas9(la,ha),uRayon:ra,uNiv:nA});tirer(X.aplat,a9,{tSrc:a8.texture,tSens:s,uPas:pas9(la,ha),uRayon:ra*.8,uNiv:0})
  const c=toile('creux',L,H),d=toile('trait',L,H),gros=max(.85,e*(eau?1.15:page?mix(1.0,1.75,v('encre')):mix(1.55,1.0,v('trait'))));tirer(X.creux,c,{tSrc:src,tSens:s,uPas:pas9(L,H),uGros:gros});tirer(X.contour,d,{tCreux:c.texture,tSens:s,uPas:pas9(L,H),uGros:gros,uSeuil:eau?.485:page?.480:.476,uDur:eau?9:15})
  if(eau){tirer(X.lavis,cible,{tAplat:a9.texture,tTrait:d.texture,tSrc:src,uPas:pas9(L,H),uTaille:[L,H],uEau:v('eau'),uCrayon:v('crayon')*1.25,uGraine:g,uEch:max(.6,e*1.15),uAvance:avance});return true}
  if(page&&M.marge){
   const lf=Math.round(L*min(1,900/max(L,H))),hf=Math.round(H*min(1,900/max(L,H)));let A=toile('strie',lf,hf),B=toile('strie2',lf,hf);tirer(X.semis,A,{uGraine:g});for(let i=0;i<2;i++){tirer(X.long,B,{tS:A.texture,tSens:s,uPas:pas9(lf,hf),uAngle:0});[A,B]=[B,A]}
   tirer(X.enluminure,cible,{tAplat:a9.texture,tTrait:d.texture,tFil:A.texture,tBord:M.marge(L,H,g).texture,uPas:pas9(L,H),uTaille:[L,H],uGraine:g,uEch:max(.6,e*1.1),uAvance:avance,uOr:v('or'),uEncre:v('encre'),uMarge:M.bord,uFond:(q=>q<.22?mix(.25,.40,clamp((q-.13)/.09)):mix(.40,.655,clamp((q-.22)/.11)))(M.sujet(r))});return true}
  const vl=toile('valeurs',L/2,H/2,{mip:true});tirer(X.valeurs,vl,{tSrc:src,tAplat:a9.texture,uFin:n0+1})
  const ecart=max(3.2,.0078*mix(1.45,.68,v('trait'))*h0),ls=Math.round(L*5/ecart),hs=Math.round(H*5/ecart),ps=pas9(ls,hs),un=[]
  for(const [i,an] of [[0,0],[1,1.12]]){let A=toile('sillon'+i,ls,hs),B=toile('peigne',ls,hs);const neuf=!vite||A.vu12!==ls+'x'+hs,n=neuf?7:2;if(neuf)tirer(X.semis,A,{uGraine:g+i*31});for(let k=0;k<n;k++){tirer(X.long,B,{tS:A.texture,tSens:s,uPas:ps,uAngle:an});tirer(X.travers,A,{tS:B.texture,tSens:s,uPas:ps,uAngle:an,uGain:k===n-1?1.9:3.4})}A.vu12=vite?ls+'x'+hs:'';un.push(A.texture)}
  tirer(X.tirage,cible,{tUn:un[0],tDeux:un[1],tVal:vl.texture,uFil:min(.9,3.4/ecart),tTrait:d.texture,tAplat:a9.texture,uPas:pas9(L,H),uTaille:[L,H],uCouleur:v('couleur')*1.15,uGraine:g,uEch:max(.6,e*1.1),uAvance:avance});return true}
 M.optique=(src,fond,o,cible,{L,H})=>{tirer(X.optique,cible,{tSrc:src,tFond:fond,uTaille:[L,H],...o});return true}
 M.ambiance=(src,q,W,H)=>{const o=q.dehors||q;tirer(X.ambiance,null,{tSrc:src,uTrou:[o.x,H-o.y-o.h,o.l,o.h],uTaille:[W,H]})}
 M.copier=(src,cible,niv=0)=>tirer(X.copie,cible,{tSrc:src,uNiv:niv})
 M.calque=(src,cible,niv=0)=>tirer(X.calque,cible,{tSrc:src,uNiv:niv})
 M.reunir=(src,calque,cible)=>tirer(X.reunir,cible,{tSrc:src,tCal:calque,uCal:calque?1:0,uPas:calque?.image?[1/calque.image.width,1/calque.image.height]:[1,1]})
 M.atelier={mat,v2,toile,tirer,regler,X,oeil,outils,porteurs:new Map([[X.brosse,[rubans,porteur]]])};M.matieres=X;M.pret=true
 M.preparer=function*(){const q=new T.WebGLRenderTarget(4,4,{depthBuffer:false});try{for(const m of Object.values(X)){const [sc,o]=M.atelier.porteurs.get(m)||[scene,carreau];o.material=m;R.setRenderTarget(q);try{R.compile?.(sc,oeil)}finally{R.setRenderTarget(null)}yield}}finally{q.dispose()}M.chaud=true}
}
//@@
