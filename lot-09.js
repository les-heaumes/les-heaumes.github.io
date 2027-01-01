// Les Heaumes : 35 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ potins.js
'use strict'
Object.assign(conges7,{
 aldric:['Odile m\u2019appelle. Elle a l\u2019air\u2026 rouge. Ou verte.','Je file, j\u2019ai un velours qui respire.'],milo:['Je dois sauver un pont !','Mère m\u2019appelle. Un chevalier obéit à sa mère.'],aubry:['Je\u2026 *Il dort.*','Le four. Bonne nuit. Bonjour.'],thibaud:['Un camembert n\u2019attend personne.','File, tu vas prendre l\u2019odeur.'],martin:['Je\u2026 oui. Bon. Voilà. Au revoir.','Les chevaux ont faim. C\u2019est plus simple.'],
 tibere:['Ceci est la fin du chapitre.','La suite est déjà écrite. Ne la lis pas.'],clarisse:['Temps ! Fin de la conversation. Score nul.','*Coup de sifflet.*'],lison:['Le chat a pris la fuite ! Pour de vrai !','J\u2019ai la revanche à préparer.'],pernelle:['Une planche m\u2019attend. Elle a l\u2019air sûre d\u2019elle.','Je retourne couper. Une fois et demie.'],safiya:['Un bateau arrive. Il sent la cannelle.','Reviens avec une histoire. J\u2019ai du poivre.'],
 yann:['J\u2019ai une caisse. Deux. Enfin, des caisses.','Je dois y aller. Pardon. Merci. Pardon.'],maelle:['La marée tourne. Mon estomac aussi.','À la prochaine bordée !'],brune:['En garde. \u2026 Non, au revoir. L\u2019habitude.','C\u2019est tout. Tiens ton coude.'],ondine:['Table quatre ! J\u2019arrive !','Je te sers la suite plus tard.'],groslouis:['Rang suivant.','Hum. Je perds une maille.'],sibylle:['Théophraste a faim. Ou moi.','Je dois remuer. Cent tours. Pas quatre-vingt-dix-neuf.']})
Object.assign(cadeaux7,{
 aldric:['Un ruban rouge','Il est rouge. Très rouge. Tu ne trouves pas ? *Il est vert.*'],milo:['Un brevet de chevalier en second','Je l\u2019ai écrit avec un charbon. Il y a deux fautes, mais elles sont à moi.'],aubry:['Un petit pain en forme de lune','Je l\u2019ai fait en dormant. C\u2019est mon plus réussi.'],thibaud:['La clef de la cave','Elle n\u2019ouvre rien. Mais elle sent bon. C\u2019est l\u2019essentiel, pour ceux qui sentent.'],martin:['Un crin d\u2019Orage','Il te l\u2019a\u2026 Enfin, il l\u2019a perdu. Mais il regardait dans ta direction.'],
 tibere:['Une page arrachée','C\u2019était la page où tu perdais. J\u2019ai décidé qu\u2019elle n\u2019irait pas dans le livre.'],clarisse:['Un carton blanc','Il n\u2019existe dans aucun règlement. Il veut dire : « Très beau geste. » J\u2019en ai fabriqué un seul.'],lison:['Une moustache de Moustique','Il l\u2019a perdue tout seul ! Ça porte bonheur. Sauf aux souris.'],pernelle:['Une cale','C\u2019est ce que je réussis le mieux. Pour tout ce qui boite, chez toi.'],safiya:['Trois grains de l\u2019épice sans nom','Ils n\u2019ont pas encore de nom. Goûte, et dis-moi ce que tu vois. C\u2019est comme ça qu\u2019on baptise.'],
 yann:['Un marque-page brodé','C\u2019est\u2026 une vague. Elle est pas droite. C\u2019est une vague. Voilà. Tiens.'],maelle:['Un caillou parfaitement stable','La seule chose de la terre ferme qui ne bouge pas. Je te le confie. Je n\u2019en ai plus besoin.'],brune:['Une page du registre','C\u2019est la tienne. « Dette annulée. » Lis bien : annulée. Je n\u2019ai jamais écrit ça.'],ondine:['Un verre à ton nom','Je sais enfin ce que tu bois. Ce n\u2019est pas ce que tu commandes. Tu vois ?'],groslouis:['Une paire de moufles','Elles sont grandes. C\u2019est ma taille de tendresse.'],sibylle:['Une fiole de « presque rien »','C\u2019est de l\u2019eau. Et du temps. Ça guérit plus de choses qu\u2019on ne croit.']})
textes7.ysee=`
* [neuf] Oh, pardon ! J\u2019ai cru que tu étais un poteau. Tu as une très belle voix, pour un poteau.
* [gagne] Tu as gagné à l\u2019heure exacte où passait Véga. Je ne dis pas que c\u2019est lié. Je le note.
* [perdu] Même les étoiles tombent. On fait des v\u0153ux dessus, figure-toi.
* [longtemps] Te revoilà ! Ta période est de plusieurs jours. Comme les comètes.
* [nuit] Chut. Regarde. Là-haut. Non, à gauche. Non, ça, c\u2019est Eudes avec une lanterne.
* [soir] Encore vingt minutes avant la première étoile. J\u2019ai mis ma soupe au feu ! \u2026 Il y a deux jours.
* [compagnon] {compagnon} regarde le ciel aussi. On se comprend.
* [n2] {nom} ! J\u2019ai écrit ton nom dans la marge d\u2019un nuage.
~ tibere Tibère a écrit que tu viendrais. Il l\u2019écrit de tout le monde. Tôt ou tard, il a raison.
~ garde1.compte Hermine en trouve quatre mille cent douze. Moi, quatre mille cent quinze. La guerre est déclarée.
= Quatre mille cent quinze
? Tu comptes les étoiles ?
Quatre mille cent quinze. Hermine, du guet, en compte quatre mille cent douze. Il m\u2019en manque trois. Ou elle en a trois de trop peu.
> Qui a raison ? #compte + | La rigueur voudrait que je dise « nous vérifierons ». La vérité, c\u2019est que je veux que ce soit moi.
> Quelle importance ? | Trois étoiles ! Imagine qu\u2019on dise à trois personnes : « Vous ? Oh, on arrondit. »
? Et les trois étoiles ?
Elles clignotent. Elles se déplacent. L\u2019une s\u2019est posée sur mon nez.
> Des lucioles ? #lucioles + | \u2026 Des. Lucioles. *Elle ôte ses besicles, les essuie, les remet.* Ne le dis pas à Hermine. \u2026 Si, dis-le-lui. Elle va être insupportable.
> Des étoiles filantes. | Qui reviennent ? Avec des pattes ?
? Tu l\u2019as dit à Hermine ?
@lucioles Elle a ri. HERMINE. Elle a RI. Puis elle a dit : « On les compte quand même. » On compte ensemble, maintenant. On en trouve quatre mille cent douze, plus trois amies.
J\u2019ai préparé un discours. Vingt pages. Sur l\u2019humilité. J\u2019en suis très fière.
> C\u2019est beau. + | C\u2019est exact. Et c\u2019est beau. Ça arrive rarement en même temps.
! Les trois étoiles en trop étaient des lucioles.
= Les murs
? Tu t\u2019es cognée ?
Le mur était en avance. Je lis en marchant. Le monde n\u2019a pas été corrigé en conséquence.
> Lis assise. | J\u2019ai essayé. Je m\u2019assieds à côté des chaises.
> Je te guide. #guide + | Oh. \u2026 C\u2019est agréable. Je peux lire tout haut ? « À l\u2019est, la Lyre\u2026 » Marche ? Quelle m\u2026 ah. Cette marche.
? Je te guide encore ?
@guide Volontiers ! Hier, j\u2019ai traversé la fontaine. Le chapitre était passionnant. Les pieds, moins.
Non, je tente seule. J\u2019ai peint le mur en jaune. Je me cogne dans du jaune, maintenant.
> Baisse les yeux, parfois. + | J\u2019ai essayé. J\u2019ai vu des pavés magnifiques. J\u2019ai trébuché sur la tristesse de ne pas les avoir vus avant.
> Un casque ? + | Isaure m\u2019en prête un. Je lis par la fente. Une ligne à la fois. C\u2019est une excellente discipline.
= La marmite
? Ça sent le brûlé, non ?
LA SOUPE ! \u2026 Ah non. La soupe, c\u2019était mardi. Ça, c\u2019est ma manche.
> *Éteindre la manche* #manche + | Merci. Tu as des réflexes de duel. Moi, j\u2019ai des réflexes de calendrier.
> Mange dehors. | Bonne idée. Où est la porte, déjà ?
? Tu as mangé, aujourd\u2019hui ?
J\u2019ai lu un livre de cuisine. Ça compte pour moitié.
> Tiens, une brioche. #brioche + | Pour moi ? \u2026 Elle a la forme d\u2019une nébuleuse. *Elle la dessine. Puis elle la mange. Puis elle dessine le trou.*
> Tu exagères. | Je mesure. C\u2019est différent. Tibère, lui, exagère. Très bien, d\u2019ailleurs.
= Là-haut
? Qu\u2019est-ce que tu cherches, là-haut ?
Une étoile que mon grand-père a vue une fois. Il l\u2019a dessinée sur mon berceau. Personne d\u2019autre ne l\u2019a jamais trouvée.
> Il l\u2019a peut-être inventée. #inventee | C\u2019est l\u2019hypothèse la plus probable. \u2026 C\u2019est aussi la plus belle, tu sais.
> On va la trouver. #trouver + | « On » ? Tu as dit « on ». Attends, je change le titre du cahier.
? Et l\u2019étoile de ton grand-père ?
@trouver Cahier « Ysée et {nom} », page douze : rien. Page treize : rien, mais à deux. C\u2019est un progrès considérable.
@inventee J\u2019ai retrouvé le dessin. Au dos, il y a écrit : « Pour qu\u2019elle lève la tête. » \u2026 Tu avais raison. Il a inventé l\u2019étoile. Il a eu raison aussi.
Je cherche. C\u2019est une occupation très stable, chercher.
> Continue. + | Bien sûr que je continue. Une étoile, ça ne se trouve pas. Ça se mérite, le nez en l\u2019air et les pieds dans la fontaine.
! Elle cherche une étoile dessinée sur son berceau.
`
textes7.anselme=`
* [neuf] Approche, jeunesse. J\u2019ai vaincu le Géant de Montrond. Il faisait trois mètres. Quatre, les jours de pluie.
* [gagne] Belle victoire ! La mienne, au même âge, a duré neuf heures. Neuf ! \u2026 Une.
* [perdu] J\u2019ai perdu quarante-deux fois. Ça, tu vois, je ne l\u2019ai jamais exagéré.
* [serie] Trois ! Je te cède mon banc. Une minute. Montre en main.
* [longtemps] Gustave a demandé de tes nouvelles. Il l\u2019a fait avec la tête, comme ça.
* [soir] Le soir, mes genoux racontent mieux que moi.
* [compagnon] {compagnon} et Gustave se regardent. On dirait deux ministres.
* [n2] {nom}, viens. Avec toi, je raconte la vraie version. Elle est plus courte.
~ clarisse Ma fille m\u2019a sifflé parce que j\u2019ai repris du dessert. « Récidive », elle a dit.
~ lison Lison m\u2019a battu aux billes. Loyalement. C\u2019est très humiliant, la loyauté.
= Le Géant de Montrond
? Raconte le Géant.
Trois mètres ! Une massue en chêne ! Avec encore des feuilles ! Je l\u2019ai regardé dans les yeux.
> À trois mètres ? #hauteur | J\u2019étais\u2026 sur un cheval. Sur un tonneau. Sur un cheval, sur un tonneau.
> Et alors ? #alors + | Alors il a eu peur ! Il est tombé de tout son haut ! Ça a pris un moment.
? Encore le Géant ?
@hauteur Il faisait deux mètres. J\u2019étais debout sur un banc. Voilà. Tu ne laisses rien passer.
Quatre mètres ! Et il crachait du feu ! Non ? Un peu ? De la fumée, alors.
> La vraie histoire. #vraie + | \u2026 Il s\u2019appelait Bertin. Un mètre quatre-vingts. Il avait plus peur que moi. On s\u2019est regardés, on a tremblé ensemble, et j\u2019ai glissé. Je lui suis tombé dessus.
> Cinq mètres ! | CINQ ! Voilà quelqu\u2019un qui sait écouter !
? [n2] Et Bertin ?
@vraie On s\u2019écrit. Trente-huit ans qu\u2019on s\u2019écrit. Il raconte à ses petits-enfants qu\u2019il a été vaincu par un colosse. Un COLOSSE. Moi ! On se fait grandir l\u2019un l\u2019autre. C\u2019est ça, un bon adversaire.
Quel Bertin ? Ah\u2026 On t\u2019a parlé de Bertin. C\u2019est Gustave. Il parle trop.
> C\u2019est plus beau que le géant. + | Tu trouves ? \u2026 Ne le dis pas à Lison. Elle a encore l\u2019âge des quatre mètres.
! Le Géant s\u2019appelait Bertin. Ils s\u2019écrivent depuis trente-huit ans.
= Gustave
? C\u2019est ton pigeon ?
C\u2019est mon témoin. Il était là le jour de ma dernière victoire. Enfin, son grand-père.
> Bonjour, Gustave. #gustave + | Il incline la tête ! Il ne fait ça que pour les champions. Et pour les miettes.
> Il te fait dessus. | Il me décore.
? Que pense Gustave de moi ?
@gustave Il dit que tu tiens ta garde trop basse, et que tes miettes sont excellentes.
Il réserve son jugement. C\u2019est un oiseau de procédure.
> Dis-lui merci. + | Rrrou. \u2026 Il dit : « Rrrou. » C\u2019est intraduisible. C\u2019est très beau.
? Il ne s\u2019envole jamais ?
La fenêtre est toujours ouverte. Il fait le tour de la place et il revient. C\u2019est ça, la fidélité : une fenêtre ouverte et quelqu\u2019un qui rentre.
> Tu parles de Gustave ? #enfants + | Je parle de ma fille. Je parle de Lison. Je parle de Gustave. À mon âge, on fait des phrases qui servent trois fois.
> Il est gros. | Il est majestueux !
= La coupe
? Tu as gagné une coupe ?
La Grande Coupe ! J\u2019ai bu mon café dedans pendant trois ans. Clarisse a dit : « Papa, c\u2019est de l\u2019étain. » J\u2019ai dit : « C\u2019est de la gloire. » Elle a mis une marguerite dedans.
> Elle est mieux ainsi. #marguerite + | \u2026 Oui. La gloire, ça fuit. L\u2019eau, non.
> Reprends-la ! | Pour le café ? Il avait un goût de fer. C\u2019était infect. C\u2019était magnifique.
? [n3] De quelle victoire es-tu fier, pour de vrai ?
Aucune. D\u2019une troisième place. Ma femme était dans les tribunes. J\u2019ai perdu, j\u2019ai ôté mon heaume, elle a ri. Elle a dit : « Enfin, on voit ta tête. » On s\u2019est mariés au printemps.
> C\u2019est ta plus belle histoire. + | Je ne la raconte jamais. Je n\u2019ai rien à y ajouter. C\u2019est à ça qu\u2019on reconnaît les vraies.
> Et la coupe ? + | La coupe, c\u2019était l\u2019année d\u2019après. Elle n\u2019est pas venue, elle avait la grippe. J\u2019ai gagné devant personne.
! Sa vraie victoire : une troisième place, et le rire de sa femme.
`
textes7.bertrande=`
* [neuf] Soif ? Non ? Tu auras soif. Tout le monde a soif.
* [gagne] Gagné. Bois quand même.
* [perdu] Perdu. Tiens. De l\u2019eau. Ça ne console pas. Ça rince.
* [longtemps] J\u2019ai porté neuf cents seaux depuis. Tu n\u2019étais au bout d\u2019aucun.
* [matin] Premier seau pour la boulangère, deuxième pour le forgeron. \u2026 Le troisième aussi.
* [cheval] Il boit un seau et demi. Le demi, c\u2019est pour jouer.
* [n2] {nom}. *Elle pose ses seaux.* Tu vois. Je les ai posés.
~ garin.bertrande Il t\u2019a parlé de dix heures ? \u2026 J\u2019y passe parce qu\u2019il fait chaud. Chez lui. C\u2019est tout.
~ nine.garde Nine ne me dit pas quelque chose. NINE. Qu\u2019est-ce qui se passe ?
= Deux seaux
? C\u2019est lourd ?
Un seau, c\u2019est lourd. Deux, ça s\u2019équilibre. C\u2019est ce que je dis aux gens seuls.
> C\u2019est une belle phrase. #phrase + | C\u2019est une palanche. Mais si tu veux.
> Je peux essayer ? #essai + | Tiens. Droit. Respire. \u2026 Tu as arrosé trois personnes. C\u2019est bien, pour un début.
? Je réessaie, avec les seaux ?
@essai Tu as arrosé une seule personne. Et c\u2019était Eudes. Il avait besoin de se réveiller.
Tiens. Le dos droit. Regarde loin. L\u2019eau suit les yeux.
> J\u2019ai compris ! + | Ne pas regarder les seaux. Voilà. Dix ans d\u2019apprentissage. Tu as mis dix minutes. Je suis un peu vexée.
> Trop dur. | Oui.
? Tu portes combien de seaux par jour ?
Cent soixante. Le cent soixante et unième, je le verse sur mes pieds. C\u2019est ma paie.
> Tu mérites mieux. #mieux + | Mieux que de l\u2019eau fraîche sur les pieds ? Tu n\u2019as jamais eu chaud aux pieds, toi.
> C\u2019est énorme. | C\u2019est la soif des autres qui est énorme. Moi, je marche.
= Nager
? Tu dois bien nager, toi.
*Elle regarde le puits. Elle regarde ses pieds.* L\u2019eau, je la porte. Elle ne me porte pas.
> Tu ne sais pas nager ? #nager + | Personne ne le sait. Une porteuse d\u2019eau. Avoue que c\u2019est drôle. \u2026 Ris pas trop fort.
> Moi non plus. #pareil + | Ah bon ? \u2026 Ah bon. *Elle a l\u2019air de quelqu\u2019un qui vient de poser deux seaux.*
! Bertrande ne sait pas nager.
? Tu voudrais apprendre ?
@pareil À deux, alors. Toi d\u2019un côté, moi de l\u2019autre. Ça s\u2019équilibre.
@nager Goulven dit qu\u2019il suffit de ne rien dire et de flotter. Il dit ça de tout.
L\u2019eau, c\u2019est fait pour être dans quelque chose.
> On commence par les pieds. #pieds + | Demain. À la fontaine. Avant tout le monde. \u2026 Si je crie, tu dis que c\u2019est le héraut.
> Tu flotteras très bien. | Tu dis ça parce que je suis large.
? Et cette leçon ?
@pieds J\u2019ai mis la tête sous l\u2019eau. J\u2019ai ouvert les yeux. C\u2019était bleu partout. Quarante ans que je la porte, et je n\u2019avais jamais regardé dedans.
Les pieds, ça va. Le reste réfléchit.
> C\u2019était comment ? + | Silencieux. Et léger. *Elle sourit.* La prochaine fois, j\u2019emmène Garin. Il rouillera. Tant pis.
! Elle a ouvert les yeux sous l\u2019eau, et tout était bleu.
= Dix heures
? Tu t\u2019arrêtes longtemps, à la forge.
L\u2019eau prend son temps. À verser.
> Cinq seaux ! #cinq + | \u2026 C\u2019est une grande forge. \u2026 C\u2019est un petit homme. Non. C\u2019est un grand homme. Verse-toi un verre et tais-toi.
> Bien sûr. | *Elle change la palanche d\u2019épaule. Elle est toute rouge. C\u2019est le soleil.*
? Il t\u2019a parlé, le forgeron ?
@cinq Il a dit : « Il y a une nappe. » J\u2019ai dit : « Bon. » Tu crois que c\u2019était une invitation ?
« Hm. » Il a dit « Hm ». Mais dans l\u2019autre sens. Vers le haut.
> C\u2019était une invitation ! + | \u2026 Il faut que je lave quelque chose. Moi. Il faut que je ME lave. J\u2019ai de l\u2019eau, au moins.
> Demande-lui. | Je lui demanderai demain. À dix heures. À neuf heures cinquante-huit.
`
textes7.guilhem=`
* [neuf] Approche, approche ! Une louche ? Un ruban ? Une louche avec un ruban ?
* [gagne] Victoire ! Pour toi, moitié prix ! Le double pour les autres !
* [perdu] J\u2019ai justement un onguent contre la défaite ! C\u2019est de la moutarde. Ça occupe.
* [longtemps] Un voyage ? Raconte ! J\u2019ai déjà vendu ta place dans la file, mais raconte !
* [cheval] Je te l\u2019échange contre quatre casseroles. Cinq ? Cinq ET la louche ?
* [compagnon] {compagnon} a mis le nez dans le sac « pas à vendre ». Il a du goût.
* [n2] {nom} ! À toi, je dis quand c\u2019est de la camelote. C\u2019est de la camelote.
~ pernelle Pernelle a calé son lit avec mes cuillères. Je dors au-dessous. Ça grince en rythme.
~ perrine.oubli Le sac de Perrine ? C\u2019était un chapeau superbe. Il avait un peu le goût de beurre.
= Tout à vendre
? Qu\u2019est-ce que tu vends ?
Tout ! Sauf ça. Et ça. Et ça non plus. Le reste, c\u2019est moche, je te le laisse à moitié prix.
> Et dans ce sac-là ? #sac + | Celui-là ? Rien. Des vieilleries. Pas à vendre. *Il s\u2019assied dessus.*
> Une louche, alors. | Ah ! \u2026 Non, attends. Pas celle-ci. On a fait trois frontières ensemble.
? Tu as vendu quelque chose, aujourd\u2019hui ?
Une cuillère ! À moi-même. J\u2019ai négocié ferme. Je me suis eu.
> Tu ne veux pas vendre. #garder + | \u2026 Chut ! C\u2019est mauvais pour les affaires. Quand on aime les choses, on fait un très mauvais marchand. Mais un excellent dos.
> Baisse les prix. | Je les baisse ! Et quand quelqu\u2019un s\u2019approche, je les remonte. C\u2019est un réflexe.
? Qu\u2019est-ce qu\u2019il y a dans le sac ?
@sac Une toupie qui boite, un gant d\u2019enfant, une boîte à musique muette. Chaque fois que j\u2019ai quitté un endroit où on m\u2019avait dit « reste », j\u2019ai pris une petite chose. Pour me souvenir que j\u2019aurais pu.
Pas à vendre ! C\u2019est écrit dessus !
> Et ici, on t\u2019a dit « reste » ? #reste + | \u2026 Pernelle, oui. Enfin, elle a dit : « Ton lit est de travers, mais il est à toi. » C\u2019est la plus belle phrase qu\u2019on m\u2019ait dite. Et il est VRAIMENT de travers.
> C\u2019est triste. | Non, non ! C\u2019est lourd. C\u2019est différent. Ça se porte.
! Dans le sac « pas à vendre » : tous les endroits où on lui a dit « reste ».
? [n3] Tu repars bientôt ?
@reste J\u2019ai refait mon sac. Je l\u2019ai défait. Je l\u2019ai refait. Puis j\u2019ai planté un clou dans le mur, et je l\u2019ai accroché. Un clou, {nom}. C\u2019est la première fois que je plante un clou.
Dès demain. Je le dis tous les jours. C\u2019est très long, demain.
> Il tient, ce clou ? + | De travers. Pernelle a dit qu\u2019il était parfait. On va bien ensemble, tous les trois : elle, le clou et moi.
! Il a planté un clou. Il reste.
= Les cuillères presque droites
? Elles sont tordues, tes cuillères.
« Presque droites » ! C\u2019est la marque. Je les taille le soir. La lune bouge. La cuillère suit.
> J\u2019en prends une. #cuillere + | Tu\u2026 vraiment ? Pour manger ? Personne ne l\u2019a jamais fait. Tu dois tourner la tête un peu. Voilà. C\u2019est convivial.
> Prends un étau. | Alors elles seraient droites, et ce serait des cuillères. Tout le monde en fait, des cuillères.
? Ma cuillère fuit.
@cuillere C\u2019est pour refroidir la soupe ! \u2026 Je viens de l\u2019inventer. Attends, je le note. « Cuillère refroidissante. » Je double le prix.
Laquelle ? Je ne t\u2019en ai pas vendu ! Tu en voulais une ?
> Elle me plaît quand même. + | *Il ouvre la bouche. Il la referme.* C\u2019est la première fois que quelqu\u2019un revient. D\u2019habitude, c\u2019est moi qui pars.
= La route
? C\u2019est loin, là où tu es allé ?
Le plus loin, c\u2019était une auberge sans porte. On entrait par la fenêtre. La patronne disait que ça triait les gens.
> Encore une ! #histoire + | Une ville où l\u2019on paie en saluts. J\u2019ai acheté un âne en m\u2019inclinant. J\u2019ai eu mal au dos trois mois. Le mien, pas celui de l\u2019âne.
> C\u2019est vrai, ça ? | Bien sûr. À trois mots près. Je ne dirai pas lesquels.
? Et le plus bel endroit ?
Une colline. Il n\u2019y avait rien. Un banc. Quelqu\u2019un avait gravé : « Assieds-toi, tu es arrivé. » J\u2019ai obéi. J\u2019ai pleuré. Puis il a plu et j\u2019ai vendu un parapluie.
> À qui, s\u2019il n\u2019y avait personne ? + | À moi. Je t\u2019ai dit : je suis mon meilleur client.
> Tu y retourneras ? + | Pas besoin. J\u2019ai copié la phrase. Elle est sous mon lit. Pernelle a cru que c\u2019était un défaut du bois.
`
textes7.mahaut=`
* [neuf] Bonj\u2026 a\u2026 atchoum ! Pardon. C\u2019est toi ou c\u2019est le mimosa.
* [gagne] Une victoire ! Il te faut du laurier ! \u2026 a\u2026 tchoum ! Prends-le vite.
* [perdu] Tiens, une pensée. C\u2019est une fleur. C\u2019est aussi une pensée.
* [longtemps] Les pivoines t\u2019ont attendu. Elles ont tenu jusqu\u2019à hier.
* [matin] Le matin, elles me disent bonjour. Et moi, j\u2019éternue. C\u2019est notre dialogue.
* [soir] Le soir, le pollen se couche. Je respire par le nez. C\u2019est grisant.
* [compagnon] {compagnon} a mangé un \u0153illet. Il a choisi le plus cher.
* [n2] {nom}, sens-moi ça ! Et dis-moi. Moi, je ne peux pas.
~ florimond.reste Il a fini une chanson. J\u2019ai pleuré. Ce n\u2019était PAS le pollen.
~ ysee Ysée a arrosé mon étal en regardant le ciel. Pendant une heure. Les tulipes nagent.
= Atchoum
? Tu es enrhumée ?
Allergique. Aux fleurs. \u2026 Vas-y, ris. Tout le monde rit. C\u2019est de famille : mon père était pêcheur et il avait le mal de mer.
> Change de métier. #metier | Et quitter mes fleurs ? Pour un nez ?
> C\u2019est de l\u2019amour. #amour + | Voilà ! C\u2019est exactement ça ! De l\u2019amour qui coule un peu.
! La fleuriste est allergique au pollen.
? Sibylle n\u2019a pas de remède ?
Trois ! Le premier me fait dormir. Le deuxième me fait chanter. Le troisième marche très bien, mais je ne vois plus les couleurs.
> Garde les couleurs. #couleurs + | C\u2019est ce que j\u2019ai répondu. Avec un mouchoir.
> Prends le deuxième ! | Florimond m\u2019a suppliée d\u2019arrêter. FLORIMOND.
? Tu n\u2019as jamais senti une rose ?
@amour Une fois. À six ans, avant que ça commence. Je m\u2019en souviens comme d\u2019une chambre. Je suis fleuriste pour y retourner.
Avec les doigts. Une rose, au bout des doigts, ça sent très bien.
> Je peux te la décrire. #decrire + | Tu ferais ça ? \u2026 *Elle ferme les yeux pendant que tu cherches tes mots.* « Un peu comme une porte qui s\u2019ouvre. » Oh. Oui. C\u2019est elle.
> C\u2019est dommage. | C\u2019est mieux que ça. C\u2019est un but.
! Elle a senti une rose à six ans. Une seule.
? [n3] Et la rose noire, sous cloche ?
@decrire Je la prépare depuis onze ans. Sans pollen. Rien que du parfum. Elle s\u2019ouvre le mois prochain. J\u2019ai peur, {nom}. Et si la chambre avait changé ?
C\u2019est une expérience. Onze ans. N\u2019éternue pas dessus. C\u2019est mon travail.
> Je serai là. + | Alors viens tôt. Et si je pleure, ne me tends pas de mouchoir. Pour une fois, ce ne sera pas la peine.
> Elle sera belle. + | Elle est noire, elle penche, elle a une épine de travers. Elle est à moi. Bien sûr qu\u2019elle sera belle.
! La rose noire n\u2019a pas de pollen. Onze ans de travail.
= Le langage des fleurs
? Que veut dire une rose rouge ?
« Je t\u2019aime. » La jaune : « Je suis jalouse. » L\u2019ortie : « Tu as oublié mon anniversaire. »
> Fais-moi un bouquet. #bouquet + | Pour toi ? Du houx, du courage et un peu de travers. \u2026 Voilà. C\u2019est toi. Ça pique et ça sent bon.
> Et le chardon ? | « Approche quand même. » C\u2019est ma préférée.
? Quelqu\u2019un t\u2019a déjà offert des fleurs ?
\u2026 À une fleuriste ? Personne n\u2019ose. On dit : « Elle en a déjà plein. »
> *Lui offrir une pâquerette* #paquerette + | *Elle ne dit rien pendant très longtemps. Elle n\u2019éternue même pas.* \u2026 Elle vaut trois sous. Je ne l\u2019échangerais pas contre la boutique.
> C\u2019est logique. | C\u2019est très logique. C\u2019est ce qui est triste.
! Personne n\u2019offrait de fleurs à la fleuriste. Jusqu\u2019à toi.
= Le barde du dessus
? Florimond est un bon locataire ?
Il paie en couplets, il laisse couler l\u2019eau et il ne finit rien. J\u2019ai une fougère qui ne pousse qu\u2019en l\u2019écoutant. Je ne peux pas le mettre dehors. C\u2019est pour la fougère.
> Pour la fougère, hein. #fougere + | Parfaitement. \u2026 Elle s\u2019appelle Clémentine. Elle l\u2019aime beaucoup.
> Augmente le loyer. | À deux couplets ? Il en mourrait. Moi aussi.
? Clémentine va bien ?
@fougere Elle a fait une feuille en forme de c\u0153ur. Je l\u2019ai coupée. Je l\u2019ai mise dans un livre. Je n\u2019ai rien dit à personne. Et surtout pas au plafond.
Qui est Clém\u2026 Ah ! Tu as parlé à la fougère.
> Le plafond a des oreilles. + | Le plafond a un luth. C\u2019est bien pire.
`
textes7.aldric=`
* [neuf] Bienvenue ! Admire ce rouge ! *Il montre un coupon vert.*
* [gagne] Ta victoire m\u2019a inspiré une couleur. « Sang de champion. » *C\u2019est du turquoise.*
* [perdu] Il faut du bleu, pour se consoler. Tiens. *C\u2019est du orange. C\u2019est très consolant.*
* [soir] Le soir, toutes les étoffes sont grises. C\u2019est mon heure préférée. Je suis à égalité.
* [n2] {nom}, touche ça. Ferme les yeux. Les couleurs, c\u2019est pour les gens pressés.
~ odile Ma femme m\u2019a offert une cape. Bleue. Magnifique. Personne n\u2019ose me contredire.
= Les couleurs
? C\u2019est du vert, ça, non ?
Du vert ? Ça ? \u2026 *Il baisse la voix.* C\u2019est du vert ?
> Un très beau rouge. #rouge + | Ah ! Tu m\u2019as fait peur. \u2026 Merci. Merci d\u2019avoir hésité avant de le dire.
> Oui, vert. #vert + | \u2026 Vingt ans. Je me disais bien que Colas faisait une tête.
? Tu sais, pour les couleurs ?
@vert Je le sais depuis toujours. Le monde est en deux teintes : ce qu\u2019Odile porte, et le reste.
@rouge Je me doute. Les clients clignent des yeux. Mais elle, elle se donne tant de mal pour que je ne le sache pas\u2026
> Elle fait semblant pour toi. #semblant + | Et moi, je fais semblant pour elle. Vingt et un ans qu\u2019on se protège du même secret. C\u2019est la plus belle étoffe que je connaisse.
> Dis-le-lui. | Et lui enlever ce plaisir ? Elle reteint la nuit ! En chaussettes ! Je l\u2019entends chanter !
! Aldric sait qu\u2019il confond les couleurs. Odile ne sait pas qu\u2019il sait.
? Odile teint toujours la nuit ?
@semblant J\u2019ai laissé un coupon exprès, hier. Très faux. Elle a chanté deux heures. Je me suis endormi le plus heureux des hommes.
Qui teint ? Personne ne teint. Dors.
> Vous êtes merveilleux. + | Nous sommes assortis. C\u2019est mon métier.
= Le toucher
? Comment reconnais-tu un tissu ?
Le velours ronronne. La soie s\u2019enfuit. Le lin te serre la main. La laine te demande si tu as mangé.
> Et ma cape ? #cape + | *Il la frotte entre deux doigts.* Elle a eu peur, récemment. Et elle est restée. Bonne cape.
> Et le cuir ? | Le cuir ne dit rien. Il a déjà tout dit quand il était vache.
? Tu rêves en couleurs ?
En textures. Cette nuit, j\u2019ai rêvé d\u2019un nuage. C\u2019était de l\u2019alpaga.
> J\u2019aimerais voir ça. + | Ferme les yeux. Tends la main. \u2026 Voilà. C\u2019est le chat. Mais tu as compris l\u2019idée.
> C\u2019est curieux. | C\u2019est doux.
= Trois écharpes
? Pourquoi trois écharpes ?
Trois rouges exactement pareils ! Je ne sais pas choisir. *L\u2019une est verte, l\u2019autre est prune.*
> Exactement pareils. #pareils + | Tu vois ! Toi, au moins ! Les gens me sourient toute la journée. Ça doit être la coupe.
> Tu n\u2019as pas chaud ? | Horriblement. L\u2019élégance, c\u2019est une fièvre.
? Tu m\u2019en donnerais une ?
@pareils La rouge ? Tiens. \u2026 Attends, laquelle est la\u2026 Choisis, toi. Et ne me dis pas pourquoi tu as ri.
Ah non. À trois, elles se parlent.
> Je prends la rouge. + | Excellent choix. Garde-la bien. Et si quelqu\u2019un te dit qu\u2019elle est verte\u2026 offre-lui un verre.
`
textes7.milo=`
* [neuf] HALTE ! Mot de passe ? \u2026 Il n\u2019y en a pas. Mais fallait demander.
* [gagne] JE LE SAVAIS ! J\u2019aidais, de loin ! Je frappais en même temps !
* [perdu] C\u2019est pas grave. Moi, hier, j\u2019ai perdu contre une porte.
* [cheval] IL EST GRAND ! Je peux monter ? Dessous, alors ? À côté ?
* [compagnon] {compagnon} est mon écuyer, maintenant. Il a pas dit non.
* [n2] {nom} ! On fait un duel ? Je te laisse mille points d\u2019avance ! Non, cent !
~ lison Lison triche. Elle gagne. C\u2019est comme ça que je sais qu\u2019elle triche.
= Chevalier Milo
? Tu es chevalier ?
Oui ! J\u2019ai un heaume, une cape et une blessure. *Il montre une égratignure avec un pansement énorme.*
> C\u2019est une casserole. #casserole | C\u2019est un heaume avec un MANCHE. Pour l\u2019attraper si on le perd. Le tien, il en a pas.
> À tes ordres, chevalier. #ordres + | \u2026 Pour de vrai ? *Il se met au garde-à-vous. La casserole tombe sur ses yeux.* Repos !
? Des nouvelles du royaume ?
@ordres J\u2019ai sauvé un scarabée ! Il voulait pas. Je l\u2019ai sauvé quand même. Tu notes, écuyer ?
@casserole J\u2019ai essayé ton casque, chez la s\u0153ur. On voit rien ! Le mien est mieux. On entend la soupe, dedans.
Tout va bien. Une fourmi a attaqué, mais on a négocié.
> Bravo, Milo. + | C\u2019est normal. C\u2019est le métier.
> Et la peur ? #peur + | Un peu. Le soir. Mais je mets la casserole sur la table de nuit, et elle fait peur au noir.
= La technique secrète
? Tu as une botte secrète ?
OUI ! Je cours, je crie, je ferme les yeux ! Personne s\u2019y attend ! Même pas moi !
> Ouvre les yeux. #yeux + | \u2026 Ouverts ? Mais alors, je vois quand ça arrive ! \u2026 Oh. OH ! C\u2019est ÇA, le truc ?!
> Terrible ! | Je sais. J\u2019ose à peine l\u2019utiliser.
? Tu ouvres les yeux, maintenant ?
@yeux OUI ! J\u2019ai touché la porte ! Au milieu ! Elle a grincé ! J\u2019ai gagné, {nom} ! CONTRE LA PORTE !
Presque. Un. Le gauche.
> Tu m\u2019apprends ? #apprends + | Moi ? T\u2019apprendre ? \u2026 Bon. D\u2019abord, il faut une casserole.
> Elle voudra sa revanche. | Elle est coincée depuis. Oncle Garin a dû la raboter. Elle a pas supporté.
! Milo a enfin battu la porte. Les yeux ouverts.
= Papa
? Tu fais quoi, plus tard ?
Le tour du monde. Le grand. Pour voir si je croise quelqu\u2019un.
> Ton père ? #papa + | Ouais. Je lui dirai : « Je t\u2019ai cherché, mais je suis pressé. » Comme lui. \u2026 Et après, je lui montrerai mon épée.
> Bonne route ! | Pas tout de suite ! Y a de la tarte.
? Tu pars toujours autour du monde ?
@papa Plus tard. Oncle Garin m\u2019apprend à siffler. Et Maman fait un orange qu\u2019on voit que chez nous. On peut pas partir au milieu d\u2019un orange.
Demain. Enfin, après le goûter. Enfin, quand je serai grand.
> Tu as raison. + | Hm. *Il a exactement la voix de son oncle.*
`
textes7.aubry=`
* [neuf] Bonj\u2026 *Il ferme les yeux. Tu attends. Il les rouvre.* \u2026our.
* [gagne] Tu as gagné ? J\u2019ai rêvé que je t\u2019applaudissais. C\u2019était bien.
* [perdu] La pâte retombe. On la pétrit. Elle remonte. *Il bâille.* Pareil.
* [matin] Pour toi, c\u2019est le matin. Pour moi, c\u2019est la fin de quelque chose.
* [nuit] Ah ! Quelqu\u2019un qui est réveillé quand je le suis ! On est combien ? Deux ? Trois avec le four ?
* [n2] {nom}\u2026 Tiens, tiens-moi debout une minute. Merci.
~ perrine Elle t\u2019a parlé des chaussettes ? \u2026 On danse très bien. Surtout elle.
= Dormir
? Tu dors, parfois ?
Entre les fournées. Contre les murs. Une fois, contre un client. Il était moelleux.
> Va te coucher ! #coucher | Le pain ne se lève pas tout seul. \u2026 Si. Justement. Mais il aime qu\u2019on soit là.
> Je surveille le four. #surveille + | Tu\u2026 *Il dort déjà. Il sourit.*
? Tu as pu dormir ?
@surveille Dix minutes ! DIX ! J\u2019ai eu le temps de faire un rêve avec un début ! Tu as sorti les miches à la seconde près. Tu veux un travail ?
Un peu. Debout. En tas.
> Quand tu veux. + | Attention. Je suis un homme fatigué. Je pourrais dire oui.
? De quoi rêves-tu ?
D\u2019un dimanche. Je ne sais pas ce que c\u2019est. On m\u2019a décrit. Il y a une couverture et rien au bout.
> Prends-en un ! #dimanche + | Et le pain ? \u2026 Perrine sait faire le pain. Elle fait des soleils. Les gens mangeraient des soleils, un dimanche\u2026 *Il s\u2019assied.*
> Ça viendra. | Tout lève. Il suffit de fermer la porte et d\u2019attendre.
! Maître Aubry rêve d\u2019un dimanche.
? Et ce dimanche ?
@dimanche J\u2019ai dormi jusqu\u2019à midi. J\u2019ai ouvert les yeux : il y avait une brioche sur l\u2019oreiller. Et ma femme autour. J\u2019ai cru que j\u2019étais mort. J\u2019étais juste reposé.
Je l\u2019ai mis sur le calendrier. Avec de la farine. Le vent est passé.
> À dimanche prochain ! + | Il y en a UN AUTRE ?
! Il a eu son dimanche. Il a cru qu\u2019il était mort.
= La nuit
? C\u2019est comment, la ville à trois heures ?
Elle respire. On entend Eudes marcher. Et s\u2019arrêter. Et ronfler. Puis marcher.
> Tu l\u2019aimes, cette heure. #trois + | C\u2019est la seule où personne ne me demande rien. Et où tout le monde a déjà faim, sans le savoir. C\u2019est gentil, comme pensée.
> Ça fait peur. | Non. Le four est allumé. On ne peut pas avoir peur d\u2019une ville qui a un four allumé.
? Un secret de boulanger ?
Chaque matin, je fais un pain de plus. Pour personne. Il y a toujours quelqu\u2019un, pour le pain de personne.
> Pour qui, ce matin ? + | Pour toi. \u2026 Je ne le savais pas ce matin. C\u2019est comme ça que ça marche.
! Un pain de plus, chaque matin, pour « personne ».
`
textes7.thibaud=`
* [neuf] Sens-moi ça ! \u2026 Alors ? Raconte. Avec des détails. C\u2019est pour\u2026 mon carnet.
* [gagne] La victoire a une odeur ! Laquelle ? Dis-moi laquelle !
* [perdu] Tu as perdu ? Un fromage aussi, on croit qu\u2019il est perdu. C\u2019est là qu\u2019il devient bon.
* [soir] Le soir, ils parlent plus fort. Les bleus surtout.
* [compagnon] {compagnon} a éternué devant mon munster. Voilà un connaisseur !
* [n2] {nom}, à toi je demande : franchement, celui-là, il sent quoi ?
~ colas.ensemble La soupe à trois, c\u2019était mon idée. Non. C\u2019était la tienne. Mais c\u2019était mon comté.
~ martin Martin a mis un cataplasme de fromage à un cheval. Le cheval va mieux. Le fromage, non.
= Le nez
? Il sent fort, celui-là.
Fort comment ? Fort « cave » ou fort « chaussette d\u2019évêque » ? Précise !
> Tu ne le sens pas ? #nez + | \u2026 Baisse la voix. Depuis l\u2019hiver. Un rhume. Le rhume est parti. Il a emporté le reste.
> Chaussette. | Chaussette ! Parfait ! Il est à point ! Merci !
! Thibaud a perdu l\u2019odorat. Il ne l\u2019a dit à personne.
? Et ton nez ?
@nez Toujours rien. Je goûte avec les yeux. Je tape dessus, j\u2019écoute. Et je regarde la tête des clients. Une bonne tête vaut un bon nez.
Mon nez ? Superbe ! Un nez de compétition !
> Je serai ton nez. #sera + | Toi ? Tu\u2026 *Il te tend un petit chèvre, très solennel.* Alors, commence. Et ne mens jamais. Pas sur un chèvre.
> Dis-le à Colas. | Il rirait. \u2026 Non. Il ne rirait pas. C\u2019est pire.
? Qu\u2019est-ce que je dois sentir ?
@sera Celui-ci. Doucement. \u2026 « La pluie sur une grange » ? *Il ferme les yeux.* Oui. Oui, c\u2019est ça. Je le vois. Encore un.
Tout ! Le monde entier est un fromage qu\u2019on n\u2019a pas ouvert !
> « Le foin d\u2019août. » + | \u2026 C\u2019est celui de ma mère. *Il se mouche. Pour rien. Pour faire comme si.*
> « Un lundi. » + | Un LUNDI ? Alors on le remet en cave. Il ne sortira que vendredi.
? [n3] Tu l\u2019as dit à tes colocataires ?
Colas a mis du poivre partout. Martin m\u2019a prêté son cheval « parce que lui, il sent pour deux ». Ils le savaient depuis janvier. Depuis JANVIER. Ils finissaient ma soupe en disant qu\u2019elle sentait bon.
> Ce sont de bons amis. + | Ce sont des menteurs magnifiques. Ce matin, j\u2019ai cru sentir quelque chose. C\u2019était peut-être le bonheur. Ça sent un peu la chèvre.
! Colas et Martin savaient. Depuis janvier.
= Les noms
? Ils ont des noms, tes fromages ?
Celui-là, c\u2019est Philibert. Il a coulé pendant l\u2019orage. Celle-là, Aurore : elle ne sort que le matin.
> Bonjour, Philibert. #phil + | Il est ému. Regarde. Il coule.
> Je peux en manger un ? | Philibert ?! \u2026 Prends Gontran. On ne s\u2019est jamais entendus.
? Comment va Philibert ?
@phil Il est parti. Vendu. À une dame très bien. J\u2019ai glissé un mot dans le papier : « Pas trop près du poêle. »
Il s\u2019affaisse. C\u2019est l\u2019âge. C\u2019est magnifique.
> Il te manque ? + | Un peu. Puis j\u2019ai rencontré Philiberte.
`
textes7.martin=`
* [neuf] Oh. Bonjour. Je\u2026 Il fait\u2026 Voilà. *Il regarde ses bottes. Elles vont bien.*
* [cheval] OH ! Comme tu es beau ! Quelle encolure ! Quel regard ! \u2026 Je parle au cheval. Bonjour.
* [gagne] C\u2019était\u2026 Tu as\u2026 Bien. Très. *Il fait un geste. Il renverse un seau.*
* [perdu] Orage aussi, il rate des haies. Après, il fait comme si c\u2019était la haie.
* [compagnon] Je peux\u2026 lui parler ? À {compagnon} ? *Il lui parle vingt minutes. Il est très éloquent.*
* [n2] Bonjour, {nom}. \u2026 J\u2019ai dit la phrase entière ! Tu as entendu ?
~ colas Colas dit que je parle en dormant. Aux chevaux, hein. Rien qu\u2019aux chevaux.
= Parler aux gens
? Tu n\u2019aimes pas parler ?
Si. Mais les gens ont\u2026 des sourcils. On ne sait jamais ce qu\u2019ils vont faire avec.
> Et les chevaux ? #chevaux + | Les chevaux ont les oreilles ! Tout est dedans ! En avant : content. En arrière : attends un peu. Toi, tu as des oreilles qui ne bougent pas. C\u2019est angoissant.
> Je ne bouge plus les sourcils. #sourcils + | *Il te regarde longuement.* \u2026 Merci. C\u2019est très reposant.
? On s\u2019entraîne à parler ?
@sourcils D\u2019accord. « Bonjour. Il fait beau. » \u2026 Et là ? Il y a une suite ? Personne ne m\u2019a jamais dit qu\u2019il y avait une suite !
Avec toi ? Pour de vrai ? *Il s\u2019accroche à un licol qu\u2019il n\u2019a pas.*
> « Et toi, ça va ? » #cava + | « Et\u2026 toi. Ça va ? » OH. Ça REVIENT ! C\u2019est comme une balle ! On se la renvoie !
> Parle-moi comme à Orage. #orage + | \u2026 Tu as fait une longue route. Tu dois avoir soif. On va prendre notre temps, tous les deux. \u2026 Oh. C\u2019était facile.
? [n2] Tu as parlé à quelqu\u2019un ?
@cava À Mahaut. J\u2019ai dit : « Et toi, ça va ? » Elle a dit : « Oui. » J\u2019ai oublié de préparer la suite. On est restés là. C\u2019était très bien.
@orage À une cliente. Je lui ai dit : « Doucement, ma belle. » Elle m\u2019a acheté trois selles. Elle n\u2019a pas de cheval.
À un poney. Un petit poney. Il faut bien commencer.
> Bravo, Martin. + | *Ses oreilles deviennent toutes rouges. Elles bougent. Un tout petit peu.*
! Martin apprend à parler aux gens. Comme à des chevaux.
= Orage
? C\u2019est lequel, ton préféré ?
Orage. Le gris. Il a peur du vent, des sacs, des papillons et de lui-même. On se ressemble. Mais lui, il court vite.
> Tu lui écris des lettres ? #lettres + | \u2026 QUI t\u2019a\u2026 C\u2019est le tiroir du bas, hein. Huit pages. C\u2019est pour les soirs où je ne peux pas aller à l\u2019écurie.
> Il est magnifique. | N\u2019est-ce pas ?! Tu as vu ses CILS ?
? Que disent les lettres ?
@lettres « Cher Orage. Aujourd\u2019hui, quelqu\u2019un m\u2019a parlé, et je n\u2019ai pas renversé de seau. » C\u2019est de toi que je parle.
Des choses de cheval. De l\u2019avoine. Du ciel.
> Il te répond ? + | Il mange la lettre. C\u2019est une façon de garder.
! Il écrit à son cheval. Son cheval mange les lettres.
= Le rêve
? Tu voudrais quoi, dans la vie ?
Un pré. Avec une porte ouverte. Et que personne ne parte.
> C\u2019est beau. #pre + | C\u2019est surtout difficile à clôturer.
> Colas veut un champ, lui. #champ + | Un champ ? Colas ? \u2026 Un champ à côté d\u2019un pré\u2026 *Il se met à compter sur ses doigts. Il sourit à ses bottes.*
? Et le pré ?
@champ On en a parlé. Colas et moi. Avec des MOTS. Il met les légumes, je mets les chevaux. On a dessiné la limite. Elle passe au milieu d\u2019une carotte.
Il est toujours dans ma tête. Il y a de l\u2019herbe. Il y a Orage. Il y a un banc, maintenant. Pour toi.
> Et Thibaud ? + | Il veut une chèvre. Il dit qu\u2019il la sentira venir. On n\u2019a rien dit.
`
textes7.tibere=`
* [neuf] « Et ce jour-là, une personne inconnue s\u2019avança. » Tu es à l\u2019heure. C\u2019est rare, pour un personnage.
* [gagne] Je l\u2019avais écrit. Page huit cent douze. Avec une faute, mais je l\u2019avais écrit.
* [perdu] J\u2019avais écrit que tu gagnerais. J\u2019ai barré. Ça a fait un trou. Le trou te ressemble un peu.
* [longtemps] Tu as manqué onze pages ! J\u2019ai dû parler du temps.
* [nuit] La nuit, l\u2019encre écrit plus noir.
* [n2] {nom}. Je t\u2019ai donné un paragraphe. Entier. Avec une virgule en velours.
~ ysee Ysée a mis sa soupe sur mon chapitre neuf. Il a du goût, maintenant.
~ anselme Anselme veut quatre mètres pour son géant. Je lui en ai laissé trois et demi. C\u2019est de l\u2019histoire.
= Écrire avant
? Tu écris ce qui va arriver ?
Je prends un peu d\u2019avance. À mon âge, on n\u2019est pas sûr d\u2019être là pour la fin.
> Et ça se réalise ? #realise + | Quand les gens le lisent, oui. C\u2019est tout le secret des prophéties : il faut bien les faire relier.
> C\u2019est de la triche. | C\u2019est du brouillon.
? Que vas-tu écrire sur moi ?
@realise Je ne dis rien. \u2026 « Elle ou lui revint. » C\u2019est tout ce que j\u2019ai mis. Et te voilà.
J\u2019hésite. « Brave » est pris. « Téméraire » coûte cher en encre.
> Mets que j\u2019ai eu peur. #peur + | \u2026 Tu es la première personne à me le demander. Les autres veulent « sans peur ». Personne ne lit les gens sans peur.
> Mets « grand ». | Combien de mètres ? J\u2019ai une tolérance d\u2019un demi-mètre.
? Et le paragraphe sur ma peur ?
@peur « {nom} trembla, puis entra. » J\u2019ai enlevé tout le reste. Le chapitre fait une ligne. C\u2019est mon meilleur.
Quelle peur ? Tu as eu peur ? Attends, je cherche une plume.
> Merci, Tibère. + | Ne me remercie pas. Relis-toi. Personne ne se relit.
! Son meilleur chapitre fait une ligne : « \u2026 trembla, puis entra. »
= La dernière page
? Comment finit ton livre ?
Je ne sais pas. J\u2019ai soixante-dix-neuf ans et je suis en retard. Je n\u2019ai écrit que jusqu\u2019à demain matin.
> Alors écris demain soir. #demain + | Demain soir\u2026 « Il y avait de la soupe. » Oui. C\u2019est un excellent rebondissement.
> « Fin. » | *Il pose la main sur la page, comme pour la protéger du froid.* Pas encore. Pas ce mot-là.
? Tu as peur de la fin ?
@demain Depuis que j\u2019écris un soir d\u2019avance, j\u2019ai toujours rendez-vous. C\u2019est très élégant, comme piège. Merci.
Comme tout le monde. Mais moi, je dois la mettre au propre.
> Laisse-la à quelqu\u2019un d\u2019autre. #laisse + | \u2026 Lison a une belle écriture. Penchée. Elle dessine des chats dans les marges. Un livre d\u2019histoire avec des chats. Ce serait\u2026 Oh, ce serait bien mieux.
> Elle peut attendre. | Elle attend très bien. C\u2019est même la seule chose qu\u2019elle sache faire.
? [n3] Lison écrira la suite ?
@laisse Elle a commencé. « Chapitre mille. Moustique n\u2019a pas fait exprès. » Je l\u2019ai lu trois fois. Il y a tout. Le crime, la grâce, le doute.
Je ne lui ai pas demandé. Et si elle disait oui ?
> Tu seras dedans. + | Au chapitre mille deux. J\u2019y suis « un monsieur gentil avec un gland sur la tête ». \u2026 Je n\u2019aurais pas trouvé mieux.
! C\u2019est Lison qui écrira la suite. Avec des chats dans les marges.
`
textes7.clarisse=`
* [neuf] *Coup de sifflet.* Distance réglementaire. \u2026 Voilà. Bonjour.
* [gagne] Victoire homologuée. Tenue correcte. Un léger excès de fierté à la sortie. Toléré.
* [perdu] Défaite homologuée. Beau salut à la fin. Je note toujours les saluts.
* [soir] Le règlement dit que je suis en repos. Je n\u2019aime pas cet article.
* [compagnon] {compagnon} a franchi la ligne. Pas de sanction. C\u2019est écrit nulle part. J\u2019ai vérifié deux fois.
* [n2] {nom}. *Elle range son sifflet dans sa poche. C\u2019est considérable.*
~ anselme Mon père dit que j\u2019ai sifflé à ma naissance. C\u2019est exagéré. Une fois. Court.
~ colas.concours La betterave avait un faux certificat de courge. C\u2019est l\u2019affaire la plus grave de ma carrière.
= Siffler
? Tu siffles aussi à la maison ?
Uniquement en cas de faute. Coudes sur la table. Récidive de dessert. Chat sur la ligne.
> Et toi, qui te siffle ? #qui + | \u2026 Personne. *Elle cherche l\u2019article. Elle tourne trois pages.* Il n\u2019y a personne.
> Pauvre Lison. | Elle fait appel. Elle gagne. Elle a de meilleurs avocats que moi : elle pleure et le chat ronronne.
? Je peux te siffler, une fois ?
@qui *Elle te tend le sifflet, à deux mains, comme un oisillon.* Une fois. Pour voir.
Certainement pas. C\u2019est un instrument de précision.
> *Coup de sifflet* « Repos ! » #repos + | *Elle s\u2019assied. D\u2019un coup. Elle a l\u2019air de découvrir les chaises.* \u2026 Combien de temps, le repos ? Il faut le préciser. Non. Ne le précise pas.
> Je n\u2019ose pas. | Sage. Il est accordé en sol.
? Tu t\u2019es reposée ?
@repos Onze minutes. J\u2019ai regardé Lison jouer. Elle triche avec une grâce incroyable. Je n\u2019ai rien dit. J\u2019avais le sifflet dans l\u2019autre pièce. Exprès.
J\u2019ai inscrit « repos » mardi à quinze heures. J\u2019ai été très ponctuelle.
> Recommence. + | Douze, demain. On augmente progressivement. Sinon, claquage.
! Clarisse apprend à laisser le sifflet dans l\u2019autre pièce.
= Juste
? C\u2019est dur, d\u2019être arbitre ?
On déçoit la moitié des gens. Quand on est bonne, c\u2019est jamais la même moitié.
> Tu t\u2019es déjà trompée ? #erreur + | Une fois. Finale de l\u2019an douze. J\u2019ai vu un pied dehors. Il était dedans. Je suis allée le lui dire. Il avait déjà perdu. Il m\u2019a remerciée. C\u2019était pire.
> C\u2019est ingrat. | C\u2019est exact.
? Et le pied de la finale ?
@erreur Je passe devant l\u2019endroit chaque matin. J\u2019ai fait graver un petit pied sur la pierre. Dedans. À côté de la ligne. Comme ça, la pierre, elle, a raison.
Quel pied ? \u2026 Mon père t\u2019a parlé du pied.
> C\u2019est ça, la justice. + | C\u2019est ce qu\u2019il en reste quand on arrive en retard. Merci, {nom}.
> C\u2019est du passé. | Le passé est très mal arbitré.
! Une seule erreur, un pied. Elle l\u2019a fait graver du bon côté.
= Les règles
? Il y a une règle que tu n\u2019aimes pas ?
L\u2019article neuf. « L\u2019arbitre n\u2019applaudit pas. » \u2026 J\u2019ai les mains derrière le dos pendant tout le duel. Tu croyais que c\u2019était pour l\u2019allure ?
> Applaudis des pieds. #pieds + | *Elle réfléchit.* Le règlement dit « les mains ». Il ne dit rien des orteils. \u2026 Tu es redoutable.
> Change l\u2019article. | On ne change pas une règle parce qu\u2019elle fait mal. On la change parce qu\u2019elle est fausse. \u2026 Je vais relire l\u2019article neuf.
? [gagne] Tu as applaudi ?
@pieds Des dix orteils. Dans mes bottes. Pendant tout le salut. Personne n\u2019a rien vu. J\u2019ai des ampoules. C\u2019était superbe.
Je n\u2019ai pas le droit de répondre. *Ses yeux répondent très bien.*
> Je l\u2019ai entendu. + | C\u2019est impossible. \u2026 Tu l\u2019as entendu ?
`
textes7.lison=`
* [neuf] T\u2019as vu Moustique ? Il est gris, il a l\u2019air coupable. C\u2019est normal, il l\u2019est.
* [gagne] T\u2019as gagné ! Maman dit que ton salut était « réglementaire ». Chez nous, c\u2019est un bisou.
* [perdu] T\u2019as perdu ? Fais appel ! Moi, je fais toujours appel !
* [n2] {nom} ! Viens voir la cachette ! T\u2019as pas le droit de la dire !
~ milo Milo a pleuré quand le scarabée est parti. Il dit que c\u2019était la casserole. Ça veut rien dire.
~ tibere Papi Tibère m\u2019a donné une plume. Une vraie ! Il a dit : « Continue. » Continue quoi ?
= Moustique
? Il a fait quoi, ton chat ?
Il a mangé le poisson de Rozenn. Et le règlement de Maman. Surtout la page sur les chats.
> Il est malin. #malin + | Il est trop malin. Des fois, je crois que c\u2019est lui qui m\u2019a.
> Il faut le punir. | Je l\u2019ai puni. Il a eu moins de caresses. Il a tenu deux minutes. Moi, une.
? Où est Moustique ?
@malin Dans le chapeau du héraut ! Aubin sait pas ! Il croit qu\u2019il ronronne d\u2019inspiration !
Là. Non, là. Il était là. C\u2019est ça, un chat : c\u2019est toujours « était ».
> On le cherche ? #cherche + | OUI ! Toi en haut, moi en bas ! \u2026 Il est derrière toi. Il était derrière toi depuis le début.
? Il t\u2019aime bien ?
Il me ramène des souris mortes sur l\u2019oreiller. Maman a sifflé. Papi a dit : « C\u2019est un hommage. » Moi, je dis merci et je change d\u2019oreiller.
> C\u2019est de l\u2019amour. + | Ouais. C\u2019est de l\u2019amour avec une queue.
= Tricher
? Tu triches aux billes ?
Non. J\u2019ai des règles à moi. Elles sont écrites. En tout petit. À l\u2019envers. Dans ma poche.
> Montre ! #regles + | « Règle un : Lison gagne. Règle deux : si Lison perd, voir règle un. » C\u2019est clair, non ?
> Ta mère est arbitre ! | Justement. Je m\u2019entraîne contre les meilleurs.
? Tes règles ont changé ?
@regles J\u2019en ai ajouté une. « Règle trois : si Milo pleure, on recommence. » C\u2019est embêtant, il pleure souvent. Du coup, on joue plus longtemps.
Non. Elles sont parfaites. Je les relis, des fois. Je suis émue.
> C\u2019est une bonne règle. + | C\u2019est Papi qui dit : « Gagner tout seul, c\u2019est perdre un copain. » Je l\u2019ai mis en petit, à l\u2019envers.
! Règle trois : si Milo pleure, on recommence.
= Plus tard
? Tu veux faire quoi, plus tard ?
Arbitre, championne, chat, ou écrire des livres. Ça dépend du goûter.
> Commence par le livre. #livre + | J\u2019ai commencé ! « Chapitre mille. Moustique n\u2019a pas fait exprès. » C\u2019est une histoire vraie. Enfin, il a fait exprès.
> Chat, c\u2019est bien. | Je sais. Mais c\u2019est bouché. Y en a déjà un à la maison.
? Il avance, ton livre ?
@livre Chapitre mille trois ! Tu es dedans ! Tu es « une personne avec une épée et un gros c\u0153ur, qui sait pas chercher un chat ».
Quel livre ? Oh, tu crois que je devrais écrire un livre ?
> C\u2019est très juste. + | J\u2019écris que des choses vraies. Sauf quand c\u2019est mieux.
`
textes7.pernelle=`
* [neuf] Tu tombes bien. Tu trouves ça droit, toi ? \u2026 Ne réponds pas tout de suite.
* [gagne] Bravo ! Je t\u2019ai fait une étagère ! Elle est\u2026 Elle a du caractère.
* [perdu] Une planche ratée, ça fait deux belles cales. Pense à ça.
* [soir] Le soir, je mesure les ombres. Elles, au moins, elles sont droites.
* [n2] {nom}, tiens-moi le bout. Non. L\u2019autre bout. Voilà. On fait une bonne équipe de bouts.
~ guilhem.reste Il a planté un clou chez moi. Un clou ! De travers ! J\u2019ai failli l\u2019embrasser. Le clou.
~ garin Garin m\u2019a fait une équerre. Elle est droite. Elle me juge.
= Mesurer deux fois
? Tu mesures deux fois, toi ?
Toujours ! Deux fois. Et je ne trouve jamais pareil. Alors je fais la moyenne. Alors je coupe à côté.
> Mesure trois fois ! #trois + | La troisième, elle contredit les deux autres. J\u2019ai trois planches fâchées, maintenant.
> Coupe d\u2019abord. #dabord + | \u2026 Et mesurer après ? Pour savoir ce que j\u2019ai fait ? Mais c\u2019est\u2026 reposant !
? Alors, ces mesures ?
@dabord Je coupe, je regarde, et je me demande ce que ça veut être. Hier, une porte est devenue un banc. Le banc est superbe. La maison est un peu ouverte.
@trois J\u2019ai mesuré la règle. Elle est trop courte. Trois dents de moins. Moustique l\u2019a mangée. Je suis droite, {nom} ! C\u2019est la RÈGLE qui était fausse ! \u2026 Enfin, la moitié du temps.
C\u2019est une planche. Elle penche. On penche ensemble.
> J\u2019adore ce banc. + | Il a un pied de chèvre et un pied de biche. Il est très bien assis.
> Achète une règle. | Une neuve ? Tout le monde verrait que je me trompe quand même.
! La règle de Pernelle était trop courte. La moitié du temps, c\u2019est quand même elle.
= La table du premier jour
? Tu as fait celle-là aussi ?
Ma toute première table. J\u2019avais dix-sept ans. Mon père a posé son verre dessus. Le verre a glissé. Il l\u2019a rattrapé, et il a dit : « Elle offre à boire. »
> Quel bon père. #pere + | Il s\u2019asseyait toujours du côté bas. Il disait qu\u2019il aimait recevoir les choses.
> Elle est bancale. | Elle est généreuse.
? Tu ne la répares pas ?
@pere La cale est prête depuis vingt ans. Je n\u2019ai jamais voulu la mettre. Le jour où elle sera droite, plus rien ne glissera vers sa place.
Pourquoi faire ? Elle tient. Elle a des opinions.
> Laisse-la comme ça. + | *Elle fait rouler un crayon sur la table. Il descend tout doucement et s\u2019arrête au bord, là où il n\u2019y a personne.* Tu vois ? Il lui en envoie encore.
! La table penche vers la place de son père.
= Un vrai chef-d\u2019\u0153uvre
? Quel est ton rêve ?
Un escalier. En colimaçon. Sans un clou. Tout droit. \u2026 Enfin, tout rond, mais droit.
> Commence ! #escalier + | J\u2019ai fait la première marche. On ne va pas loin, mais on y va bien.
> Sans un clou ? | Les clous, c\u2019est pour les gens qui doutent. J\u2019en ai trois caisses.
? Et l\u2019escalier ?
@escalier Neuf marches ! Elles ne sont pas toutes de la même hauteur. On monte en dansant. Guilhem dit que c\u2019est un escalier pour les gens gais.
Il est sur le plan. Le plan est de travers. C\u2019est peut-être la table.
> Où mène-t-il ? + | Nulle part. Au plafond. On s\u2019assied en haut, on regarde la pièce. On ne l\u2019avait jamais vue d\u2019ici. C\u2019est peut-être ça, un chef-d\u2019\u0153uvre.
`
textes7.safiya=`
* [neuf] Bienvenue. Ici, on paie en pièces ou en histoires. Les pièces, j\u2019en ai assez.
* [gagne] Une victoire ! Raconte, et le poivre est pour moi. Je veux dire : pour toi.
* [perdu] Les défaites valent le double. Elles ont plus de goût. Assieds-toi.
* [longtemps] Tu as un nouveau grain dans la voix. D\u2019où viens-tu ?
* [soir] Le soir, le safran se tait et la muscade commence. Sens.
* [compagnon] {compagnon} a reniflé la cardamome, puis moi, puis la porte. Un voyageur.
* [n2] {nom}. J\u2019ai mis ton bocal à la hauteur de mes yeux.
~ sibylle Sibylle prend mes épices pour ses remèdes. Je prends ses remèdes pour ma cuisine. On ne sait plus qui guérit.
~ guilhem.histoire L\u2019auberge sans porte ? Il me l\u2019a vendue trois fois. Elle est meilleure à chaque fois.
= Payer en histoires
? On peut payer en histoires ?
C\u2019est même conseillé. J\u2019en ai quatre cent sept, dans ce livre. Un sac de sel m\u2019a coûté une histoire de fantôme. J\u2019ai gagné au change : le sel, on le finit.
> Voici la mienne. #mienne + | *Tu racontes. Elle ne t\u2019interrompt qu\u2019une fois, pour demander la couleur du ciel.* \u2026 Payé. Et je te dois la monnaie.
> J\u2019ai des pièces. | Bien sûr. *Elle les prend. Elle a l\u2019air de quelqu\u2019un à qui l\u2019on a offert un chapeau vide.*
? Et la monnaie de mon histoire ?
@mienne La voici : un marchand avait vendu son ombre. Il vécut heureux, mais ses amis ne le trouvaient plus l\u2019été. \u2026 C\u2019est de ma grand-mère. Il y a une morale. Je la cherche encore.
Tu ne m\u2019en as pas raconté ! Je n\u2019avance jamais une histoire.
> Il était seul au soleil. + | \u2026 Voilà. C\u2019était ça. Trente ans que je l\u2019avais au bord de la langue. Prends du safran. Prends TOUT le safran.
> Drôle de marché. | C\u2019est toujours l\u2019ombre qu\u2019on brade en premier.
! Quatre cent sept histoires dans le grand livre. La tienne en fait partie.
? Ta plus belle histoire, c\u2019est laquelle ?
La quatre cent huitième. Je ne l\u2019ai pas encore. C\u2019est pour elle que je laisse la porte ouverte quand il fait froid.
> Je t\u2019en trouverai une. #trouve + | Ne la cherche pas. Vis-la, et passe me voir. Je m\u2019occupe de la virgule.
> Ferme la porte. | Tu as raison, il fait froid. *Elle la laisse entrouverte. D\u2019un doigt.*
= Le bocal vide
? Pourquoi ce bocal est vide ?
C\u2019est la place d\u2019une épice que j\u2019ai sentie une fois. Un port, la nuit. Quelqu\u2019un cuisinait derrière un volet. J\u2019ai frappé. On n\u2019a pas ouvert.
> C\u2019était quoi, l\u2019odeur ? #odeur + | Le pain, l\u2019orange, la pluie, et quelqu\u2019un qui t\u2019attend. J\u2019ai trouvé les trois premiers.
> Mets du poivre. | On ne remplit pas une attente avec du poivre. Quoique. J\u2019ai essayé.
? Et l\u2019épice du volet ?
@odeur J\u2019ai compris quelque chose. J\u2019ai cuisiné, l\u2019autre soir. Fenêtre ouverte. Quelqu\u2019un s\u2019est arrêté dans la rue et a reniflé. Longtemps. \u2026 Maintenant, c\u2019est moi, le volet.
Toujours vide. Il est très lourd, pour un bocal vide.
> Tu as ouvert ? #ouvert + | J\u2019ai ouvert. C\u2019était Yann. Il a mangé trois assiettes, il a dit pardon, et il a réparé la charnière. L\u2019épice, je crois que c\u2019était ça : une charnière qui ne grince plus.
> Tu es arrivée. + | \u2026 Peut-être. Je vais écrire « ici » sur l\u2019étiquette. Au crayon, pour commencer.
! L\u2019épice qu\u2019elle cherchait, c\u2019était quelqu\u2019un qui t\u2019attend.
= Le nez
? Que sens-tu, chez moi ?
Le fer, le cuir, un peu de brioche. Et dessous\u2026 de la cannelle. Les gens à la cannelle cachent quelque chose de tendre.
> C\u2019est faux ! #faux | *Elle respire.* Et maintenant, encore plus de cannelle.
> Et toi, tu sens quoi ? #toi + | Personne ne me l\u2019a jamais demandé. \u2026 Dis-le, toi. \u2026 « La route quand il a plu » ? *Elle range un bocal qui était déjà rangé.*
? Une odeur que tu n\u2019aimes pas ?
La poussière d\u2019un coffre fermé. J\u2019en ai ouvert un, un jour. Il y avait mes lettres. Celles que je n\u2019avais jamais envoyées.
> Envoie-les. #envoie + | Elles ont vingt ans. Elles diraient bonjour à des gens qui ont changé de visage. \u2026 Une. J\u2019en enverrai une. Demain. Avec un clou de girofle.
> Referme-le. | C\u2019est fait. Mais maintenant, je sais où il est.
`
textes7.yann=`
* [neuf] Oh. Pardon. Bonjour. Pardon. *Il pose un tonneau. Il en portait deux.*
* [gagne] Bien joué. *Il te serre la main. Tu ne sens plus ta main. Il rougit.*
* [perdu] Ça arrive. Même aux grues.
* [soir] Le soir, je\u2026 range des fils. Des cordages ! Des cordages.
* [n2] {nom}. Tu veux\u2026 t\u2019asseoir sur ma caisse ? C\u2019est la bonne. Elle a un coussin.
~ rozenn Ma mère t\u2019a crié dessus ? C\u2019est bien. Elle ne crie que sur les gens qu\u2019elle garde.
~ goulven.fier Il a dit que c\u2019était droit. Mon phare. « C\u2019est droit. » J\u2019y pense tout le temps.
= Les fils
? Tu as du fil bleu sur la manche.
C\u2019est\u2026 une algue. Une algue très\u2026 régulière.
> Tu brodes ? #brode + | *Il regarde à gauche. Il regarde à droite. Il hoche la tête, tout petit, tout en haut de lui-même.*
> Jolie algue. | Merci. Elle\u2026 pousse au point de croix.
! Yann, le docker, brode le soir.
? Tu brodes quoi, en ce moment ?
@brode Une vague. C\u2019est dur, une vague. Si tu la fais trop bien, elle ne bouge plus. *Il te montre. Ses mains sont énormes. Le point est minuscule.*
Rien ! Des caisses ! Je brode des\u2026 je porte des caisses !
> C\u2019est magnifique. #magn + | *Il devient de la couleur d\u2019un homard. Il soulève un tonneau, pour se donner une contenance.*
> C\u2019est tout petit. | Oui. Le reste de la journée est grand.
? Tu montres tes broderies à quelqu\u2019un ?
@magn Depuis que tu as dit « magnifique », j\u2019en ai laissé une sur le quai. Exprès. Le vent l\u2019a prise. Une dame l\u2019a ramassée. Elle l\u2019a mise dans son livre. Elle souriait. Je n\u2019ai rien dit. J\u2019ai porté onze tonneaux.
Non. \u2026 Les hommes du port rigoleraient. Peut-être. Je n\u2019ai pas essayé.
> Fais-le devant eux. #devant + | \u2026 À la pause ? Avec le tambour ? *Il avale sa salive. On l\u2019entend.*
> Garde ton jardin. | C\u2019est bien, ça. « Mon jardin. » Je pourrais le broder.
? [n2] Et les hommes du port ?
@devant J\u2019ai sorti le tambour. Silence. Puis Gros-Louis a sorti son tricot. Puis le petit Paulin a demandé si je pouvais recoudre sa poche. On est sept, maintenant. Le jeudi. On ne parle pas. On coud. C\u2019est la meilleure heure de la semaine.
Je n\u2019ose pas. Mais Gros-Louis m\u2019a regardé bizarrement. Il avait de la laine au coin de la poche.
> Bravo, Yann. + | *Il te serre dans ses bras. Tes pieds ne touchent plus terre. Il s\u2019excuse. Il te repose. Il s\u2019excuse encore.*
! Le jeudi, au port, sept dockers cousent en silence.
= Les messages
? Tu portes des messages, aussi ?
« Dis à ton père\u2026 » « Dis à ta mère\u2026 » C\u2019est les plus lourds. On ne sait pas par où les prendre.
> Et si tu en changeais un ? #change + | Changer ? \u2026 « Dis à ton père qu\u2019il est têtu. » Et moi, je dirais : « Maman demande si tu as mangé » ?
> Refuse. | J\u2019ai essayé. Ils ont crié à travers le mur. J\u2019ai repris le service.
? Tu as changé un message ?
@change Un seul. J\u2019ai dit : « Elle trouve que ta soupe sent bon. » Il s\u2019est levé. Il a remis du thym. Il a sifflé. Je suis un menteur. Je me sens très bien.
Non. Je suis honnête. C\u2019est fatigant.
> C\u2019était peut-être vrai. + | Je lui ai demandé. Elle a dit : « Évidemment qu\u2019elle sent bon, c\u2019est MA recette. » \u2026 C\u2019était vrai, alors.
= La force
? Tu es très fort.
Il paraît. Le plus dur, ce n\u2019est pas de soulever. C\u2019est de reposer doucement.
> Qui t\u2019a appris ça ? #appris + | Un nid. Il était sur une caisse. J\u2019ai porté la caisse d\u2019un bout à l\u2019autre du quai sans que la mère s\u2019envole. J\u2019avais quatorze ans. Depuis, je porte tout comme ça.
> Bras de fer ? | Pardon. *Il a gagné. Il souffle sur ta main.* Pardon.
? Et ce nid ?
@appris Il y en a un chaque année. Au même endroit. Je laisse toujours une caisse vide. Le contremaître croit que j\u2019ai oublié. Il ne dit rien. Il pose des miettes.
Quel nid ? \u2026 Ah. Basile t\u2019a parlé.
> C\u2019est beau, la force. + | Quand personne ne s\u2019envole, oui.
= Les deux magasins
? On peut entrer, dans les magasins du môle ?
Bien sûr. La barre se lève quand on approche. C\u2019est moi qui ai posé le contrepoids. *Il en est très fier. Il fait de son mieux pour que ça ne se voie pas.*
> Et tout là-haut ? #haut + | À la voilerie, il y a le coffre de Corentin. Il a dit : « Pour le premier qui monte. » On y est allés à sept. On est redescendus à sept. Sur la pointe des pieds. On n\u2019a pas osé.
> Et le chat ? | Il garde la place. Je lui monte une peau de hareng. Il m\u2019a rendu l\u2019arête. On se respecte.
? Personne n\u2019a ouvert le coffre ?
@haut Corentin dit qu\u2019il a trouvé une île. Avec un pommier. Moi, je le crois. Un menteur aurait dit deux pommiers.
Quel coffre ? \u2026 Ah. Tu es monté voir le chat.
> Une île\u2026 | *Il regarde le large. Longtemps.* Il faudra bien que quelqu\u2019un lui apporte de la farine. Pour la tarte.
! Le coffre du marin attend quelqu\u2019un, au grenier de la voilerie.
`
textes7.maelle=`
* [neuf] Ohé ! Tu tiens debout, toi ? Sur ce truc qui ne bouge PAS ?
* [gagne] Belle man\u0153uvre ! Je t\u2019ai vu virer au dernier moment. Du grand largue !
* [perdu] Démâter, ça arrive. On coupe, on rame, on chante.
* [soir] À terre, le soir, le plancher est d\u2019une immobilité répugnante.
* [compagnon] {compagnon} a le pied marin. Je l\u2019engage comme second.
* [n2] {nom} ! Monte à bord ! Façon de parler. Il n\u2019y a pas de bord. C\u2019est ça, mon drame.
~ brune Ma s\u0153ur t\u2019a fait un compliment ?! Assieds-toi. Tu es peut-être malade.
= Le mal de terre
? Tu as l\u2019air pâle.
C\u2019est la terre. Elle ne bouge pas. Mon estomac attend la vague. La vague ne vient pas. C\u2019est abominable.
> Le mal de\u2026 terre ? #terre + | Le mal de terre. Douze ans de cap au large, et je vomis sur une place pavée. Si tu le répètes, je te passe sous la quille. Trouve-moi d\u2019abord une quille.
> Assieds-toi. | Sur quoi ? Tout est FIXE !
! La capitaine a le mal de terre.
? Je peux te balancer, si tu veux.
@terre \u2026 Doucement. À gauche. À droite. \u2026 Oh. Oh, que c\u2019est bon. Ne t\u2019arrête pas. Si quelqu\u2019un passe, on danse.
Me balan\u2026 Moi ? Je vais TRÈS BIEN. *Elle s\u2019accroche à un lampadaire.*
> Un hamac ? #hamac + | J\u2019en ai un ! Brune dit que ça grince. C\u2019est le seul bruit intelligent de cette maison.
> Respire. | Ça sent le crottin. En mer, ça sent le loin.
? Pourquoi restes-tu à terre ?
@hamac Pour elle. Ma s\u0153ur. Elle ne dira jamais « reste ». Elle dit : « Il y a un crochet pour ton hamac. » Elle l\u2019a posé elle-même. À la bonne hauteur. Tu comprends ? J\u2019ai jeté l\u2019ancre à un crochet.
Des réparations. Le bateau. La coque. \u2026 Le bateau est neuf.
> Dis-lui que tu l\u2019as compris. #dis + | Lui dire ? À Brune ? Elle compterait ça comme une dette. \u2026 Tant mieux. Elle devra me garder jusqu\u2019à ce qu\u2019elle ait remboursé.
> Repars, alors. | Je repars toujours. Ce qui est nouveau, c\u2019est que je calcule les retours.
! Elle a jeté l\u2019ancre à un crochet posé par sa s\u0153ur.
= La mer
? C\u2019est comment, le large ?
C\u2019est rond. Tu es toujours au milieu. C\u2019est très flatteur et très seul.
> Raconte une tempête. #tempete + | Trois jours. Le mât chantait. J\u2019ai attaché le mousse, le chat et la soupière. On a perdu la soupière. On en parle encore à voix basse.
> Emmène-moi. #emmene + | Toi ? Tu supportes le hareng ? Le hareng, puis encore le hareng ? \u2026 On en reparlera un matin de brume. C\u2019est là que je dis oui.
? Un matin de brume, tu disais ?
@emmene Demain, avant l\u2019aube. Rien qu\u2019un tour de la baie. Je te laisserai la barre. Si tu heurtes le phare, on dira que c\u2019est lui.
@tempete On a retrouvé la soupière. Sur une plage. Un crabe y vivait. On la lui a laissée. Il avait mis un rideau.
Je dis beaucoup de choses. Les vagues effacent.
> Prends-moi au mot. + | *Elle te met son chapeau. Il te tombe sur les yeux.* Voilà. Maintenant, tu ne vois rien, comme tous les capitaines.
= Capitaine
? Comment devient-on capitaine ?
Le précédent est tombé à l\u2019eau. Je l\u2019ai repêché. Il m\u2019a donné le chapeau. Il a ouvert une boulangerie, très loin des côtes.
> Tu as eu peur ? #peur + | La première nuit, j\u2019ai donné tous les ordres d\u2019une voix terrible. Puis je suis allée dans la cale et j\u2019ai serré le chat. Le chat ne l\u2019a jamais répété. C\u2019est pour ça qu\u2019il est quartier-maître.
> Quel chapeau ! | N\u2019est-ce pas ! Il a deux pointes : une pour partir, une pour revenir.
? Tes hommes t\u2019obéissent ?
@peur Depuis que je leur ai dit que j\u2019avais peur, oui. Avant, ils obéissaient au chapeau.
Au doigt et à l\u2019\u0153il ! J\u2019ai deux yeux et dix doigts, c\u2019est une grosse équipe.
> C\u2019est du courage, ça. + | C\u2019est de la navigation. On dit où sont les rochers. Même quand le rocher, c\u2019est toi.
`
textes7.brune=`
* [neuf] Garde trop haute. Coude trop loin. Bonjour.
* [gagne] Correct. *Elle sort un petit registre.* « Correct », c\u2019est une avance. Tu me la rendras.
* [perdu] Tu as regardé l\u2019épée. On regarde l\u2019épaule. Ce conseil est gratuit. Le suivant ne l\u2019est pas.
* [serie] Trois. \u2026 Bon. Je vais devoir ouvrir une page à ton nom.
* [soir] Le soir, on aiguise. Les lames, et le reste.
* [n2] {nom}. Pas « toi, là-bas ». {nom}. J\u2019ai fait des progrès.
~ maelle Ma s\u0153ur dit qu\u2019elle va « très bien ». Elle est accrochée au lampadaire.
~ isaure.regard Isaure t\u2019a appris les épaules ? Tant mieux. Elle m\u2019a appris la même chose. Je lui dois encore quatre compliments.
= Le registre
? C\u2019est quoi, ce carnet ?
Mes dettes. On m\u2019a dit « belle lame » en l\u2019an dix. Je n\u2019ai toujours pas remboursé.
> Un compliment n\u2019est pas une dette. #dette + | Tout ce qu\u2019on reçoit est une dette. C\u2019est mon père qui\u2026 *Elle ferme le carnet.* C\u2019est de la comptabilité.
> Ta garde est superbe. #superbe + | *Elle pâlit.* \u2026 Je\u2026 « Reçu de {nom} : superbe. » Tu te rends compte de ce que ça va me COÛTER ?
? Tu m\u2019as remboursé ?
@superbe J\u2019essaie depuis ce matin. « Ton\u2026 épaule gauche est\u2026 moins mauvaise que la droite. » Voilà. C\u2019est un acompte.
@dette J\u2019ai barré une ligne. Pour voir. Rien ne s\u2019est effondré. J\u2019ai barré la deuxième. J\u2019ai dû m\u2019asseoir.
Tu ne m\u2019as rien prêté. Restons-en là. C\u2019est confortable.
> On est quittes. #quittes + | Quittes ? On ne dit pas « quittes » comme ça ! Il faut un\u2026 un document ! \u2026 *Sa voix est bizarre.* Quittes. C\u2019est un joli mot. Il ne pèse rien.
> Il reste les intérêts. | Je le savais. JE LE SAVAIS. Quel taux ?
? [n3] Le registre se remplit ?
@quittes Je l\u2019ai relu d\u2019un bout à l\u2019autre. Trente ans de choses gentilles que je n\u2019avais pas osé garder. Ce n\u2019était pas un livre de dettes, {nom}. C\u2019était un trésor, et je le tenais en rouge.
Il est plein. J\u2019ai acheté le tome deux. Il est rose. C\u2019était le seul.
> Lis-m\u2019en une. + | « Reçu de Maëlle, six ans : \u201cT\u2019es ma s\u0153ur préférée.\u201d Note : elle n\u2019en a qu\u2019une. » \u2026 J\u2019avais écrit « à vérifier ». Je viens de vérifier.
! Le registre n\u2019était pas un livre de dettes. C\u2019était un trésor.
= Enseigner
? Tu peux m\u2019apprendre quelque chose ?
Tiens-toi droit. \u2026 C\u2019était la leçon.
> C\u2019est tout ? #tout + | C\u2019est tout. La plupart des gens passent leur vie à esquiver avec le dos. Redresse-toi : la moitié des coups n\u2019arrivent plus.
> Merci, maîtresse. | Pas de dette ! Pas de merci ! C\u2019est un ÉCHANGE !
? Regarde mon dos.
@tout Je regarde. Encore un doigt. \u2026 Voilà. Reste comme ça. Tu entends ? C\u2019est le bruit de tous ceux qui changent d\u2019avis.
Il se tient comme une question.
> Et ensuite ? #ensuite + | Ensuite, on tombe. On s\u2019entraîne à tomber. C\u2019est la leçon deux. C\u2019est la plus longue. Je la suis encore.
> J\u2019ai mal au dos. | C\u2019est la fierté qui se met en place.
? La leçon deux ?
@ensuite Tombe. Mieux. Tombe comme si tu avais décidé. \u2026 Bien. Celui qui sait tomber n\u2019a plus que des adversaires. Les autres ont des juges.
Tu n\u2019as pas fini la une. Je vois ton épaule qui ment.
> *Tomber avec décision* + | Hm. « Belle chute. » \u2026 Je l\u2019ai dit. Tout haut. Sans l\u2019inscrire. *Elle regarde son registre fermé, comme on regarde un chien qu\u2019on vient de détacher.*
= La fleur
? Il y a une fleur, chez toi.
Non.
> Si. Une rose. #rose + | C\u2019est\u2026 une cible. Une cible\u2026 végétale. Elle m\u2019a été remise par une fleuriste. Pour une histoire de voleur. J\u2019ai refusé. Elle a éternué dedans. J\u2019ai dû la prendre.
> Ah bon. | Voilà. Il n\u2019y a pas de fleur.
? La cible végétale se porte bien ?
@rose Elle a fait un bouton. Je lui ai dit : « Correct. » Elle a fleuri. Tu crois qu\u2019il y a un lien ?
Il n\u2019y a pas de cible. Avance. Garde haute.
> Dis-lui « belle ». + | *Elle s\u2019approche. Elle regarde la porte.* « \u2026 Belle. » *Un pétale tombe.* Elle s\u2019est évanouie ! \u2026 Non. C\u2019est normal ? C\u2019est la nature ? Bon.
= Le grenier de la saline
? Tu connais les magasins, sur le môle ?
Treize marches, à la saline. Je les ai comptées. Plusieurs fois. Pour l\u2019exercice.
> Qu\u2019y a-t-il en haut ? #grenier + | Un hamac. Rayé. Il penche à gauche. Quelqu\u2019un devrait s\u2019y asseoir. Pour vérifier.
> Tu y montes souvent ? | On y voit rentrer les bateaux. Cela ne présente aucun intérêt. J\u2019y suis tous les soirs.
? Tu guettes le bateau de ta s\u0153ur ?
@grenier La longue-vue est réglée à ma hauteur. *Elle toussote.* Si tu la trouves un doigt trop bas, c\u2019est que Maëlle est passée aussi. Elle surveille si je surveille.
Je surveille le port. En général. Un peu plus à l\u2019est.
> Elle rentrera. + | Évidemment qu\u2019elle rentrera. J\u2019ai compté ses vivres. *Elle compte encore, tout bas.*
! Dame Brune monte tous les soirs au grenier de la saline.
`
textes7.ondine=`
* [neuf] Attends, ne dis rien. Tu bois\u2026 du cidre ! Non ? De l\u2019eau ? \u2026 Zut.
* [gagne] C\u2019est ma tournée ! Enfin, c\u2019est celle du perdant. Il est très beau joueur. Il ne le sait pas encore.
* [perdu] Assieds-toi. La chaise du coin. C\u2019est celle où l\u2019on dit « bah » le mieux.
* [soir] La salle est pleine, le feu est haut, et Tibère a déjà écrit la note.
* [nuit] On ferme. On ferme toujours. On n\u2019a jamais fermé.
* [compagnon] {compagnon} boit dans un bol. Au moins lui, je devine juste.
* [n2] {nom} ! Ta table ! J\u2019ai mis « réservé ». J\u2019ai chassé un duc. Enfin, un monsieur avec un chapeau.
~ groslouis Gros-Louis m\u2019a tricoté un torchon. Je n\u2019ose pas m\u2019en servir. Il me regarde ne pas m\u2019en servir.
= Deviner
? Tu devines ce que boivent les gens ?
Toujours ! Et toujours faux ! Toi : jus de pomme ! Hydromel ! Tisane de thym !
> Presque ! #presque + | C\u2019est vrai ? PRESQUE ? *Elle le crie à toute la salle. On l\u2019applaudit. On l\u2019aime beaucoup, ici.*
> Encore raté. | Une fois, j\u2019ai trouvé juste. C\u2019était pour moi.
? Tu devines, aujourd\u2019hui ?
@presque « Lait chaud avec du miel. » \u2026 Ton visage ! C\u2019ÉTAIT ÇA ?! \u2026 Tu mens pour me faire plaisir. Ne réponds pas. Je suis si heureuse.
Tu as une tête à\u2026 bouillon. Non. À grenadine ?
> C\u2019est exactement ça. #juste + | *Elle pose le plateau. Elle s\u2019essuie les yeux avec le torchon qu\u2019elle n\u2019utilise pas.* Dix-neuf ans. Dix-neuf ans que j\u2019attends cette phrase.
> Pas du tout. | Un jour ! Un jour, je te dis !
? Pourquoi deviner, si tu te trompes ?
@juste Parce que pour se tromper, il faut regarder. Bien regarder. Les autres demandent : « Et pour vous ? » Moi, je regarde la personne une seconde de plus. C\u2019est tout ce que je sers, au fond.
Les gens me corrigent. Du coup, ils me parlent. Astucieux, non ?
> C\u2019est très malin. + | C\u2019est une taverne, {nom}. La boisson, c\u2019est le prétexte.
! Ondine se trompe exprès : ça oblige à bien regarder les gens.
= La taverne
? Il se passe quoi, ici, la nuit ?
Des marins qui mentent, un scribe qui les croit, un géant qui tricote. À minuit, tout le monde chante. Faux. Ensemble. C\u2019est très juste.
> Je peux chanter ? #chante + | Voilà les paroles : « La, la, la. » Le deuxième couplet est plus difficile. C\u2019est « lo ».
> Et les bagarres ? | Une seule. En six ans. À propos d\u2019un point de tricot.
? On chante, ce soir ?
@chante Tout le monde t\u2019attend ! Tu fais les « lo ». Personne ne tenait les « lo » comme toi, la dernière fois. Il y a un silence à ta place, maintenant.
Reviens vers minuit. Et ne prends pas ta voix de duel.
> Lo, lo, lo ! + | *Gros-Louis reprend. Le lustre tremble. Quelqu\u2019un pleure dans sa soupe. C\u2019est une excellente soirée.*
= Chez toi, c\u2019est ici
? Tu habites la taverne ?
Au-dessus. J\u2019entends le parquet. Je sais qui rentre, qui tarde, et qui n\u2019a pas envie de rentrer. Pour ceux-là, je laisse une bûche.
> C\u2019est toi qui veilles. #veille + | Eudes veille dehors. Moi, dedans. On se fait signe par la fenêtre, vers deux heures. Il lève sa brioche. Je lève mon torchon.
> Tu dors quand ? | Entre « dernière tournée » et « première soupe ». Il y a une bonne demi-heure.
? Et pour toi, qui laisse une bûche ?
@veille \u2026 Personne n\u2019a\u2026 *Elle regarde l\u2019âtre. Il y a une bûche. Elle n\u2019est pas de chez elle : elle a un petit n\u0153ud de laine rouge.* Gros-Louis. Oh, l\u2019animal. Oh, le gros imbécile.
Moi ? Je suis la bûche.
> Il fallait regarder. + | Une seconde de plus. \u2026 C\u2019est moi qui le dis à tout le monde, en plus.
! Gros-Louis laisse une bûche pour Ondine.
`
textes7.groslouis=`
* [neuf] *Il est immense. Il te regarde. Il plisse les yeux.* \u2026 C\u2019est quelle taille, tes mains ?
* [gagne] Bien. *Une tape dans le dos. Tu avances de trois pas.*
* [perdu] Assieds-toi. Pousse la pelote. Pas celle-là. Elle dort.
* [soir] Maille à l\u2019endroit, maille à l\u2019envers. La journée se démêle.
* [n2] {nom}. *Il te tend l\u2019écheveau. Tu dois écarter les bras. C\u2019est un honneur, ici.*
~ ondine Elle t\u2019a dit quelque chose ? Sur moi ? Sur\u2026 une bûche ? *Il rate une maille.*
~ yann.devant Le petit brode. Je tricote. Le jeudi, on refait le monde. À l\u2019endroit.
= Le tricot
? C\u2019est toi qui tricotes tout ça ?
*Un silence. Toute la salle se tait. Il pose ses aiguilles.* Il y a un problème ?
> Tu m\u2019apprends ? #apprend + | *Il expire. La salle recommence à parler.* Donne tes mains. Pas si serré. La laine, c\u2019est comme les gens : si tu tires, elle feutre.
> Aucun. Aucun problème. | Bien. *Il reprend.* Point de riz.
? Je recommence mon écharpe ?
@apprend Elle a sept trous. C\u2019est bien. C\u2019est par là que passe la chaleur. *Il ne rit pas. Ses épaules, si.*
Tu tricotes ? Montre. \u2026 Ah. Tu tricotes pas.
> C\u2019est pour toi. #pourtoi + | *Il la noue autour de son cou. Elle fait un tour. À peine. Il ne l\u2019enlève plus.*
> Je la défais. | Non ! On défait jamais un premier. On le garde. J\u2019ai encore le mien. C\u2019est\u2026 je crois que c\u2019est un canard.
? Pourquoi tricoter ?
On me demandait toujours de casser. Des portes, des caisses, des types. Un hiver, une vieille m\u2019a demandé de lui tenir sa laine. C\u2019est la première fois qu\u2019on me demandait de tenir.
> C\u2019est mieux, tenir. #tenir + | Ouais. *Il regarde ses mains, comme si on venait de les lui rendre.*
> Tu cassais bien ? | Très. J\u2019ai un don. Je le laisse dormir. Avec une couverture.
! On lui demandait de casser. Une vieille dame lui a demandé de tenir sa laine.
= La réputation
? Les gens ont peur de toi ?
Avant. Un jour, un gars m\u2019a cherché. Je lui ai dit : « Attends, je compte mes mailles. » Il a attendu. J\u2019avais fini, il avait plus envie.
> C\u2019est ta botte secrète. #botte + | Ouais. On se bat pas avec un type qui compte. Ça casse le rythme.
> Tu l\u2019as frappé ? | Je lui ai fait un bonnet. Il avait froid aux oreilles. C\u2019est ça qui le rendait méchant.
? Il est revenu, le gars au bonnet ?
@botte Tous les jeudis. C\u2019est Paulin. Il tricote mieux que moi. J\u2019suis pas jaloux. J\u2019suis fier. Un peu jaloux.
Ouais. Il voulait un pompon.
> Tu l\u2019as fait, le pompon ? + | Évidemment. On n\u2019est pas des bêtes.
= Une bûche
? Tu restes tard, à la taverne.
Quelqu\u2019un doit porter les chaises. Elle, elle porte déjà tout le reste.
> Tu l\u2019aimes bien, Ondine. #ondine + | *L\u2019aiguille plie. Il la redresse entre deux doigts.* \u2026 Elle regarde les gens. Moi aussi, elle me regarde. Elle m\u2019a dit : « Grenadine. » J\u2019ai horreur de ça. J\u2019en bois depuis six ans.
> C\u2019est gentil. | C\u2019est du mobilier.
? Tu lui as parlé ?
@ondine J\u2019ai laissé une bûche. Avec un n\u0153ud. C\u2019est clair, non ? \u2026 C\u2019est pas clair ?
Des chaises. Oui. On a parlé des chaises.
> C\u2019est très clair. #clair + | Elle a posé une grenadine à ma table. Sans rien demander. Avec un n\u0153ud sur le verre. *Il fait un tout petit bruit. C\u2019est un rire. Il est neuf.*
> Dis-le avec des mots. | Les mots, ça file. La laine, ça reste.
! Une bûche avec un n\u0153ud rouge. Une grenadine avec un n\u0153ud rouge.
`
textes7.sibylle=`
* [neuf] Ne touche à rien. Ne respire pas trop. Voilà. Entre donc. Théophraste n\u2019y voit pas d\u2019inconvénient.
* [gagne] Montre tes pupilles. \u2026 Victoire. Ça se soigne avec du sommeil.
* [perdu] J\u2019ai une poudre pour les bleus et une tisane pour l\u2019orgueil. La deuxième est plus amère.
* [soir] Le soir, les racines parlent. Surtout la mandragore. Elle est très impolie.
* [compagnon] {compagnon} et Théophraste se sont dévisagés. Personne n\u2019a cligné.
* [n2] {nom}, tire la langue. C\u2019est la routine. C\u2019est de l\u2019affection.
~ mahaut Mahaut éternue plus fort depuis qu\u2019elle est heureuse. C\u2019est un cas passionnant.
~ thibaud.nez Le fromager ? Je sais. Je lui donne du sucre avec un nom latin. Il va mieux quand on lui parle.
= Théophraste
? C\u2019est un vrai crocodile, au plafond ?
Il s\u2019appelle Théophraste. Il écoute mieux que mes confrères. Il n\u2019a jamais proposé de sangsues.
> Bonjour, Théophraste. #theo + | *Il se balance un peu.* Oh ! Il ne fait ça que pour les gens sans fièvre.
> Il est empaillé ? | Chut ! Il ne le sait pas.
? Que dit Théophraste de moi ?
@theo Que tu manques de sommeil et d\u2019épinards. Il est tranchant, mais il a de bonnes dents.
Il est réservé. C\u2019est un reptile.
> Il a raison. + | Il a toujours raison. C\u2019est fatigant, à la longue, un crocodile qui a raison.
? Tu l\u2019as depuis longtemps ?
C\u2019était celui de mon maître. Le vieux disait : « Si tu ne sais pas, demande au crocodile. » On lève la tête, on se tait, on réfléchit. Le temps qu\u2019il réponde, on a trouvé.
> C\u2019est un bon maître. #maitre + | Je lève encore la tête. Parfois, ce n\u2019est plus le crocodile que j\u2019interroge.
> Et s\u2019il répondait ? | Il l\u2019a fait. Une fois. J\u2019avais respiré la mauvaise fiole.
! Quand elle ne sait pas, elle demande au crocodile.
= Remèdes
? Tu as un remède contre la peur ?
Oui. Dix gouttes. C\u2019est de l\u2019eau. Mais il faut les compter tout haut, lentement. À dix, la peur s\u2019ennuie.
> Une\u2026 deux\u2026 #gouttes + | Trois. Quatre. \u2026 Tu vois ? Tes épaules sont redescendues. Ça fera deux pièces. Non. Garde-les.
> C\u2019est du vol ! | C\u2019est de la pharmacie.
? Les dix gouttes, ça marche en duel ?
@gouttes À trois, tu respires. À six, tu vois l\u2019autre. À neuf, il se demande ce que tu marmonnes. À dix, frappe.
Je ne sais pas. Je n\u2019ai jamais essayé avec une épée. Avec une balance, oui.
> J\u2019ai essayé. + | Et tu es là. C\u2019est ce qu\u2019on appelle un résultat.
? Un remède contre le chagrin ?
On me le demande plus que tout le reste. J\u2019ai cherché quarante ans. J\u2019ai ceci : *elle pousse un tabouret.* On s\u2019assied. On boit quelque chose de chaud. On n\u2019est pas pressé.
> C\u2019est tout ? #tabouret + | C\u2019est tout. C\u2019est même le plus cher, dans la boutique. Je suis la seule à savoir combien il me coûte.
> Ça ne soigne pas. | Non. Ça accompagne. Le corps fait le reste. Il est très courageux, le corps.
! Contre le chagrin : un tabouret et quelque chose de chaud.
= La patiente
? Et toi, qui te soigne ?
*Elle ouvre un tiroir. Elle le referme.* Je me prescris du repos. Je ne prends jamais mes médicaments.
> *Pousser le tabouret vers elle* #inverse + | \u2026 Oh. *Elle s\u2019assied. Elle n\u2019avait jamais remarqué qu\u2019il était si bas. On voit la fenêtre, d\u2019ici.*
> Tu devrais. | Je dis ça à tout le monde. Personne ne m\u2019écoute. Moi la première.
? Tu t\u2019es assise, depuis ?
@inverse Tous les soirs. Cinq minutes. J\u2019ai fait une découverte : la ville passe devant ma vitrine, et la moitié des gens ne sont pas malades. Ils disent bonjour. C\u2019est très perturbant.
Je me suis appuyée. Contre une étagère. C\u2019est un début.
> Ordonnance : dix minutes. + | *Elle l\u2019écrit elle-même. Elle signe à ta place. Elle a une écriture épouvantable. C\u2019est donc valable.*
! C\u2019est toi qui as poussé le tabouret vers elle.
`
//@@ redites.js
'use strict'
textes7.odile+=`
= La pelote au poignet
? Ça ne te pique pas, cette pelote ?
Si. C\u2019est le but. Quand je me trompe, elle me le dit la première.
> Tu te trompes souvent ? #pique + | Tous les matins, entre huit heures et huit heures cinq. Après, je n\u2019ai plus le temps.
> Enlève-la. | Et je planterais mes épingles où ? Dans Aldric ? \u2026 Ne me tente pas.
? La pelote a parlé, aujourd\u2019hui ?
@pique Une fois. J\u2019avais cousu une manche à l\u2019envers. La cliente l\u2019a gardée. Elle dit que ça fait « nouveau ». Je ne comprendrai jamais les gens.
Elle se tait. C\u2019est inquiétant, une pelote qui se tait.
> À l\u2019envers, c\u2019est joli. + | Tu trouves ? \u2026 Alors je n\u2019ai rien dit, et c\u2019était voulu.
> Il faut recommencer. | On recommence toujours. La couture, c\u2019est recommencer très droit.
? Tu couds pour toi, parfois ?
Une robe. Commencée il y a douze ans. Il manque l\u2019ourlet. Je me dis toujours : « Quand j\u2019aurai une occasion. »
> L\u2019occasion, c\u2019est jeudi. #jeudi + | Jeudi ? Qu\u2019est-ce qu\u2019il y a, jeudi ? \u2026 Rien ? *Elle réfléchit.* Rien, c\u2019est très bien. Je n\u2019ai jamais eu de robe pour rien.
> Elle est de quelle couleur ? | Verte. Aldric la trouve d\u2019un rouge superbe.
? [n2] Et cette robe ?
@jeudi Je l\u2019ai mise jeudi. Pour rien. J\u2019ai marché jusqu\u2019à la fontaine et retour. Aldric m\u2019a suivie sans me reconnaître. Il m\u2019a demandé si j\u2019étais mariée.
L\u2019ourlet attend. Moi, un peu moins.
> Qu\u2019as-tu répondu ? + | « Depuis vingt et un ans, imbécile. » Il a dit : « Il a bien de la chance. » On est rentrés par le chemin le plus long.
! Elle a mis sa robe un jeudi, pour rien. Aldric est retombé amoureux.
`
textes7.basile+=`
= Le nid du dessus
? Il y a un oiseau dans tes cheveux.
Chut. Elle couve. Je ne peux plus éternuer depuis avril.
> Elle va rester longtemps ? #couve + | Jusqu\u2019à ce qu\u2019ils volent. Je dors assis. Je me coiffe à la prière.
> Enlève-la ! | On ne déloge pas une dame. Surtout quand on est l\u2019immeuble.
? Et la dame du dessus ?
@couve Deux petits ! J\u2019ai senti leurs pattes. C\u2019est comme avoir des idées. Des idées qui ont faim.
Elle va bien. Elle a refait la décoration. J\u2019ai une plume dans l\u2019oreille.
> Ils ont des noms ? + | « Raie au milieu » et « Mèche ». C\u2019est elle qui a choisi.
> Tu dois être fatigué. | On n\u2019est pas fatigué quand on sert à quelque chose. On est décoiffé.
? [n2] Ils sont partis ?
Ce matin. L\u2019un après l\u2019autre. J\u2019ai senti ma tête devenir très légère. C\u2019est affreux, une tête légère. J\u2019ai laissé le nid.
> Ils reviendront. + | Tu crois ? \u2026 *Il incline la tête, tout doucement, pour que le nid reste bien à plat.* On ne sait jamais.
! Il garde le nid dans ses cheveux, au cas où ils reviendraient.
`
textes7.garde1+=`
= Le règlement du sourire
? Tu ne souris jamais ?
Article quatre : « Le garde présente un visage égal. » Égal à quoi, ce n\u2019est pas précisé.
> Égal à un sourire ? #egal + | \u2026 Ce serait une lecture. Audacieuse. Je dois consulter.
> C\u2019est triste. | C\u2019est symétrique.
? Tu as consulté l\u2019article quatre ?
@egal Trois juristes et Eudes. Les juristes disent non. Eudes dit : « Mmh. » J\u2019ai retenu l\u2019avis d\u2019Eudes.
Je n\u2019ai pas de question sur l\u2019article quatre. \u2026 Pourquoi ? Tu en as une ?
> Essaie. #essaie + | *Un côté de sa bouche monte d\u2019un millimètre.* \u2026 J\u2019ai senti un muscle. Je ne le connaissais pas. On va y aller progressivement.
> Prends ton temps. | Je l\u2019ai déjà minuté.
? Et le millimètre ?
@essaie Deux millimètres et demi. Ce matin. Un enfant m\u2019a dit bonjour. Eudes a cru que j\u2019avais mal aux dents. Il m\u2019a apporté de la glace. On l\u2019a mangée.
Quel millimètre ? *Elle regarde ailleurs, d\u2019un air parfaitement égal.*
> C\u2019est un record. + | Je l\u2019ai inscrit. « Record à battre. » Eudes en fait quarante sans s\u2019entraîner. C\u2019est décourageant et très joli.
! Son sourire mesure deux millimètres et demi.
? [n3] Tu souris, là.
Non. \u2026 C\u2019est le soleil. \u2026 Il fait nuit. \u2026 Bon. Cinq millimètres. Ne le consigne pas.
> C\u2019est consigné. + | *Six.*
`
textes7.garde2+=`
= La couverture
? Tu portes toujours ta couverture ?
C\u2019est mon équipement. Hermine a une trousse. Moi, j\u2019ai une couverture. Un jour, quelqu\u2019un aura froid. Et là, qui sera le héros ?
> C\u2019est arrivé ? #froid + | Une fois. Un gamin, sur les marches. Il attendait sa mère. Je l\u2019ai enroulé. On a dormi tous les deux. On n\u2019a jamais aussi bien gardé quelque chose.
> C\u2019est pour dormir. | Aussi. Un bon outil sert deux fois.
? Quelqu\u2019un a eu froid, cette nuit ?
@froid Le chat de Lison. J\u2019ai prêté un coin. Il a pris le reste. J\u2019ai fini ma ronde avec un chat et sans couverture. C\u2019est ça, le service public.
Moi. Mais je suis juge et partie.
> Tu es un bon garde. #bon + | \u2026 Redis-le. Mais plus fort. Hermine est derrière la porte. Je vois ses bottes.
> Prends un manteau. | Un manteau, ça ne se partage pas. J\u2019ai essayé. Il y a toujours une manche de trop.
? [n2] Hermine a entendu ?
@bon Elle est sortie. Elle a dit : « C\u2019est exact. » C\u2019EST EXACT ! Elle ne l\u2019a dit que deux fois dans sa vie. La première, c\u2019était pour un angle.
Quoi donc ? Je dormais. Elle a dit quelque chose ?
> Elle t\u2019aime bien. + | Elle m\u2019a donné un oreiller réglementaire. Il est carré. Je ne savais pas que l\u2019affection avait des coins.
! Hermine a dit d\u2019Eudes : « C\u2019est exact. »
`
textes7.garin+=`
= Milo et le marteau
? Milo t\u2019aide, à la forge ?
Il souffle sur le feu. Avec la bouche. Le feu s\u2019en moque. Je lui dis que ça change tout.
> C\u2019est vrai que ça change tout. #change + | Hm. *Il hoche la tête, lentement, comme si tu avais trouvé l\u2019alliage.*
> Le soufflet va mieux. | Le soufflet ne rit pas.
? Il souffle toujours ?
@change Hier, il était malade. J\u2019ai allumé tout seul. Ça a pris. Mais c\u2019était un feu ordinaire.
Il souffle. Il a des sourcils plus courts, maintenant. Il en est très fier.
> Il lui faut un tablier. #tablier + | *Il sort un tablier minuscule. Il est déjà fait. Il y a une poche pour un marteau minuscule.* Hm. Pour son anniversaire. Ou pour demain.
> Attention à lui. | Je mets toujours mon ombre entre lui et les étincelles. C\u2019est pour ça qu\u2019elle est large.
? Et ce tablier ?
@tablier Il dort avec. Jehanne a retiré le marteau. Il l\u2019a remis.
Hm. Bientôt.
> Bon forgeron ! + | Il a dit « Hm », ce matin. Tout seul. En regardant une cuillère. \u2026 J\u2019ai dû sortir prendre l\u2019air.
! Milo a dit son premier « Hm ».
? Tu lui apprends quoi, en premier ?
À attendre. On croit que forger, c\u2019est taper. C\u2019est surtout regarder le rouge devenir bon.
> Et il attend ? + | Onze secondes. À son âge, j\u2019en tenais quatre.
> C\u2019est long, attendre. | Pour les deux. Moi, j\u2019attends qu\u2019il soit grand. J\u2019espère que c\u2019est long.
`
textes7.isaure+=`
= L\u2019enfance des heaumes
? Comment naît un heaume ?
On prend une plaque, on lui raconte une tête. Elle ne comprend pas. On recommence quatre mille fois. À la fin, elle se souvient.
> Quatre mille coups ? #coups + | Le dernier est tout léger. C\u2019est celui-là qui fait mal au c\u0153ur : après, il est grand.
> C\u2019est long. | C\u2019est l\u2019enfance. Il faut bien la faire à quelqu\u2019un.
? Tu en fais un, en ce moment ?
@coups J\u2019en suis au coup deux mille cent. Il commence à avoir un caractère. Il refuse les plumes.
Une ébauche. Elle boude. Elle voulait être une marmite.
> Laisse-le choisir. #choisir + | Alors il n\u2019aura ni plume, ni dorure, ni visière. *Elle recule d\u2019un pas.* \u2026 Tu sais que c\u2019est exactement le heaume qu\u2019il me fallait à dix-sept ans ?
> Mets-lui une plume. | Il l\u2019a déjà fait tomber deux fois.
? Et le heaume qui choisit ?
@choisir Fini. Quatre mille coups, plus un. Je l\u2019ai posé sur la fenêtre. Il regarde passer les gens. Il attend quelqu\u2019un d\u2019un peu pressé.
Il dort. Il grandit, la nuit, quand on ne tape pas.
> À qui le donneras-tu ? + | À une gamine qui court partout avec un sifflet et un chat. Pas tout de suite. Quand elle aura la tête assez dure pour écouter.
! Le dernier heaume sans plume attend Lison.
= Bernard et l\u2019orage
? [soir] Il va y avoir de l\u2019orage ?
Bernard le sent dans son rivet gauche. Je lui ai déjà mis sa couverture. Il fait semblant de ne pas avoir peur, à cause des autres.
> Je reste avec lui. #reste9 + | *Elle ne dit rien. Elle te tend le chiffon doux, celui qu\u2019elle ne prête jamais.*
> C\u2019est du métal. | Le métal attire la foudre. Il a donc de meilleures raisons que toi d\u2019avoir peur.
? Il a eu peur, finalement ?
@reste9 Pas une fois. Il m\u2019a dit\u2026 Il a grincé que tu lui avais tenu le bord. Depuis, il fait le brave devant Clémence.
Un peu. Clémence lui a raconté des histoires de marmites.
> Et toi, tu as eu peur ? + | Moi ? \u2026 Je m\u2019appuyais sur Bernard.
! Pendant l\u2019orage, c\u2019est Isaure qui s\u2019appuie sur Bernard.
= Dire bonsoir
? Pourquoi leur dire bonsoir ?
Parce qu\u2019un jour, on ne me l\u2019a pas dit. Je suis partie en courant vers la lice. On m\u2019a crié « bonsoir » de la fenêtre, et je n\u2019ai pas répondu. C\u2019était ma mère.
> Tu es revenue. #revenue + | Oui. Avec une fêlure. Et la première chose que j\u2019ai dite, c\u2019était : « Bonsoir, maman. » Il était midi. Elle a ri en pleurant. C\u2019est très salissant.
> On dit bonsoir trop souvent. | On ne le dit jamais qu\u2019une fois de trop. Et on ne sait pas laquelle.
? Bonsoir, Isaure.
@revenue Bonsoir, {nom}. \u2026 Tu vois. Il n\u2019est pas tard. Mais c\u2019est fait.
Bonsoir. *Vingt petits reflets s\u2019allument derrière elle.* Ils répondent. Ils sont bien élevés.
> Bonsoir, Bernard. + | *Un tout petit grincement.* Ne le regarde pas. Il est ému.
`
textes7.aubin+=`
= Les petites annonces
? Tu annonces quoi, aujourd\u2019hui ?
« Perdu : une chaussette. Trouvé : l\u2019amour. » C\u2019est le même client. Il a l\u2019air de trouver que c\u2019est équilibré.
> Annonce quelque chose de gai ! #gai + | « IL FAIT BEAU, ET PERSONNE NE L\u2019A FAIT EXPRÈS ! » \u2026 Oh, j\u2019aime bien. Je la garde pour demain.
> C\u2019était laquelle, la chaussette ? | La gauche. Eudes a dit : « C\u2019est impossible. »
? Tu as d\u2019autres annonces ?
@gai « LA BRIOCHE EST TIÈDE ! LE CIEL AUSSI ! » On m\u2019a applaudi. Pour du BONHEUR. D\u2019habitude, on m\u2019applaudit pour des blessés.
« Cherche : quelqu\u2019un pour garder le silence. » Personne n\u2019a répondu. C\u2019est encourageant.
> Fais-en une par jour. #jour + | Une bonne nouvelle par jour ? \u2026 Et s\u2019il n\u2019y en a pas ? *Il cherche. Un pigeon se pose.* « UN PIGEON S\u2019EST POSÉ ! » Il y en a toujours. C\u2019est effrayant.
> Et les mauvaises ? | Je les dis en deuxième. Elles arrivent sur des gens déjà un peu tièdes.
? Et la bonne nouvelle du jour ?
@jour « UNE DAME A TENU LA PORTE À UN MONSIEUR QUI TENAIT LA PORTE. » Ils y sont encore. Je suis bouleversé.
« J\u2019AI MOINS MAL À LA GORGE. » Je l\u2019ai criée. Je n\u2019ai plus de voix.
> J\u2019en ai une : tu vas mieux. + | *Il ouvre la bouche. Rien ne sort. Il met la main sur son c\u0153ur, et il fait « ta-daaa », tout bas.*
! Chaque jour, il annonce une bonne nouvelle. Même un pigeon.
= Le trac
? Tu as le trac, avant de crier ?
Terrible ! Les mains froides, les genoux mous. C\u2019est pour ça que je lève le menton : si je regarde en bas, je vois mes genoux.
> Moi aussi, avant un duel. #trac + | TOI ?! \u2026 Pardon. Toi ? Mais tu avances tout droit ! Alors c\u2019est ça, avancer tout droit ? On a peur, et les pieds ne sont pas au courant ?
> Respire. | C\u2019est ce que je fais. Très fort. Ça finit par faire du bruit.
? Ça va mieux, ce trac ?
@trac Depuis que je sais que tu l\u2019as aussi, je te regarde avant de crier. Tu as peur, j\u2019ai peur, et hop : on commence. C\u2019est notre signal. Tu ne le savais pas ?
Non. Mais on s\u2019habitue l\u2019un à l\u2019autre. Il s\u2019assied à gauche.
> On a peur ensemble. + | « OYEZ\u2026 » *Il sourit.* C\u2019est la première fois que ma voix ne tremble pas. Zut. C\u2019était mon vibrato.
> C\u2019est bon signe. | Mon père disait : « Le jour où tu n\u2019as plus le trac, vends la trompe. »
! Avant chaque duel, vous avez peur tous les deux. C\u2019est votre signal.
= Un cadeau de héraut
? Tu peux annoncer quelque chose pour moi ?
Tout ! Une naissance, une revanche, une envie de tarte ?
> Une excuse. #excuse + | \u2026 Une excuse, ça ne se crie pas. *Il descend de son estrade.* Dis-moi à qui. Je t\u2019accompagne. Je tiendrai ton chapeau.
> Mon retour ! | « {titre} EST DE RETOUR ! » \u2026 Tu étais là. Mais c\u2019est toujours bon à entendre.
? L\u2019excuse, tu te souviens ?
@excuse Je tenais ton chapeau. Tu as parlé tout bas. Je n\u2019ai rien répété. Rien ! Ça fait des jours que je n\u2019ai RIEN répété ! Regarde comme je suis pâle !
Quelle excuse ? Il faut s\u2019excuser ? J\u2019ai crié trop fort ?
> Tu peux être fier. + | Fier en silence. C\u2019est une sensation très étrange. C\u2019est comme un feu d\u2019artifice dans une cave.
`
textes7.perrine+=`
= Les oiseaux du jeudi
? Il y a des mouettes sur ton toit.
Quarante ! C\u2019est jeudi ! Elles viennent de la mer pour mes miettes ! J\u2019ai donné un prénom à chacune, mais elles ne se mettent jamais dans le même ordre !
> Celle-là, c\u2019est qui ? #mouette + | Celle-là ? C\u2019est\u2026 Georgette. Ou Alphonse. *Elle crie : « GEORGETTE ! » Quarante têtes se tournent.* Voilà !
> Chasse-les. | Elles ont volé quatre mille huit cents brioches pour venir ! Tu as déjà fait ça pour quelqu\u2019un, toi ?
? Georgette va bien ?
@mouette Elle a pondu dans la girouette ! Elle tourne ! Elle a le tournis, et elle a l\u2019air de trouver ça merveilleux !
Je crois. Ou alors c\u2019est Alphonse qui va bien.
> Combien d\u2019\u0153ufs ? + | Trois ! Une demi-brioche d\u2019\u0153ufs ! Les petits naîtront en sachant où est le nord. Par intermittence.
! Georgette la mouette a pondu dans la girouette.
= Un soleil tordu
? Pourquoi des soleils, sur tes brioches ?
Parce que le premier jour, il pleuvait. Personne ne venait. J\u2019ai dessiné un soleil sur la dernière, et Bertrande a poussé la porte. Elle a dit : « Ah, il est là. »
> C\u2019est joli. #soleil + | Elle parlait du seau qu\u2019elle avait oublié. Mais ça, je ne l\u2019ai su qu\u2019après. J\u2019avais déjà pleuré.
> Il est tordu. | C\u2019est un soleil qui a lu dans son lit.
? Tu en dessines encore ?
@soleil Un par brioche. Aucun n\u2019est rond. Un monsieur m\u2019en a rendu une : « Il fait la tête. » Je l\u2019ai regardé. C\u2019était vrai. J\u2019avais mal dormi. On a échangé.
Tous les jours ! Même quand il fait beau, on ne sait jamais, ça pourrait se perdre !
> Dessine-m\u2019en un. #monsoleil + | *Elle tire la langue, elle s\u2019applique.* Il a un \u0153il fermé, un rayon de travers, et il a l\u2019air d\u2019avoir gagné quelque chose. C\u2019est toi !
> Fais une lune, la nuit. | OH ! \u2026 OH ! Une brioche de NUIT ! Pour Aubry ! *Elle a déjà les mains dans la farine.*
? Il me ressemble encore, mon soleil ?
@monsoleil Plus que jamais ! Il a doré ! Je l\u2019ai mis en vitrine, avec une étiquette : « Pas à vendre. Ami. »
Je t\u2019en ferai un ! Souris ! Non ! Moins ! Voilà !
> J\u2019en veux un autre. + | Un pour toi, un pour ta poche. En cas de coup de foudre.
! Il y a un soleil à ton image dans la vitrine.
= La peur du vide
? Tu parles toujours autant ?
Toujours ! Sauf une minute par jour. Le matin, quand j\u2019ouvre le volet. J\u2019ai peur qu\u2019il n\u2019y ait personne.
> Il y a toujours quelqu\u2019un. #volet + | Je sais. \u2026 Mais je compte quand même. Un, deux\u2026 et hop, ton nez !
> C\u2019est du repos. | C\u2019est la minute la plus longue ! Elle fait au moins neuf brioches !
? Et la minute du volet ?
@volet Ce matin, il y avait Eudes. Il dormait contre la porte. J\u2019ai ouvert, il est tombé dedans. J\u2019ai dit : « Bonjour ! » Il a dit : « Deux. » C\u2019était notre plus belle ouverture.
Je chante, pour la remplir. Le volet grince la basse.
> Je serai là, demain. + | À l\u2019ouverture ? POUR DE VRAI ? \u2026 Alors je n\u2019aurai qu\u2019une demi-brioche de peur. Je la garderai. Il en faut un peu. Ça fait lever.
! Elle a peur, chaque matin, qu\u2019il n\u2019y ait personne derrière le volet.
`
textes7.colas+=`
= Le chapeau
? Qu\u2019est-il arrivé à ton chapeau ?
Une chèvre. De ce côté-là, un âne. C\u2019est un chapeau qui a beaucoup donné.
> Il est superbe. #chapeau + | Il m\u2019a protégé du soleil, de la grêle et d\u2019un mariage. Je lui dois tout.
> Achètes-en un neuf. | Un neuf ne saurait pas où sont mes oreilles.
? D\u2019un mariage ?
@chapeau J\u2019avais vingt-cinq ans. Elle m\u2019a dit : « C\u2019est le chapeau ou moi. » J\u2019ai réfléchi un peu trop longtemps.
Je n\u2019en parle pas. Le chapeau est sensible.
> Tu regrettes ? #regret + | Elle a épousé un homme tête nue. Il a eu une insolation. \u2026 Oui. Un peu. Les soirs où il pleut des grenouilles.
> Tu as bien fait. | Le chapeau aussi me le dit. Mais il est de parti pris.
? Tu l\u2019as revue ?
@regret Au marché. Elle m\u2019a acheté des fèves. Elle a dit : « Tu l\u2019as toujours. » J\u2019ai dit : « Oui. » Elle a remis le bord droit, là, d\u2019un doigt. Il n\u2019était pas tombé depuis. Et voilà : il retombe. Exprès, je crois.
Qui donc ? La chèvre ? Souvent. Elle me nargue.
> Offre-lui des fèves. + | Demain, j\u2019en mettrai une poignée de trop. À cause du vent.
! On lui a dit : « C\u2019est le chapeau ou moi. » Il a trop réfléchi.
= Le vert
? C\u2019est quoi, ton légume préféré ?
Le poireau. Il a la tête dans les nuages, les pieds dans la terre et des barbes partout. C\u2019est un philosophe.
> Et le pire ? #pire + | Le concombre. Il n\u2019a rien à dire et il le dit longtemps.
> La carotte ? | Trop facile. Elle plaît aux chevaux.
? Tu te méfies toujours du concombre ?
@pire Il m\u2019a surpris. Hier, un vieux m\u2019en a acheté un. Il l\u2019a mis sur ses yeux. Il a dit : « Enfin. » J\u2019ai regardé le concombre autrement. On s\u2019est réconciliés.
De tous les concombres. Un par un.
> Tout le monde a sa chance. + | Même la betterave ? \u2026 Non. Ne poussons pas.
= Le silence des légumes
? Tu es bien, tout seul au marché ?
On n\u2019est jamais seul avec quarante choux. Ils ont tous la même tête, mais pas la même façon de la faire.
> Ils sont fiers de toi. #fiers + | \u2026 Mon père ne me l\u2019a jamais dit. Les choux non plus. Mais les choux, eux, ils restent.
> Parle à tes clients. | J\u2019essaie. Je dis : « Il est beau, hein ? » Ils croient que je parle du légume.
? Et ton père ?
@fiers Il tenait cet étal. Le même. Il disait : « Fais comme tu veux », et ça voulait dire : « Fais comme moi. » J\u2019ai repeint l\u2019étal. En vert. La nuit. J\u2019ai attendu qu\u2019il crie. Il a dit : « Tiens. C\u2019est plus gai. »
Il était maraîcher. Il pesait à deux pouces.
> C\u2019était un compliment. + | C\u2019est ce que je me suis dit. Vingt ans après. J\u2019ai de la mémoire, mais elle pousse lentement.
! Son père n\u2019a dit qu\u2019une chose gentille : « Tiens. C\u2019est plus gai. »
? [n2] Tu lui parles encore ?
À l\u2019automne. Quand je retourne la terre. Je lui dis les prix. Il doit être scandalisé.
> Il doit être content. + | \u2026 Le poireau est à deux sous, papa. *Il remet la terre bien à plat, du dos de la main, comme on borde quelqu\u2019un.*
`
textes7.jehanne+=`
= Le four
? Il a l\u2019air vieux, ton four.
Il a soixante ans, il fume et il n\u2019en fait qu\u2019à sa tête. On dirait un grand-père. D\u2019ailleurs, je l\u2019appelle Pépé.
> Bonjour, Pépé. #pepe + | *Le four fait « fouf ».* Il t\u2019aime bien. Avec Garin, il fait « pfff ».
> Il est dangereux ? | Seulement quand on lui dit qu\u2019il est vieux. Oups.
? Comment va Pépé ?
@pepe Il a cuit douze assiettes sans en fendre une. Je me méfie. Il prépare quelque chose.
Il tousse. J\u2019ai ramoné. Il a craché une cuillère. Ce n\u2019était pas la mienne.
> Il s\u2019adoucit. #doux9 + | À son âge, on devient sentimental. Hier, il a gardé un bol au chaud toute la nuit. Pour rien. Pour moi.
> Remplace-le. | *Elle se met devant lui, les bras écartés.* Il t\u2019a ENTENDU.
? Un jour, il faudra le changer.
@doux9 Je sais. J\u2019ai déjà gardé une brique. La première, celle du fond. Je la mettrai dans le prochain. Comme ça, il saura où sont les choses.
Peut-être. Mais pas un jour où il fait froid.
> C\u2019est une belle idée. + | C\u2019est ce qu\u2019on fait avec les gens aussi. On garde une brique.
! Une brique de Pépé ira dans le prochain four.
= Les mains
? Tu as les mains abîmées.
Elles ne sont pas abîmées. Elles sont écrites.
> Que disent-elles ? #mains + | Là : une anse trop chaude. Là : un hiver. Et là, cette petite ligne droite\u2026 Milo, le jour où il a appris à marcher. Il s\u2019est rattrapé à moi. Il avait des ongles.
> Mets de la crème. | J\u2019en mets. Le soir. La terre la boit.
? Et tes mains, aujourd\u2019hui ?
@mains Une nouvelle ligne. Toute fine. J\u2019ai retenu un vase qui tombait. Je l\u2019ai retenu, {nom}. Moi qui les casse.
Elles tournent encore quand je dors. Garin dit que je fais des bols dans la couverture.
> Pourquoi celui-là ? #retenu + | Parce qu\u2019il tombait tout seul. Quand c\u2019est moi qui casse, c\u2019est un avis. Quand ça tombe, c\u2019est une injustice.
> Tu progresses. | Attention. C\u2019est la petite s\u0153ur de « pas mal », cette phrase.
? Tu l\u2019as gardé, le vase rattrapé ?
@retenu Il a une trace de doigts dans l\u2019émail. Les miens. Ça ne partira plus. On dirait qu\u2019il se tient à quelqu\u2019un.
Je les garde rarement. Je les regarde partir.
> Il se tient à toi. + | \u2026 Ne dis pas des choses pareilles quand j\u2019ai de la terre plein les mains. Je ne peux pas m\u2019essuyer les yeux.
! Elle a rattrapé un vase. Il garde la trace de ses doigts.
= La vente
? Tu vends facilement ?
Je préfère les gens qui hésitent. Celui qui hésite a vu quelque chose. Celui qui achète tout de suite avait besoin d\u2019un pot.
> J\u2019hésite. #hesite + | *Ses yeux brillent.* Continue. Prends ton temps. Tourne-le. Voilà. Tu ne l\u2019auras peut-être jamais, mais vous vous êtes rencontrés.
> J\u2019ai besoin d\u2019un pot. | Étagère du bas. Deux sous. Sans rancune.
? J\u2019hésite encore.
@hesite Ça fait trois jours. Il a tourné son anse vers la porte. Je ne l\u2019ai pas touché.
Tant mieux. C\u2019est bon pour les deux.
> Je le prends. + | Alors attends. *Elle lui parle à l\u2019oreille. Enfin, à l\u2019anse.* Voilà. Il sait qu\u2019il peut revenir. Les pots reviennent toujours, tôt ou tard. En général, avec de la confiture.
`
textes7.goulven+=`
= Le bateau
? Il est à toi, ce bateau ?
La barque. « Bateau », c\u2019est pour les gens qui ont un chapeau.
> Elle a un nom ? #nom9 + | Gratté. Il y en avait un. \u2026 Il en reste le « R ».
> Elle prend l\u2019eau. | Un peu. Ça l\u2019empêche de se croire arrivée.
? Il est toujours là, le « R » ?
@nom9 J\u2019ai voulu le gratter aussi. J\u2019avais le couteau. J\u2019ai repeint autour.
Y a pas de « R ». C\u2019est une rayure.
> Remets les autres lettres. #lettres + | \u2026 Y en a cinq. J\u2019ai la peinture. Bleue. Je l\u2019ai depuis neuf ans, dans le coffre. Elle a pas séché. Je la remue.
> C\u2019est mieux ainsi. | Une lettre, ça suffit pour quelqu\u2019un qui sait lire.
? Et les cinq lettres ?
@lettres J\u2019en ai mis deux. « R », « O ». Le petit est passé. Il a rien dit. Il a pris le pinceau. Il a fait le « Z ». Il tremblait. Il brode mieux qu\u2019il peint.
Demain. Il fait trop humide. \u2026 Il fait toujours trop humide, au bord de la mer.
> Il reste « ENN ». + | Hmpf. Elle a fini hier. De nuit. Elle a cru que je dormais. Elle a mis un point sur le « N ». Y a pas de point sur le « N ». Je l\u2019ai laissé.
! Sur la barque, il y a de nouveau un nom entier. Avec un point de trop.
= La tempête
? Tu as déjà eu peur, en mer ?
Une fois. Le vent était tombé. Tout. Plus un bruit. J\u2019ai cru que j\u2019étais mort. Puis elle a dit : « T\u2019as les mains froides. » Alors non.
> Vous étiez deux. #deux9 + | On était toujours deux. C\u2019est après, que j\u2019ai eu peur. À terre. Avec du vent, pourtant.
> Le calme, c\u2019est bien. | Le calme, c\u2019est quand t\u2019as quelqu\u2019un à côté pour l\u2019entendre aussi.
? Il y a du vent, aujourd\u2019hui.
@deux9 Il vient du sud. C\u2019est celui qui ramène. Le nord emporte. L\u2019est fait mal aux dents. L\u2019ouest dit n\u2019importe quoi.
Ouais. Il cherche quelque chose. Il a pas dit quoi.
> Il ramène quoi ? + | Des bouts de corde. Des bouts de voix. Et des gens qui posent des questions. *Il te fait une place sur le banc.*
? Tu m\u2019apprends un n\u0153ud ?
Celui-là. Une boucle. Le bout passe derrière. Il revient. On serre. C\u2019est un n\u0153ud qui tient sous la charge et qui se défait d\u2019un doigt.
> Je recommence. #noeud + | Encore. \u2026 Voilà. Celui-là, tu le garderas. Les mains oublient pas. C\u2019est même leur défaut.
> Trop compliqué. | C\u2019est ce que dit la corde aussi, au début.
? J\u2019ai refait ton n\u0153ud.
@noeud Montre. \u2026 Hmpf. *Il tire. Ça tient. Il défait, d\u2019un doigt.* C\u2019est propre. C\u2019est elle qui me l\u2019a appris. Dis-le-lui, si tu la croises. Dis que c\u2019est de moi. Non. Dis que c\u2019est d\u2019elle.
Fais voir. \u2026 C\u2019est un chignon, ça.
> Je le lui dirai. + | Hmpf. \u2026 Attends. Dis aussi que j\u2019ai pas froid.
! Le n\u0153ud de Goulven, c\u2019est Rozenn qui le lui a appris.
`
textes7.rozenn+=`
= Rire
? Qu\u2019est-ce qui te fait rire ?
Un homard qui a pincé un huissier. En mai. Je n\u2019ai besoin de rien d\u2019autre dans la vie !
> Raconte ! #homard + | Il voulait compter mes caisses ! Il s\u2019est penché ! Le homard a dit NON ! Avec les deux pinces ! L\u2019huissier a signé tout ce que je voulais ! D\u2019une main !
> Le pauvre. | Le homard ? Il va très bien ! Il est à la retraite ! Je lui donne des moules !
? Et le homard ?
@homard Il a un nom, maintenant : Maître Pince. Quand un client marchande trop, je pose la main sur la caisse et je dis : « Voulez-vous parler à Maître Pince ? »
Quel homard ? AH ! Attends, assieds-toi, c\u2019est la meilleure !
> Je veux le rencontrer. + | *Tu te penches. Maître Pince te regarde. Il lève une pince. Très lentement. On dirait un salut.* \u2026 Il ne fait ça à PERSONNE.
! Maître Pince, le homard, a pris sa retraite.
= Tresser
? Tu fais tes cordes toi-même ?
Trois brins. Un qui tire, un qui retient, un qui fait la paix. Mets-en deux, ça se bat. Mets-en quatre, ça papote.
> Qui fait la paix, chez toi ? #brins + | Yann. Depuis qu\u2019il sait marcher. On l\u2019a mis au milieu. On ne lui a pas demandé.
> Apprends-moi. | Donne tes doigts ! Pas ceux-là ! \u2026 Tu as combien de pouces ?!
? Et le troisième brin ?
@brins Je lui ai demandé pardon. À Yann. Dimanche. Je lui ai dit : « On t\u2019a mis au milieu. » Il a dit : « C\u2019est là qu\u2019il fait le plus chaud. » J\u2019ai pleuré dans un turbot.
Il porte des caisses. Il se porte bien. Il porte tout, celui-là.
> C\u2019est un beau brin. + | C\u2019est le plus beau ! Et maintenant, il a le droit de tirer un peu dans son sens ! *Elle crie vers le quai :* TIRE DANS TON SENS, MON GRAND ! \u2026 Il a lâché une caisse. Il a compris.
! Yann était le brin du milieu. Elle lui a demandé pardon.
= La marée
? Tu te lèves avec la marée ?
Avant elle ! Je lui dis : « Debout, feignante ! » Et elle monte ! Elle me craint !
> Elle redescend, aussi. #descend + | Toujours. C\u2019est ce qu\u2019elle fait de mieux. Elle s\u2019en va, elle revient, et elle ne s\u2019excuse jamais. Je devrais lui en vouloir. Je l\u2019admire.
> Tu commandes la mer ! | Et les soles ! Et le facteur !
? La mer est revenue, ce matin ?
@descend À l\u2019heure. Avec une chaussure, un bouchon rouge et une bouteille. Dans la bouteille, il y avait un mot : « Envoyez du vin. » J\u2019ai répondu. J\u2019ai envoyé du vin.
Elle revient toujours ! C\u2019est ma cliente la plus fidèle !
> Un bouchon rouge ? + | *Elle le tourne entre ses doigts.* Il flotte comme les siens. \u2026 Je l\u2019ai mis à sécher. Sur SA fenêtre. Pas la mienne. C\u2019est la mer qui l\u2019a rendu. Moi, je n\u2019y suis pour rien.
! Elle a posé un bouchon rouge sur la fenêtre de Goulven. « C\u2019est la mer. »
`
for(const [id,L] of Object.entries({
 odile:['Tiens-moi ça. \u2026 Merci. Tu peux respirer.','Trois épingles dans la bouche, je parle quand même. Admire.','Ton ourlet va bien ? Bien. On ne prend jamais de nouvelles des ourlets.','J\u2019ai recousu un nuage, ce matin. Enfin, une chemise. Très blanche.','Approche. Le jour est bon, de ce côté-ci.','Je t\u2019ai entendu venir : ta doublure chante.'],
 garin:['Hm. Toi.','Ça chauffe. Le fer. Et le reste.','Regarde. Rouge cerise. C\u2019est le bon rouge.','Hm. J\u2019allais justement ne rien dire.','Tu as un clou desserré. Là. \u2026 Voilà.','Le silence est bon, aujourd\u2019hui.'],
 isaure:['Entre dans la lumière. Que je voie ce front.','Clémence a ronflé. On s\u2019est tous bien amusés.','Je polis, je pense, je repolis.','Doucement. Celui-ci vient de comprendre qu\u2019il est rond.','Tu as l\u2019air d\u2019avoir une tête qui pense. C\u2019est mauvais pour les rivets.','Bonjour à toi, et bonjour à ton heaume.'],
 aubin:['OYEZ ! \u2026 Rien. C\u2019était pour voir.','MÉTÉO : du ciel. Beaucoup de ciel.','J\u2019ai trois annonces et une seule gorge. Choisis !','Tu arrives au milieu d\u2019un « y ». Attends. \u2026 « EZ ! » Voilà.','J\u2019ai rêvé en majuscules.','Une question ? Une clameur ? Un sirop ?'],
 basile:['Marche plume. Voilà. Bonjour.','Le bleu a dit un mot. Je crois que c\u2019était « graine ».','Attention à la tête. Pas la tienne. La mienne.','On t\u2019a sifflé. C\u2019est le jaune. Il fait ça à tout le monde. Mais avec toi, il insiste.','J\u2019ai trouvé un \u0153uf dans ma poche. Je n\u2019ose plus m\u2019asseoir.','Ils se taisent. Donc ils t\u2019aiment bien.'],
 perrine:['Oh, te voilà ! Je parlais justement à quelqu\u2019un ! De toi ! Bonjour !','Ferme les yeux, ouvre la bouche ! \u2026 Non ? Tu as raison, c\u2019est du sel !','Ça sent bon, hein ? C\u2019est peut-être moi !','Quatorze brioches et un sourire ! C\u2019est l\u2019inventaire !','Je suis à deux doigts de te dire quelque chose !','Tu tombes bien, j\u2019étais sur le point de me parler toute seule !'],
 colas:['Regarde-moi ce chou. On dirait un duc.','Fais-moi penser à ne pas penser à la betterave.','J\u2019ai une carotte à trois jambes. Elle court mal.','Goûte. \u2026 Non, ça, c\u2019est mon doigt.','La terre a bien dormi. Moi, par intervalles.','C\u2019est frais, c\u2019est vert, et c\u2019est presque honnête.'],
 jehanne:['Ne touche pas. \u2026 Si, touche. Mais demande pardon.','Tu as de la chance : aujourd\u2019hui, je ne casse que l\u2019après-midi.','Celui-là s\u2019appelle « Mardi ». Ne me demande pas pourquoi.','La terre est de bonne humeur. Ça ne durera pas.','Dis quelque chose de vrai. N\u2019importe quoi.','J\u2019ai de l\u2019émail sur le nez ? Laisse. Il est à la mode.'],
 garde1:['Halte. \u2026 C\u2019est toi. Repos.','Huit cent douze pas ce matin. Un de trop. J\u2019enquête.','Tout est en ordre. C\u2019est suspect.','Bonjour. Réglementaire, mais sincère.','Tu as deux minutes d\u2019avance sur hier.','Rien à signaler. À part toi. Je te signale.'],
 garde2:['Oh. Tu m\u2019as fait\u2026 *Il bâille.* \u2026peur.','Mot de passe ? \u2026 Moi, c\u2019est « brioche ». Si tu me le demandes.','Je surveille ce banc. De très près.','Tout est calme. J\u2019y mets du mien.','Tu as vu passer quelqu\u2019un ? Moi non plus.','Bonjour. Enfin, je crois. Il est quelle moitié du jour ?'],
 goulven:['Hmpf.','Te revoilà. Le poisson, lui, non.','Vent d\u2019est. Dents.','Assis. Debout. Fais comme tu veux. Mais fais-le bas.','J\u2019ai rien pris. C\u2019est une bonne journée.','Regarde. \u2026 Voilà. C\u2019était ça.'],
 rozenn:['FRAIS ! \u2026 Ah, c\u2019est toi ! Frais quand même !','Regarde-moi cette dorade ! Elle a un port de reine !','Tu sens le propre ! C\u2019est louche !','Passe derrière, je t\u2019essuie une chaise ! Enfin, un tonneau !','J\u2019ai vendu une raie à un poète ! Il va l\u2019enterrer !','Parle fort, j\u2019ai la mer dans une oreille !'],
 aldric:['Quelle belle journée beige ! *Le ciel est d\u2019un bleu éclatant.*','Touche-moi cette serge. \u2026 Tu l\u2019entends ?','J\u2019ai assorti toute la vitrine. Les gens rient de bonheur.','Tu portes très bien cette couleur. Laquelle est-ce ?'],
 milo:['QUI VA LÀ ? \u2026 Oh, c\u2019est toi. Continue.','J\u2019ai une nouvelle cicatrice ! Elle est au feutre !','Un dragon est passé. Il avait des plumes. C\u2019était une poule.','Tu veux voir ma garde ? Regarde ! \u2026 T\u2019as vu ?'],
 aubry:['Hein ? \u2026 Oui. \u2026 Non. Bonjour.','Le levain a mieux dormi que moi.','Je ne dormais pas. Je levais.','C\u2019est aujourd\u2019hui, aujourd\u2019hui ?'],
 thibaud:['Une seconde, j\u2019écoute la croûte.','Le comté a pris l\u2019accent.','Celui-ci est timide. Il faut le couper sans le regarder.','Entre, entre ! Qu\u2019est-ce que ça sent ?'],
 martin:['Oh. Tu es\u2026 là. Bien.','Je parlais à\u2026 au mur. Il écoute bien.','Orage a éternué. C\u2019était mignon. Voilà. C\u2019est tout ce que j\u2019ai.','Tu as\u2026 de bons lacets.'],
 mahaut:['Atch\u2026 non. \u2026 Fausse alerte.','Les tulipes ont décidé de pencher à gauche. Je respecte.','Tu sens le savon. C\u2019est reposant.','Choisis une couleur. N\u2019importe laquelle. \u2026 Oui, je le savais.'],
 florimond:['Dis un mot. N\u2019importe lequel. \u2026 « Bonjour » ? Difficile, « bonjour ».','J\u2019ai une mélodie sans jambes. Elle rampe. Elle est très attachante.','Ne bouge plus ! \u2026 Non, c\u2019est parti.','Aujourd\u2019hui, je rime en « ou ». C\u2019est doux. C\u2019est fou. C\u2019est tout.'],
 ysee:['Attention, il y a un\u2026 Ah. C\u2019était moi.','J\u2019ai mal rangé le mardi.','Lève la tête. Voilà. Maintenant, bonjour.','Tu avances à une vitesse très régulière. Félicitations.'],
 tibere:['« Une silhouette approcha. » Continue, continue.','J\u2019ai un trou entre jeudi et vendredi. Tu y étais ?','Ma plume accroche. Elle doit penser à quelqu\u2019un.','Parle lentement. J\u2019écris petit.'],
 nine:['Tu sais quoi ? \u2026 Moi non plus. C\u2019est affreux.','J\u2019ai lavé la nappe du héraut. Il y avait écrit « OYEZ » en sauce.','Approche ! Plus près ! \u2026 Non, rien, je regardais ton col.','On m\u2019a dit que tu venais. C\u2019est toi qui me l\u2019as dit, avec tes bottes.'],
 bertrande:['Eau fraîche. Ciel sec. Bien.','Pousse-toi un peu. \u2026 Merci.','La fontaine chante faux, ce matin. Un caillou.','Les gens courent. L\u2019eau, non. Elle arrive avant.'],
 anselme:['Assieds-toi, assieds-toi. Pas sur Gustave.','De mon temps, les pavés étaient plus ronds.','J\u2019en étais où ? Ah oui. Le début.','Tu entends mes genoux ? Il va faire beau.'],
 clarisse:['Bonjour. Une fois.','Tes lacets sont conformes.','J\u2019ai sifflé un nuage. Il a reculé.','Je note ta présence. Au crayon. C\u2019est amical.'],
 lison:['Chut ! Je suis invisible. \u2026 Tu me vois ? Zut.','J\u2019ai une dent qui bouge ! Écoute !','Moustique a dit « miaou ». Il le pensait vraiment.','On joue à celui qui parle en premier ? \u2026 J\u2019ai perdu.'],
 guilhem:['Une affaire ! Non, pas toi, là, derrière ! \u2026 Il n\u2019y a personne ? Alors toi !','Mon sac grince. Il a envie de parler.','J\u2019ai un sifflet qui ne siffle pas. Très discret. Très cher.','Tu cherches quelque chose ? Moi aussi !'],
 pernelle:['C\u2019est droit, là ? Penche la tête. Et là ?','J\u2019ai coupé juste ! \u2026 C\u2019était la mauvaise planche.','Sens-moi cette sciure. C\u2019est du pin. Il rit toujours un peu.','Tu veux un tabouret ? Il a trois pieds. Il en voulait quatre.'],
 safiya:['Le vent sent le port. Quelqu\u2019un arrive.','Poivre ou patience ? J\u2019ai les deux.','Tu marches comme quelqu\u2019un qui a une histoire.','Bonjour. Respire d\u2019abord. Parle ensuite.'],
 yann:['Oh. Bonjour. C\u2019est\u2026 oui.','Pardon, je suis dans ton soleil.','La caisse, là, elle a l\u2019air triste. Non ?','Il y a une mouette qui me suit. Je crois qu\u2019elle s\u2019est trompée.'],
 maelle:['Quel calme. C\u2019est répugnant.','Cap sur toi ! Bonjour !','Tu entends la mer ? Moi, tout le temps. C\u2019est peut-être l\u2019oreille.','J\u2019ai regardé l\u2019horizon. Il y avait une maison devant.'],
 brune:['Bonjour. Menton.','Bien. Pas trop.','Tu respires trop haut. Tout le monde respire trop haut.','J\u2019ai compté tes pas. Il y en avait un joli.'],
 ondine:['Entre, entre ! Tu es\u2026 vin chaud ! Non ! Sirop d\u2019orge !','Le banc du fond t\u2019attendait. Il me l\u2019a dit en craquant.','Tibère a renversé l\u2019encre dans la soupe. Elle est très littéraire.','Pose tes soucis au portemanteau. Le troisième crochet.'],
 groslouis:['*Il lève un doigt. Il finit son rang.* \u2026 Bonjour.','Il fait un temps à mitaines.','Compte avec moi. Onze. Douze. \u2026 Merci.','*Il te regarde de haut en bas.* Quarante-deux mailles.'],
 sibylle:['Respire. \u2026 Encore. \u2026 Bien. Bonjour.','J\u2019ai rangé les poisons par ordre de politesse.','Tu as bonne mine. C\u2019est suspect, mais bonne.','Théophraste a bâillé. C\u2019est de la poussière. Mais avec élégance.']}))if(textes7[id])textes7[id]+=L.map(s=>'\n* '+s).join('')+'\n'
//@@ glisse.js
'use strict'
const glisse={zones:'.rail9,.liste9,.texte9,.defile9,#sheetBody,#sheetTabs,.kinds,#nidStock',cran:()=>{},voir:()=>{},montrer:()=>{},rail:()=>({aller(){}})}
{
 const G=glisse,dom=typeof document.createElement==='function'&&!!document.body
 G.vise=(x,v,n)=>clamp(abs(v)>.6?Math.round(x+Math.sign(v)*max(.5,min(3,abs(v)*.22))):Math.round(x),0,max(0,n-1))
 G.reste=(o,j=5)=>{const X=o.scrollWidth-o.clientWidth,Y=o.scrollHeight-o.clientHeight;return (Y>j?(o.scrollTop>j?'h':'')+(o.scrollTop<Y-j?'b':''):'')+(X>j?(o.scrollLeft>j?'g':'')+(o.scrollLeft<X-j?'d':''):'')}
 if(dom){
  const calme=()=>typeof gentle!=='undefined'&&!!gentle,defile=(o,axe)=>axe==='x'?o.scrollWidth-o.clientWidth>3:o.scrollHeight-o.clientHeight>3
  const marquer=o=>{
   const s=G.reste(o);if(o.dataset.reste!==s)o.dataset.reste=s
   if(o.matches('.rail9,.texte9,#sheetTabs,.kinds,#nidStock,.rouleau13'))return
   const bas=s.includes('b');let c=o.chevron9;if(!bas&&!c)return;if(!c||c.parentNode!==o.parentNode){c?.remove();c=o.chevron9=make('i','chevron9');c.setAttribute('aria-hidden','true');o.after(c)}
   c.classList.toggle('la',bas);if(bas){const y=o.offsetTop+o.clientHeight,x=o.offsetLeft+o.clientWidth/2;if(c.y9!==y||c.x9!==x){c.y9=y;c.x9=x;c.style.top=y+'px';c.style.left=x+'px'}}
  }
  G.voir=()=>{for(const o of document.querySelectorAll(G.zones))if(o.offsetParent)marquer(o)}
  document.addEventListener('scroll',e=>{const o=e.target;if(o.matches?.(G.zones))marquer(o)},{capture:true,passive:true})
  setInterval(()=>{if($('#menu').open||!$('#boutique').hidden||!$('#nidBar').hidden)G.voir()},300);window.addEventListener?.('resize',()=>G.voir())
  G.montrer=(liste,o,doux=true)=>{if(!o||!liste.offsetParent)return;const r=liste.getBoundingClientRect(),q=o.getBoundingClientRect(),dy=q.top<r.top+8?q.top-r.top-60:q.bottom>r.bottom-8?q.bottom-r.bottom+60:0,dx=q.left<r.left+8?q.left-r.left-40:q.right>r.right-8?q.right-r.right+40:0;if(dx||dy)liste.scrollBy({left:defile(liste,'x')?dx:0,top:defile(liste,'y')?dy:0,behavior:doux&&!calme()?'smooth':'instant'})}
  G.rail=(o,dit)=>{
   let but=-1,fin=0;const cartes=()=>[...o.children],place=c=>c.offsetLeft+c.offsetWidth/2-o.clientWidth/2,lire=()=>{const L=cartes(),x=o.scrollLeft;let k=0,d=1e9;L.forEach((c,i)=>{const e=abs(place(c)-x);if(e<d){d=e;k=i}});return {k,d}}
   const juge=()=>{const {k,d}=lire();if(but>=0){if(k===but&&d<3||performance.now()>fin)but=-1;else return}dit(k)}
   o.addEventListener('scroll',juge,{passive:true})
   const aller=(i,doux=true)=>{const L=cartes();i=clamp(i,0,L.length-1);but=doux?i:-1;fin=performance.now()+900;o.scrollTo({left:place(L[i]),behavior:doux&&!calme()?'smooth':'instant'});dit(i)}
   o.addEventListener('click',e=>{const i=cartes().indexOf(e.target.closest?.('.rail9>*'));if(i>=0&&i!==lire().k)aller(i)})
   let repos=0;o.addEventListener('wheel',e=>{if(abs(e.deltaY)<=abs(e.deltaX)||e.target.closest('.texte9[data-reste*=b],.texte9[data-reste*=h]'))return;const n=performance.now();if(n<repos||abs(e.deltaY)<4)return;repos=n+260;aller(lire().k+Math.sign(e.deltaY))},{passive:true})
   return {aller,lire,place:()=>cartes().map(place)}
  }
  let cran9=null
  G.cran=(o,fn)=>{o.classList.add('pousse9');o.addEventListener('pointerdown',e=>{if(e.button>0)return;cran9={id:e.pointerId,x:e.clientX,fn}})}
  document.addEventListener('pointermove',e=>{const q=cran9;if(!q||q.id!==e.pointerId)return;const d=e.clientX-q.x;if(abs(d)>=44){q.x=e.clientX;q.fn(Math.sign(d))}},{passive:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(cran9?.id===e.pointerId)cran9=null},{passive:true})
  let q=null,suite=0
  const zone=(o,axe)=>{for(;o&&o!==document;o=o.parentNode)if(o.matches?.(G.zones)&&defile(o,axe))return o;return null}
  document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||!e.target.closest?.(G.zones)||e.target.closest('input,select,.pousse9'))return;cancelAnimationFrame(suite);q={id:e.pointerId,de:e.target,x:e.clientX,y:e.clientY,o:null,v:0,t:e.timeStamp}},{capture:true,passive:true})
  document.addEventListener('pointermove',e=>{
   if(!q||q.id!==e.pointerId)return;const dx=e.clientX-q.x,dy=e.clientY-q.y
   if(!q.o){if(hypot(dx,dy)<7)return;q.axe=abs(dx)>abs(dy)?'x':'y';q.o=zone(q.de,q.axe);if(!q.o){q=null;return}q.o.classList.add('tire9')}
   const d=q.axe==='x'?dx:dy,dt=max(1,e.timeStamp-q.t);q.o[q.axe==='x'?'scrollLeft':'scrollTop']-=d;q.v=mix(q.v,-d/dt,.45);q.x=e.clientX;q.y=e.clientY;q.t=e.timeStamp
  },{passive:true})
  const lacher=e=>{
   if(!q||q.id!==e.pointerId)return;const {o,axe,t}=q;let v=e.timeStamp-t>90?0:q.v;q=null;if(!o)return
   const avale=e=>{e.preventDefault();e.stopImmediatePropagation()};document.addEventListener('click',avale,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',avale,true),60)
   if(o.matches('.rail9')){const c=[...o.children],pas=c[1]?c[1].offsetLeft-c[0].offsetLeft:1,x=(o.scrollLeft-(c[0].offsetLeft+c[0].offsetWidth/2-o.clientWidth/2))/pas,i=G.vise(x,v*1000/pas,c.length);o.scrollTo({left:c[i].offsetLeft+c[i].offsetWidth/2-o.clientWidth/2,behavior:'smooth'});setTimeout(()=>o.classList.remove('tire9'),420);return}
   let avant=performance.now();const court=now=>{const d=min(40,now-avant);avant=now;v*=Math.exp(-d/260);o[axe==='x'?'scrollLeft':'scrollTop']+=v*d;if(abs(v)>.03)suite=requestAnimationFrame(court);else if(axe==='x'&&typeof onglets13==='object'&&onglets13.caler?.(o))setTimeout(()=>o.classList.remove('tire9'),420);else o.classList.remove('tire9')};suite=requestAnimationFrame(court)
  }
  document.addEventListener('pointerup',lacher,true);document.addEventListener('pointercancel',lacher,true)
  {const ouvre=openSheet,peint=renderSheet;openSheet=(...x)=>{const o=$('#sheetBody');ouvre(...x);if(o)o.scrollTop=0;G.voir()}
   renderSheet=(...x)=>{const T9=$('#sheetTabs'),g=T9?.scrollLeft||0;peint(...x);{const vus=new Set();for(const b of $('#sheetBody').querySelectorAll('.places button'))if(vus.has(b.textContent))b.remove();else vus.add(b.textContent)}if(T9?.children.length)T9.scrollLeft=g;G.voir()}}
  document.addEventListener('click',e=>{
   const c=e.target.closest?.('.chart');if(!c||sheet?.tab!=='carte')return;const r=c.getBoundingClientRect(),{x,z}=carteVille.ou((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height),L=[...shops,...doors.filter(o=>!o.inside&&o.x>-900)].map(o=>({o,d:hypot(o.x-x,o.z-z)})).sort((p,q)=>p.d-q.d)[0]
   if(L&&L.d*r.width/carteVille.L<34){sonMenu?.('choix');guideTo({name:L.o.name,x:L.o.x,z:L.o.z})}
  })
  document.addEventListener('keydown',e=>{if(!$('#menu').open||!accueil.touches||['SELECT','INPUT'].includes(e.target?.tagName))return;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();accueil.touches(d)}})
 }
}
//@@ carte-ville.js
'use strict'
const carteVille={L:140,H:104.444,ouest:68,nord:107.222,image:'carte-ville.webp?v=85'}
{
 const C=carteVille,{L,H}=C,{hypot,max,min,abs,PI}=Math
 C.en=(x,z)=>[C.ouest-x,C.nord-z];C.ou=(u,v)=>({x:C.ouest-u*L,z:C.nord-v*H})
 C.cap=h=>180-(h-gateAngle)*180/PI
 const signes={
  fil:{t:'M-2.7 4.3a1.6 1.6 0 1 1 .01 0ZM2.7 4.3a1.6 1.6 0 1 1 .01 0ZM-1.7 1.6L2.5-4.4M1.7 1.6L-2.5-4.4'},
  enclume:{d:'M-4.6-2.8H4.4V-1.6C2.6-1.4 1.4-.6 1.4 .8L2.9 3.8H-2.9L-1.4 .8C-1.5-.6-3.4-1-4.6-2.8Z'},
  heaume:{d:'M-3.5 4V-.4C-3.5-3-1.9-4.4 0-4.4S3.5-3 3.5-.4V4H.7V.6H2.4V-.8H-2.4V.6H-.7V4Z'},
  plume:{d:'M-4.2 4.2C-3.4-.6-.4-3.8 4.2-4.4C3.9-.6 1.4 2-2.1 2.5L-3.3 4.4Z'},
  patte:{d:'M0 .1C1.8 .1 2.9 1.8 2.6 3.1 2.3 4.3 1 3.8 0 3.8S-2.3 4.3-2.6 3.1C-2.9 1.8-1.8 .1 0 .1ZM-3.6-1.5a1.1 1.4 0 1 0 .01 0ZM3.6-1.5a1.1 1.4 0 1 0 .01 0ZM-1.4-4.3a1.1 1.5 0 1 0 .01 0ZM1.4-4.3a1.1 1.5 0 1 0 .01 0Z'},
  rouleau:{t:'M-3-3.6H2.2V3.6H-2.4A1.4 1.4 0 0 1-2.4 .8H-3ZM2.2-3.6a1.4 1.4 0 0 1 1.4 1.4H2.2M-1.4-1.6H.8M-1.4 .2H.8'},
  chope:{d:'M-3.6-2.4C-3.6-4.2-1.8-4.4-1.2-3.6-.6-4.6 1.4-4.4 1.8-3.4V-1.5H3.1A1.3 1.3 0 0 1 4.4-.2V1.8A1.3 1.3 0 0 1 3.1 3.1H1.8V4H-3.6ZM1.8-.3V1.9H3.1V-.3Z'},
  pain:{d:'M-4.4 .8C-4.4-3.4 4.4-3.4 4.4 .8V2.8H-4.4ZM-2.3-1.4L-1.3 .8H-.5L-1.5-1.6ZM.2-1.7L1.2 .8H2L1-1.7Z'},
  feuille:{d:'M-4.2 4.2L-2.8 2.4C-4.4-1.6-1-4.4 4.2-4.2 4.4 .8 1.2 4-2 3.1L-3.3 4.6ZM-1.9 1.8L2.4-2.6L1.9-3L-2.3 1.4Z'},
  maison:{d:'M-4.6 .2L0-4.2L4.6 .2H3.3V4H.9V1.2H-.9V4H-3.3V.2Z'},
  poisson:{d:'M-4.6 0C-2.8-3 1-3 2.6-.6L4.6-2.6V2.6L2.6 .6C1 3-2.8 3-4.6 0ZM-2.7-.9a.6 .6 0 1 0 .01 0Z'},
  epees:{t:'M-3.8-4L2.6 2.8M3.8-4L-2.6 2.8M1 3.8L3.9 1M-1 3.8L-3.9 1M3 3L4.2 4.2M-3 3L-4.2 4.2'},
  cible:{t:'M0-4a4 4 0 1 0 .01 0ZM0-1.7a1.7 1.7 0 1 0 .01 0Z'},
  fer:{d:'M-2.9 4C-5.2-.8-2.9-4.3 0-4.3S5.2-.8 2.9 4L1.1 3.5C2.8-.2 2-2.3 0-2.3S-2.8-.2-1.1 3.5Z'},
  quille:{d:'M-1-4.3H1L.9-1.6C2.3-.4 2.4 1.8 1.6 4.1H-1.6C-2.4 1.8-2.3-.4-.9-1.6Z'},
  fanion:{d:'M-3.2-4.5H-2.1V-3.9L4.2-1.7L-2.1 .7V4.5H-3.2Z'},
  couronne:{d:'M-4.3 3.4L-4.7-2.6L-2.1-.2L0-4L2.1-.2L4.7-2.6L4.3 3.4Z'},
  lettre:{t:'M-4.2-2.9H4.2V2.9H-4.2ZM-4.2-2.9L0 .7L4.2-2.9'},
  carotte:{d:'M-3.9 4.4C-3.6 .4-1.4-2 1.2-2.2 2.6-1.8 2.8-.2 2.2 1 .8 3.2-1.6 4.4-3.9 4.4ZM1.6-2.6C.6-3.8 1.2-4.6 2-4.8 2.2-4 2.4-3.6 2.4-3.4 3-4 3.8-4.2 4.6-3.8 4.2-3 3.8-2.8 3.4-2.6 4-2.4 4.4-1.8 4.4-1 3.4-.8 2.8-1.2 2.6-1.8Z'},
  sac:{d:'M-2-2.2C-4.6 .4-4.4 4.2-2.7 4.4H2.7C4.4 4.2 4.6 .4 2-2.2ZM-2.3-2.9H2.3L1.7-4.5L.6-3.7L0-4.8L-.6-3.7L-1.7-4.5Z'},
  monts:{d:'M-4.8 3.4L-1.5-3.2L.5 .4L2-1.6L4.8 3.4Z'},
  voile:{d:'M-.4-4.4V1.4H-4ZM.5-3.4C2.9-2.2 3.7-.4 3.8 1.4H.5ZM-4.4 2.2H4.4L3 4.2H-3Z'}}
 const lieux={tailleur:'fil',forge:'enclume',heaumier:'heaume',registre:'plume',menagerie:'patte',contrats:'rouleau',taverne:'chope',boulangerie:'pain',apothicaire:'feuille',logis:'maison',peche:'poisson',tournoi:'epees',galalice:'epees',tiralarc:'cible',quintaine:'fer',quilles12:'quille',foire12:'fanion',honneur:'couronne',boite12:'lettre',terres:'monts','magasin-voilerie':'voile','magasin-saline':'sac',potager12:'carotte',course12:'fer'}
 const toits=new Set(['tailleur','forge','heaumier','registre','menagerie','taverne','boulangerie','apothicaire','logis'])
 C.signe=o=>o.id?.startsWith('bien-')?'maison':lieux[o.id]||null
 C.ranger=lieux9=>{const P=lieux9.map(o=>{let {x,z}=o;if(toits.has(o.id)){const n=hypot(x,z-67)||1;x+=x/n*5.2;z+=(z-67)/n*5.2}const [X,Y]=C.en(x,z),s=C.signe(o);return {o,s,X,Y,x0:X,y0:Y,r:s?2.75:1.05}})
  const mer9=C.en(0,67);for(let k=0;k<90;k++){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const p=P[i],q=P[j];let dx=q.X-p.X,dy=q.Y-p.Y,d=hypot(dx,dy);const m=p.r+q.r+.35;if(d>=m)continue;if(d<.01){dx=.01+(i-j)*.01;dy=.02;d=hypot(dx,dy)}const e=(m-d)*.5,a=p.s&&!q.s?.25:!p.s&&q.s?.75:.5;p.X-=dx/d*e*2*a;p.Y-=dy/d*e*2*a;q.X+=dx/d*e*2*(1-a);q.Y+=dy/d*e*2*(1-a)}
   for(const p of P){const d=hypot(p.X-mer9[0],p.Y-mer9[1]),m=p.r+3.4;if(d<m&&d>.01){p.X+=(p.X-mer9[0])/d*(m-d);p.Y+=(p.Y-mer9[1])/d*(m-d)}if(k<70){p.X+=(p.x0-p.X)*.05;p.Y+=(p.y0-p.Y)*.05}p.X=max(p.r+1.5,min(L-p.r-1.5,p.X));p.Y=max(p.r+1.5,min(H-p.r-1.5,p.Y))}}
  return P}
 const encre='#3a2216',creme='#f8ebc9'
 C.medaille=(o,s=C.signe(o),r=s?2.75:1.05)=>{const g=svg('g',{class:'lieu29'});if(!s){g.append(svg('circle',{r,fill:creme,stroke:encre,'stroke-width':.42}));return g}
  const S=signes[s],vend=shops.some(q=>q.id===o.id),moi=o.id==='logis'||!!o.id?.startsWith('bien-')&&typeof biens==='object'&&!!biens.aToi?.(o.id.slice(5)),c=moi?creme:vend?'#4a1a10':'#5a2418'
  g.append(svg('circle',{r,fill:moi?'#23509c':vend?'#f2bd45':creme,stroke:encre,'stroke-width':.5}),svg('circle',{r:r-.5,fill:'none',stroke:moi?'#ffd98a':vend?'#fff0bd':'#c79a5a','stroke-width':.22}),svg('path',S.d?{d:S.d,fill:c,stroke:'none','fill-rule':'evenodd',transform:'scale(.36)'}:{d:S.t,fill:'none',stroke:c,'stroke-width':1.15,'stroke-linecap':'round','stroke-linejoin':'round',transform:'scale(.36)'}));return g}
 C.jeton=o=>{const e=svg('svg',{viewBox:'-3.1 -3.1 6.2 6.2',class:'jeton29','aria-hidden':'true'});e.append(C.medaille(o,C.signe(o),C.signe(o)?2.75:1.4));return e}
 chart=()=>{
  const s=svg('svg',{viewBox:`0 0 ${L} ${H}`,class:'chart',role:'img','aria-label':'Plan de Heaumebourg'}),mettre=(...a)=>s.append(...a),fond=svg('image',{x:0,y:0,width:L,height:H,href:C.image,preserveAspectRatio:'none'})
  mettre(svg('rect',{width:L,height:H,fill:'#ead2a6'}),fond)
  const texte=(x,z,q,t9=3.6,o={})=>{const [X,Y]=C.en(x,z);return svg('text',{x:X,y:Y,'font-size':t9,'text-anchor':'middle',fill:encre,stroke:creme,'stroke-width':t9*.26,'stroke-linejoin':'round','paint-order':'stroke',...o},q)}
  {const [X,Y]=C.en(-52,20),g=svg('g',{transform:`translate(${X} ${Y})`,opacity:.86});for(const [r,a,c] of [[6.2,45,'#a9835a'],[8.4,0,'#7d2018']])for(let k=0;k<4;k++)g.append(svg('path',{d:`M0 0L${r*.17} ${-r*.17}L0 ${-r}Z`,fill:c,transform:`rotate(${a+k*90})`}),svg('path',{d:`M0 0L${-r*.17} ${-r*.17}L0 ${-r}Z`,fill:creme,stroke:c,'stroke-width':.22,transform:`rotate(${a+k*90})`}));g.append(svg('circle',{r:4.3,fill:'none',stroke:encre,'stroke-width':.3}));mettre(g,texte(-52,30,'N',3.2),texte(-49.5,37.2,'Heaumebourg',5.8,{fill:'#7d2018'}))}
  const chemin=svg('g');mettre(chemin)
  mettre(texte(0,62.1,'La Grande Place',3.5),texte(0,89.6,'Hôtel de ville',3),texte(0,13.2,'L\u2019Arène',4.6),texte(-43.4,64.6,'Les Lices',4.4),texte(45.5,64.8,'Le Port',4.8),texte(56,22,'La mer',4.4,{fill:'#1d4a52',opacity:.8}),texte(-60.4,83.6,'Le moulin',2.9),texte(57.6,88.2,'Le phare',2.9))
  const pins=[...shops.map(o=>({...o,c:'#d9a441'})),...doors.filter(o=>!o.inside&&o.x>-900).map(o=>({...o,c:'#c9402f'}))],P=C.ranger(pins.map(o=>{const b=o.id?.startsWith('bien-')&&typeof biens==='object'&&biens.liste?.[o.id.slice(5)];return b?.F?{...o,x:b.F.X,z:b.F.Z}:o}))
  for(const p of P)if(hypot(p.X-p.x0,p.Y-p.y0)>p.r*.9)mettre(svg('path',{d:`M${p.x0.toFixed(2)} ${p.y0.toFixed(2)}L${p.X.toFixed(2)} ${p.Y.toFixed(2)}`,stroke:encre,'stroke-width':.4,opacity:.7}))
  for(const p of P.sort((a,b)=>a.r-b.r)){const g=C.medaille(p.o,p.s,p.r);g.setAttribute('transform',`translate(${p.X.toFixed(2)} ${p.Y.toFixed(2)})`);mettre(g)}
  for(const k of Object.keys(duty.open)){const o=whereIs(k);if(!o)continue;const [X,Y]=C.en(o.x,o.z);mettre(svg('path',{d:`M${X} ${Y}l-2.6-5.4a2.9 2.9 0 1 1 5.2 0Z`,fill:'#2f8f6a',stroke:'#fff','stroke-width':.55}),svg('circle',{cx:X,cy:Y-6.7,r:1.05,fill:'#fff'}))}
  {const q=roomNow?.back||here,[X,Y]=C.en(q.x,max(q.z,9)),g=svg('g',{transform:`translate(${X} ${Y}) rotate(${C.cap(a.h)})`,class:'moi29'});g.append(svg('circle',{r:4.1,fill:'#1742bc33',stroke:'#fff','stroke-width':.35}),svg('path',{d:'M0-3.9L2.8 3.1L0 1.6L-2.8 3.1Z',fill:'#1742bc',stroke:'#fff','stroke-width':.7,'stroke-linejoin':'round'}));mettre(g)}
  return {s,pins,chemin}
 }
 listeners.push((name,e)=>{if(name==='town'&&e.open&&!C.lue&&typeof Image==='function')later(()=>{if(C.lue)return;C.lue=true;const i=new Image();i.src=C.image},6000)})
}
//@@ accueil.js
'use strict'
const accueil={vue:'jeu',titre:true,ouvert:false,rayons:[],vues:{},medailles:[],avis:[]}
{
 const A=accueil,box=$('#menu'),dom=typeof document.createElement==='function'&&!!box?.append&&!!document.body
 const rivaux={lecon:['Leçon','Dame Brune t\u2019apprend dix gestes'],passif:['Entraînement','Un rival immobile, ta vie revient'],ecuyer:['Écuyer','Il débute et se relève une seule fois'],chevalier:['Chevalier','Il rend coup pour coup'],duel:['Champion','Il lit tes habitudes'],...(niveaux.maitre?{maitre:['Maître d\u2019armes','Il feinte, enchaîne et te punit'],legende:['Légende','Il ne te laisse rien passer']}:{})}
 const arenes={all:'Quatre terrasses',x:'Rampes latérales',z:'Belvédères',marche:'Cour du marché',pont:'La Passerelle'},temps={0:'Sans limite',120:'2 minutes',180:'3 minutes'}
 const pose=(k,v)=>{const o=$(k);if(o){o.value=v;o.dispatchEvent(new Event('change'))}if(k==='#rival'&&niveaux[v]){niveau=v;keep.set('niveau',v)}},lire=k=>$(k)?.value
 const el2=(tag,cls,...kids)=>{const e=make(tag,cls);e.append(...kids.filter(k=>k!==null&&k!==undefined));return e},bouton=(cls,fn,...kids)=>{const b=el2('button',cls,...kids);b.type='button';b.onclick=fn;return b}
 const bruit=k=>{if(typeof sonMenu==='function')sonMenu(k);else foley(900,600,.04,.07)}
 const vers=vue=>{bruit(vue==='jeu'?'retour':'ouvre');A.vue=vue;A.pose9=true;peindre()}
 const enHistoire=()=>typeof recit==='object'&&recit.on,partir=fn=>{if(enHistoire())recit.sortir();bruit('destination');oldPause=false;box.close();veil(()=>{if(!roam.active)roam.enter();else{closeSheet();hush();if(roomNow)leaveRoom(true)}fn()})},entrer=k=>{const v=veil;veil=f=>f();enterRoom(k);veil=v}
 const surPlace=(x,z,h=PI)=>{const w=toWorld(x,z);dismount(a,true);a.x=w.x;a.z=w.z;a.h=gateAngle+h;here={x,z};a.floor=here.z>19.4?ground(x,z):level(w.x,w.z);for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();yaw=a.h;setOutside(z>25)}
 Object.assign(A,{partir,entrer,surPlace})
 const lieux={
  histoire:()=>{if(enHistoire()&&!ended){bruit('retour');oldPause=false;box.close();return}bruit('destination');oldPause=false;box.close();veil(()=>recit.entrer())},
  ville:()=>{if(roam.active&&!roomNow&&!enHistoire()){bruit('retour');oldPause=false;box.close();return}partir(()=>surPlace(0,33.5))},
  maison:()=>{if(!enHistoire()&&typeof biens==='object'&&biens.rentrer(partir,surPlace))return;if(roomNow===rooms.logis&&!enHistoire()){bruit('retour');oldPause=false;box.close();return}partir(()=>{const d=doors.find(o=>o.id==='logis');surPlace(d.x,d.z,atan2(-d.x,-(d.z-67))+PI);entrer('logis')})},
  chevalier:()=>partir(()=>{const d=doors.find(o=>o.id==='logis');surPlace(d.x,d.z);entrer('logis');allerMiroir()}),
  tournoi:()=>partir(()=>{const enCours=typeof gala==='object'&&['lice','appel'].includes(gala.phase);if(enCours)surPlace(.6,12.4);else{surPlace(.2,72.6);if(typeof gala==='object'&&gala.phase==='repos')galaCall()}})}
 for(const k in lieux){const f=lieux[k];lieux[k]=()=>{const T9=typeof fresque19==='object'?fresque19:{};T9.but=k;try{return f()}finally{T9.but=''}}}
 const etatTournoi=()=>typeof gala!=='object'?'':gala.phase==='annonce'?(gala.enrolled?'Ta place est prise · ':'Inscriptions ouvertes · ')+galaClockText(gala.left):gala.phase==='appel'?'C\u2019est ton tour !':gala.phase==='lice'?'Les duels ont commencé':gala.phase==='sacre'?'Champion : '+gala.champion.name:'Fais sonner l\u2019annonce'
 const noms9={ecuyer:'Écuyer',chevalier:'Chevalier',duel:'Champion',maitre:'Maître d\u2019armes',legende:'Légende'},echelle9=Object.keys(niveaux).sort((x,y)=>niveaux[x]-niveaux[y])
 const fleche=(k,titre,note,fn)=>{const b=bouton('fleche '+k,()=>{A.pose9=true;fn()},el2('i','sang9'),note?el2('small','note9',note):null);b.setAttribute('aria-label',titre+(note?' : '+note:''));return b}
 const pointes=n=>{const e=make('i','');for(let i=0;i<echelle9.length;i++)e.append(make('b',i<=n?'plein':''));return e}
 const rivalAnnonce=()=>{const q=foeLook?.passant&&(panoplies.garde||A.neuf)?foeLook.passant:null;return q?[q.nom,q.mot||'']:['Un nouveau rival','Il t\u2019attend au milieu de la lice.']}
 function jeu(){
  const debut=!learned&&purse.duels<=2&&!keep.get('sansLecon',false),combat=()=>$('#play').click(),frappe=()=>{const e=A.corps.querySelector('.combattre');if(!e||e.classList.contains('tranche'))return combat();e.classList.add('tranche');bruit('combattre');setTimeout(combat,230)},q=lire('#rival'),i=max(0,echelle9.indexOf(q)),cran=n=>()=>{const j=max(0,echelle9.indexOf(lire('#rival'))),k=clamp(j+n,0,echelle9.length-1);if(k===j)return;pose('#rival',echelle9[k]);A.pose9=true;peindre();bruit('choix')}
  const moins=bouton('moins',cran(-1),'\u2039'),plus=bouton('plus',cran(1),'\u203a'),nom=noms9[echelle9[i]]||echelle9[i],[qui,mot9]=rivalAnnonce();moins.setAttribute('aria-label','Rival plus facile');plus.setAttribute('aria-label','Rival plus fort');moins.disabled=!i;plus.disabled=i===echelle9.length-1
  const dit9=A.avis.map(f=>f()).find(Boolean),cote=el2('span','',make('strong','',q==='passif'?'Entraînement':nom),pointes(i)),avis=dit9?el2('div','avis9 neuf',make('small','',dit9.petit),make('strong','',dit9.grand),make('p','',dit9.texte||''),bouton('gold',()=>{bruit('destination');dit9.fn()},dit9.bouton)):el2('div','avis9'+(debut?' neuf':''),make('small','',debut?'Première fois ?':'Ton rival'),make('strong','',debut?'Prends la leçon':qui),make('p','',debut?'Dame Brune t\u2019apprend dix gestes en deux minutes.':mot9),debut?bouton('gold',()=>{bruit('destination');pose('#rival','lecon');combat()},'La leçon'):null);glisse.cran(cote,n=>cran(n)())
  const F9=dit9?dit9.ferme:debut?()=>keep.set('sansLecon',true):null
  if(F9){const f=bouton('ferme9',()=>{F9();A.pose9=true;bruit('retour');peindre()},'');f.setAttribute('aria-label','Fermer cette proposition');avis.append(f)}
  return el2('div','carrefour',el2('div','mat9'),el2('div','titre9'),el2('div','fleches',fleche('combattre','Combattre','',frappe),el2('div','cran9',moins,cote,plus),typeof recit==='object'?fleche('histoire','Histoire',recit.etiquette(),lieux.histoire):null,fleche('modes','Modes de combat','',()=>vers('modes')),fleche('ville','La ville','',lieux.ville),fleche('tournoi','Grand Tournoi',etatTournoi(),lieux.tournoi)),avis)
 }
 const COURT31={chevalier:'Chevalier',maison:'Maison',amis:'Un ami',livre:'Livre',tableaux:'Tableaux',aide:'Aide'}
 const medaille=(k,titre,fn)=>{const mot=make('span','',titre);if(COURT31[k]&&mot.dataset)mot.dataset.court=COURT31[k];return bouton('medaille '+k,fn,make('i',''),mot)}
 const raccourcis=()=>[...(typeof visage==='object'?[medaille('chevalier','Ton chevalier',lieux.chevalier)]:[]),medaille('maison','Ta maison',lieux.maison),...A.medailles.map(([k,n])=>medaille(k,n,()=>vers(k))),medaille('reglages','Réglages',()=>vers('duel')),medaille('aide','Comment jouer',()=>vers('aide'))]
 const seuls9=[
  {cle:'lecon',nom:'La leçon',phrase:'Dame Brune t\u2019apprend dix gestes.',regles:'Deux minutes, à ton rythme. Rien à perdre, rien à gagner que l\u2019adresse.',image:'mode-lecon.webp',niveaux:[],lance:()=>{pose('#rival','lecon');$('#play').click()}},
  {cle:'passif',nom:'Entraînement',phrase:'Un rival immobile, et ta vie revient.',regles:'Pour essayer tes armes et tes coups, aussi longtemps que tu veux.',image:'mode-entrainement.webp',niveaux:[],lance:()=>{pose('#rival','passif');$('#play').click()}}]
 const listeModes=()=>[...(typeof modes9==='object'?modes9:[{cle:'duel',nom:'Duel',phrase:'Un contre un, jusqu\u2019au dernier souffle.',regles:'',image:'mode-duel.webp',niveaux:echelle9,camps:[1,1],lance:()=>$('#play').click()}]),...seuls9]
 const ecus9=camps=>{const e=make('div','camps9'),seul=camps.length>2,teintes=['#2f70d2','#cb2c20','#2f8f4e','#d99a1e'];e.innerHTML=camps.map((n,c)=>'<span>'+('<svg viewBox="0 0 20 24"><path d="M2 2h16v9q0 8-8 11-8-3-8-11z" fill="'+teintes[c]+'"/></svg>').repeat(n)+'</span>').join(seul?'':'<b>contre</b>');return e}
 const fixe9={legendes:()=>'Toujours redoutables',defi:()=>typeof defiDuJour==='function'?'Force du jour : '+(noms9[defiDuJour().force]||''):'Force du jour',lecon:()=>'À ton rythme',passif:()=>'Sans danger'}
 function pageModes(){
  const L=listeModes();let ici=max(0,L.findIndex(m=>m.cle===A.mode))
  const carte=m=>{const image=make('div','image9');image.style.backgroundImage=`url(${m.image})`;const e=el2('article','fiche9',image,el2('div','texte9',make('h3','',m.nom),make('p','phrase9',m.phrase||''),m.camps?ecus9(m.camps):null,make('p','regles9',m.regles||''),make('p','etat9',m.etat||''),m.prime?el2('p','prime9',make('i',''),make('span','',m.prime)):null));e.setAttribute('aria-label',m.nom);return e}
  const liste=el2('div','liste9',...L.map((m,i)=>{const vue=make('i','');vue.style.backgroundImage=`url(${m.image})`;return bouton('mode9',()=>{bruit('choix');rail.aller(i)},vue,el2('span','',make('strong','',m.nom),make('em','',m.etat||'')))}))
  const R9=el2('div','rail9',...L.map(carte)),points=el2('div','points9',...L.map(()=>make('i','')));points.setAttribute('aria-hidden','true')
  const lancer=()=>{const m=L[ici];bruit('combattre');if(m.lance)m.lance();else lancerMode(m.cle,{niveau})}
  const force=make('strong',''),epees=make('div','epees9'),plaque=el2('span','',force,epees),moins=bouton('moins',()=>cran(-1),'\u2039'),plus=bouton('plus',()=>cran(1),'\u203a'),avant=bouton('moins pas9',()=>rail.aller(ici-1,true),'\u2039'),apres=bouton('plus pas9',()=>rail.aller(ici+1,true),'\u203a')
  moins.setAttribute('aria-label','Rivaux plus faciles');plus.setAttribute('aria-label','Rivaux plus forts');avant.setAttribute('aria-label','Mode précédent');apres.setAttribute('aria-label','Mode suivant')
  const rang=N=>N.length?(N.includes(niveau)?N.indexOf(niveau):N.length-1):-1,cran=n=>{const N=L[ici].niveaux||[],i=rang(N),j=clamp(i+n,0,N.length-1);if(N.length<2||j===i)return;pose('#rival',N[j]);bruit('choix');accorder()}
  const accorder=()=>{const m=L[ici],N=m.niveaux||[],i=rang(N);A.mode=m.cle;if(i>=0&&N[i]!==niveau)pose('#rival',N[i])
   force.textContent=i>=0?noms9[N[i]]||N[i]:fixe9[m.cle]?.()||'';epees.replaceChildren(...(i>=0?[pointes(echelle9.indexOf(N[i]))]:[]));force.parentNode.parentNode.classList.toggle('fixe9',N.length<2);moins.disabled=i<=0;plus.disabled=i<0||i>=N.length-1;avant.disabled=!ici;apres.disabled=ici===L.length-1
   for(const [k,b] of [...liste.children].entries()){coche(b,k===ici);b.querySelector('em').textContent=L[k].etat||''}for(const [k,c] of [...R9.children].entries()){c.classList.toggle('ici',k===ici);c.querySelector('.etat9').textContent=L[k].etat||''}for(const [k,o] of [...points.children].entries())o.className=k===ici?'ici':''}
  const cranB=el2('div','cran9',moins,plaque,plus),rail=glisse.rail(R9,i=>{if(i===ici)return;ici=i;bruit('survol');accorder();glisse.montrer(liste,liste.children[i])});glisse.cran(plaque,cran)
  A.poser=()=>{accorder();rail.aller(ici,false);glisse.montrer(liste,liste.children[ici],false)};A.touches=d=>rail.aller(ici+d,true)
  return el2('div','modes9',liste,R9,el2('div','bas9',cranB,el2('div','suite9m',avant,points,apres),bouton('gold large',lancer,'Au combat')))
 }
 const rayon=(titre,cls,...kids)=>el2('section',cls,make('h3','',titre),el2('div','choix',...kids)),coche=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));return b}
 function duel(){
  const riv=lire('#rival'),ar=lire('#layout'),du=lire('#duration'),li=lire('#rules')==='libre',choisir=(k,v)=>()=>{pose(k,v);peindre();bruit('choix')}
  const v=el2('div','reglage',
   rayon('Rival','qui',...Object.entries(rivaux).map(([k,[n,d]])=>coche(bouton('carte',choisir('#rival',k),make('strong','',n),make('small','',d)),k===riv))),
   rayon('Arène','ou',...Object.entries(arenes).map(([k,n])=>{const b=coche(bouton('vue',choisir('#layout',k),make('strong','',n)),k===ar);b.style.backgroundImage=`url(menu-arene-${k}.webp)`;return b})),
   el2('div','duo',rayon('Durée','',...Object.entries(temps).map(([k,n])=>coche(bouton('puce',choisir('#duration',k),n),k===du))),
   rayon('Tenues','',coche(bouton('puce',choisir('#rules','classique'),'En armure'),!li),coche(bouton('puce',choisir('#rules','libre'),'Au choix'),li))),confort())
  if(li)v.append(A.libre)
  v.append(rayon('Broderie de cape','capes',...[...armorial12.liste().map(k=>[k,blasons[k]]),...Object.entries(blasons)].map(([k,B])=>{const eu=book.won.includes(k)||armorial12.sien(k)>=0,toile=make('span','toile'),brode=armorial12.image(B.art,128);if(brode){const c=make('canvas','brode12a');c.width=c.height=128;c.getContext('2d').drawImage(brode,0,0);toile.append(c)}else toile.innerHTML='<svg viewBox="-1 -1 12 12" style="fill:#'+B.color.toString(16).padStart(6,'0')+'">'+B.art.flatMap((l,y)=>[...l].map((c,x)=>c==='#'?`<rect x="${x}" y="${y}" width="1.03" height="1.03"/>`:'')).join('')+'</svg>'
   const c=bouton('cape',()=>{if(eu)choisir('#emblem',k)();else bruit('refus'),mot('Dans un même duel : '+Object.values(B.deeds).join(', ').toLowerCase()+'.')},toile,make('strong','',B.name),eu?null:make('small','',Object.values(B.deeds).join(' · ')));if(!eu)c.classList.add('close');return coche(c,book.worn===k)})))
  for(const f of A.rayons){const e=f({rayon,inter,geste,coche,bouton,el2,bruit,peindre,mot});if(e)v.append(e)}
  return v
 }
 const inter=(titre,note,on,fn)=>{const b=coche(bouton('inter',()=>{fn();peindre();bruit('reglage')},el2('span','',make('strong','',titre),make('small','',note)),make('i','')),on);return b}
 const geste=(titre,note,fn)=>bouton('inter geste10',fn,el2('span','',make('strong','',titre),make('small','',note)),make('i',''))
 const tailles={.88:'Petits',1:'Normaux',1.14:'Grands'},taille=k=>{keep.set('taille',+k);document.documentElement?.style.setProperty('--taille',k)}
 const confort=()=>rayon('Confort','confort',
  inter('Sang et blessures',$('#gore')?.checked!==false?'Le sang et les membres perdus se voient':'Ni sang ni coupure, des pansements',$('#gore')?.checked!==false,()=>{const o=$('#gore');o.checked=!o.checked;o.dispatchEvent(new Event('change'))}),
  inter('Son et musique','',!muted,()=>$('#audio').onclick?.()),
  inter('Vue verrouillée','La caméra garde le rival en face',!!fight.locked,()=>setMire(!fight.locked,true)),
  inter('Garde dirigée','À l\u2019essai : bloque du côté d\u2019où vient le coup',escrime.option,()=>escrime.regler(!escrime.option)),
  el2('div','duo9',make('strong','','Boutons'),...Object.entries(tailles).sort((x,y)=>x[0]-y[0]).map(([k,n])=>coche(bouton('puce',()=>{taille(k);peindre();bruit('reglage')},n),+k===+keep.get('taille',1)))),
  typeof textes29==='object'&&textes29.de>1.04?el2('div','duo9',make('strong','','Textes'),...[['dessines','À leur taille'],['grands','Agrandis']].map(([k,n])=>coche(bouton('puce',()=>{textes29.choisir(k);peindre();bruit('reglage')},n),k===(textes29.par?'dessines':'grands')))):null)
 taille(keep.get('taille',1))
 const proprete=()=>document.body?.classList?.toggle('propre',$('#gore')?.checked===false);listeners.push(name=>{if(name==='gore'||name==='ready')proprete()});proprete()
 function peindre(){
  if(!dom||!A.ouvert)return
  const V=A.corps;vieux.append(A.libre);const haut=A.dite===A.vue?V.querySelector('.defile9')?.scrollTop||0:0;A.dite=A.vue;V.className='corps '+A.vue
  const outils={rayon,inter,geste,coche,bouton,el2,bruit,peindre,mot,vers},P9=A.vues[A.vue];A.poser=A.touches=null;V.replaceChildren(P9?el2('div','defile9',P9.corps(outils)):A.vue==='duel'?el2('div','defile9',duel()):A.vue==='modes'?pageModes():A.vue==='aide'?el2('div','defile9',el2('div','regles',...A.pages.map(([t,p])=>el2('article','',make('h3','',t),make('p','',p))))):jeu())
  box.classList.toggle('carrefour9',A.vue==='jeu');box.classList.toggle('pose9',!!A.pose9);A.nom.textContent=P9?P9.titre:A.vue==='duel'?'Réglages':A.vue==='modes'?'Modes de combat':A.vue==='aide'?'Comment jouer':'Les Heaumes';A.retour.hidden=A.vue==='jeu';setText('#purseMenu',String(purse.coins));A.reprise.hidden=A.neuf||A.vue!=='jeu'
  A.pied.className='pied '+A.vue;A.pied.replaceChildren(...(P9?P9.pied?.(outils)||[]:A.vue==='jeu'?raccourcis():A.vue==='duel'?[bouton('gold large',()=>{bruit('combattre');$('#play').click()},'Au combat')]:[]))
  A.poser?.();if(haut)V.querySelector('.defile9').scrollTop=haut;glisse.voir()
 }
 const vieux=dom?el2('div','anciens'):null;let silence=0
 const mot=s=>{A.mot.textContent=s;clearTimeout(silence);silence=setTimeout(()=>A.mot.textContent='',4200)}
 A.redire=()=>{if(A.ouvert)peindre()}
 if(dom){
  A.pages=[...box.querySelectorAll('details p')].map(p=>[p.dataset?.t||'',p.textContent]);A.libre=$('#custom');vieux.hidden=true;vieux.append(...box.childNodes);box.className='accueil'
  A.nom=make('h2','','Les Heaumes');A.retour=bouton('retour',()=>vers('jeu'),'\u2039');A.retour.setAttribute('aria-label','Revenir');A.corps=make('div','corps');A.pied=make('div','pied');A.mot=make('p','mot','');A.mot.setAttribute('role','status');const c=el2('span','coins',make('i',''),make('b','',''));c.lastChild.id='purseMenu'
  A.reprise=bouton('reprise',()=>{bruit('retour');box.close()},'Reprendre');box.append(el2('div','tete',A.retour,A.nom,A.mot,c,A.reprise),A.corps,A.pied,vieux)
  const avant=$('#kit').onclick;$('#kit').onclick=$('#newMode').onclick=e=>{A.neuf=false;A.ouvert=true;A.titre=false;A.vue='jeu';A.pose9=false;avant?.(e);if(!bot&&!A.vu)pose('#rival',purse.duels?niveau:'ecuyer');A.vu=true;peindre()}
  let fuite=-9999;const fermer=box.onclose;box.onclose=e=>{if(A.neuf&&performance.now()-fuite<400){box.showModal();return}if(typeof arrivee==='object')arrivee.finir();box.classList.remove('neuf10');A.ouvert=false;A.neuf=false;fermer?.(e)};box.addEventListener('cancel',e=>{if(A.vue!=='jeu'){e.preventDefault();vers('jeu')}else if(A.neuf){e.preventDefault();fuite=performance.now()}})
  listeners.push(name=>{if(name==='partie'&&A.ouvert)peindre()})
  const nomKit=$('#kit span');if(nomKit)nomKit.textContent='Menu';$('#kit').setAttribute('aria-label','Menu du jeu')
  setInterval(()=>{if(A.ouvert&&A.vue==='jeu'&&typeof gala==='object'&&gala.phase==='annonce'){const s=A.corps.querySelector('.fleche.tournoi .note9');if(s)s.textContent=etatTournoi()}},1000)
  A.accueillir=()=>{const film=typeof arrivee==='object'?arrivee:null;if(!A.titre||box.open||roam.active||wire||ended||paused||school){film?.finir();return}
   const dans=film?.frapper()||0;A.vole=performance.now()+dans+1050;box.style.setProperty('--choc10',dans+'ms');box.classList.toggle('arrive10',dans>0);box.classList.add('neuf10');$('#kit').onclick();A.neuf=true;peindre()}
  box.addEventListener('click',e=>{
   if(!e.detail||performance.now()>(A.vole||0))return;const o=[...box.querySelectorAll('.fleche,.medaille,.cran9 button,.avis9 button')].find(b=>{const p=b.offsetParent?.getBoundingClientRect(),x=e.clientX-p?.left-b.offsetLeft,y=e.clientY-p?.top-b.offsetTop;return x>=0&&y>=0&&x<=b.offsetWidth&&y<=b.offsetHeight})
   if(o&&o!==e.target.closest?.('button')){e.preventDefault();e.stopImmediatePropagation();o.click()}},true)
  const portes='.combattre,.histoire,.ville,.tournoi,.medaille.chevalier,.medaille.maison,.gold';let retenue=null
  box.addEventListener('pointerdown',e=>{if(typeof aisance==='object'&&e.target?.closest?.(portes))aisance.treve=performance.now()+1500},true)
  box.addEventListener('click',e=>{const b=e.target?.closest?.(portes);if(coulisses.pret||!b)return;e.preventDefault();e.stopImmediatePropagation();for(const o of box.querySelectorAll('.attend9'))o.classList.remove('attend9');b.classList.add('attend9');retenue=portes.split(',').find(q=>b.matches(q));if(typeof aisance==='object')aisance.presse=true;bruit('choix')},true)
  const preparer=()=>{if(coulisses.pret)return;if(paused)coulisses.avance(20);later(preparer,typeof aisance==='object'&&aisance.attend&&!aisance.presse?16:0)}
  depart.quand(()=>depart.montrer(A.accueillir,preparer))
  listeners.push(name=>{if(name!=='ready')return;const q=retenue;if(q&&typeof aisance==='object')aisance.treve=performance.now()+1500;retenue=null;if(typeof aisance==='object')aisance.presse=false
   later(()=>{const b=q&&box.open?box.querySelector(q):null;b?.classList.remove('attend9');if(b)b.click();else if(box.open&&paused&&!stage){draw();finir14()}},q?0:30)})
 }
}
//@@ billets.js
'use strict'
const billets={attente:null,depuis:-9,long:false,texte:'',tus:{},vus:{},patience:5,annonce:()=>false,sceau:()=>false,fermer(){},ceder(){},revoir(){},placer(){}}
{
 const B=billets,dom=typeof document.createElement==='function'&&!!document.body,sortie=()=>$('output'),long=d=>d>2
 B.dessous=(p,L,jeu=5)=>{let y=0;for(const q of [...L].sort((a,b)=>a.top-b.top))if(p.left<q.right&&p.right>q.left&&p.top+y<q.bottom+jeu&&p.bottom+y>q.top-jeu)y=q.bottom+jeu-p.top;return y}
 const parler=say,montre=(s,d)=>{B.texte=s;B.long=!!s&&long(d);B.depuis=t;const o=sortie();o?.classList?.toggle('long9',B.long);o?.classList?.remove('part9','fin26');if(s)B.aPlacer=true}
 say=(s,d=1.36)=>{
  d=min(d,B.patience)
  const lit=roam?.active&&B.long&&msg>0&&t-B.depuis<1.1&&s!==B.texte
  if(s&&(B.annonce()||B.sceau()||lit&&d>=1.6)){if(d>=1.6||!B.annonce())B.attente={s,d};if(lit)msg=min(msg,1.7);return}
  if(!s)B.attente=null
  B.dire(s,d)
 }
 B.dire=(s,d)=>{parler(s,d);montre(s,d)}
 B.suite=()=>{const q=B.attente;if(q&&msg<=0&&!B.annonce()&&!B.sceau()){B.attente=null;parler(q.s,q.d);montre(q.s,q.d)}}
 B.ceder=()=>{const o=sortie();if(B.long)B.attente??={s:B.texte,d:max(1.6,msg)};msg=0;B.long=false;if(o){o.value='';o.classList?.remove('long9','part9','fin26')}}
 {const affiche=updateHud;updateHud=()=>{affiche();if(B.long&&msg>0&&msg<.38&&!B.attente)sortie()?.classList?.add?.('fin26');if(msg>0&&B.annonce())B.ceder();else if(B.attente)B.suite()}}
 B.fermer=(sens=0)=>{
  if(!(msg>0))return false;const h=hints.find(h=>h[1]===B.texte);if(h)learn9(h[0]);msg=0;B.long=false;const o=sortie();if(!o)return true;if(!dom){o.value='';return true}
  o.style.setProperty('--va9',sens*70+'px');o.classList.add('part9');setTimeout(()=>{if(msg<=0){o.value='';o.classList.remove('part9','long9')}},150);return true
 }
 const cle={contract:o=>o.textContent,reading:o=>o.textContent,petit9:o=>o.classList.contains('fait9')?'fait':'duel'}
 B.taire=id=>{const o=$('#'+id);if(o)B.tus[id]=cle[id](o);B.revoir();B.placer()}
 B.revoir=()=>{for(const id in cle){const o=B.tus[id]!==undefined&&$('#'+id);if(!o||!o.classList)continue;const k=cle[id](o);if(k!==B.tus[id]&&!(id==='petit9'&&B.tus[id]==='fait')){delete B.tus[id];o.classList.remove('tu9')}else o.classList.add('tu9')}}
 listeners.push(name=>{if(name==='round'){delete B.tus.petit9;$('#petit9')?.classList?.remove?.('tu9');B.fait=0;B.vus={}}})
 const but26=enVille=>{const o=$('#objectif9');if(!o?.classList||o.hidden)return;const k=o.textContent;if(enVille||k!==B.but){B.but=enVille?'':k;B.lu=t;o.classList.remove('plie26')}else if(t-B.lu>B.patience+1.5)o.classList.add('plie26')}
 B.lasser=()=>{but26(!!roam?.active);if(roam?.active||paused||typeof stage==='object'&&stage){B.vus={};return}
  for(const id of ['contract','petit9','reading','coach']){const o=$('#'+id),plie=id==='coach'?'plie9':'tu9';if(!o||o.hidden||!o.textContent||!o.classList||o.classList.contains(plie)){delete B.vus[id];continue}
   const k=id==='coach'?o.textContent.split(' · ')[0]:cle[id](o),v=B.vus[id];if(!v||v.k!==k){B.vus[id]={k,t};continue}if(t-v.t>B.patience){delete B.vus[id];if(id==='coach')o.classList.add(plie);else B.taire(id)}}}
 if(dom){
  B.annonce=()=>!!$('#galaBanner')?.classList.contains('on')
  const ranger=(o,L)=>{const ya=parseFloat(o.style.marginTop)||0,p=o.getBoundingClientRect();if(!p.width||!p.height)return;const q={left:p.left,right:p.right,top:p.top-ya,bottom:p.bottom-ya},y=Math.round(B.dessous(q,L));if(y!==ya)o.style.marginTop=y?y+'px':'';L.push({...q,top:q.top+y,bottom:q.bottom+y})}
  let vus9='',quand9=0;const etat9=()=>{let s=innerWidth+'x'+innerHeight+document.body.className;for(const id of ['contract','petit9','reading','galaPill']){const o=$('#'+id);if(o&&!o.hidden&&!o.classList.contains('tu9'))s+='|'+id+o.className+o.textContent}return s+'|'+(sortie()?.value||'')}
  B.placer=(force=true)=>{B.aPlacer=false;const e=etat9(),q=performance.now();if(!force&&e===vus9&&q-quand9<2500)return;vus9=e;quand9=q
   const V=['contract','petit9','reading','galaPill'].map(id=>$('#'+id)).filter(o=>o&&!o.hidden&&!o.classList.contains('tu9')),o=sortie();if(o?.value)V.push(o);if(V.length<2){if(V[0]?.style.marginTop)V[0].style.marginTop='';return}const L=[];for(const o of V)ranger(o,L)}
  let n=0;{const affiche=updateHud;updateHud=()=>{if(B.aPlacer)B.placer();affiche();if((n+=page14.passees)<12)return;n=0;B.revoir();B.lasser();B.placer(false)
   const o=$('#petit9');if(o&&!o.hidden&&o.classList.contains('fait9')&&B.tus.petit9!=='fait'){B.fait+=.2;if(B.fait>3.4)B.taire('petit9')}}}
  const congedier=()=>{const o=$('#galaBanner');o.classList.remove('on');clearTimeout(galaBanner.off);galaBanner.off=setTimeout(()=>o.hidden=true,600)}
  let phase9='';const pastille=()=>{const o=$('#galaPill'),p=typeof gala==='object'?gala.phase:'';if(p!==phase9){phase9=p;o?.classList.remove('tu9')}};listeners.push(name=>{if(name==='draw')pastille()})
  const lecon=$('#coach');if(lecon&&typeof MutationObserver==='function')new MutationObserver(()=>{const k=lecon.textContent.split(' · ')[0];if(k!==lecon.dataset.etape){lecon.dataset.etape=k;lecon.classList.remove('plie9')}}).observe(lecon,{childList:true})
  const F9=window.addEventListener?window:document
  let prise=null,tape=null
  const avale=()=>{const f=e=>{e.preventDefault();e.stopImmediatePropagation()};F9.addEventListener('click',f,{capture:true,once:true});setTimeout(()=>F9.removeEventListener('click',f,true),420)}
  const bulleSous=(x,y)=>[...document.querySelectorAll('.bulle,.tete9 q.on')].find(o=>{if(o.style.opacity==='0')return false;const r=o.getBoundingClientRect();return r.width&&x>r.left-8&&x<r.right+8&&y>r.top-8&&y<r.bottom+8})
  const creve=o=>{const b=typeof bulles==='object'&&bulles.find(b=>b.e===o);if(b)b.t=.01;else o.classList.remove('on')}
  const ferme=(o,sens=0)=>{
   if(o.matches('output'))B.fermer(sens);else if(o.id==='galaBanner')congedier();else if(o.id==='galaPill')o.classList.add('tu9');else if(o.id==='coach')o.classList.toggle('plie9');else if(o.matches('.mot'))o.textContent='';else B.taire(o.id)
   if(typeof sonMenu==='function')sonMenu('survol')
  }
  F9.addEventListener('pointerdown',e=>{
   if(e.button>0||$('#releve')?.hidden===false)return
   const o=e.target.closest?.('output,#reading,#contract,#petit9,#galaBanner,#coach,.accueil .mot,#galaPill'),x=e.clientX,y=e.clientY
   if(o?.id==='galaPill'){prise={id:e.pointerId,o,x,y};if(x>o.getBoundingClientRect().right-(innerHeight<=520?32:46)){e.preventDefault();e.stopImmediatePropagation();prise=null;ferme(o);avale()}return}
   if(o){e.preventDefault();e.stopImmediatePropagation();prise={id:e.pointerId,o,x,y,clos:true};ferme(o);return}
   if(e.target===C){const b=bulleSous(x,y);tape=b?{id:e.pointerId,b,x,y,q:e.timeStamp}:null;if(b&&!roam.active&&x>innerWidth*.44){e.preventDefault();e.stopImmediatePropagation();tape=null;creve(b)}}
  },{capture:true})
  F9.addEventListener('pointermove',e=>{const q=prise;if(!q||q.id!==e.pointerId)return;if(q.clos){e.stopImmediatePropagation();const dx=e.clientX-q.x;if(abs(dx)>10)q.o.style.setProperty('--va9',Math.sign(dx)*70+'px')}else if(hypot(e.clientX-q.x,e.clientY-q.y)>16){prise=null;ferme(q.o);avale()}},{capture:true})
  for(const k of ['pointerup','pointercancel'])F9.addEventListener(k,e=>{if(prise?.id===e.pointerId){if(prise.clos)e.stopImmediatePropagation();prise=null}
   if(tape?.id===e.pointerId){if(k==='pointerup'&&e.timeStamp-tape.q<300&&hypot(e.clientX-tape.x,e.clientY-tape.y)<12)creve(tape.b);tape=null}},{capture:true})
 }
}
//@@ tilleul.js
'use strict'
const tilleul={x:-9.2,z:74.6,assise:1.30,bord:1.53,creux:{h:.20,y:1.44,w:.235,v:.32,p:.32},roue:{y:2.80,r:1.88},rubans:{m:null,cle:''},hote:null}
{
 const A=tilleul,C=A.creux,W=A.roue,cir=(h,r,y)=>[r*sin(h),y,r*cos(h)],bois=0x9a7a5c,douelle=[0xa9713f,0xb27b47,0x9f6a3a,0xab7642]
 const pieds=[[.62,.92,.24],[1.42,.80,.22],[2.62,1.02,.26],[3.42,.78,.23],[4.18,1.0,.26],[4.98,.84,.23],[5.86,1.02,.26]]
 const profil=[[.24,.60],[.36,.555],[.5,.515],[.8,.468],[1.2,.446],[1.6,.462],[1.92,.50],[2.16,.50],[2.36,.43],[2.5,.31],[2.6,.12]]
 const suit=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,p]=L[i-1],[b,q]=L[i],u=(y-a)/(b-a);return mix(p,q,u*u*(3-2*u))}return L.at(-1)[1]}
 const niche=(h,y,r)=>hypot(angleDiff(h,C.h)*r/C.w,(y-C.y)/C.v)
 A.rayon=(h,y)=>{
  let r=suit(profil,y);const k=.62*Math.exp(-(y-.36)*4.2)+.15*Math.exp(-(y-.36)*.9);let l=0;for(const [a,f,w] of pieds){const d=angleDiff(h,a+.20*(y-.3))/(w*(1+.25*max(0,y-.4)));l+=f*Math.exp(-d*d)}
  r*=1+k*l+.026*sin(h*3+y*2.3)+.017*sin(h*9+y*2.6)+.011*sin(h*17-y*4.1+1.3)
  const e=niche(h,y,.46);return r+.062*Math.exp(-(((e-1.17)/.17)**2))-C.p*(1-ease(clamp((e-.58)/.46)))
 }
 const tronc=M=>{
  const H=[],Y=[.24,.31,.39,.49,.61,.75,.88,1.0,1.07,1.13,1.19,1.26,1.35,1.44,1.53,1.62,1.69,1.75,1.81,1.89,2.0,2.12,2.24,2.36,2.48,2.58];for(let i=0;i<=22;i++)H.push(C.h-.80+1.60*i/22);for(let i=1;i<=25;i++)H.push(C.h+.80+(tau-1.60)*i/25)
  M.color(bois);const de=M.n,n=H.length,R=A.rayon,e=.012
  for(const y of Y)for(const h of H){const r=R(h,y),rh=(R(h+e,y)-R(h-e,y))/(2*e),ry=(R(h,y+e)-R(h,y-e))/(2*e),s=sin(h),c=cos(h),fond=1-ease(clamp((niche(h,y,.46)-.84)/.24)),pied=mix(.60,1,ease(clamp((y-.28)/.55)));M.vert(r*s,y,r*c,r*s-rh*c,-r*ry,r*c+rh*s,(h-H[0])/tau*3,y*1.05,grain.ecorce,0,0,pied*mix(1,.05,fond)*(y>2.3?.7:1))}
  for(let j=0;j<Y.length-1;j++)for(let i=0;i<n-1;i++){const a=de+j*n+i,b=a+n;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
 }
 const bras=[
  [2.34,[[.10,1.52,0],[.46,1.98,.03],[.98,2.36,-.07],[1.50,2.86,.05],[2.05,3.42,-.06]],.225],
  [-.80,[[.10,1.66,0],[.46,2.16,-.04],[.92,2.66,.06],[1.34,3.22,-.05],[1.74,3.84,.05]],.205],
  [1.12,[[.10,1.74,0],[.44,2.30,.04],[.86,2.88,-.05],[1.30,3.44,.06],[1.72,4.10,-.03]],.195],
  [-2.22,[[.10,1.56,0],[.48,2.06,-.03],[1.02,2.44,.08],[1.56,2.94,-.04],[2.04,3.56,.06]],.215],
  [3.42,[[.08,1.90,0],[.36,2.62,.05],[.70,3.36,-.05],[1.02,4.20,.06],[1.24,5.0,0]],.180],
  [.16,[[.06,2.05,0],[.20,2.95,-.05],[.34,3.85,.06],[.30,4.75,-.04],[.42,5.6,0]],.190]]
 const branches=M=>{for(const [h,P,r] of bras){
  const s=sin(h),c=cos(h),Q=P.map(([q,y,w])=>[q*s+w*c,y,q*c-w*s]);M.strand(Q,u=>r*(u<.12?mix(.72,1,u/.12):mix(1,.30,((u-.12)/.88)**.9)),bois,grain.ecorce,10)
  for(const f of [-1,1]){const p=Q[f>0?2:3],a=h+f*.62,L=f>0?.95:.72;M.strand([p,[p[0]+sin(a)*L*.42,p[1]+.26,p[2]+cos(a)*L*.42],[p[0]+sin(a)*L*.95,p[1]+.86,p[2]+cos(a)*L*.95]],u=>r*(f>0?.46:.36)*(1-.62*u),bois,grain.ecorce,6)}}}
 const couronne=M=>{
  const g=dice(746),T0=futaie.tons(0x7ba648),P=[],F=futaie
  for(let i=0;i<8;i++){const h=.36+i*tau/8+g(-.09,.09),d=cos(h)>.6?1.86:2.10;P.push([d*sin(h),3.74+.24*(i%2)+g(-.08,.08),d*cos(h),g(.94,1.06)])}
  for(let i=0;i<6;i++){const h=.05+i*tau/6+g(-.1,.1);P.push([1.42*sin(h),5.02+g(-.12,.12),1.42*cos(h),g(1.0,1.1)])}
  for(let i=0;i<3;i++){const h=.7+i*tau/3;P.push([.62*sin(h),6.12+g(-.08,.08),.62*cos(h),g(.86,.95)])}
  P.push([.02,6.82,-.02,.72])
  P.forEach((_,i)=>F.masse(M,g,P,i,[0,4.7,0],T0,{bas:2.8,haut:7.4,n:i<8?17:i<14?15:13,roux:.05,coeur:8,grand:.56}))
  for(let i=0;i<46;i++){const p=P[i%17],d=F.unit(g(-1,1),g(-.3,1),g(-1,1)),q=[p[0]+d[0]*p[3]*1.02,p[1]+d[1]*p[3]*.94,p[2]+d[2]*p[3]*1.02];if(!P.some((o,j)=>j!==i%17&&hypot(q[0]-o[0],q[1]-o[1],q[2]-o[2])<o[3]*.8))F.carte(M,q,F.unit(d[0],d[1]+.4,d[2]),4,0xf6e7a0,{taille:g(.17,.26),k:1.2})}
  for(let i=0;i<30;i++){const h=i*tau/30+g(-.08,.08),d=g(1.72,2.66),y=3.04+.16*(d-1.7)+g(-.14,.10);F.carte(M,cir(h,d,y),F.unit(sin(h)*.7,-.10,cos(h)*.7),i%3?0:1,F.teint(T0.bas,T0.mi,g(.25,.95)),{taille:g(.24,.36),k:g(.66,.92),sway:.034})}
  for(let i=0;i<6;i++){const p=cir(g(tau),g(1.2,2.5),3.3);F.carte(M,p,[0,1,0],6+i%4,[T0.roux,T0.haut,0xd9a93a,T0.mi][i%4],{taille:.13,k:1.05,sway:-3.2})}
  for(let i=0;i<20;i++){const h=g(tau),d=i<14?g(1.75,3.3):g(1.12,1.46),y=i<14?.03:.515,b=g(tau),q=g(.20,.34),X=q*cos(b),Z=q*sin(b),x=d*sin(h),z=d*cos(h);F.carte(M,[[x-X-Z,y,z-Z+X],[x+X-Z,y,z+Z+X],[x+X+Z,y,z+Z-X],[x-X+Z,y,z-Z-X]],[0,1,0],i%2?3:5,[T0.roux,0xc9a03a,T0.mi,0xb5632a][i%4],{sway:0,k:.92})}
 }
 const banc=M=>{
  for(let i=0;i<30;i++){const a=i*tau/30,l=tau/30-.012;M.lathe(0,0,0,[[2.29,-.02],[2.29,.028],[2.27,.040],[2.05,.040],[2.03,.028],[2.03,-.02]],[limestone,0xcdb694,0xe2cda9][(i*7)%3],10,2,{from:a,arc:l})}
  M.lathe(0,0,0,[[1.40,-.02],[1.40,.07],[1.35,.10],[1.33,.30],[1.36,.36],[1.39,.42],[1.39,.445]],limestone,2,48,{fade:.62});M.lathe(0,0,0,[[1.07,.45],[1.07,.26]],0xb39c7c,2,28)
  for(let i=0;i<10;i++){const h=(i+.5)*tau/10,[x,,z]=cir(h,1.40,0);M.at(x,0,z,h,()=>{M.box(0,.20,0,.17,.40,.10,0xe0cba8,10,{fade:.7});M.box(0,.405,.03,.20,.07,.17,0xe0cba8,10)})}
  for(const [k,[r0,r1]] of [[1.04,1.195],[1.21,1.365],[1.38,A.bord]].entries())for(let i=0;i<10;i++){
   const a=(i+k*.37)*tau/10,l=tau/10-.011/r1;M.lathe(0,0,0,[[r1-.012,.446],[r1,.458],[r1,.488],[r1-.012,.500],[r0+.012,.500],[r0,.488],[r0,.458]],douelle[(i*3+k)%4],3,4,{from:a,arc:l})
   for(const b of [a+.045,a+l-.045]){const q=PI-b,m=(r0+r1)/2;M.cyl(m*sin(q),.502,m*cos(q),.014,.011,.008,iron,0,6,{flat:1})}}
 }
 const parterre=M=>{
  const g=dice(311),F=futaie,sol=(x,z)=>.30+.10*(1-clamp(hypot(x,z)/1.08))
  M.lathe(0,0,0,[[1.08,.30],[.86,.325],[.6,.355],[.3,.39]],0x5c4632,grain.sable,30)
  for(let i=0;i<15;i++){const h=g(tau),d=g(.74,1.0);M.ball(d*sin(h),sol(d*sin(h),d*cos(h))-.012,d*cos(h),g(.09,.17),g(.035,.055),g(.09,.17),pick([0x7d9a45,0x6f8c3c,0x8aa850],i),grain.herbe,6,{bump:.12,shade:.3})}
  const massifs=[[.28,[0x8f6ad6,0xb79bec]],[1.02,[0xffffff,0xfff3c4]],[1.72,[0xf4cf4e,0xfff0b0]],[3.02,[0x8f6ad6,0xffffff]],[3.80,[0xf59ab8,0xffd9e4]],[4.58,[0xf4cf4e,0xffffff]],[5.42,[0xffffff,0x8f6ad6]]]
  if(layered)for(const [h,fl] of massifs)for(const [e,r] of [[-.12,.135],[.12,.115]])F.touffe(M,.93*sin(h+e),.375,.93*cos(h+e),r,{c:0x5f9440,graine:floor(h*97+e*40),fleurs:fl,n:6,nf:6,plat:.86})
  for(const [h,d,s] of [[2.34,.86,1],[2.47,.95,.72],[-.62,.96,.9],[4.42,.82,.8]])M.at(d*sin(h),sol(d*sin(h),d*cos(h)),d*cos(h),h,()=>{M.lathe(0,0,0,[[.022,-.02],[.017,.05],[.020,.085]],0xf3e8d2,0,6);M.lathe(0,.07,0,[[.0,-.004],[.052,0],[.056,.014],[.036,.046],[0,.058]],0xc8372c,0,9);for(let i=0;i<4;i++)M.ball(.036*sin(i*1.57+.4),.104,.036*cos(i*1.57+.4),.008,.005,.008,0xffffff,0,4)},{s})
  for(const [h,y,w] of [[-1.36,.94,.13],[-1.18,1.09,.10],[-1.50,1.20,.085]]){const r=A.rayon(h,y);M.ball(r*sin(h),y,r*cos(h),w,w*.34,w,0xe6bd86,0,9,{ry:h,shade:.45});M.ball(r*sin(h),y+.012,r*cos(h),w*.82,w*.33,w*.82,0xc98a52,0,8,{ry:h})}
  {const h=2.02,r=A.rayon(h,.50)+.004,x=r*sin(h),z=r*cos(h);M.at(x,.365,z,h+PI,()=>{craft.door(M,0,1.0,1.75,0xb0402a,null,{arch:true,steps:1,stone:0xe6d3b2});M.lathe(0,1.98,-.12,[[0,-.03],[1.02,-.02],[1.05,.10],[.74,.44],[0,.60]],0xc8372c,0,14,{sz:.55});for(let i=0;i<5;i++)M.ball(-.62+i*.31,2.24+.10*(i%2),-.46+.05*abs(i-2),.085,.06,.04,0xffffff,0,6)},{s:.185})
   M.at(x+.13*cos(h),.62,z-.13*sin(h),h+PI,()=>{M.lathe(0,0,0,[[.012,-.03],[.018,-.022],[.018,.018],[.006,.034]],0xffdf9a,0,6,{glow:1.3});M.cyl(0,.034,0,.021,.004,.014,iron,0,6)})
   for(let i=0;i<3;i++){const d=.66+i*.13,q=h+(i%2?.05:-.04);M.ball(d*sin(q),sol(d*sin(q),d*cos(q))+.008,d*cos(q),.055,.016,.045,0xd9c9ae,2,8,{ry:q})}}
  if(layered)for(let i=0;i<34;i++){const y=.42+1.75*(i/34)**1.1,h=-1.95+.42*sin(y*2.7)+g(-.16,.16)*(1.3-y*.4),r=A.rayon(h,y)+.035;F.carte(M,[r*sin(h),y,r*cos(h)],F.unit(sin(h),.25,cos(h)),i%3?1:0,pick([0x5c8a3c,0x7dab49,0x47752f],i),{taille:g(.085,.135),k:g(.8,1.08),sway:.006})}
 }
 const rouer=M=>{
  const {y,r}=W,g=dice(58),F=futaie
  for(let i=0;i<8;i++){
   const h=(i+.5)*tau/8,s=sin(h),c=cos(h),a=PI-h
   M.lathe(0,y,0,[[r-.055,-.05],[r+.055,-.05],[r+.065,0],[r+.055,.05],[r-.055,.05],[r-.055,-.05]],douelle[i%4],3,7,{from:a+.006,arc:tau/8-.012})
   M.box((r+.36)/2*s,y,(r+.36)/2*c,.075,.085,r-.36,0x8a5a34,3,{ry:h});M.box(r*s,y,r*c,.13,.135,.15,iron,0,{ry:h});for(const f of [-1,1])M.ball((r+.078)*s+f*.035*c,y,(r+.078)*c-f*.035*s,.012,.012,.012,0x8d8a96,0,5)
   if(i%2)M.strand([cir(h,.45,y-.56),cir(h,.70,y-.40),cir(h,1.02,y-.12),cir(h,1.12,y-.04)],()=>.036,0x7a4d2c,3,6)
  }
  M.lathe(0,y,0,[[.47,-.045],[.50,-.045],[.50,.045],[.47,.045]],iron,0,24)
  if(layered)for(let i=0;i<72;i++){const h=i*tau/72+g(-.02,.02),t=i*1.9,d=r+.075*sin(t),q=y+.075*cos(t);F.carte(M,cir(h,d,q),F.unit(sin(h),.35,cos(h)),i%3?1:0,pick([0x6f9f45,0x5b8a3a,0x86b352],i),{taille:g(.085,.125),k:g(.86,1.1),sway:.010});if(i%3===0)F.carte(M,cir(h,d+.05,q+.03),F.unit(sin(h),.5,cos(h)),4,pick([0xffffff,0xf59ab8,0xf4cf4e,0xffffff],i/3),{taille:g(.06,.085),k:1.2,sway:.010})}
  for(let i=0;i<4;i++){const [x,,z]=cir(.39+i*tau/4,r,0);M.cyl(x,y-.115,z,.007,.007,.16,iron,0,4);craft.lampBody(M,x,y-.42,z,.66)}
 }
 A.planter=M=>M.at(A.x,ground(A.x,A.z),A.z,0,()=>{banc(M);parterre(M);tronc(M);branches(M);rouer(M);if(layered)couronne(M);else for(let i=0;i<7;i++){const h=i*tau/6;M.ball(i<6?1.7*sin(h):0,i<6?4.0:5.4,i<6?1.7*cos(h):0,1.35,1.25,1.35,i%2?0x7ba648:0x6f9a45,grain.feuille,9,{bump:.12,shade:.35,sway:.02})}})
 const village=[0xb8322a,0xf3e6c8,0x2f62b4,0xe9b23a],PLACES=24
 A.compte=()=>min(PLACES*2,purse.wins||0)
 A.nouer=()=>{
  const S=A.rubans,n=A.compte(),L=wares.cape.items,q=L[purse.worn.cape]||L.azur,cle=n+':'+purse.worn.cape;if(!A.pied||S.cle===cle)return S.m;S.cle=cle;if(S.m){S.m.geometry.dispose();A.pied.remove(S.m)}
  const M=new Mason(),{y,r}=W,ruban=(h,c,c2,l)=>{const s=sin(h),k=cos(h),d=r+.075;M.at(d*s,y-.03,d*k,h,()=>{
    for(const [f,co,L] of [[-1,c,l],[1,c2,l*.84]]){const P=[];for(let j=0;j<=5;j++){const u=j/5,e=f*(.012+.055*u+.016*sin(u*5+h*7));P.push([e,-L*u,.02+.035*sin(u*4.2+h*3+f)])}
     for(let j=0;j<5;j++){const [p,o]=[P[j],P[j+1]],w=.030,b=j===4?.026:0,v=x=>.050*(-x/L)**1.4;M.sheet([[p[0]+w,p[1],p[2],v(p[1])],[p[0]-w,p[1],p[2],v(p[1])],[o[0]-w,o[1]-b,o[2],v(o[1])],[o[0]+w,o[1]+b,o[2],v(o[1])]],co,9)}}
    M.ball(0,.004,.022,.030,.026,.024,c,9,7)})}
  for(let i=0;i<8;i++)ruban((i+.5)*tau/8+.16,village[i%4],village[(i+1)%4],.50)
  for(let i=0;i<min(n,PLACES);i++){const k=i*7%PLACES,h=(k+.5)*tau/PLACES-.05,or=n>PLACES+i;ruban(h,or?0xffc83c:q.main,or?0xfff0b0:q.second??q.hem,.44+.10*(k%3))}
  S.m=M.build(A.pied,{receive:true});S.n=n;return S.m
 }
 quarter='coeur';works.push(()=>{
  const y0=ground(A.x,A.z);A.pied=group(town,A.x,y0,A.z);A.nouer()
  if(typeof pension9==='object'&&!R.software){const [x,,z]=cir(C.h,.375,0),g=group(town,A.x+x,y0+C.y-C.v+.045,A.z+z);g.rotation.y=C.h+PI;g.scale.setScalar(.70);const q=petMesh('hibou',g);pension9.push(A.hote={kind:'hibou',g,q,x:A.x+x,z:A.z+z,h:C.h+PI,look:0,clin:2,vole:true,dort:true})}
 })
 listeners.push((name,e)=>{if(name==='town'&&e.open)A.nouer()})
 A.places=Array.from({length:8},(_,i)=>{const h=(i+.5)*tau/8;return Object.assign([A.x+A.assise*sin(h),A.z+A.assise*cos(h),h+PI],{arbre:true,seul:true})})
 bancs.push(...A.places)
 A.mot=()=>{const n=purse.wins||0;return n?n+(n>1?' rubans à tes couleurs, un par victoire.':' ruban à tes couleurs : ta première victoire.')+(n>PLACES?' Les plus anciens se dorent.':''):'Un ruban par victoire : le tien n\u2019est pas encore noué.'}
}
//@@ pre.js
'use strict'
const pre={bord:12.4,fin:44}
{
 const L=lande,{sol,pente,nappe,plis}=L,herbeVille=(x,z)=>{const c=tonHerbe(x,z),m=soilMoy[soil.herbe];return c.setRGB(c.r*m[0],c.g*m[1],c.b*m[2])}
 const lisiere=(x,z)=>x<0?0:1-ease(min(hypot(max(0,x-pre.bord),max(0,30.3-z)),hypot(max(0,pre.fin-z),max(0,x-31)))/10)
 const verdure=(x,y,z,raide)=>{const l=lisiere(x,z),c=L.teinte(x,y,z,raide,false);return l>0?c.lerp(herbeVille(x,z),.8*l):c},herbeDe=(x,z)=>{const [sx,sz]=L.raide(x,z,1.4);return verdure(x,sol(x,z),z,hypot(sx,sz))}
 const axe=(()=>{const out=[];let reste=0;for(let i=1;i<L.pas.length;i++){const [ax,az]=L.pas[i-1],[bx,bz]=L.pas[i],d=hypot(bx-ax,bz-az);let u=reste;while(u<d){const x=mix(ax,bx,u/d),z=mix(az,bz,u/d);if(x>pre.bord+.9)out.push([x,z]);u+=z>12?1:2.4}reste=u-d}
  return out.map(([x,z],i)=>{const a=out[max(0,i-1)],b=out[min(out.length-1,i+1)],n=hypot(b[0]-a[0],b[1]-a[1])||1;return [x,z,(b[1]-a[1])/n,-(b[0]-a[0])/n]})})()
 pre.axe=axe
 pre.haut=(x,z)=>mix(sol(x,z),ground(x,z),ease((z-13)/3.5))
 soils.dehors.push(N=>{
  const {herbe,terre,sable}=soil,w=L.nt+1
  const raccord=(v,x,z,q)=>{N.P[v*3+1]=q.Y(x,z);if(!q.N.pays){const c=herbeVille(x,z);N.K[v*3]=c.r;N.K[v*3+1]=c.g;N.K[v*3+2]=c.b;N.R[v]=1}}
  const coins=[];for(let j=0;j<L.nr;j++)N.tache(()=>{for(let i=0;i<=L.nt;i++){const [x,y,z]=L.coin(i,j),[sx,sz]=L.raide(x,z,1.4),raide=hypot(sx,sz);coins.push([x,y,z,sx,sz,L.plage(x,z),10+L.rocher(raide)/.9,verdure(x,y,z,raide)])}})
  for(const b of [terre,sable])N.tache(()=>{
   const i0=N.I.length,id=new Map(),pt=k=>{if(id.has(k))return id.get(k)
    const [x,y,z,sx,sz,p,roche,c]=coins[k],usure=p>0?0:.34*clamp(plis(x,z,6,211)*1.6-.25)*pente(60,40,hypot(x,z)),v=N.vert(x,y,z,x/2.6,z/2.6,c,herbe,b,b===sable?p:usure,-.5,0,-sx,-sz,roche);id.set(k,v);return v}
   for(let j=0;j<L.nr-1;j++)for(let i=0;i<L.nt;i++){const a=j*w+i,greve=[a,a+1,a+w,a+w+1].some(k=>coins[k][5]>0);if(greve!==(b===sable))continue;const [p,q,r,s]=[a,a+w,a+1,a+w+1].map(pt);N.face(p,q,r);N.face(r,q,s)}
   N.lot(i0,{rang:-1,bord:herbe,a:herbe,b,Y:sol,contour:null,seuls:true,raccord})})
  N.lot(N.I.length,{rang:.5,bord:herbe,a:herbe,b:terre,Y:sol,contour:[[[pre.bord,0],[60,0],[60,pre.fin],[pre.bord,pre.fin]]]})
  const E=[-3.4,-2.7,-2.1,-1.6,-1.1,-.6,-.24,0,.24,.6,1.1,1.6,2.1,2.7,3.4],F=[-2.7,-1.6,-.6,.6,1.6,2.7],n=axe.length-1,debut=pre.debut=[pre.bord,33.75]
  const la=(k,e)=>{const i=clamp(floor(k+1e-6),0,n-1),f=k-i,A=axe[i],B=axe[i+1],q=e*(1+.07*nappe(k*.9,e*3,1.7,53));return [mix(A[0],B[0],f)+q*mix(A[2],B[2],f),mix(A[1],B[1],f)+q*mix(A[3],B[3],f)]}
  const bordure=(e,k,x,z)=>{const L0=mix(2.9,1.28,ease((k-1)/7))+.22*nappe(x,z,2.3,57);return max(ease((abs(e)-L0)/1.05),.9*Math.exp(-e*e*5)*ease((k-5)/4)*clamp(.86+.8*nappe(x,z,3.1,59)))}
  const J=axe.findIndex(p=>p[1]<9),M=J>>1,troncon=(k0,k1,pas,C)=>{const nu=Math.ceil((k1-k0)/pas),K=u=>min(k1,k0+Math.round(u*nu)*pas),e=v=>C[Math.round(v*(C.length-1))]
   N.patch((u,v)=>{const k=K(u);return k<0?[debut[0],debut[1]-e(v)]:la(k,e(v))},nu,C.length-1,{a:terre,b:herbe,rang:200,jouxte:true,lift:(x,z)=>pre.haut(x,z)-ground(x,z),c:(u,v,x,z)=>herbeDe(x,z),blend:(u,v,x,z)=>bordure(e(v),K(u)+1,x,z),wet:-.1,rim:u=>1-ease((K(u)+1)/7),voie:(u,v)=>e(v)})}
  troncon(-1,M,1,E);troncon(M,J,1,E);troncon(J,n,2,F)
 })
 if(piste){
  const k=new T.Color(1,1,1),rond=(r,n)=>Array.from({length:n},(_,i)=>[r*sin(tau*i/n),r*cos(tau*i/n)]),Q=[[-1.8,19.7],[1.8,19.7],[1.8,21.6],[-1.8,21.6]].map(([x,z])=>{const w=toWorld(x,z);return [w.x,w.z]})
  const nappe=(C,trou,rangs=1)=>{const N=new Nappe(),n=C.length,A=Array.from({length:rangs},(_,j)=>C.map(([x,z])=>N.vert(x*(j+1)/rangs,0,z*(j+1)/rangs,0,0,k,0,0,0,0,0))),c=N.milieu(A[0])
   for(let i=0;i<n;i++){const s=(i+1)%n;N.face(c,A[0][i],A[0][s]);for(let j=1;j<rangs;j++){N.face(A[j-1][i],A[j][i],A[j][s]);N.face(A[j-1][i],A[j][s],A[j-1][s])}}N.lot(0,{rang:0,a:0,b:0,Y:()=>0});N.lots[0].F=trou?N.perce(N.I,trou):N.I;for(const _ of coudre([N]));N.I=N.lots[0].F
   const g=N.geometry();for(const q of ['color','tile','mat','rim','voie'])g.deleteAttribute(q);return g}
  piste.sol.geometry.dispose();piste.sol.geometry=nappe(rond(21.2,72),Q,16);const seuil=piste.seuil=new T.Mesh(nappe(Q),piste.sol.material);seuil.receiveShadow=true;seuil.userData.sand=true;land.add(seuil)
 }
 if(!R.software)coulisses.file.push(()=>{
  const M=new Mason(),r=dice(907),c=new T.Color(),{rive}=L,y=(x,z,e=9)=>x<pre.bord?ground(x,z):abs(e)<3.4?pre.haut(x,z):sol(x,z)
  const touffe=(x,z,s=1,e=9)=>{const Y=y(x,z,e)-.015,n=5+floor(r(3));c.copy(x<pre.bord?herbeVille(x,z):herbeDe(x,z));for(let i=0;i<n;i++){
   const a=tau*i/n+r(-.5,.5),h=s*r(.15,.32),d=s*r(.05,.17),w=s*r(.024,.036),X=x+.045*s*sin(a),Z=z+.045*s*cos(a),k=r(.86,1.12);M.r=c.r*k*r(.9,1.15);M.g=c.g*k;M.b=c.b*k
   const p=M.vert(X-w*cos(a),Y,Z+w*sin(a),0,1,0,0,0,0,0,0,.62),q=M.vert(X+w*cos(a),Y,Z-w*sin(a),0,1,0,0,0,0,0,0,.62),t=M.vert(X+d*sin(a),Y+h,Z+d*cos(a),0,1,0,0,0,0,.05,0,1.3);M.tri(p,q,t);M.tri(q,p,t)}}
  const caillou=(x,z,R,hex,e=9,plat=.55)=>{const Y=y(x,z,e),n=R>.07?7:5,a0=r(tau),f=M.n,rs=Array.from({length:n},()=>R*r(.8,1.12));M.color(hex)
   for(const [k,h,o] of [[1,-.1,.72],[.74,plat,1.02]])rs.forEach((q,i)=>{const a=a0+tau*i/n;M.vert(x+q*k*sin(a),Y+h*R,z+q*k*cos(a),sin(a),k<1?1.6:.5,cos(a),q*k*sin(a),q*k*cos(a),grain.pierre,0,0,o)})
   const t=M.vert(x,Y+plat*R*1.16,z,0,1,0,0,0,grain.pierre,0,0,1.06);for(let i=0;i<n;i++){const j=(i+1)%n;M.tri(f+i,f+j,f+n+i);M.tri(f+j,f+n+j,f+n+i);M.tri(f+n+i,f+n+j,t)}}
  const gris=[0xa8967f,0x958674,0xb6a284,0x8c8072],n=axe.length-1,le=k=>{const i=clamp(floor(k),0,n-1),f=k-i,A=axe[i],B=axe[i+1];return (e)=>[mix(A[0],B[0],f)+e*mix(A[2],B[2],f),mix(A[1],B[1],f)+e*mix(A[3],B[3],f)]}
  for(let k=.2;k<44;k+=r(.32,.62)){const s=r()<.5?-1:1,L0=mix(2.9,1.28,ease((k-1)/7)),e=s*(L0+.62+r(-.34,.42)),[x,z]=le(k)(e);if(z<44&&x<rive(z)-5)touffe(x,z,r(.8,1.35),e)}
  for(let k=6;k<44;k+=r(.9,1.7)){const e=r(-.2,.2),[x,z]=le(k)(e);if(nappe(x,z,3.1,59)>-.45)touffe(x,z,r(.5,.8),e)}
  for(let k=0;k<44;k+=r(.4,.8)){const s=r()<.5?-1:1,e=s*(r()<.6?r(.95,1.35)+mix(1.4,0,ease((k-1)/7)):r(.86,1.1)),[x,z]=le(k)(e);caillou(x,z,r()<.2?r(.07,.12):r(.026,.055),pick(gris,floor(r(4))),e)}
  for(let i=0;i<34;i++){const x=9.3+3.6*r()**1.5,z=r(31.6,36.4);caillou(x,z,r(.085,.135),pick([0xb39c7c,0x9d8d7d,0xbba584,0x8f8378],floor(r(4))),0,.3)}
  for(let i=0;i<26;i++){const x=r(5.6,12.3),z=30.42+r(.24)-(x>8?.012*(x-8)**2:0);touffe(x,z,r(.7,1.15))}
  for(let x=9.8;x<25.6;x+=r(.34,.8))touffe(x,36.62+r(-.12,.1),r(.8,1.3))
  for(const [x,z] of [[13.6,30.1],[17.2,29.4],[20.6,27.6],[23.6,25.2],[25.7,22.3],[26.6,18.6],[17.6,36.6],[21.4,35.6],[25.4,33.4],[29,30],[32.2,26.6],[34.8,22.9],[15.4,31]])for(let i=0;i<3;i++){const a=r(tau);touffe(x+.17*sin(a),z+.17*cos(a),r(.8,1.2))}
  const m=M.build(pays,{cast:false,material:matierePays()});m.userData.lisiere=true;L.dehors.push(m)
 })
 if(!R.software)listeners.push(name=>{if(name!=='draw')return;const la=!(roam.active&&soils.laid);if(L.maillage)L.maillage.visible=la;if(L.ruban)L.ruban.visible=la;if(piste.seuil)piste.seuil.visible=la&&piste.sol.visible})
}
//@@ limites.js
'use strict'
const bornage=[]
const leve9=(x,z)=>{for(let i=solids.length-1;i>=0;i--)if(abs(solids[i].x-x)<.02&&abs(solids[i].z-z)<.02){solids.splice(i,1);return true}return false}
const longe9=(x0,z0,x1,z1,e,tall=false,bout=0)=>meuble((x0+x1)/2,(z0+z1)/2,hypot(x1-x0,z1-z0)+bout,e,atan2(z0-z1,x1-x0),tall)
const face9=(x0,z0,x1,z1,e,tall=true)=>{const L=hypot(x1-x0,z1-z0),nx=-(z1-z0)/L*e/2,nz=(x1-x0)/L*e/2;longe9(x0+nx,z0+nz,x1+nx,z1+nz,e,tall)}
function emprise9(x,z,ry,paves,ronds=[],tall=false){
 const c=cos(ry),s=sin(ry),P=(u,v)=>[x+u*c+v*s,z-u*s+v*c];for(const [a,b,d,e] of paves){const [X,Z]=P((a+b)/2,(d+e)/2);meuble(X,Z,b-a,e-d,ry,tall)}for(const [u,v,r] of ronds)post(...P(u,v),r)
}
function borne9(nom,lieu,pts,e,h,tall=false){
 bornage.push({nom,lieu,pts,e,h});for(let i=1;i<pts.length;i++){longe9(...pts[i-1],...pts[i],e,tall);if(i<pts.length-1)post(...pts[i],e/2,tall)}
}
const auLong=(M,[x0,z0],[x1,z1],fn)=>{const L=hypot(x1-x0,z1-z0),x=(x0+x1)/2,z=(z0+z1)/2;M.at(x,ground(x,z),z,atan2(z0-z1,x1-x0),()=>fn(L))}
Object.assign(craft,{
 muret(M,x0,x1,h=1,e=.34,r=()=>.5,{pierre=0xdcc29c,dalle=0xefdcb6,fruit=.05}={}){
  const L=x1-x0;if(L<.05)return;const x=(x0+x1)/2;M.box(x,(h-.09)/2-.05,0,L,h-.09+.1,e,pierre,grain.pierre,{fade:.66,skip:'tu'});M.box(x,.1,0,L+.01,.3,e+fruit*2,mixColor(pierre,0x8a765c,.35),grain.pierre,{fade:.6,skip:'u'})
  const n=max(1,Math.round(L/.46));for(let i=0;i<n;i++)M.box(x0+L*(i+.5)/n,h-.045+.008*(i%2),0,L/n-.012,.11,e+.12,i%3===1?mixColor(dalle,0xb99e78,.35):dalle,grain.dalle)
 },
 pilier(M,x,h=1.35,w=.46,{pierre=0xe3cba4,dalle=0xf2e0bd,boule=true}={}){
  M.box(x,.15,0,w+.1,.4,w+.1,mixColor(pierre,0x8a765c,.3),grain.pierre,{fade:.62,skip:'u'});M.box(x,h/2,0,w,h,w,pierre,grain.pierre,{fade:.8,skip:'tu'});M.box(x,h+.05,0,w+.14,.12,w+.14,dalle,grain.dalle);M.box(x,h+.15,0,w-.04,.1,w-.04,dalle,grain.dalle,{skip:'u'})
  if(boule)M.lathe(x,h+.19,0,[[.07,0],[.06,.04],[.12,.1],[.15,.19],[.12,.28],[0,.33]],dalle,grain.dalle,12)
 },
 claie(M,x0,x1,h=1.12,c=0x8a5a34,{lisses=4,z=0}={}){
  const L=x1-x0,x=(x0+x1)/2,l=mixColor(c,0xd9a66a,.35);for(const s of [-1,1])M.box(x+s*(L/2-.05),h/2+.06,z,.1,h,.075,c,grain.bois,{fade:.7})
  for(let i=0;i<lisses;i++)M.box(x,.17+(h-.2)*i/(lisses-1),z-.012,L-.02,.115,.05,l,grain.bois);const H=h-.2,A=atan2(H,L-.25);M.box(x,.17+H/2,z+.034,hypot(H,L-.25),.1,.045,c,grain.bois,{rz:A})
  for(const y of [.17,.17+H*(lisses-2)/(lisses-1)]){M.box(x0+.2,y,z-.042,.44,.055,.014,iron,0);M.cyl(x0-.01,y,z-.02,.022,.022,.13,iron,0,6)}M.box(x1-.05,.17+H*.62,z-.05,.2,.045,.03,iron,0);M.lathe(x1-.12,.17+H*.62,z-.07,[[.03,-.01],[.05,0],[.03,.01]],iron,0,8,{rx:PI/2})
 }
})
const etal9=(x,z,t,paves,ronds,seul)=>{for(let i=0;i<6;i++){const u=(i/5-.5)*2.3;leve9(x+u*cos(t),z-u*sin(t))}if(seul)leve9(x+1.12*sin(t),z+1.12*cos(t));emprise9(x,z,t,paves,ronds)}
{
 const lieu=k=>zones.find(q=>q.k===k),R0=29.7,surFacade=(x,z,R=30)=>{const L=hypot(x,z);return [x*R/L,z*R/L]}
 for(let a=.24;a<1.45;a+=.07)leve9(28.9*sin(a),28.9*cos(a))
 for(const f of [-1,1])leve9(f*7,28.7);leve9(-10.6,29);leve9(-10.6,33.6)
 for(let i=-11;i<=11;i++){if(abs(i)<2)continue;const h=i*.128;meuble(29.28*sin(h),29.28*cos(h),3.92,1.38,h,true)
  const g=h+.065;if(abs(g)>.15)meuble(29.86*sin(g),29.86*cos(g),.7,.66,g,true)}
 for(const f of [-1,1])wall(f*5.62,29.4,.62,.9)
 for(const f of [-1,1])leve9(f*2.05,22.8)
 for(const [z0,z1,w0,w1] of [[20.5,21.45,1.17,1.17],[21.45,25.3,1.2,1.62]]){face9(w1,z1,w0,z0,.8);face9(-w0,z0,-w1,z1,.8)}
 Object.assign(lieu('passage'),{poly:[[-.92,17.4],[.92,17.4],[.92,20.6],[1.5,25.5],[-1.5,25.5],[-.92,20.6]]});Object.assign(lieu('cour'),{x0:-3.4,x1:3.4,z0:25.1})
 etal9(-6.4,33.5,-PI/2,[[-1.52,1.48,-.8,.85],[-2.08,-1.5,-.4,.3]],[],true)
 etal9(6.3,35,0,[[-2.2,2.1,-.76,.4]],[[-.72,-.86,.27],[1.13,-.9,.27]],true)
 for(const f of [-1,1])post(f*2.26+.05,36.25,.2)
 post(-9.72,31.16,.32);wall(-10.24,32.08,.24,2.3)
 emprise9(15.4,30.62,-.42,[[-1.3,1.3,-.1,.1]])
 const A=[-10.42,30.92],B=surFacade(-10.42,30.92,29.95),C=[-10.42,36.32],D=[-7.42,37.78]
 borne9('Portillon du pré','parvis',[A,B],.46,1.2);borne9('Porte cochère','parvis',[C,D],.5,2.6,true)
 const E=[13.6,30.1],F=surFacade(13.6,30.1,29.95),N1=[E,[17.2,29.4],[20.6,27.6],[23.6,25.2],[25.7,22.3],[26.6,18.6]],N2=[[17.6,36.6],[21.4,35.6],[25.4,33.4],[29,30],[32.2,26.6],[34.8,22.9]],P=u=>[30.9+u*cos(.484),20.4+u*sin(.484)]
 borne9('Barrière du pré','pre',[F,E],.2,1.2);borne9('Clôture du pré','pre',N1,.16,1);borne9('Clôture de la grève','pre',N2,.16,1);borne9('Muret de pierres sèches','pre',[[9.5,37],[25.6,37]],.5,.7);borne9('Barrière des Terres Sauvages','pre',[P(-5.3),P(5.3)],.2,1.6)
 for(const u of [-1.9,1.9])post(...P(u),.36)
 post(33.4,24.8,.32)
 const caisses13=craft.lieux13.caisses;for(const [x,z,t] of caisses13)meuble(x,z,1.22,.70,t)
 Object.assign(lieu('parvis'),{poly:[[-1.6,30.4],[-4,29.75],[-5.6,29.3],surFacade(-8,28.6,29.4),surFacade(-10.42,30.92,29.4),[-10.6,30.9],[-10.6,36.4],[-7.3,38],[-2.7,36.6],[-2.5,36.2],[2.5,36.2],[3.2,36.3],[7.8,36.9],[7.8,28.6],[5.6,29.3],[4,29.75],[1.6,30.4]]})
 for(let i=zones.length-1;i>=0;i--)if(zones[i].k==='sentier')zones.splice(i,1)
 {const Z=Array.from({length:17},(_,i)=>35.6+i),q=lieu('rue'),l=z=>z>46.6?3.3:2.55;delete q.curve;q.poly=[...Z.map(z=>[mid(z)-l(z),z]),...Z.reverse().map(z=>[mid(z)+l(z),z])]}
 Object.assign(lieu('pre'),{m:3.6,poly:[[7.4,28.7],...[10,12].map(x=>surFacade(x,sqrt(R0*R0-x*x),29.4)),surFacade(13.6,30.1,29.4),...N1.map(([x,z])=>[x+.02,z-.04]),P(-4.9),P(4.6),...N2.slice().reverse(),[17.6,37.1],[9.2,37.1],[7.4,36.9]]})
 {const s=doors.find(d=>d.id==='terres'),[x,z]=[30.9-1.3*sin(.484),20.4+1.3*cos(.484)];Object.assign(s,{x,z})}
 const avant=quarter;quarter='rue'
 chantier(M=>{const r=dice(911)
  auLong(M,B,A,L=>{const g=.68,a=L/2;craft.muret(M,-a,-g-.2,.98,.34,r);craft.muret(M,g+.2,a,.98,.34,r);for(const s of [-1,1])craft.pilier(M,s*(g+.2),1.2,.4);craft.claie(M,-g,g,1.02,0x8a5a34)})
  M.sec=true;auLong(M,F,E,L=>{const a=L/2;for(const s of [-1,1]){M.box(s*(a-.09),.66,0,.19,1.42,.19,0x7a5236,grain.bois,{fade:.6});M.lathe(s*(a-.09),1.36,0,[[.13,-.01],[.13,.05],[0,.15]],0xa9764a,grain.bois,4,{ry:PI/4})}craft.claie(M,-a+.2,0,1.1,0x8a5a34);craft.claie(M,.02,a-.2,1.1,0x8a5a34)});M.sec=false
  const pose=(x,z,t,fn)=>craft.auSol13(M,ground,x,z,t,fn,{dy:-.006}),auSol=(x,z)=>{const p=M.point(x,0,z);return ground(p.x,p.z)-p.y},[A9,B9,C9]=caisses13
  pose(A9[0],A9[1],A9[2]+PI,()=>{craft.caisse13(M,{l:1.14,h:.62,p:.64,graine:3,ton:0xb27440,corde:1,ou:.15});M.at(-.285,.651,.03,.16,()=>craft.caisse13(M,{l:.50,h:.36,p:.40,graine:8,ton:0xc48a50,rangs:3,fers:false,marque:'mont'}))})
  pose(B9[0],B9[1],B9[2]+PI,()=>{const l=1.0,p=.62,v=.92;craft.caisseOuverte13(M,{l,h:.58,p,graine:5,ton:0xa9683a,marque:'fleches'});M.at(l/2+.405-cos(v)*.515,.020+sin(v)*.515,.01,0,()=>craft.couvercle13(M,l,p,5,0xa9683a),{rz:-v});craft.jonchee13(M,.05,-.12,.95,.62,90,6,auSol)})
  pose(C9[0],C9[1],C9[2]+PI,()=>{craft.caisse13(M,{l:1.10,h:.60,p:.64,graine:9,ton:0xb8804c,marque:'rose'});lovage11(M,.20,.633,.03,.19,0xcaa468,4,2.4)})
  {const [b,c]=craft.lieux13.bottes;pose(...b,()=>{craft.botte13(M,{graine:4});craft.jonchee13(M,0,0,1.0,.7,70,12,auSol)});pose(...c,()=>craft.botte13(M,{graine:6,l:.98}))}
  auLong(M,C,D,L=>{const a=L/2,H=2.55,w=1.72;M.box(0,H/2-.05,.02,L+.3,H+.1,.42,0xcbb496,grain.pierre,{fade:.66});M.box(0,.22,.02,L+.28,.5,.52,0xa99078,grain.pierre,{skip:'u',fade:.6})
   M.at(0,0,-.19,0,()=>craft.door(M,0,w,2.12,0x7a3f2a,r,{arch:true,steps:0}));M.box(0,1.02,-.312,.05,1.98,.02,0x3a2418,3)
   for(const s of [-1,1]){M.at(0,H-.02,.02,s>0?0:PI,()=>craft.pan9(M,L+.34,.46,.36,0xb5482f));}M.box(0,H+.37,.02,L+.36,.09,.13,0x9a3f2a,grain.tuile);craft.bracketLamp(M,a-.36,2.28,.4)
   craft.ivy(M,-a+.28,.1,.8,2.2,r,0xf3a6c0)})
 })
 quarter=avant
}
{const batir=buildHouse;buildHouse=(M,o={})=>{const h=batir(M,o),{seed=1,w=5}=o,f=-(o.side??(seed%2?1:-1)),cale=(x,z,r)=>{const p=M.point(x,0,z);if(abs(p.y-ground(p.x,p.z))<.3)post(p.x,p.z,r)};if(!o.shop){if(o.barrel??seed%3===0)cale(f*(w/2-.42),-.42,.34);else if(seed%3===1)for(const q of [0,.42])cale(f*(w/2-.36-q),-.36,.23)}return h}}
{const plante=craft.flowers;craft.flowers=(M,x,y,z,w,...o)=>{plante(M,x,y,z,w,...o);const p=M.point(x,y,z-.03),h=p.y-ground(p.x,p.z);if(p.x>-60&&h>.3&&h<1.45)meuble(p.x,p.z,w+.04,.25,atan2(M.m[2],M.m[0]))}}
Object.assign(craft,{
 chaine9(M,a,b,sag=.17,c=0x3f3d49){const L=hypot(b[0]-a[0],b[2]-a[2]),n=max(4,Math.round(L/.135)),P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-sag*4*u*(1-u),mix(a[2],b[2],u)],ry=atan2(b[0]-a[0],b[2]-a[2]);for(let i=0;i<n;i++){const p=P(i/n),q=P((i+1)/n),d=hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]);M.box((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2,i%2?.026:.07,i%2?.07:.026,d*1.16,c,0,{ry,rx:-atan2(q[1]-p[1],hypot(q[0]-p[0],q[2]-p[2]))})}},
 borne9(M,x,z,h=.8,y=ground(x,z)){M.at(x,y,z,x*3+z,()=>{M.lathe(0,0,0,[[.2,-.05],[.19,.1],[.15,.16],[.135,h-.2],[.17,h-.13],[.17,h-.05],[.1,h+.03],[0,h+.06]],0xcdb995,grain.pierre,9,{fade:.66});M.lathe(0,h-.3,0,[[.142,-.035],[.158,0],[.142,.035]],iron,0,9)})}
})
{
 const lieu=k=>zones.find(q=>q.k===k),avant=quarter,S=[-1,1]
 lieu('place').r=17.35;zones.push({...lieu('place'),r:undefined,x0:-6.4,x1:6.4,z0:80,z1:85.1});
 leve9(0,89);wall(0,88.33,12.5,7.3);wall(0,87.6,11.9,5)
 etal9(8.6,55.4,2.55,[[-1.3,1.55,-.85,.7],[-2,-1.3,-.72,.3],[1.5,2,-.76,-.3]],[],true);etal9(12,60.2,1.95,[[-1.5,1.35,-.82,.5],[-2.1,-1.45,-.6,.3],[1.3,2.02,-.9,.72]],[[1.12,-1.02,.2]],true)
 etal9(4.4,55.2,2.78,[[-1.6,1.5,-.68,.75],[1.4,2.1,-.75,.7]],[],false)
 for(const f of S)post(f*2.36,50.72,.24)
 for(const s of stores){const c=spotAt(s.phi,3.3),o=spotAt(s.phi,4);leve9(o.x,o.z);meuble(c.x,c.z,(s.w||5.6)+.08,4.9,s.phi,true);post(o.x,o.z,.3,true,5.1)}
 works.push(()=>{{const {x,z,h}=panneau31;if(leve9(x,z))meuble(x,z,2.44,.36,h)};if(leve9(tilleul.x,tilleul.z))post(tilleul.x,tilleul.z,tilleul.bord+.03,true,1.1)})
 for(const f of S)borne9('Haie de l\u2019hôtel de ville','place',[[f*6.14,83.3],[f*6.24,85.1]],.74,1.25)
 borne9('Tonneaux du coin','place',[[5.85,50.02],[7,50.98]],.62,.86);borne9('Caisses du coin','place',[[-5.85,50.02],[-7,50.98]],.62,.9)
 quarter='coeur';chantier(M=>{const r=dice(613);for(const f of S){craft.pot(M,f*6.40,84.02,r,1.3);craft.pot(M,f*6.02,84.42,r,.85)}
  craft.barrel(M,6.12,50.22,1.02);craft.barrel(M,5.96,51.17,.92);craft.barrel(M,6.12,50.22,.84,.877);craft.crate(M,-6.14,50.24,.68,0,.7);craft.crate(M,-5.96,51.17,.54,0,.62);craft.crate(M,-6.16,50.26,.5,.688,.9);craft.pot(M,-16.42,63.06,r,1.35);craft.barrel(M,-16.45,70.97,.9)});post(-16.42,63.06,.34);post(-16.45,70.97,.32);for(const f of S)post(f*5.96,51.17,.33)
 Object.assign(lieu('allee'),{x0:-29,x1:-14.4,z0:62.7,z1:71.3})
 for(const s of S)bornage.push({nom:'Haie des Tilleuls',lieu:'allee',pts:[[-18,67+s*3.585],[-27.84,67+s*3.915]],e:.8,h:.95})
 Object.assign(lieu('lices'),{x0:-52.6,x1:-28.05,z0:53.8,z1:82.4})
 for(const p of [[[-28.2,54],[-28.2,64]],[[-28.2,70],[-28.2,82.2]],[[-28.2,54],[-52.4,54]],[[-28.2,82.2],[-52.4,82.2]]])borne9('Clôture des Lices','lices',p,.17,1.1)
 const O1=[[-52.4,54],[-52.4,59.45]],O2=[[-52.4,76.55],[-52.4,82.2]];borne9('Lice du couchant','lices',O1,.2,1.2);borne9('Lice du couchant','lices',O2,.2,1.2)
 for(const [phi,R9,w] of [[-2,27.9,4.88],[-1.059,30.92,5.93],[-2.236,29.9,6.65],[-.824,30.66,6.04],[2.706,28.13,5.3],[2.471,31.84,6.5]])meuble(R9*sin(phi),square.z+R9*cos(phi),w+.2,5.24,phi,true)
 quarter='lices';chantier(M=>{
  for(const [[x,z0],[,z1]] of typeof moulin11==='function'?[O1,[O2[0],[-52.4,78.55]],[[-52.4,80.25],O2[1]]]:[O1,O2]){
   if(z0===54&&typeof butte12==='object')continue;const L=z1-z0,n=Math.round(L/1.09);for(let i=0;i<n;i++){const z=z0+L*(i+.5)/n;M.box(x,.66,z,.12,.84,L/n-.03,i%2?0xf6ead0:0x1f4d9c,11,{fade:.8})}M.box(x,1.12,(z0+z1)/2,.19,.1,L,0xd9a441,3);for(let i=0;i<=3;i++){const z=z0+L*i/3;M.box(x,.62,z,.2,1.24,.2,oak,3,{fade:.7});M.ball(x,1.3,z,.1,.1,.1,brass,0,8)}}
 })
 Object.assign(lieu('descente'),{x0:14.4,x1:29.4,z0:63.6,z1:70.4})
 for(const [z0,z1] of [[50,64.26],[69.74,84.3]])wall(25.5,(z0+z1)/2,5.16,z1-z0)
 const X=35.56,nord=88.78,quai=lieu('quai');Object.assign(quai,{x0:27.8,x1:35.3,z0:44.1,z1:89.1})
 const E1=[[X,48.2],[X,74.5]],E2=[[X,77.5],[X,nord]];borne9('Chaîne du quai','quai',E1,.16,.8);borne9('Chaîne du quai','quai',E2,.16,.8)
 borne9('Barrière du chantier naval','quai',[[33.9,nord],[X,nord]],.2,1.15)
 const mole=lieu('mole');Object.assign(mole,{x0:34.4,x1:57.6,z0:44.1,z1:48.1});borne9('Parapet du môle','mole',[[X,48.16],[57.4,48.16]],.36,.62)
 const q=quayLevel;Object.assign(lieu('ponton'),{x0:34.4,x1:47.6,z0:74.6,z1:77.4});Object.assign(lieu('bout'),{x0:46.9,x1:51.4,z0:73.7,z1:78.3})
 for(const s of S)borne9('Corde du ponton','ponton',[[X,76+s*1.46],[46.95,76+s*1.4],[46.95,76+s*2.34],[51.05,76+s*2.34],[51.46,76+s*.95]],.1,.7)
 borne9('Corde du bout','bout',[[51.46,75.05],[51.46,76.95]],.1,.7)
 {let g=30.5;for(const p of [36.7+6*.13,48+6.2*.13]){const b=p-magasin11.demi;wall((g+b)/2,44.1,b-g,.38);g=p+magasin11.demi}wall((g+57.5)/2,44.1,57.5-g,.38)}wall(31.5,89.08,5.2,.6);post(29.35,70.9,.26,false);wall(55.8,46.1,.5,1.6)
 for(const [x,z] of [[33.8,64],[30.2,51.8],[51.4,45.2],[45.7,45.1],[34.4,45.1],[34.03,83.15],[34.03,84.15]])leve9(x,z)
 emprise9(33.8,64,.5,[[-.62,.62,-.62,.95],[-.46,.46,-1.62,-.6]]);wall(34.45,45.1,1.42,.74,false);wall(51,45.2,1.6,.86,false);wall(45.75,45.05,1.6,.72,false);wall(34.02,83.65,.62,2.4,false)
 etal9(30.2,50.65,-PI/2,[[-1.5,1.5,-.85,.76]],[[-1.72,.16,.38]],true);etal9(30.3,62.4,-PI/2,[[-1.5,1.35,-.8,.8],[-2.2,-1.45,-.75,.62],[1.3,2.04,-.76,.4]],[],false)
 quarter='quai';chantier(M=>{const r=dice(717),h=q+.62
  const neuves=[48.42,51.9,55.6,57.9,64.1,68.3,70.95,74.5,77.5,82.1,86.3,nord],bittes=[50.2,53.6,61.9,66,73.6,80,84.2];for(const z of neuves)craft.borne9(M,X,z,.8,q+(z>87.3?0:.1))
  const tous=[...neuves.map(z=>[z,.62+(z>87.3?-.1:0)]),...bittes.map(z=>[z,.6])].sort((a,b)=>a[0]-b[0]);for(let i=1;i<tous.length;i++){const [a,p]=tous[i-1],[b,o]=tous[i];if(a===74.5||a===80&&typeof halle11==='function')continue;craft.chaine9(M,[X,q+p,a+.13],[X,q+o,b-.13],min(.2,.07*(b-a)))}
  auLong(M,[33.98,nord],[X-.12,nord],L=>{const a=L/2;M.box(-a+.08,.62,0,.17,1.3,.17,0x7a5236,grain.bois,{fade:.6});craft.claie(M,-a+.16,a,1.06,0x8a5a34)})
  const trous=[39.4,41.4,43.6,49.8,52.6,54.6].map(x=>[x,x===41.4||x===52.6?.3:.32]);M.at(0,q,48.16,0,()=>{let a=35.8;for(const [x,g] of [...trous,[57.7,.3]]){craft.muret(M,a,x-g,.62,.3,r);a=x+g}})
  for(const s of S){for(const [x,z] of [[46.95,1.4],[51.46,.95]])craft.pile(M,x,76+s*z,q+.78,.12);craft.rope(M,[X,q+.6,76+s*1.5],[36.7,q+.68,76+s*1.38],.05,.022,0xc9ab74,4);craft.rope(M,[44.9,q+.68,76+s*1.38],[46.95,q+.68,76+s*1.4],.1,.022,0xc9ab74,5);craft.rope(M,[46.95,q+.68,76+s*1.4],[46.95,q+.7,76+s*2.32],.04,.022,0xc9ab74,3);craft.rope(M,[51.05,q+.7,76+s*2.32],[51.46,q+.7,76+s*.95],.08,.022,0xc9ab74,4)}
  craft.rope(M,[51.46,q+.7,75.05],[51.46,q+.7,76.95],.12,.022,0xc9ab74,5)
 })
 quarter=avant
}
{const enLigne=way;way=(de,vers9)=>{const P=enLigne(de,vers9);if(!plan.libre||roomNow)return P;const out=[P[0]];for(let i=1;i<P.length;i++){let [x,z]=out.at(-1);const [X,Z]=P[i];for(let k=0;k<16&&!droit(x,z,X,Z);k++){const [u,v]=cap({x,z},X,Z);if(hypot(u-x,v-z)<.2||hypot(u-X,v-Z)<.3)break;out.push([u,v]);x=u;z=v}out.push(P[i])}return out}}
craft.pan9=(M,w,d,h,c)=>{M.color(c);const f=M.n,n=2;for(let j=0;j<=n;j++)for(let i=0;i<2;i++){const t=j/n;M.vert(w/2-w*i,h*(1-t),-d*t,0,d,-h,w*i,t*hypot(d,h)*1.1,grain.tuile,0,0,j?1:.86)}for(let j=0;j<n;j++){const a=f+j*2;M.tri(a,a+2,a+1);M.tri(a+1,a+2,a+3)}M.box(0,-.03,-d+.03,w,.07,.06,oak,3)}
const corps31=[[-2.93,54.06,.20],[5.34,33.41,.6,.2,.209],[4.07,33.8,.45,.17,.157],
 [15.98,60.8,.09,.16,.785],[16.42,61.88,.21,.14,1.1],[14.05,76.98,.23,.16,.785],[13.08,78.05,.51,.16,.785],[-52.1,54.63,.2,.55,0],[-52.1,55.48,.2,.35,0],[-52.1,57.17,.2,.35,0],[-52.1,58.85,.2,.7,0],
 [33.12,24.4,.55,.24,.628],[-1.92,25.5,.55,.1,0],[1.93,25.5,.55,.1,0],[-3.35,25.95,.1,.3,0],[3.35,25.95,.1,.3,0],[-2.05,28.89,.11,.23,.576],[2.05,28.89,.23,.11,.995],[10.78,29.41,.1,.27,1.1],[9.57,29.89,.43,.14,1.204],
 [11.24,29.91,.13,.48,.367],[-2.05,30.45,.51,.14,1.466],[2.05,30.45,.14,.51,.105],[11.18,30.64,.39,.12,1.1],[10.07,31.02,.14,.47,1.1],[6.34,33.37,.56,.22,.419],[6.77,33.48,.15,.54,.838],
 [17.74,33.84,.19,.3,.785],[-10.27,34.2,.1,.6,0],[4.75,33.95,.21,.07,.471],[17.25,34.02,.11],[3.02,34.28,.34,.14,1.1],[3.33,34.13,.35,.15,0],
 [3.08,34.7,.09,.23,.785],[-10.27,35.35,.1,.8,0],[-9.57,36.28,.1,.61,1.1],[-2.82,36.25,.35,.2,0],[-4.43,36.55,1.44,.19,.314],[-8.67,36.74,.07,.39,1.1],[-7.87,37.11,.1,.5,1.1],[-1.9,38.6,.1,.3,0],[38.23,42.67,.28],[49.53,42.67,.28],
 [-1.28,43.02,.78,.18,1.361],[-1.32,43.8,.35,.8,0],[3.88,43.9,.44,.23,.785],[48.75,44.15,.7,.2,0],[37.3,44.45,2.8,.3,0],[43.35,44.45,1.8,.1,0],[28.28,46.98,.15,2.95,0],[50.48,47.22,.06],[-7.82,51.35,.99,.31,.524],
 [-7.12,51.35,.09,.16,.785],[28.5,52.1,.79,.19,1.466],[-8.2,51.98,.3,.09,.785],[8.69,52.44,.36,.76,1.1],[8.2,52.83,.28,.91,1.047],[9.71,52.9,.17,1.17,1.047],[11.05,53.77,.14,.38,.628],[-44.95,54.25,1.9,.1,0],
 [-37.85,54.25,1.5,.1,0],[29.78,54.48,.27,.1,.471],[28.48,54.63,.15,.35,0],[-49.4,54.7,.1,.4,0],[-39.4,55.23,.9,.25,0],[-28.57,55.7,.45,.12,1.1],[-31.4,56,.3,.1,0],
 [-31.42,56.8,.25,.1,0],[6.55,57.65,.19,.12,.785],[5.96,57.99,.4,.19,1.257],[-11.68,58.37,.26,.13,1.257],[7.25,58.35,.19,.12,.785],[-31.38,58.4,.25,.1,0],[-31.35,59.15,.3,.2,0],
 [28.35,59.85,.21,.46,.314],[28.38,59.48,.17],[-12.21,59.61,.14],[-49.85,60,.2,.3,0],[-13.5,60.28,.51,.35,.733],[-31.42,60.8,.25,.1,0],[16.5,61.18,.31,1.01,.419],
 [13.16,61.18,.12],[13.1,62.27,.44,.19,.838],[34.4,62.35,.1,.2,0],[-14.66,62.45,.15,.27,.942],[-15.25,63.05,.1,.2,0],[15.39,63.19,.21],[-12.68,63.75,.16,.27,.471],[-49.85,64,.2,.3,0],
 [-12.58,64.47,.62,.22,1.257],[28.05,64.41,.21,.1,.471],[26.35,64.48,1.1,.15,0],[16.66,65.06,.79,.41,.471],[35.3,66,.1,.3,0],[-49.85,68,.2,2.2,0],[16.65,69,.7,.4,0],[26.35,69.53,1.1,.15,0],[28.05,69.59,.1,.21,1.1],
 [28.97,71.51,.4,.29,.157],[28.5,71.9,.07,.21,.471],[-49.85,72,.2,.3,0],[-30.73,73.15,.25,.1,0],[-29.88,73.15,.25,.1,0],[35.3,73.6,.1,.3,0],[8.38,74.3,.37,.09,.785],[8.57,74.01,.34,.12,1.1],[8.82,73.82,.37,.21,.157],
 [9.15,73.92,.3,.15,0],[35.38,74.6,.07,.23,.471],[-12.9,74.68,.09,.16,.785],[36.7,74.75,.3,.1,0],[8.92,75.73,.17,.49,.681],[-49.85,76,.2,.3,0],[36.7,77.25,.3,.1,0],[13.86,77.7,.97,.31,.89],
 [35.38,77.4,.23,.09,.785],[12.68,78.55,.37,.09,.785],[-12.4,78.85,.19,.12,.785],[-12.22,79.5,.3,1,.785],[34.46,79.21,.19,.09,.785],[-11.6,79.7,.2,.1,0],[10.98,80.45,.51,.07,.89],[28.25,80.93,.1,1.25,0],
 [-9.19,81.4,.17,1.22,1.047],[-51.67,81.58,.25,.85,0],[8.15,81.78,.32,.1,.471],[28.35,81.8,.1],[35.44,81.99,.4,.16,.785],[-6.5,82.88,.23,.44,.785],[35.3,84.2,.1,.3,0],[28.28,86.6,.15,2.5,0]]
const poserCorps31=()=>{if(corps31.la)return;corps31.la=true;const P=doors.filter(d=>!d.inside&&d.z>20&&d.x>-900);for(const [x,z,a9,b9,r9] of corps31){if(b9===undefined)post(x,z,a9);else meuble(x,z,a9,b9,r9);if(P.some(d=>hypot(d.x-x,d.z-z)<2.4)||z<31.2&&abs(x)<3.6||x<-52||abs(z-33.6)<.3&&abs(x-4.7)<.8)solids.at(-1).mou=true}}
//@@ seuils.js
'use strict'
const seuils8={R:.52,h:2.2,W:.658,larg:1.66,vantail:1.08,ouvert:1.62}
for(const F of Object.values(foyers)){
 Object.assign(F,F.tour?{haut:.13,z0:.41,z1:1.62,av:-.66}:{haut:.16,z0:.2,z1:1.6,av:F.ou[0]==='rue'?-.66:-.5});F.zv=F.z0+.04;F.haute=F.arc?seuils8.h-seuils8.R:seuils8.h;F.w=seuils8.vantail;F.h=F.haute-F.haut+(F.arc?F.w/2+.02:.02)
 F.sol8=(u,z)=>{const p=F.at(F.u+u,z);return ground(p.x,p.z)-F.y};F.pave8=(u,z)=>(F.ou[0]==='descente'?min(F.sol8(u-.18,z),F.sol8(u+.18,z)):F.sol8(u,z))+(F.ou[0]==='rue'&&z>-.53?.082:0)
 F.degres=max(0,Math.round((F.haut-F.pave8(0,F.av-.9))/.165)-1);F.bord8=F.av-.28*F.degres
}
const lieu8=M=>{const m=M.m,k=1/(M.s*M.s);return (P,v)=>{const x=P[v*3]-m[3],y=P[v*3+1]-m[7],z=P[v*3+2]-m[11];return [(m[0]*x+m[4]*y+m[8]*z)*k,(m[1]*x+m[5]*y+m[9]*z)*k,(m[2]*x+m[6]*y+m[10]*z)*k]}}
function creuser8(M,i0,cotes,saute=[0,0]){
 const I=M.idx,ou=lieu8(M),fin=[],vus=new Map(),e=1e-4
 const entre=(v,w,u,c)=>{const q=(v<w?v+','+w:w+','+v)+'|'+c;if(vus.has(q))return vus.get(q);if(M.n>=M.cap)M.grow();const n=M.n++;for(const [t,l] of M.sets()){const A=M[t];for(let i=0;i<l;i++)A[n*l+i]=A[v*l+i]+(A[w*l+i]-A[v*l+i])*u}vus.set(q,n);return n}
 for(let i=i0;i<I.length;i+=3){
  const T3=[I[i],I[i+1],I[i+2]];if(T3[0]>=saute[0]&&T3[0]<saute[1]){fin.push(...T3);continue}
  let reste=T3.map(v=>[v,ou(M.P,v)]);const bouts=[],loin=([a,b,c,d])=>reste.map(([,p])=>a*p[0]+b*p[1]+c*p[2]+d);if(cotes.some(q=>loin(q).every(d=>d<e))){fin.push(...T3);continue}
  for(let c=0;c<cotes.length&&reste;c++){
   const D=loin(cotes[c]);if(D.every(d=>d>-e))continue;if(D.every(d=>d<e)){reste=null;break}
   const dans=[],hors=[];reste.forEach((q,j)=>{const n=(j+1)%D.length,p=D[j],r=D[n];if(p>-e)dans.push(q);if(p<e)hors.push(q);if(p>=e&&r<=-e||p<=-e&&r>=e){const v=entre(q[0],reste[n][0],p/(p-r),c),w=[v,ou(M.P,v)];dans.push(w);hors.push(w)}})
   if(hors.length>2)bouts.push(hors);reste=dans.length>2?dans:null
  }
  if(!reste){fin.push(...T3);continue}
  for(const b of bouts)for(let j=1;j<b.length-1;j++)fin.push(b[0][0],b[j][0],b[j+1][0])
 }
 I.length=i0;for(const v of fin)I.push(v)
}
const vide8=(F,za,zb,jeu=.015)=>{
 const R=seuils8.R+jeu,t=F.haute,L=[[1,0,0,R],[-1,0,0,R],[0,1,0,.03-F.haut],[0,0,1,-za],[0,0,-1,zb]];if(!F.arc)return [...L,[0,-1,0,t+jeu]]
 for(let i=0;i<12;i++){const v=-PI/2+PI*(i+.5)/12,s=sin(v),c=cos(v);L.push([-s,-c,0,R*cos(PI/24)+c*t])}return L
}
const boite8=(W,y0,y1,z0,z1)=>[[1,0,0,W],[-1,0,0,W],[0,1,0,-y0],[0,-1,0,y1],[0,0,1,-z0],[0,0,-1,z1]]
function effeuiller8(M,f0,W,H){const N=M.feuillu;if(!N)return;const ou=lieu8(M),I=N.idx,fin=[];for(let i=f0;i<I.length;i+=6){let dedans=false;for(let j=0;j<6;j++){const p=ou(N.P,I[i+j]);if(abs(p[0])<W&&p[1]<H&&p[2]<.3&&p[2]>-.6)dedans=true}if(!dedans)for(let j=0;j<6;j++)fin.push(I[i+j])}I.length=f0;for(const v of fin)I.push(v)}
const pan8=(M,pts,want,c,l,{k=null,g=0}={})=>{const de=M.n;craft.face(M,pts,want,c,l,k);if(g)for(let i=de;i<M.n;i++)M.F[i*2+1]=g}
function cadre8(M,F){
 const {R}=seuils8,{haut:y0,haute:top}=F,z0=F.tour?.62:F.z0,za=-.17,zm=(za+z0)/2,D=z0-za,n=4,H=(top-y0)/n,mortier=0xa8957a,e=F.tour?.30:.28
 for(const s of [-1,1]){
  for(let j=0;j<n;j++){const w=F.tour?.30:.26+(j%2)*.05;M.box(s*(R+w/2),y0+H*(j+.5),zm,w,H-.012,D,j%2?0xcbb08a:limestone,2,{skip:'b',fade:j?1:.8})}
  M.box(s*(R+.13),(y0+top)/2,zm+.01,.22,top-y0,D-.02,mortier,2,{skip:'btu'})}
 if(F.arc)M.at(0,top,0,0,()=>arc8(M,R,e,za,z0,F.tour?z0:0,{n:11}))
 else{M.box(0,top+.13,zm-.01,2*R+.6,.26,D+.02,limestone,2,{skip:'b'});M.box(0,top+.15,za-.03,.24,.34,.10,0xcbb08a,2,{skip:'b',taper:-.12})}
}
function marche8(M,F){
 const w=seuils8.larg,{haut:y0,av,degres:n}=F,bas=min(...[-1,0,1].map(u=>F.pave8(u*w/2,F.bord8-.2))),g=F.pave8(0,av-.9)
 const zr=F.tour?.3:.01;M.box(0,(y0+bas-.12)/2,(av+zr)/2,w,y0-bas+.12,zr-av,limestone,10,{skip:'bu',fade:.78})
 for(let i=1;i<=n;i++){const y=y0-i*(y0-g)/(n+1);M.box(0,(y+bas-.12)/2,av-.28*i+.15,w+.16*i,y-bas+.12,.30,i%2?0xcbb596:limestone,10,{skip:'bu',fade:.8})}
}
function paillasson8(M,F){
 const y=F.haut;M.box(0,y-.034,F.zv/2-.03,2*seuils8.R+.03,.092,F.zv+.10,0xe6d2ae,10,{skip:'bu'})
 tapis8(M,0,F.tour?-.44:-.27,.86,.30,paille8(F.c),{y,ep:.026,pas:.055})
}
function vestibule8(M,F){
 const {W}=seuils8,{haut:y0,z0,z1,c:t}=F,H=2.36,g=-.13
 pan8(M,[[-W,y0,z0],[W,y0,z0],[W,y0,z1],[-W,y0,z1]],[0,1,0],0xa9713f,11,{k:[1,1,.8,.8],g});pan8(M,[[-W,H,z0],[W,H,z0],[W,H,z1],[-W,H,z1]],[0,-1,0],0x6a4430,3,{k:[.6,.6,.9,.9],g:-.06})
 for(const s of [-1,1]){pan8(M,[[s*W,y0,z0],[s*W,y0,z1],[s*W,H,z1],[s*W,H,z0]],[-s,0,0],0xf0cf9a,1,{k:[.62,.86,1.05,.72],g});M.box(s*(W-.018),y0+.07,(z0+z1)/2,.036,.14,z1-z0,0x6a4027,3,{skip:'fbu'})}
 pan8(M,[[-W,y0,z1],[W,y0,z1],[W,H,z1],[-W,H,z1]],[0,0,-1],0xd9b27e,1,{k:[.6,.6,.9,.9],g})
 const n=8,L=1.14,zt=z1-(F.tour?.06:.10),p=i=>[-L/2+L*i/n,zt+(i%2?.05:-.02)];for(let i=0;i<n;i++){const [a,za]=p(i),[b,zb]=p(i+1),k=i%2?[.74,.86,1.04,.9]:[.86,.7,.88,1.04]
  pan8(M,[[a,y0+.05,za],[b,y0+.05,zb],[b,2.12,zb],[a,2.12,za]],[0,0,-1],i%4===3?mixColor(t,0xffffff,.22):t,9,{k,g:-.18});M.box((a+b)/2,y0+.13,min(za,zb)-.012,L/n*.6,.06,.012,0xe8bf5a,0,{glow:-.2,skip:'btu'})}
 M.cyl(0,2.15,zt+.01,.022,.022,1.24,brass,0,7,{rz:PI/2});tapis8(M,0,(z0+z1)/2+.06,.74,.72,[mixColor(t,0,.3),0xd9b05a,t],{y:y0,ep:.022,pas:.05})
 M.at(.36,1.72,z1-.24,0,()=>{M.cyl(0,.42,0,.008,.008,.36,iron,0,4);M.lathe(0,0,0,[[.06,0],[.078,.17]],0xffdf9a,0,6,{glow:-.95});M.lathe(0,.17,0,[[.098,0],[.026,.075],[0,.11]],iron,0,6);M.lathe(0,-.03,0,[[.045,0],[.078,.03]],iron,0,6)})
}
{
 let ici=null;const porte=craft.door,batir=buildHouse
 const loge=M=>M.m[3]<-60?null:Object.values(foyers).find(F=>!F.tour&&abs(F.X-M.m[3])<.02&&abs(F.Z-M.m[11])<.02&&abs(F.y-M.m[7])<.02)
 craft.door=(M,x,w,h,c,r,o={})=>{
  if(!ici)return porte(M,x,w,h,c,r,o);const F=ici,n=M.n;M.at(F.u,0,0,0,()=>cadre8(M,F));F.cadre=[n,M.n]
  if((o.canopy??null)!==null){for(const s of [-1,1])M.box(F.u+s*(seuils8.R+.42),F.haute+.36,-.42,.08,.09,.95,oak,3,{rx:.62});M.at(F.u,seuils8.h+.72,-.42,0,()=>craft.slope(M,2*seuils8.R+1.25,1.05,.42,o.canopy))}
  if(o.lamp)craft.bracketLamp(M,F.u+seuils8.R+.66,h*1.06)
 }
 buildHouse=(M,o={})=>{
  const F=o.creux||o.shop?null:loge(M),i0=M.idx.length,f0=M.feuillu?.idx.length||0,q=o.creux?.marge&&o.creux;if(!F){const h=batir(M,o);if(q)M.at((q.x0+q.x1)/2,0,0,0,()=>effeuiller8(M,f0,(q.x1-q.x0)/2+.05,q.h+.06));return h}ici=F;let h;try{h=batir(M,o)}finally{ici=null}
  M.at(F.u,0,0,0,()=>{creuser8(M,i0,vide8(F,-.7,F.z0+.02),F.cadre);creuser8(M,i0,boite8(seuils8.W+.02,F.haut-.03,2.4,F.z0,F.z1+.02),F.cadre);effeuiller8(M,f0,seuils8.R+.2,seuils8.h+.1);marche8(M,F);paillasson8(M,F);vestibule8(M,F)})
  return h
 }
}
const percerTours8=(M,i0)=>{for(const F of Object.values(foyers))if(F.tour)M.at(F.X,F.y,F.Z,F.ry,()=>creuser8(M,i0,vide8(F,-.3,F.z0+.4,.01)))}
for(const F of Object.values(foyers)){const l=seuils8.larg+.16*F.degres,p=F.at(F.u,(F.bord8+.02)/2);meuble(p.x,p.z,l,-F.bord8,F.ry);if(F.tour)for(const s of [-1,1]){const q=F.at(s*(seuils8.R+.1),0);post(q.x,q.z,.17)}}
{
 const vivre=vieDuJour,fond=F=>F.z0+.62,hausse=(F,z)=>{const g=F.sol8(0,z),k=clamp((z-F.bord8+.34)/(.34+.28*F.degres+.02));return max(0,mix(0,F.haut-g,ease(k)))}
 const passe8=(n,e,d,F)=>{
  const k=foyerDe(n.id),sort=e.etat==='sort';e.t+=d;ouvrePorte(k,.55);journees.compte++
  if(!e.voie8){const p=sort?seuil7(F):[n.x,n.z],c=F.at(F.u,F.bord8-.34),o=F.at(F.u,fond(F)),L=[[p[0],p[1]],[c.x,c.z],[o.x,o.z]];if(sort)L.reverse();e.voie8=L;e.long8=hypot(L[1][0]-L[0][0],L[1][1]-L[0][1]);e.tout8=e.long8+hypot(L[2][0]-L[1][0],L[2][1]-L[1][1]);e.fait8=0}
  tourneVers(n,sort?F.ry:F.ry+PI,d,7);if(e.t<.6){n.reel=0;n.action='repos';return true}
  const s=min(e.tout8,e.fait8+1.15*d),L=e.voie8,u=s<e.long8?[0,s/max(.01,e.long8)]:[1,(s-e.long8)/max(.01,e.tout8-e.long8)],[a,b]=[L[u[0]],L[u[0]+1]],x=mix(a[0],b[0],u[1]),z=mix(a[1],b[1],u[1]),dx=x-F.X,dz=z-F.Z,v=dx*sin(F.ry)+dz*cos(F.ry)
  if(v<.05&&chevauche(x,z,n.r*.7,disques)){n.reel=0;n.action='repos';e.b=(e.b||0)+d;if(e.b>7&&sort){e.b=0;e.voie8=null;n.haut=0;n.absent=true;e.etat='chez';e.reste=4}return true}
  e.fait8=s;n.x=x;n.z=z;n.haut=hausse(F,v);n.reel=1.15;n.action='marche';n.voile=clamp((fond(F)-v)/.45+.02);if(s<e.tout8)return true
  e.voie8=null;n.haut=0;if(!sort){arrive7(n,k);return true}
  n.voile=1;e.etat='revient';e.b=0;n.cible=null;n.wave=n.close<7?1.4:0;if(n.close<9&&rand()<.6)dire(n,mot(n,lens.night>.6?'nuit':lens.dusk>.6?'soir':'salut'));return true
 }
 vieDuJour=(n,d)=>{const e=n.jour,F=e&&!e.dedans&&(e.etat==='seuil'||e.etat==='sort')&&foyers[foyerDe(n.id)];if(!F){if(e?.voie8)e.voie8=null;return vivre(n,d)}return passe8(n,e,d,F)}
}
//@@ parlaporte.js
'use strict'
const rue8={W:1760,H:1392,tx:.9,bas:-.91,haut:.514,pres:2.4,oeil:1.8,plan:1.6,loin:640,pas:36,rt:null,cam:null,mat:null,lieu:'',heure:null,prises:0,ms:0}
const heure8=()=>{const r=roomNow;roomNow=null;try{return moodGoal()}finally{roomNow=r}}
function perron8(r){
 if(r.k==='chez'){const F=foyers[r.foyer];return F&&{cle:r.foyer,at:(u,z)=>F.at(F.u+u,z),y:F.y+F.haut,bord:F.tour?.62:.45}}
 const p=portes.find(p=>p.id===r.k);return p&&{cle:p.id,at:(u,z)=>devant(p.phi,p.u+u,z),y:0,bord:.32}
}
function prendreRue8(r){
 const G=rue8,s=!R.software&&R.capabilities.isWebGL2&&r.porte?.vue&&perron8(r);if(!s)return;const de=performance.now()
 if(!G.rt){const d=new T.DepthTexture(G.W,G.H,T.UnsignedIntType);G.rt=new T.WebGLRenderTarget(G.W,G.H,{colorSpace:T.SRGBColorSpace,generateMipmaps:false,depthTexture:d});G.cam=new T.PerspectiveCamera();G.mat=toile8()}
 const c=G.cam,n=G.pres-.01,recul=G.pres-s.bord,ici=(z,y)=>{const o=s.at(0,z),w=toWorld(o.x,o.z);return V(w.x,y,w.z)},pied=s.at(0,-1.6),[k,m]=heure8();c.position.copy(ici(recul,s.y+G.oeil));c.up.set(0,1,0);c.lookAt(ici(-6,s.y+G.oeil));c.updateMatrixWorld()
 c.near=n;c.far=G.loin;c.projectionMatrix.makePerspective(-n*G.tx,n*G.tx,n*G.haut,n*G.bas,n,G.loin);c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
 const z=zones.find(q=>!q.room&&inside(q,pied.x,pied.z,.05))||zones[3],on=new Set(('sol '+enVue(z.k,pied.x,pied.z)).split(' ')),vus=[],voir=(o,v)=>{if(o){vus.push([o,o.visible]);o.visible=v}}
 for(const o of town.children){const q=o.userData.part||o.userData.q;if(o.userData.reperes9||q)voir(o,!o.userData.reperes9&&on.has(q))}
 for(const p of new Set([a,b,...crew||[]])){voir(p.root,false);voir(p.shadow,false)}voir(backdrop,true);voir(vista,true);for(const o of reperes?[reperes]:[])voir(o,false)
 const eaux=[brine.mat?.uniforms.uOn,soils.uniforms?.uClear].filter(Boolean).map(u=>[u,u.value]),mats8=[soils.skin,soils.peau].filter(Boolean).map(q=>[q.specular,q.specular.clone()]);for(const [u] of eaux)u.value=0;for(const [q] of mats8)q.multiplyScalar(.01)
 const L=[lens.dusk,lens.night,lens.indoor],A=[airs.uDusk.value,airs.uNight.value,airs.uGlow.value,shine.value],fond=world.background,w=ici(-3,0),j=toWorld(-9-3*k,-10)
 lens.dusk=k;lens.night=m;lens.indoor=0;airs.uDusk.value=k;airs.uNight.value=m;airs.uGlow.value=clamp(k*1.5-.62)*.8+m*.3;shine.value=1-.5*m;daylight();if(r.sky)world.background=r.sky
 vista.position.set(w.x,0,w.z);if(skyDome)skyDome.position.set(w.x,0,w.z);if(shadowSun){shadowSun.position.set(w.x+j.x,s.y+18-8*k*(1-m),w.z+j.z);shadowSun.target.position.set(w.x,s.y,w.z);shadowSun.target.updateMatrixWorld()}
 try{R.setRenderTarget(G.rt);if(!G.rt.isXRRenderTarget){G.rt.isXRRenderTarget=true;G.rt.texture.colorSpace=R.outputColorSpace}R.render(world,c)}finally{
  R.setRenderTarget(null);for(const [o,v] of vus)o.visible=v;for(const [u,v] of eaux)u.value=v;for(const [q,v] of mats8)q.copy(v);[lens.dusk,lens.night,lens.indoor]=L;[airs.uDusk.value,airs.uNight.value,airs.uGlow.value,shine.value]=A;world.background=fond;daylight()}
 const U=G.mat.uniforms;U.uVue.value=G.rt.texture;U.uFond.value=G.rt.depthTexture;U.uGain.value=mix(1.22,1,max(m,k*.6));r.porte.vue.material=G.mat
 Object.assign(G,{lieu:s.cle,heure:[k,m],prises:G.prises+1,ms:performance.now()-de})
}
const perimee8=r=>{const G=rue8,s=perron8(r);if(R.software||!s||!r.porte?.vue)return false;if(G.lieu!==s.cle||r.porte.vue.material!==G.mat)return true;const [k,m]=heure8();return abs(k-G.heure[0])+abs(m-G.heure[1])>.09}
listeners.push((nom,e)=>{if(nom==='town'&&!e.open)rue8.rt?.dispose()})
function toile8(){
 const G=rue8,f=v=>v.toFixed(4),D0=G.pres,n=D0-.01,oeil=new T.Matrix4(),mat=new T.ShaderMaterial({uniforms:{uVue:{value:null},uFond:{value:null},uOeil:{value:V(0,0,0)},uGain:{value:1}},
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D uVue;uniform highp sampler2D uFond;uniform vec3 uOeil;uniform float uGain;varying vec3 vP;
float pres8(vec2 v){vec2 o=step(abs(v-.5),vec2(.499));return o.x*o.y*mix(${(1/n).toFixed(6)},${(1/G.loin).toFixed(6)},texture2D(uFond,v).r);} // l'inverse de la distance ; hors de l'image, rien
void main(){
 vec3 E=vec3(-uOeil.x,uOeil.y,uOeil.z-${f(G.plan)}),D=vec3(-vP.x,vP.y,vP.z-${f(G.plan)})-E;D/=max(D.z,1e-3);
 vec2 k=1./vec2(${f(2*G.tx)},${f(G.haut-G.bas)}),A=(D.xy-vec2(${f(-G.tx)},${f(G.bas)}))*k,B=(vec2(-vP.x,vP.y-${f(G.oeil)})-${f(D0)}*D.xy)*k;
 float w=${f(1/D0)},w0=w,s,sa=0.,bon=0.,cote=0.;bool devant=true,pris=false;
 for(int i=1;i<=${G.pas};i++){
  w=pow(1.-float(i)/${f(G.pas)},1.6)*${f(1/D0)}+1e-4;s=pres8(A+B*w);
  if(w<s){
   if(devant){float h=w0,b=w;for(int j=0;j<6;j++){float m=.5*(h+b),q=pres8(A+B*m);if(m<q){b=m;s=q;}else h=m;}w=b;}
   if(devant||s>sa*.92){if(1./w-1./s<.16+.04/w){pris=true;break;}if(devant)sa=s;}
   else{ // on ressort de derrière l'objet, déjà plus loin que le fond : on prend le fond au ras de son bord
    float h=w0,b=w;for(int j=0;j<6;j++){float m=.5*(h+b),q=pres8(A+B*m);if(q<sa*.92){b=m;s=q;}else h=m;}
    if(bon==0.)bon=b;if(1./b-1./s<.9+.1/b){w=b;cote=1.;pris=true;break;}sa=s;
   }
   devant=false;
  }else devant=true;
  w0=w;
 }
 if(!pris&&bon>0.){w=bon;cote=1.;} // rien n'a été pris là : le fond voisin en tient lieu
 vec2 v=clamp(A+B*w-cote*normalize(B+1e-6)*vec2(${(3/G.W).toFixed(6)},${(3/G.H).toFixed(6)}),.003,.997), // trois points plus loin que le bord : aucune frange de l'objet
  p=vec2(${(.7/G.W).toFixed(6)},${(.7/G.H).toFixed(6)});
 vec3 c=.25*(texture2D(uVue,v+p).rgb+texture2D(uVue,v-p).rgb+texture2D(uVue,v+vec2(p.x,-p.y)).rgb+texture2D(uVue,v-vec2(p.x,-p.y)).rgb);
 gl_FragColor=vec4(c*mix(uGain,.86,smoothstep(.62,1.,min(c.r,min(c.g,c.b)))),1.); // plus clair que la salle, sans brûler les blancs
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});mat.oeil8=(m,c)=>{mat.uniforms.uOeil.value.setFromMatrixPosition(c.matrixWorld).applyMatrix4(oeil.copy(m.matrixWorld).invert());mat.uniformsNeedUpdate=true}
 return mat
}
//@@ sas.js
'use strict'
let sas9=null
rooms.cour.sortie=4.2
const bouches9=r=>r.bouches9??=[...(r.issues||[]).map(q=>({q,w:q.w/2,ici:(x,z)=>dansMur(r,q,x,z),la:(X,Z)=>dansVille(r,q,X,Z)})),
 ...r.porte?[{q:r.porte,w:r.porte.w/2,ici:(x,z)=>[r.x-x,r.z0-z],la:(X,Z)=>({x:r.x-X,z:r.z0-Z})}]:[]].map(b=>{const o=b.la(0,0),p=b.la(0,1);b.cap=atan2(o.x-p.x,o.z-p.z);return b})
function tenirSas9(d){
 const r=roomNow,c=controls();if(sas9&&sas9.r!==r)sas9=null
 if(elan8.court&&elan8.cap!==null&&!sas9&&!passe&&c.strength>.12){const e=angleDiff(c.dir,elan8.cap);elan8.cap=abs(e)<3.2*d?null:elan8.cap+Math.sign(e)*3.2*d}
 if(!r||passe||veiled||pastime)return
 const vers=manche8().dir-gateAngle,avant=toTown(a.prevX,a.prevZ)
 for(const b of bouches9(r)){
  if(b.q.clef&&!ouvert9(b.q))continue
  const [X,Z]=b.ici(here.x,here.z)
  if(sas9?.q===b.q){
   if(c.strength<.12)sas9.leve=true
   const o=b.la(0,.6);sas9.tenu=ordre8()&&cos(angleDiff(c.dir-gateAngle,atan2(here.x-o.x,here.z-o.z)))>.85?sas9.tenu+d:0
   if(Z<-1.75||abs(X)>b.w+1.1||sas9.tenu>(sas9.leve?.2:2.4))sas9=null}
  const clos=sas9?.q===b.q,seuil=clos?-.1:-.3;if(abs(X)>=b.w||Z<=seuil||!clos&&cos(angleDiff(vers,b.cap))>(sas9?.9:.42))continue
  const Z0=b.ici(avant.x,avant.z)[1],z=max(Z0,seuil);if(Z>z){const p=b.la(X,z),w=toWorld(p.x,p.z);a.x=w.x;a.z=w.z;here=p}
 }
}
{const passer=franchir9,poser=entrer9,venir=arrive,avant=pousse
 franchir9=(r,q)=>{if(sas9?.q!==q)passer(r,q)}
 entrer9=(v,j,r)=>{poser(v,j,r);sas9={q:j,r:v,leve:false,tenu:0};garderElan8(a.h,true)}
 arrive=r=>{const p=venir(r);if(r.porte)sas9={q:r.porte,r,leve:false,tenu:0};return p}
 pousse=d=>{tenirSas9(d);avant(d)}}
{const attendre=attente7;attente7=d=>{const r=chez7.salle,q=r?.arrive;if(q&&q.t<=d&&hypot(here.x-r.x,here.z-r.z0)<2.6)q.t=d+.4;attendre(d)}}
//@@ biens.js
'use strict'
const biens={liste:{},ici:null,premier:null,a:{},caisse:0,jour:0,vues:null,entrees:0,ms:0}
const jour11=()=>{const d=new Date();return floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)}
const usages11={chez:{nom:'Chez toi',dit:'Personne d\u2019autre que toi. Tu y poses ce que tu veux.'},loue:{nom:'Loué',dit:'Un locataire l\u2019habite et règle son loyer chaque jour.'},expo:{nom:'Exposition',dit:'Tes plus belles armures y sont montrées, et l\u2019on paie pour les voir.'}}
{
 const B=biens,liste=(v,ok)=>Array.isArray(v)?v.filter(ok):[],objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},propre=f=>({le:floor(+f.le||0),usage:Object.hasOwn(usages11,f.usage)?f.usage:'chez'})
 const lire=v=>{v=objet(v);B.premier=typeof v.premier==='string'?v.premier:null;B.caisse=clamp(floor(+v.caisse||0),0,99999);B.jour=floor(+v.jour||0);B.a={};B.inconnus={};for(const [k,f] of Object.entries(objet(v.a)))if(f&&typeof f==='object')if(Object.hasOwn(B.liste,k))B.a[k]=propre(f);else B.inconnus[k]=f}
 lire(keep.get('biens',null));B.valeur=()=>({a:{...B.inconnus,...B.a},premier:B.premier,caisse:B.caisse,jour:B.jour});B.sauver=()=>keep.set('biens',B.valeur())
 B.aToi=id=>Object.hasOwn(B.a,id)
 B.miens=()=>Object.keys(B.liste).filter(B.aToi)
 const poses=keep.get('nid',null)?.salles||{},decors=keep.get('etages',null)?.decor||{}
 const relire=k=>liste(poses[k],o=>nidGoods[o?.k]&&[o.x,o.z,o.h].every(v=>Number.isFinite(v)&&abs(v)<40)).slice(0,120),decorDe=k=>{const d={};for(const g in decors9){const v=decors[k]?.[g];if(typeof v==='string'&&Object.hasOwn(decors9[g],v))d[g]=v}return d}
 B.ajouter=(id,o)=>{
  const rang=Object.keys(B.liste).length,b=B.liste[id]={id,rang,ang:0,tient:0,monte:0,...o},v=B.inconnus[id]
  if(v){delete B.inconnus[id];B.a[id]=propre(v);b.monte=1}
  const P=b.F=seuil11(o.porte);b.at=P.at
  let j=0;for(const [k,q] of Object.entries(o.pieces))piece11(b,k,q,j++);b.salle=o.salle||Object.keys(o.pieces)[0];for(const p of o.passages||[])passage11(...p)
  const p=P.at(0,P.bord8-.6);b.entree={id:'bien-'+id,bien:id,get name(){return B.aToi(id)?o.nom:'Visiter · '+o.nom},x:p.x,z:p.z,facing:P.ry,reach:1.35,open:()=>B.entrer(id)};doors.push(b.entree)
  const l=seuils8.larg+.16*P.degres,m=P.at(0,(P.bord8+.02)/2);if(o.marche!==false)meuble(m.x,m.z,l,-P.bord8,P.ry)
  const q=quarter;quarter=o.q;o.obstacles?.(b);for(const [fn,cache,sauf] of [[o.facade,o.cache,o.sauf],[o.terrasse,o.cacheTerrasse||o.cache]])if(fn){chantier(M=>fn(M,b),o.options||{});works.push(()=>{const m=town.children.at(-1);for(const o of [m,m.userData.menus])if(o){if(cache)o.userData.cache11=cache;if(sauf)o.userData.sauf11=sauf}})}
  works.push(()=>{const h=P.at(-P.w/2,P.zv),g=b.pivot=group(town,h.x,P.y+P.haut,h.z);g.rotation.y=P.ry;const M=new Menuisier();if(o.vantail)o.vantail(M,P);else battant(M,P.w,P.h,P.arc,P.c);M.build(g,{cast:false});affiche11(b)});quarter=q
  return b
 }
 function piece11(b,k,q,j){
  if(!nidLieux.includes(k))nidLieux.push(k)
  const x=-380-80*b.rang,z=60+60*j,r=rooms[k]={k,bien:b.id,walls:[],issues:[],fixes:[],libres:[],name:q.titre,h:3.2,zoom:7,x,z,...q};Object.assign(r,{x0:x-r.w/2,x1:x+r.w/2,z0:z-r.d/2,z1:z+r.d/2})
  r.origine={plafond:'solives',rideau:'aucun',porte:'assortie',...q.origine};etages.decor[k]=B.aToi(b.id)?decorDe(k):{};r.decor={...r.origine,...etages.decor[k]}
  if(B.aToi(b.id))(nid.salles??={})[k]=relire(k)
  permis9[k]=q.murs||['nord','est','ouest','sud'].filter(c=>q.cotes[c]&&!q.cotes[c].libre);fixes29[k]=q.prises||{};if(q.plat){drapes10.avecPlafond.push(k);formePlafond9[k]=r=>[{P:[[-r.w/2,r.h-.01,-r.d/2],[r.w/2,r.h-.01,-r.d/2],[r.w/2,r.h-.01,r.d/2],[-r.w/2,r.h-.01,r.d/2]],plan:[0,-1,0,-(r.h-.10)]}]}
  if(Object.values(q.cotes).some(c=>c.fenetres?.length)&&!q.sansRideaux)drapes10.avecRideaux.push(k)
  const pare=q.surDecor;r.surDecor=function(g){pare?.call(this,g);parer9(this,g)};r.enter=()=>{nidR=r;nidBuild();for(const g of r.hauts||[])if(!g.userData.plafond)g.userData.charpente?.();parer9(r);q.venir?.(r)}
  if(q.vue){const [X,Z,h,cap,voit]=q.vue;alentour9.lieux[k]={x:X,z:Z,h,cap,vif:voit};for(const c in q.vues||{})alentour9.lieux[k+'/'+c]={x:X,z:Z,h,cap,vif:q.vues[c]}}
  r.zones11=[...(q.sols9?.(r)||[{x0:r.x0+.55,x1:r.x1-.55,z0:r.z0+.55,z1:r.z1-.55}]).map(z=>({k,m:9,room:true,name:r.name,...z})),...r.cotes.sud&&k===(b.salle??k)&&r.porte?[{k,room:true,seuil:true,x0:x-.2,x1:x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name}]:[]]
  return r
 }
 function passage11(a9,cote,u,w,h,genre,b9,cote2,u2,w2,h2,o={}){
  const retour={monte:'descend',descend:'monte',porte:'porte'}[genre],{retour:_,...tous}=o,A={vers:b9,cote,u,w,h,genre,...tous},C={vers:a9,cote:cote2,u:u2,w:w2,h:h2,genre:retour,...(o.retour||tous)}
  for(const [k,q] of [[a9,A],[b9,C]]){const r=rooms[k],L=q.genre==='porte'?1.9:3.0,p=dansVille(r,q,0,(L-1.05)/2),ry=cotes9[q.cote][2];r.issues.push(q);q.long=L;r.zones11.push({k,room:true,issue:true,m:9,x:p.x,z:p.z,w:q.w/2-.40,d:(L+1.05)/2,c:cos(ry),s:sin(ry),name:r.name})}
 }
 {const batir=batir9;batir9=r=>{if(!r?.bien)return batir(r);if(r.bati)return
  const L=[lamps,chimneys,fires,pools,bancs].map(a=>[a,a.length]),n=solids.length,w=works.length,q=quarter;quarter=r.k;r.hauts=[];try{r.avant11?.(r);batir(r);for(const f of works.splice(w))f()}finally{quarter=q;for(const [a,k] of L)a.length=k}
  r.solides11=solids.slice(n);for(const o of town.children)if(o.userData.q===r.k)o.visible=roomNow===r;seen=''}}
 B.ouvrir=id=>{
  const b=B.liste[id];if(B.ici&&B.ici!==id)B.fermer();if(B.ici===id)return;const de=typeof performance==='object'?performance.now():0;B.ici=id;b.zones11=[];b.portes11=[]
  for(const k in b.pieces){const r=rooms[k];b.zones11.push(...r.zones11);if(!B.aToi(id)){etages.decor[k]={};r.decor={...r.origine};(nid.salles??={})[k]=(b.meubles?.[k]||[]).map(o=>({...o}))}}
  zones.push(...b.zones11);batir9(rooms[b.salle]);boutons11(b);B.entrees++;B.ms=(typeof performance==='object'?performance.now():0)-de
 }
 function boutons11(b){
  for(const d of b.portes11){const i=doors.indexOf(d);if(i>=0)doors.splice(i,1);if(nearDoor===d)nearDoor=null}b.portes11=[];const mien=B.aToi(b.id)
  for(const k in b.pieces){const r=rooms[k],[mx,mz]=r.milieu||[0,-.4],d=mien?{id:'amenager-'+k,name:'Aménager',open(){ouvrirAtelier9()}}:{id:'acte-'+b.id,name:'Acheter · '+b.prix+' pièces',open(){B.proposer(b.id)}};b.portes11.push({x:r.x+mx,z:r.z+mz,facing:0,inside:true,sol:0,...d})
   for(const q of r.regards||[])b.portes11.push({id:'regard',name:q[0],x:r.x+q[1],z:r.z+q[2],reach:1.0,facing:0,inside:true,open:()=>speak(q[0],typeof q[3]==='function'?q[3](b):q[3],[['D\u2019accord',hush]])})}
  const r=rooms[b.salle];b.portes11.push({id:'sortir',name:'Sortir',x:r.x,z:r.z0+.6,reach:.95,facing:0,inside:true,sol:0,open:()=>sort()});doors.push(...b.portes11)
 }
 B.boutons=boutons11
 const remettre=()=>{for(const id in B.liste){const b=B.liste[id],mien=B.aToi(id);if(B.ici===id)continue;b.monte=mien?1:0;for(const k in b.pieces){const r=rooms[k];if(mien){(nid.salles??={})[k]??=[];etages.decor[k]??={}}else{if(nid.salles)delete nid.salles[k];etages.decor[k]={}}r.decor={...r.origine,...etages.decor[k]}}if(b.pivot)affiche11(b)}}
 B.relire=v=>{if(roomNow?.bien)leaveRoom(true);if(B.ici)B.fermer();lire(v);remettre()}
 partie.volet('biens',B.relire,B.valeur)
 B.fermer=()=>{
  const b=B.liste[B.ici];if(!b)return;B.ici=null;if(nidR?.bien){for(const g of nidMeshes){town.remove(g);g.traverse(m=>m.geometry?.dispose())}for(const s of nidSolid){const i=solids.indexOf(s);if(i>=0)solids.splice(i,1)}nidMeshes=[];nidSolid=[];nidR=home}
  for(const k in b.pieces){const r=rooms[k];if(r.bati){for(const o of [...town.children])if(o.userData.q===k){town.remove(o);o.traverse(m=>{m.geometry?.dispose?.();if(m.material?.uniforms?.uGraine)m.material.dispose()})}for(const s of r.solides11||[]){const i=solids.indexOf(s);if(i>=0)solids.splice(i,1)}}
   Object.assign(r,{bati:false,walls:[],hung:null,murs:{},hauts:[],plafonds9:[],rideaux9:[],pare9:null,fen:null,rayon:null,porte:b.pieces[k].porte,jours9:null,bouches9:null,solides11:[],flames:null,vifs11:null});for(const q of r.issues)q.pas=null;if(!B.aToi(b.id)&&nid.salles)delete nid.salles[k]}
  for(const [L,X] of [[zones,b.zones11],[doors,b.portes11]])for(const o of X){const i=L.indexOf(o);if(i>=0)L.splice(i,1)}b.zones11=[];b.portes11=[];rangs.n=-1;dehorsN=-1;seen=''
 }
 B.entrer=(id,vite)=>{
  const b=B.liste[id];if(!b||vraiJeu&&!vite&&(passe||veiled)||roomNow)return false;hush();closeSheet();if(a.ride)dismount(a);b.tient=1.6;goal=null
  const va=()=>veil(()=>{if(roomNow||!roam.active)return;B.ouvrir(id);const v=veil;veil=f=>f();try{enterRoom(b.salle)}finally{veil=v}})
  if(vraiJeu&&!vite){const p=b.at(0,b.F.bord8-.42);mene([[p.x,p.z]],b.F.ry+PI,va,2.6)}else va();return true
 }
 {const rendre=ressort;ressort=r=>{if(!r.bien)return rendre(r);const b=B.liste[r.bien],F=b.F,pas=F.bord8-.44,q=pied8((v,u=0)=>F.at(u,v),pas-1.5,pas),p=vraiJeu?F.at(0,pas):q,s=F.at(0,0);passe=null;muette=t+1.1;laisser8('bien-'+b.id,s.x,s.z);garderElan8(gateAngle+F.ry);b.tient=1.2;if(vraiJeu)mene([[q.x,q.z]],F.ry,null);return {x:p.x,z:p.z,h:F.ry,vue:F.ry+vueLibre(q.x,q.z,F.ry)}}}
 {const de=perron8;perron8=r=>{if(!r?.bien)return de(r);const b=B.liste[r.bien],F=b.F;return {cle:'bien-'+b.id,at:(u,z)=>F.at(u,z),y:F.y+F.haut,bord:.5}}}
 {const de=crochet9;crochet9=(r,x,z)=>r?.bien?r.crochet?r.crochet(x,z):r.plafond?r.h-.17:null:de(r,x,z)}
 {const avant=pousse;let vers=0,qui=null;pousse=d=>{
  avant(d);if(B.ici&&roomNow?.bien!==B.ici&&!veiled)B.fermer()
  const m=roomNow?null:manche8();let pres=null
  for(const id in B.liste){const b=B.liste[id],F=b.F,dx=here.x-F.X,dz=here.z-F.Z;if(!b.pivot)continue;b.tient=max(0,b.tient-d);if(!roomNow&&abs(dx)<4&&abs(dz)<4){const u=dx*cos(F.ry)-dz*sin(F.ry),v=dx*sin(F.ry)+dz*cos(F.ry);if(abs(u)<1.3&&v>F.bord8-1.5&&v<.4)b.tient=max(b.tient,.3)
    if(abs(u)<.66&&v>F.bord8-.62&&v<.4&&m.strength>.3&&cos(angleDiff(m.dir-gateAngle,F.ry+PI))>.86)pres=id}
   const but=b.tient>0?1.62:0;if(but&&b.ang<.05&&!b.bruit){b.bruit=true;if(hypot(dx,dz)<13)foley(320,150,.26,.05)}if(!but&&b.ang<.04)b.bruit=false;if(but||b.ang>.001){b.ang+=(but-b.ang)*(1-Math.exp(-d*(but?6.5:3.6)));if(b.ang<.002)b.ang=0;b.pivot.rotation.y=F.ry-b.ang}}
  if(pres&&pres===qui&&!passe&&!veiled&&!sheet&&!speech&&!pastime&&t>muette&&quitte8?.id!=='bien-'+pres){vers+=d;if(vers>.32){vers=0;B.entrer(pres)}}else vers=0;qui=pres
  if(roomNow?.bien)rooms[roomNow.k].vivre?.(roomNow,d)}}
 let suite=0;listeners.push((nom,e)=>{
  if(nom==='room')suite=rooms[e.k]?.bien?t+.9:0
  else if(nom==='tick'||nom==='draw'){if(suite&&t>suite&&B.ici&&roomNow?.bien===B.ici&&!veiled&&!passe&&!etages.route){const b=B.liste[B.ici],k=Object.keys(b.pieces).find(k=>!rooms[k].bati);if(k){batir9(rooms[k]);suite=t+.5}else suite=0}
   if(nom==='draw')onduler11()}
  else if((nom==='round'||nom==='town'&&!e.open)&&B.ici&&!roomNow)B.fermer()
  else if(nom==='town'&&e.open)percevoir11()
  else if(nom==='partie')remettre()
  if(nom==='look'||nom==='town')for(const id in B.liste)if(B.aToi(id)&&B.liste[id].livree!==cleLivree11())affiche11(B.liste[id])})
 const donner=id=>{const b=B.liste[id];B.a[id]={le:jour11(),usage:'chez'};if(!B.jour)B.jour=jour11();for(const k in b.pieces){const r=rooms[k];etages.decor[k]={};(nid.salles??={})[k]??=(b.meubles?.[k]||[]).map(o=>({...o}));r.decor={...r.origine}}}
 B.acheter=id=>{
  const b=B.liste[id];if(!b||B.aToi(id)||purse.coins<b.prix)return false
  donner(id);purse.coins-=b.prix;savePurse();B.sauver();nidSave();sauver9();hudKey='';if(B.ici===id)boutons11(b);signal('bien',{id,k:'achat'});return true
 }
 B.tout=()=>{for(const id in B.liste)if(!B.aToi(id)){donner(id);B.liste[id].monte=1;if(B.liste[id].pivot)affiche11(B.liste[id])}B.sauver();nidSave();sauver9();if(B.ici)boutons11(B.liste[B.ici]);return B.miens().length}
 depart.quand(()=>{if(typeof banc10==='object')banc10.suites.push(B.tout);if(typeof manette==='object')manette.plans.unshift(()=>document.querySelector('#acte11'))})
 const vaut11=B.vaut=id=>{const b=B.liste[id],u=B.a[id]?.usage;return u==='loue'?max(4,Math.round(b.prix*.012)):u==='expo'?6+2*(purse.owned.armure.length+purse.owned.heaume.length):0}
 function percevoir11(){
  const j=jour11();if(!B.jour||B.jour>j){B.jour=j;return}const n=min(60,j-B.jour);if(!n)return;const v=B.miens().reduce((s,id)=>s+vaut11(id),0)*n;B.jour=j;B.caisse+=v;B.sauver();if(v&&vraiJeu)setTimeout(()=>{if(roam.active&&!roomNow)say(v+' pièces de loyer dans ton Livre des biens',4.2)},5200)
 }
 B.percevoir=percevoir11
 B.vider=()=>{const n=B.caisse;if(!n)return 0;B.caisse=0;B.sauver();purse.coins+=n;savePurse();coinSound();hudKey='';return n}
 B.usage=(id,u)=>{if(!B.aToi(id)||!Object.hasOwn(usages11,u))return false;B.a[id].usage=u;if(!B.jour)B.jour=jour11();B.sauver();affiche11(B.liste[id]);signal('bien',{id,k:'usage',u});return true}
 B.choisir=id=>{B.premier=id&&B.aToi(id)?id:null;B.sauver();return true}
 B.rentrer=(partir,poser)=>{const id=B.premier,b=B.liste[id];if(!b||!B.aToi(id))return false;partir(()=>{const p=b.at(0,b.F.bord8-.9);poser(p.x,p.z,b.F.ry+PI);const v=veil;veil=f=>f();try{B.entrer(id,true)}finally{veil=v}});return true}
 B.aller=id=>{const b=B.liste[id];if(!b||!roam.active)return;closeSheet();veil(()=>{if(roomNow)leaveRoom(true);const p=b.at(0,b.F.bord8-.9),w=toWorld(p.x,p.z);dismount(a,true);a.x=w.x;a.z=w.z;a.h=gateAngle+b.F.ry+PI;here={x:p.x,z:p.z};a.floor=ground(p.x,p.z);for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();yaw=a.h;pitch=.12;setOutside(true);seen='';passe=null;const v=veil;veil=f=>f();try{B.entrer(id,true)}finally{veil=v}})}
}
function seuil11(P){
 const F={u:0,X:P.x,Z:P.z,ry:P.ry,y:P.y||0,c:P.c,arc:P.arc!==false,ou:['bien'],haut:P.haut??.16,z0:P.z0??.2,z1:P.z1??1.6,av:P.av??-.5};F.at=(u,z)=>({x:F.X+u*cos(F.ry)+z*sin(F.ry),z:F.Z-u*sin(F.ry)+z*cos(F.ry)})
 F.zv=F.z0+.04;F.haute=F.arc?seuils8.h-seuils8.R:seuils8.h;F.w=seuils8.vantail;F.h=F.haute-F.haut+(F.arc?F.w/2+.02:.02);F.sol8=(u,z)=>{const p=F.at(u,z);return ground(p.x,p.z)-F.y};F.pave8=F.sol8
 F.degres=max(0,Math.round((F.haut-F.pave8(0,F.av-.9))/.165)-1);F.bord8=F.av-.28*F.degres;return F
}
function percer11(M,F,i0,f0=0,{vestibule=true}={}){
 const n=M.n;cadre8(M,F);const K=[n,M.n];creuser8(M,i0,vide8(F,-.7,F.z0+.02),K);creuser8(M,i0,boite8(seuils8.W+.02,F.haut-.03,2.4,F.z0,F.z1+.02),K);effeuiller8(M,f0,seuils8.R+.2,seuils8.h+.1);marche8(M,F);paillasson8(M,F);if(vestibule)vestibule8(M,F)
}
const affiches11={W:448,H:264,c:null,t:null,m:null}
const cleLivree11=()=>{const o=livery();return [o.main,o.two,o.hem,book.worn,purse.name].join()}
function peindre11(b){
 if(R.software||typeof document.createElement!=='function')return null;const A=affiches11,{W,H}=A,X=(b.rang%2)*W,Y=floor(b.rang/2)*H
 if(!A.c){A.c=document.createElement('canvas');A.c.width=W*2;A.c.height=H*5;A.t=new T.CanvasTexture(A.c);A.t.colorSpace=T.SRGBColorSpace;A.t.anisotropy=4;A.m=new T.MeshLambertMaterial({map:A.t});document.fonts?.ready?.then?.(()=>{for(const k in biens.liste)if(biens.liste[k].ecrit)peindre11(biens.liste[k])})}
 const g=A.c.getContext('2d');if(!g)return null;const mien=biens.aToi(b.id),r=dice(b.rang*31+7);b.ecrit=true;g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();g.translate(X,Y);g.textAlign='center';g.textBaseline='middle'
 const titre=(s,y,h,max,c)=>{let k=h;do{g.font=k+'px Rocker,Georgia,serif';k-=2}while(g.measureText(s).width>max&&k>18);g.fillStyle=c;g.fillText(s,W/2,y)},deux=s=>{if(s.length<15)return [s];const L=s.split(' ');let best=[s],d=1e9;for(let i=1;i<L.length;i++){const p=[L.slice(0,i).join(' '),L.slice(i).join(' ')],q=abs(p[0].length-p[1].length);if(q<d){d=q;best=p}}return best}
 if(mien){
  const q=g.createLinearGradient(0,0,W,H);for(const [u,c] of [[0,'#e2b653'],[.3,'#fbe6a0'],[.52,'#c8923a'],[.8,'#f0cb72'],[1,'#a8742a']])q.addColorStop(u,c);g.fillStyle=q;g.fillRect(0,0,W,H);g.globalAlpha=.10;for(let i=0;i<70;i++){g.fillStyle=i%2?'#fff':'#5a3410';g.fillRect(0,r(H),W,r(.6,1.8))}g.globalAlpha=1
  g.lineWidth=5;g.strokeStyle='#7a4c16';g.strokeRect(14,14,W-28,H-28);g.lineWidth=2;g.strokeStyle='#fff1bd';g.strokeRect(20,20,W-40,H-40)
  const s='Chez '+knightName(purse.name);g.fillStyle='#4a2a0c';g.font='30px Germania,Georgia,serif';g.fillText(b.nom,W/2,64);titre(s,140,60,W-70,'#fff3c4');titre(s,137,60,W-70,'#3f220a');g.font='26px Almendra,Georgia,serif';g.fillStyle='#4a2a0c';g.fillText(usages11[biens.a[b.id].usage].nom,W/2,212)
 }else{
  g.fillStyle='#f2dfb4';g.fillRect(0,0,W,H);for(let i=0;i<240;i++){g.fillStyle=`rgba(${r()<.5?'120,80,40':'255,248,226'},${r(.02,.09)})`;g.fillRect(r(-40,W),r(H),r(30,180),r(.8,3))}g.lineWidth=9;g.strokeStyle='#8c2f22';g.strokeRect(10,10,W-20,H-20);g.lineWidth=2;g.strokeRect(20,20,W-40,H-40)
  g.fillStyle='#a5281c';g.font='34px Germania,Georgia,serif';g.fillText('À vendre',W/2,50);const L=deux(b.nom);L.forEach((s,i)=>titre(s,L.length>1?98+i*50:122,L.length>1?52:62,W-60,'#3a1c0e'))
  g.font='50px Germania,Georgia,serif';const p=String(b.prix),w=g.measureText(p).width,x0=W/2-(w+58)/2,y=214;g.beginPath();g.arc(x0+22,y-2,21,0,7);g.fillStyle='#e2a01f';g.fill();g.lineWidth=4;g.strokeStyle='#8a5310';g.stroke();g.beginPath();g.arc(x0+22,y-2,13,0,7);g.lineWidth=2.4;g.strokeStyle='#fbe08a';g.stroke();g.fillStyle='#3a1c0e';g.textAlign='left';g.fillText(p,x0+56,y)
  g.fillStyle='#8a1712';g.beginPath();for(let i=0;i<=22;i++){const v=i*tau/22,q=30+3.4*sin(i*2.3);g.lineTo(W-62+q*sin(v),H-60+q*cos(v))}g.fill();g.fillStyle='#b9281f';g.beginPath();g.arc(W-62,H-60,22,0,7);g.fill();g.lineWidth=2;g.strokeStyle='#6d0f0c';g.beginPath();g.arc(W-62,H-60,18,0,7);g.stroke();g.font='26px Rocker,Georgia,serif';g.textAlign='center';g.fillStyle='#6d0f0c';g.fillText('H',W-62,H-59)
 }
 g.restore();A.t.needsUpdate=true;return A.m
}
function carton11(b,w,h){const G=new T.PlaneGeometry(w,h).rotateY(PI),U=G.attributes.uv,x=(b.rang%2)/2,y=1-(floor(b.rang/2)+1)/5;for(let i=0;i<4;i++)U.setXY(i,x+U.getX(i)/2,y+U.getY(i)/5);return new T.Mesh(G,affiches11.m)}
function affiche11(b){
 for(const g of b.signes||[]){town.remove(g);g.traverse(o=>o.geometry?.dispose())}b.signes=[];b.toile11=b.balance11=null;b.livree=cleLivree11();seen='';const mien=biens.aToi(b.id),mat=peindre11(b),F=b.F,pose=(x,y,z,ry)=>{const g=group(town,x,y,z);g.rotation.y=ry;Object.assign(g.userData,{q:b.q,part:b.pivot?.userData.part});b.signes.push(g);return g}
 if(!mien){
  const E=b.ecriteau||[-1.5,-.8],M=new Mason();let g,k
  if(Array.isArray(E)){const [u,v,cap=0]=E,p=F.at(u,v);g=pose(p.x,ground(p.x,p.z),p.z,F.ry+cap);M.box(0,1.06,.02,.12,2.2,.12,oak,3,{fade:.6});M.box(0,.05,.02,.34,.12,.34,limestone,2,{fade:.7});M.box(.42,2.02,.02,1.0,.09,.09,oak,3);M.box(.24,1.80,.02,.07,.52,.07,oak,3,{rz:-.80});M.lathe(0,2.15,.02,[[.09,0],[.10,.05],[.05,.12],[.07,.17],[0,.24]],brass,0,9);M.ball(.95,2.02,.02,.055,.055,.055,brass,0,8);k=group(g,.50,1.97,.02);if(!b.gene11){b.gene11=true;post(p.x,p.z,.12)}}
  else{const p=F.at(E.u,E.z??-.1);g=pose(p.x,F.y+E.y,p.z,F.ry);for(const s of [-1,1]){M.box(s*.34,.02,.06,.045,.045,.16,iron,0,{skip:'b'});M.ball(s*.34,.02,-.02,.032,.032,.032,iron,0,6)}k=group(g,0,0,-.03)}
  M.build(g);b.balance11=k;const N=new Mason();for(const s of [-1,1])N.cyl(s*.34,-.09,0,.010,.010,.18,iron,0,4);N.box(0,-.46,0,.98,.60,.05,0xb98352,11);for(const s of [-1,1]){N.box(0,-.46+s*.305,0,1.06,.055,.085,oak,3);N.box(s*.505,-.46,0,.055,.66,.085,oak,3)}N.build(k);if(mat)for(const s of [1,-1]){const c=carton11(b,.96,.56);if(s<0)c.rotation.y=PI;c.position.set(0,-.46,-s*.030);k.add(c);if(!Array.isArray(E))break}
 }else{
  const [u,y,z=-.03]=b.plaque||[-1.12,1.62],p=F.at(u,z),g=pose(p.x,F.y+y,p.z,F.ry),M=new Mason();M.box(0,0,.012,.60,.37,.03,0xb98352,3);for(const s of [-1,1])for(const q of [-1,1])M.ball(s*.265,q*.150,-.012,.016,.016,.010,brass,0,6);M.build(g,{cast:false});if(mat){const c=carton11(b,.56,.33);c.position.z=-.008;g.add(c)}
  const L=b.banniere?Array.isArray(b.banniere[0])?b.banniere:[b.banniere]:[],o=livery();for(const [x,y,z,ry,w=.95,h=2.2] of L){const g=pose(x,y,z,ry),k=group(g),N=new Mason(),S=new Mason();(b.toile11??=[]).push([k,h]);craft.banner(N,0,0,w,h,o.main,m=>{for(const v of [.36,-.40])m.box(0,h*v,-.014,w*.98,.055,.010,o.hem,9,{skip:'b'});emblem(m,0,-.02,-.018,w*.78,o)},.05);N.build(k);for(const s of [-1,1])S.box(s*w*.36,.05,.10,.045,.045,.24,iron,0,{skip:'b'});S.build(g,{cast:false})}
  hisser11(b,b.monte)}
}
const hisser11=(b,k)=>{b.monte=k;for(const [g,h] of b.toile11||[]){const e=ease(clamp(k));g.visible=k>.01;g.scale.y=mix(.06,1,e);g.position.y=-(1-e)*h*.9}}
function onduler11(){for(const id in biens.liste){const b=biens.liste[id];if(b.balance11)b.balance11.rotation.x=.055*sin(t*1.7+b.rang)+.02*sin(t*3.9)}}
//@@ batisses.js
'use strict'
function porche11(r,{mur=0xf0cf9a,couche=1}={}){
 const q=r.porte,g=r.murs.sud,m=murDe(r,'sud'),M=new Mason(),R9=q.w/2,b=R9+.3,e=1.62,h=q.h
 M.at(m.x,0,m.z,m.ry,()=>{for(const s of [-1,1]){craft.face(M,[[s*R9,0,.031],[s*R9,0,.28],[s*R9,h,.28],[s*R9,h,.031]],[-s,0,0],couche===2?limestone:oak,couche===2?2:3);craft.face(M,[[s*b,0,.27],[s*b,0,e],[s*b,h+.12,e],[s*b,h+.12,.27]],[-s,0,0],mur,couche,[.62,.95,1.05,.74])}
  craft.face(M,[[-R9,h,.031],[R9,h,.031],[R9,h,.28],[-R9,h,.28]],[0,-1,0],couche===2?limestone:oak,couche===2?2:3,[.7,.7,.9,.9]);craft.face(M,[[-b,h+.12,.27],[b,h+.12,.27],[b,h+.12,e],[-b,h+.12,e]],[0,-1,0],0x6a4430,3,[.6,.6,.9,.9]);craft.face(M,[[-b,0,0],[b,0,0],[b,0,e],[-b,0,e]],[0,1,0],limestone,10,[.7,.7,1.1,1.1])})
 M.build(g,{cast:false});battantDeSalle(r,g,r);ecran13(r,'sud',g,[[0,b+.02,h+.14,e+.02]])
}
const toit11=(W,genou,pente)=>x=>genou+pente*(W-abs(x))
function cotesCombles11({w,d,genou,pente,lucarnes=[],nord={},sud={},vitre=[.86,1.02]}){
 const haut=toit11(w/2,genou,pente),pignon=o=>({haut,coupes:[0,...o.coupes||[]],sansSabliere:true,sansPoteaux:true,...o,bois:(M,p,l)=>{const Y=haut(0),A=atan2(Y-genou,w/2),L=hypot(w/2,Y-genou);for(const s of [-1,1]){M.box(s*w/4,(genou+Y)/2-.06,-.08,L,.20,.20,p,3,{rz:s*-A});M.box(s*(w/2-.09),genou/2,-.075,.17,genou,.18,p,3,{skip:'tu'})}o.bois?.(M,p,l)}})
 const bas=(c,s)=>{const L=lucarnes.filter(l=>l[0]===s).map(l=>({...l,u:c==='est'?-l[1]:l[1],w:l[2],h:l[3]}));return {haut:x=>{for(const l of L)if(abs(x-l.u)<l.w)return l.h;return genou},coupes:L.flatMap(l=>[l.u-l.w,l.u+l.w]),sansPoteaux:true,sansSabliere:true,soubassement:false,
  fenetres:L.map(l=>({u:l.u,y:genou+(l.h-genou)*.5-.10+.16,w:l.w*2-.26,h:min(vitre[1],l.h-genou+.12)})),bois:(M,p)=>{for(const l of L){for(const e of [-1,1])M.box(l.u+e*(l.w-.02),(genou+l.h)/2-.05,-.05,.11,l.h-genou+.55,.13,p,3,{skip:'tu'});M.box(l.u,l.h-.07,-.05,2*l.w+.08,.11,.15,p,3)}}}}
 return {nord:pignon(nord),sud:pignon(sud),est:bas('est',1),ouest:bas('ouest',-1)}
}
function combles11(r,{genou,pente,lucarnes=[],fermes=[],entrait=2.9,couche=27,pas=.92,lisse=.45}){
 const W=r.w/2,D=r.d/2,haut=toit11(W,genou,pente),Y=haut(0),A=atan2(Y-genou,W),L=hypot(W,Y-genou),teinte=()=>(decors9.bois[r.decor.bois]||decors9.bois.brun).a;r.hauts??=[]
 for(const s of [-1,1]){
  const g=group(town),F=new Parement(),n=[-s*pente,-1,0],q=(x,z)=>[s*x,haut(x),z],T9=lucarnes.filter(l=>l[0]===s).sort((a,b)=>a[1]-b[1]),e=T9.length?W-(T9[0][3]-genou)/pente:W;g.userData={plan:[-s*sin(A),-cos(A),0,-(W*sin(A)+genou*cos(A))+.02],cote:s};r.hauts.push(g)
  F.at(r.x,0,r.z,0,()=>{
   const bande=(a,b,xa,xb,k)=>b-a>.01&&F.face([q(xa,a),q(xa,b),q(xb,b),q(xb,a)],n,couche,{k,t:couche===28?[0,0,1]:undefined});let z0=-D
   if(e<W){for(const [,z,w] of T9){bande(z0,z-w,W,e,[.88,.88,1,1]);z0=z+w}bande(z0,D,W,e,[.88,.88,1,1])}
   bande(-D,D,e,0,[1,1,.82,.82])
   for(const [,z,w,h] of T9){for(const f of [-1,1])F.face([[s*W,genou,z+f*w],[s*W,h,z+f*w],[s*e,h,z+f*w]],[0,0,-f],27,{k:[1,1.2,.95]});F.face([[s*W,h,z-w],[s*W,h,z+w],[s*e,h,z+w],[s*e,h,z-w]],[0,-1,0],27,{k:[1.15,1.15,.9,.9]})}
  });F.build(g,{receive:false})
  const h=group(g);g.userData.charpente=()=>{h.traverse(o=>o.geometry?.dispose());h.clear();const M=new Mason(),p=teinte(),N=max(3,Math.round(r.d/pas));M.at(r.x,0,r.z,0,()=>{
    for(let i=0;i<=N;i++){const z=mix(-D+.1,D-.1,i/N),dans=T9.some(l=>abs(z-l[1])<l[2]+.02),X=dans?e:W;M.box(s*X/2,haut(X/2)-.07,z,L*X/W,.13,.11,p,3,{rz:-s*A,skip:'t'})}
    M.box(s*W*(1-lisse),haut(W*(1-lisse))-.17,0,.20,.18,r.d,p,3,{rz:-s*A});for(const [,z,w,hl] of T9){for(const f of [-1,1])M.box(s*(W+e)/2,haut((W+e)/2)-.05,z+f*(w+.04),L*(W-e)/W+.1,.12,.10,p,3,{rz:-s*A});M.box(s*(e+.02),hl-.06,z,.12,.13,2*w+.2,p,3)}
    let z0=-D;for(const [,z,w] of [...T9,[s,D+auDela11(),0]]){const b=min(D,z-w);if(b-z0>.05)M.box(s*(W-.02),genou,(z0+b)/2,.16,.13,b-z0,p,3);z0=z+w}
    if(s>0)M.box(0,Y-.12,0,.20,.22,r.d,p,3)});M.build(h,{cast:false,receive:false}).userData.sand=!R.software};g.userData.charpente()
 }
 for(const z of fermes){const g=group(town);g.userData={ferme:z};r.hauts.push(g);g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),p=teinte(),y=max(entrait,genou+.2),x=W-(y-genou)/pente;M.at(r.x,0,r.z+z,0,()=>{
   M.box(0,y,0,2*x+.1,.24,.22,p,3);M.box(0,(y+Y)/2,0,.19,Y-y-.2,.19,p,3,{skip:'tu'});for(const s of [-1,1]){M.box(s*x/2,(y+Y)/2-.10,0,hypot(x,Y-y)*.99,.19,s>0?.19:.182,p,3,{rz:-s*atan2(Y-y,x)});if(Y-y>1.4)M.box(s*min(.86,x*.4),y+min(.86,(Y-y)*.38),0,.13,min(1.95,(Y-y)*.9),.13,p,3,{rz:-s*.72});M.box(s*(x-.32),y-.30,0,.12,.80,.12,p,3,{rz:s*.80})}M.ball(0,y-.15,0,.10,.09,.10,p,3,9)});M.build(g)};g.userData.charpente()}
}
const auDela11=()=>99
const pan8de=w=>w*Math.tan(PI/8),huit11=['nord','ne','est','se','sud','so','ouest','no']
const dalleRonde11=g=>function(F){const W=this.w/2,q=pan8de(this.w)/2,L=[[q,-W],[W,-q],[W,q],[q,W],[-q,W],[-W,q],[-W,-q],[-q,-W]];L.forEach((A,i)=>{const B=L[(i+1)%8];F.face([[0,0,0],[A[0],0,A[1]],[B[0],0,B[1]]],[0,1,0],g||0)})}
const murRond11=(c,w,{fen=null,baie=null,bois=null,...o}={})=>{const L=pan8de(w);return {sansPoteaux:true,sansSabliere:true,nu:true,...(fen?{fenetres:[{u:0,y:1.80,w:.95,h:1.25,...fen}]}:{}),...(baie?{baies:[{u:0,w:1.15,h:2.25,pierre:true,...baie}],maconnerie:baie.pierre===false?null:F=>arc9(F,0,baie.w||1.15,baie.h||2.25)}:{}),bois(M,p,l){const h=this.haut11||3;M.box(0,h-.10+(c.length===2?.004:0),-.09,L+.05,.20,.24,p,3);for(const s of [-1,1])M.box(s*(L/2-.02),h/2-.1,-.05,.17,h-.2,.17,p,3,{skip:'tu'});bois?.(M,p,l)},...o}}
const mursRonds11=(w,h,o)=>Object.fromEntries(huit11.map(c=>[c,Object.assign(murRond11(c,w,o[c]||{}),{haut11:h})]))
function plafondRond11(r,{h=r.h,trou=0}={}){
 const g=group(town),W=r.w/2+.06,q=pan8de(r.w)/2+.03;g.userData={plan:[0,-1,0,-(h-.06)]};(r.hauts??=[]).push(g);const F=new Parement();F.at(r.x,0,r.z,0,()=>{for(let i=0;i<8;i++){const a=i*PI/4,k=(x,z)=>[cos(a)*x+sin(a)*z,h+.04,-sin(a)*x+cos(a)*z];F.face([k(-q,W),k(q,W),k(0,0)],[0,-1,0],28,{k:[.92,.92,.66],t:[cos(a),0,-sin(a)]})}});F.build(g,{receive:false})
 const k=group(g);g.userData.charpente=()=>{k.traverse(o=>o.geometry?.dispose());k.clear();const M=new Mason(),p=(decors9.bois[r.decor.bois]||decors9.bois.brun).a;M.at(r.x,h,r.z,PI/8,()=>{for(let i=0;i<4;i++)M.box(0,-.07-(i%2)*.004,0,.16,.20,2*W/cos(PI/8)-.1,p,3,{ry:i*PI/4,skip:'tfb'});M.lathe(0,-.24,0,[[0,-.06],[.14,-.03],[.20,.06],[.20,.14]],p,3,8)});M.build(k,{cast:false,receive:false}).userData.sand=!R.software};g.userData.charpente()
}
function toitRond11(r,{Y=r.h,faite=Y+2.8,couche=28}={}){
 const W=r.w/2,al=atan2(faite-Y,W),L=hypot(W,faite-Y),q=pan8de(r.w)/2;r.hauts??=[];for(let i=0;i<8;i++){const h=i*PI/4,g=group(town),n=[-sin(h)*sin(al),-cos(al),-cos(h)*sin(al)];r.hauts.push(g);g.userData={plan:[...n,n[1]*faite+.02]}
  g.userData.charpente=()=>{g.traverse(o=>o.geometry?.dispose());g.clear();const M=new Mason(),F=new Parement(),p=(decors9.bois[r.decor.bois]||decors9.bois.clair).a;F.at(r.x,0,r.z,h,()=>F.face([[-q,Y,W],[q,Y,W],[0,faite,0]],[0,-1,-1],couche,{k:[1.05,1.05,.7]}));M.at(r.x,0,r.z,h+PI/8,()=>{const R0=W/cos(PI/8);M.box(0,(Y+faite)/2-.10,R0/2,.13,.17,hypot(R0,faite-Y),p,3,{rx:atan2(faite-Y,R0)})});M.at(r.x,0,r.z,h,()=>{for(const v of [.22,.5])M.box(0,mix(Y,faite,v)-.07,W*(1-v),2*q*(1-v)+.04,.11,.11,p,3)});F.build(g);M.build(g)};g.userData.charpente()}
}
const panOuvert11=(c,w,{bas=1.02,haut=2.42,H=2.7,banc=true}={})=>{const L=pan8de(w),e=L/2-.52,o={sansPoteaux:true,sansSabliere:true,soubassement:false,vides:c==='sud'?[]:[[-e,e,bas,haut]],maconnerie:c==='sud'?null:F=>{for(const s of [-1,1])F.face([[s*e,bas,0],[s*e,bas,.26],[s*e,haut,.26],[s*e,haut,0]],[-s,0,0],27);F.face([[-e,bas,0],[e,bas,0],[e,bas,.26],[-e,bas,.26]],[0,1,0],27,{k:1.1});F.face([[-e,haut,0],[e,haut,0],[e,haut,.26],[-e,haut,.26]],[0,-1,0],27,{k:.7})},
 bois:(M,p,l)=>M.at(0,c.length===2?.003:0,0,0,()=>{for(const s of [-1,1])M.box(s*(L/2-.02),H/2,-.05,.19,H,.19,p,3,{skip:'tu'});M.box(0,H-.08,-.09,L+.06,.20,.24,p,3);if(c==='sud')return;for(const s of [-1,1]){M.box(s*(e+.05),(bas+haut)/2,-.061,.10,haut-bas+.1,.12,p,3);M.box(s*(e-.20),haut-.18,-.04,.09,.62,.10,p,3,{rz:s*.78})}M.box(0,haut+.04,-.05,2*e+.2,.10,.14,p,3);M.box(0,bas-.03,-.13,2*e+.3,.07,.36,mixColor(p,0xffffff,.12),3);if(banc)M.at(0,0,-.30,0,()=>{M.box(0,.21,0,L-.24,.38,.42,l,11);M.box(0,.43,-.01,L-.12,.06,.50,mixColor(l,0xffffff,.10),3);const o=livery();for(const s of [-1,1])M.box(s*L*.2,.50,0,L*.36,.09,.42,(c.length+(s>0))%2?o.main:o.two,9,{soft:.33})})})};return o}
const bancsRonds11=(r,liste)=>{for(const c of liste){const m=murDe(r,c),L=m.len,x=m.x-m.nx*.32,z=m.z-m.nz*.32;for(const s of [-1,0,1])post(x+s*cos(m.ry)*L*.3,z-s*sin(m.ry)*L*.3,.36)}}
function cheminee11(r,X,{pierre=0xefe2c8,or=0xe0a63c,haut=r.h}={}){
 const Z=r.d/2,zf=-.74;r.foyer={x:X,y:.13,z:Z-.46,nz:-1}
 works.push(()=>{const g=group(town),F=new Parement(),M=new Mason();g.userData.face=[0,1];r.walls.push(g);r.atre=g
  F.at(r.x+X,0,r.z+Z,0,()=>{F.pave(0,.05,-.70,2.9,.10,1.40,22,'flrt');F.face([[-.62,.10,-.16],[.62,.10,-.16],[.62,1.30,-.16],[-.62,1.30,-.16]],[0,0,-1],21,{z:[.30,.30,1,1]});for(const s of [-1,1])F.face([[s*.72,.10,zf],[s*.62,.10,-.16],[s*.62,1.30,-.16],[s*.72,1.30,zf]],[-s,0,0],20,{z:[.10,.35,1,.80]});F.face([[-.72,.102,zf],[.72,.102,zf],[.62,.102,-.16],[-.62,.102,-.16]],[0,1,0],20,{z:[.25,.25,.6,.6]});F.face([[-.72,1.30,zf],[.72,1.30,zf],[.62,1.30,-.16],[-.62,1.30,-.16]],[0,-1,0],20,{z:1,k:.4})
   F.at(0,.105,-.46,0,()=>M.at(r.x+X,.105,r.z+Z-.46,0,()=>lit9(F,M,.98)))})
  M.at(r.x+X,0,r.z+Z,0,()=>{const p=pierre,q=mixColor(p,0x8a6a44,.22)
   for(const s of [-1,1]){M.box(s*.94,.70,zf/2,.40,1.20,-zf,p,10,{skip:'b'});M.box(s*.96,.19,zf-.10,.42,.18,.36,q,10,{skip:'b'});M.lathe(s*.96,.28,zf-.12,[[.13,0],[.105,.06],[.095,.50],[.088,.86],[.12,.92],[.15,.98]],p,10,14);M.box(s*.96,1.31,zf-.10,.40,.10,.36,q,10,{skip:'b'})}
   M.box(0,1.47,zf/2-.06,2.44,.24,-zf+.20,p,10,{skip:'b'});M.box(0,1.63,zf/2-.10,2.66,.09,-zf+.34,q,10,{skip:'b'});for(let i=-5;i<=5;i++)M.box(i*.21,1.47,zf-.17,.11,.11,.03,i%2?p:q,10,{rz:PI/4,skip:'b'})
   const y0=1.68,h=haut-y0-.12;M.box(0,y0+h/2,-.20,2.02,h,.40,p,10,{skip:'btu'});for(const s of [-1,1])M.box(s*.93,y0+h/2,-.44,.20,h,.10,q,10,{skip:'btu'});M.box(0,haut-.17,-.26,2.30,.16,.56,q,10,{skip:'b'});const cy=y0+h*.48,ch=min(1.05,h*.70);for(const s of [-1,1]){M.box(s*.66,cy,-.43,.07,ch+.14,.06,or,0,{skip:'b'});M.box(0,cy+s*(ch/2+.035),-.43,1.38,.07,.06,or,0,{skip:'b'})}const o=livery();M.box(0,cy,-.405,1.26,ch,.02,mixColor(o.main,0x1a1420,.45),9,{skip:'b'});emblem(M,0,cy,-.425,ch*.74,o)
   for(const s of [-1,1]){M.strand([...Array(7)].map((_,i)=>{const v=i/6*2.5;return [s*(.16+.36*sin(v)),cy-.42*cos(v)*ch/1.05,-.43]}),()=>.012,or,0,5);for(let i=1;i<7;i++){const v=i/6*2.4;M.ball(s*(.18+.38*sin(v)),cy-.42*cos(v)*ch/1.05,-.44,.040,.024,.012,or,0,5,{rz:s*(v-1.2)})}}
   for(const s of [-1,1])M.at(s*.40,.10,-.88,0,()=>{for(const q9 of [-1,1])M.strand([[q9*.10,0,0],[q9*.085,.07,0],[0,.13,0]],()=>.014,brass,0,6);M.lathe(0,.12,0,[[.02,0],[.045,.05],[.018,.10],[.018,.26],[.05,.31],[.055,.36],[.02,.42],[0,.45]],brass,0,10);M.strand([[0,.13,0],[0,.15,.12],[0,.14,.50]],()=>.015,iron,0,6)})})
  F.build(g,{cast:false});M.build(g);if(!R.software)flammes9(g,r.x+X,.135,r.z+Z-.48,1.08,r.x*.01+X*.13);else{const s=flammesSimples(g,r.x+X,.2,r.z+Z-.46);(r.flames??=[]).push(s)}})
}
function pan11(M,P,c,vers=[0,1,0],{couche=4,k=[.86,.86,1,1]}={}){
 const e=(p,q)=>[q[0]-p[0],q[1]-p[1],q[2]-p[2]],pro=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],u=e(P[0],P[1]),v=e(P[0],P.at(-1)),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],L=hypot(...u)||1,N=hypot(...n)||1,s=pro(n,vers)>0?1:-1,w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]].map(q=>q/N/L)
 M.color(c);const f=M.n;P.forEach((p,i)=>{const q=e(P[0],p);M.vert(...p,n[0]*s,n[1]*s,n[2]*s,pro(q,u)/L,-pro(q,w),couche,0,0,k[i]??1)});for(let i=1;i<P.length-1;i++)s>0?M.tri(f,f+i,f+i+1):M.tri(f,f+i+1,f+i);return M
}
function pignon11(M,w,d,h,c,{over=.22,front=.26,back=0,bois=oak,mur=null,couche=1,rive=.17,deux=false}={}){
 const X=w/2,W=X+over,z0=-d/2-front,z1=d/2+back,y1=-over*h/X*.62,xm=X*.62,ym=h*.40;for(const s of [-1,1]){const n=[s*h,X,0]
  pan11(M,[[s*W,y1,z0],[s*W,y1,z1],[s*xm,ym,z1],[s*xm,ym,z0]],c,n,{k:[.84,.84,.97,.97]});pan11(M,[[s*xm,ym,z0],[s*xm,ym,z1],[0,h,z1],[0,h,z0]],c,n,{k:[.97,.97,1,1]});pan11(M,[[s*W,y1-.05,z0],[s*W,y1-.05,-d/2+.02],[0,h-.06,-d/2+.02],[0,h-.06,z0]],0x4a3026,[-s*h,-X,0],{couche:3,k:[.8,.8,.7,.7]});pan11(M,[[s*W,y1-.05,-d/2],[s*W,y1-.05,z1],[s*(X-.02),-.02,z1],[s*(X-.02),-.02,-d/2]],0x4a3026,[0,-1,0],{couche:3,k:[.8,.8,.7,.7]})
  for(const [xa,ya,xb,yb] of [[W,y1,xm,ym],[xm,ym,0,h]])M.box(s*(xa+xb)/2,(ya+yb)/2-rive*.38,z0+.02,hypot(xa-xb,yb-ya)+.03,rive,.06,bois,3,{rz:s*-atan2(yb-ya,xa-xb),skip:'btu'})}
 M.cyl(0,h+.01,(z0+z1)/2,.105,.105,z1-z0,c,0,6,{rx:PI/2,open:true});if(mur!==null)for(const f of deux?[-1,1]:[-1])craft.face(M,[[-X,0,f*d/2],[X,0,f*d/2],[xm,ym-.02,f*d/2],[0,h-.03,f*d/2],[-xm,ym-.02,f*d/2]],[0,0,f],mur,couche,[.92,.92,1,1,1]);if(deux)for(const s of [-1,1])for(const [xa,ya,xb,yb] of [[W,y1,xm,ym],[xm,ym,0,h]])M.box(s*(xa+xb)/2,(ya+yb)/2-rive*.38,z1-.02,hypot(xa-xb,yb-ya)+.03,rive,.06,bois,3,{rz:s*-atan2(yb-ya,xa-xb),skip:'f'});return h
}
function chaume11(M,w,d,h,{over=.55,front=.55,back=.45,ep=.34,c=0xc9a55e,n=5,rive=null}={}){
 const brins=M.menu(),X=w/2,W=X+over,z0=-d/2-front,z1=d/2+back,bas=-over*h/X*.70,P=[];for(let i=0;i<=n;i++){const v=i/n;P.push([W*(1-v),mix(bas,h,v)+.42*sin(PI*v)*min(1,h/4)])}
 for(const s of [-1,1]){
  for(let i=0;i<n;i++){const [a,b]=P[i],[e,f]=P[i+1],N=[s*(f-b),a-e,0];M.color(mixColor(c,0x7d6234,i%2?.10:.02));const g=M.n;for(const [x,y,z,k] of [[a,b,z0,.86],[a,b,z1,.86],[e,f,z1,1],[e,f,z0,1]])M.vert(s*x,y,z,...N,hypot(x-a,y-b)+i*1.7,z,8,0,0,i?1:k);s>0?(M.tri(g,g+2,g+1),M.tri(g,g+3,g+2)):(M.tri(g,g+1,g+2),M.tri(g,g+2,g+3))
   for(const [z,k] of [[z0,-1],[z1,1]])craft.face(M,[[s*a,b,z],[s*e,f,z],[s*e,f-ep*1.15,z],[s*a,b-ep*(i?1.15:1),z]],[0,0,k],mixColor(c,0x6a4f2a,.30),8,[1,1,.74,.74]);
   for(const [z,k] of [[z0,-1],[z1,1]])for(let j=0;j<13;j++){const r=(sin(j*37.7+i*11.3+s*2.1+k)*917.3)%1,q=abs(sin(j*71.3+i*5.9-s+k*3.)*613.7)%1,v0=abs(r)*.55,v1=min(1,v0+.35+.4*q),h9=ep*(j+.2+.6*q)/13,g=.007+.010*q,pt=(v,w)=>[s*mix(a,e,v),mix(b,f,v)-h9*(1+.15*v)-w,z+k*(.004+.006*q)];craft.face(brins,[pt(v0,0),pt(v1,0),pt(v1,g*2),pt(v0,g*2)],[0,0,k],j%3?mixColor(0xf2dca0,c,q):mixColor(c,0x4f3818,.35+.4*q),8,[1-.26*j/13,1-.26*j/13,1-.26*j/13,1-.26*j/13])}
   const e0=ep*(i?1.15:1),e1=ep*1.15;craft.face(M,[[s*a,b-e0,z0],[s*a,b-e0,z1],[s*e,f-e1,z1],[s*e,f-e1,z0]],[-s*(f-b),e-a,0],0x7a5f34,3,[.72,.72,.6,.6])}
  M.lathe(s*(W-.02),bas-ep*.46,(z0+z1)/2,[[ep*.5,-(z1-z0)/2],[ep*.5,(z1-z0)/2]],mixColor(c,0x7d6234,.20),8,8,{rx:PI/2});craft.face(M,[[s*W,bas-ep,z0+.02],[s*W,bas-ep,z1-.02],[s*(X-.1),-.10,z1-.02],[s*(X-.1),-.10,z0+.02]],[0,-1,0],0x7a5f34,3,[.7,.7,.6,.6])
  const de=i=>{const q=sin(i*91.7+s*3.1)*4373.7;return q-Math.floor(q)},pas=.040
  for(let j=0,m=Math.floor((z1-z0)/.024);j<m;j++){const r=de(j+.21),q=de(j+.73),u=de(j+.37),z=z0+(j+r)*.024,g=.008+.013*q,a0=-4.1+2.2*u,a1=min(.85,a0+1.2+1.7*r),R9=ep*.5+.004+.012*q,t9=q>.62?mixColor(c,0x4f3818,.45+.4*r):mixColor(0xf2dca0,c,r),dz=(u-.5)*.07,P9=(i,f)=>{const v=a0+(a1-a0)*i/3;return [s*(W-.02+R9*cos(v)),bas-ep*.46+R9*sin(v),z+f*g+dz*i/3]};for(let i=0;i<3;i++){const v=a0+(a1-a0)*(i+.5)/3,k=.70+.30*clamp(.6+.6*sin(v));craft.face(brins,[P9(i,-1),P9(i,1),P9(i+1,1),P9(i+1,-1)],[s*cos(v),sin(v),0],t9,8,[k,k,k,k])}}
  for(let j=0;j<2*Math.floor((z1-z0)/pas);j++){const r=de(j),q=de(j+.5),haut=j%2,a9=haut?-.20:-.95,x=W-.02+ep*.5*cos(a9),y=bas-ep*.46+ep*.5*sin(a9),z=z0+(j*.5+r*.6)*pas,l=(haut?.085:.12)*(.5+.8*q)*min(1,ep/.26),dx=l*(haut?.45:.12),dz=(r-.5)*.05,g=.016+.014*r
   craft.face(brins,[[s*x,y,z-g],[s*x,y,z+g],[s*(x+dx),y-l,z+dz+.004],[s*(x+dx),y-l,z+dz-.004]],[s*.94,-.34,0],mixColor(c,0x6a4f2a,.02+.5*r),8,[.8,.8,1,1])}}
 if(rive!==null)for(const s of [-1,1])for(const f of [-1,1])for(let i=0;i<n;i++){let [a,b]=P[i];const [e,g]=P[i+1];if(e>X)continue;if(a>X){b=mix(b,g,(a-X)/(a-e));a=X}const y=x=>h*(1-x/X)-.26;craft.face(M,[[s*a,y(a),f*(d/2+.012)],[s*e,y(e),f*(d/2+.012)],[s*e,g-ep*1.15+.05,f*(d/2+.012)],[s*a,b-ep*1.1+.05,f*(d/2+.012)]],[0,0,f],rive,3,[.86,.86,.62,.62])}
 M.cyl(0,h+.02,(z0+z1)/2,.24,.24,z1-z0+.06,mixColor(c,0x7d6234,.30),8,8,{rx:PI/2});const m=Math.round((z1-z0)/.62);for(let i=0;i<m;i++)for(const s of [-1,1]){const z=z0+(i+.5)*(z1-z0)/m;M.strand([[s*.62,h-.34,z-.24*s],[s*.24,h+.10,z],[s*.02,h+.28,z+.05*s]],()=>.026,0x8a6a38,3,4)}
 return h
}
const lucarne11=(M,x,y,z,w,r,{toit,mur=0xf6e6c8,bois=oak,h=1.1,fond=1.5,haut=.66,fen=[.56,.70],box=null,ry=0}={})=>M.at(x,y,z,ry,()=>{M.box(0,h/2,fond/2,w,h,fond,mur,1,{skip:'bt'});for(const s of [-1,1])M.box(s*(w/2-.06),h/2,-.02,.13,h,.08,bois,3,{skip:'t'});M.box(0,h-.05,-.025,w,.12,.09,bois,3,{skip:'b'});craft.window(M,0,h*.52,fen[0]*w,fen[1],r,{frame:bois,cols:2,rows:2,box});M.at(0,h,fond/2,0,()=>pignon11(M,w,fond,haut,toit,{bois,mur,front:.22,over:.18,rive:.13}))})
if(!R.software&&layered){
 const A=alentour9,G=new T.Matrix4(),P=new T.Matrix4(),N=new T.Matrix4(),tampon=new T.Matrix4(),vue=new T.Matrix4(),plan=new T.Frustum(),etat=[],lieu=V(),gens=[]
 const tours=[[[-3.4,59.8],[4.4,60.4],[8.6,64.4],[8.2,71],[2.6,74.6],[-5.6,72.6],[-8.4,66.4]],[[1.2,58.6],[-6.6,61.2],[-10.2,66.8],[-5.4,74.2],[5.4,74.4],[10.4,66.6],[6.2,60]],[[11.8,65.8],[5.6,62.2],[-.6,59.2],[-7.4,63.6],[-6.8,70.8],[1.4,75],[8,71.4]],[[-12.4,67.6],[-6.2,63.4],[2.2,60.6],[7,66],[4.2,73.2],[-4.8,72]]]
 function peupler(){
  if(gens.length||typeof voisins9!=='object')return;tours.forEach((L,i)=>{const M=new Mason();voisins9.passant(M,i);const m=new T.Mesh(M.geometry(),stoneWork);m.visible=false;m.castShadow=false;m.userData={q:'passants11',scenery:true};town.add(m);const l=L.map((p,k)=>{const q=L[(k+1)%L.length];return hypot(q[0]-p[0],q[1]-p[1])});gens.push({m,L,l,long:l.reduce((a,b)=>a+b,0),pas:.60+.08*i,dep:i*9.4})})
 }
 function marcher(){for(const q of gens){let s=(t*q.pas+q.dep*3)%q.long,k=0;while(s>q.l[k]){s-=q.l[k];k=(k+1)%q.L.length}const a=q.L[k],b=q.L[(k+1)%q.L.length],c=q.L[(k+2)%q.L.length],u=s/q.l[k],v=(p,o)=>atan2(p[0]-o[0],p[1]-o[1]),h=v(a,b)+angleDiff(v(b,c),v(a,b))*ease(clamp((s-q.l[k]+.8)/.8))*.5,p=t*q.pas*8.2+q.dep;q.m.position.set(mix(a[0],b[0],u),.035*abs(sin(p)),mix(a[1],b[1],u));q.m.rotation.set(0,h,.035*sin(p),'YXZ')}}
 listeners.push((nom,e)=>{if(nom==='room'&&A.lieux[e.k]?.vif)peupler()})
 A.vif=(q,F,oeil,groupe,dessine)=>{
  G.copy(groupe.matrix).invert();N.copy(town.matrixWorld);P.copy(N).multiply(G).multiply(N.clone().invert());oeil.matrixWorld.premultiply(P);oeil.matrix.copy(oeil.matrixWorld);oeil.matrixWorldInverse.copy(oeil.matrixWorld).invert();lieu.setFromMatrixPosition(oeil.matrixWorld);const ici11=toTown(lieu.x,lieu.z)
  const on=new Set(('sol passants11 '+q.vif).split(' ')),pv=pays.visible,cache=oeil.layers.mask;vue.multiplyMatrices(oeil.projectionMatrix,oeil.matrixWorldInverse).multiply(N);etat.length=0;marcher()
  for(const o of world.children)if(o!==land&&!o.isLight&&o.visible){etat.push(o,true);o.visible=false}
  for(const o of town.children){etat.push(o,o.visible);const k=o.userData.part||o.userData.q;if(o===groupe)o.visible=false;else if(k)o.visible=on.has(k)&&!(o.userData.cache11&&o.userData.cache11===roomNow?.k&&!o.userData.sauf11?.(ici11.x,ici11.z))}
  const vus=new Set();for(const [x0,y0,x1,y1] of F){const w=(x1-x0)/2,h=(y1-y0)/2;tampon.set(1/w,0,0,-(x0+x1)/2/w,0,1/h,0,-(y0+y1)/2/h,0,0,1,0,0,0,0,1);plan.setFromProjectionMatrix(P.multiplyMatrices(tampon,vue));for(const [o,B] of boites)if(o.visible&&!vus.has(o)&&plan.intersectsBox(B))vus.add(o)}
  for(const [o] of boites)if(o.visible&&!vus.has(o))o.visible=false
  pays.visible=true;oeil.layers.set(0);vista.position.set(lieu.x,0,lieu.z);if(skyDome)skyDome.position.set(lieu.x,0,lieu.z)
  try{dessine()}finally{for(let i=0;i<etat.length;i+=2)etat[i].visible=etat[i+1];pays.visible=pv;oeil.layers.mask=cache}
 }
}
//@@ facades.js
'use strict'
const hauts11={}
function elever11(M,o,k){
 const out=.24,h={...k,o,w:k.w+out*.7,y:k.low,d:k.d+out,n:k.floors-1,H:(k.floors-1)*2.7};let q
 M.at(0,0,-out,0,()=>{q=hauts11[o.haut](M,h);if(o.enseigne){const [x,y]=o.enseigne===true?[0,4]:o.enseigne;M.box(x,y+.386,-.036,1.34,.13,.076,k.wood,3,{skip:'b'})}});
return {W:h.w,out,eave:k.low+h.H,ridge:h.y+h.H+3,...q}
}
{const blond=0xeadcba,vitre=0x6f7d92
 const assise=(M,w,y,c=0xdcc8a2)=>{M.box(0,y-.03,.13,w+.08,.18,.36,c,10,{skip:'b'});const n=Math.round(w/.72);for(let i=0;i<=n;i++)M.box(-w/2+.14+i*(w-.28)/n,y-.23,.14,.17,.24,.20,c,10,{skip:'bt'})}
 const bandeau=(M,w,y,c=blond,e=.13)=>M.box(0,y,-.035,w+.07,e,.11,c,10,{skip:'b'})
 const chaine=(M,w,y0,y1,c=blond)=>{const n=Math.round((y1-y0)/.45);for(const s of [-1,1])for(let j=0;j<n;j++)M.box(s*(w/2-.13+(j%2)*.045),y0+(y1-y0)*(j+.5)/n,-.02,.30+(j%2)*.14,(y1-y0)/n-.02,.10,c,10)}
 const corps=(M,h,c,l,o={})=>M.box(0,h.y+h.H/2,h.d/2,h.w,h.H,h.d,c,l,{skip:'t',fade:.97,...o})
 const oculus=(M,x,y,R,c=blond,l=10)=>{M.cyl(x,y,-.05,R+.10,R+.10,.08,c,l,12,{rx:-PI/2,flat:true});M.cyl(x,y,-.075,R,R,.06,vitre,0,12,{rx:-PI/2,flat:true,glow:.86});M.box(x,y,-.112,.035,R*2,.02,oak,3,{skip:'btu'});M.box(x,y,-.112,R*2,.035,.02,oak,3,{skip:'blr'})}
 const ancre=(M,x,y)=>{M.box(x,y,-.03,.055,.46,.04,iron,0,{skip:'b'});for(const s of [-1,1])M.box(x,y,-.034-.004*s,.055,.36,.035,iron,0,{rz:s*PI/4,skip:'b'})}
 const epi=(M,x,y,z,c=brass)=>M.lathe(x,y,z,[[.05,-.10],[.10,.06],[.045,.16],[.07,.26],[0,.52]],c,0,7)
 const derriere=(M,h,Y,z0,z1,F,o={})=>M.at(0,Y,(z0+z1)/2,0,()=>{const q=craft.roof(M,h.w-.10,z1-z0,F,h.tile,h.r,{over:.34,front:0,back:.3,n:4,trim:h.wood,...o});craft.gableWall(M,h.w-.10,F,q,(z1-z0)/2-.02,h.mur,h.grain??1,1)})
 const cheminee=(M,h,x,y,z,H=1.7)=>craft.chimney(M,x,y,z,H,h.r)
 const cotes=(M,h,o={})=>{for(const s of h.o.cotes||[])M.at(s*(h.w/2+.005),0,h.d/2,-s*PI/2,()=>{for(let f=0;f<h.n;f++)for(const k of [-1,1])craft.window(M,k*h.d*.22,h.y+f*2.7+1.42,.74,1.2,h.r,{cols:2,rows:3,...o,box:!f&&k===s?h.flower:null})});if(h.o.dos)M.at(0,0,h.d+.005,PI,()=>{for(let f=0;f<h.n;f++)for(const k of [-1,1])craft.window(M,k*h.w*.23,h.y+f*2.7+1.42,.74,1.2,h.r,{cols:2,rows:3,...o})})}
 const decoupe=(M,P,e,c,l,p)=>{for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[u,v]=P[i+1];if(v-b>.001)for(const [f,q] of [[0,-1],[1,1],[1,-1]])craft.face(M,[[-a,b,f*e],[a,b,f*e],[u,v,f*e],[-u,v,f*e]],[0,0,q],c,l);for(const s of [-1,1])M.box(s*(a+u)/2,(b+v)/2+.02,e/2-.03,hypot(u-a,v-b)+.08,.10,e+.14,p,10,{rz:atan2(v-b,s*(u-a))})}}
 hauts11.gradins=(M,h)=>{const {w,d,y,n,H,r,o}=h,b=h.mur=o.mur??0xb5634a,l=h.grain=o.grain??7,p=o.pierre??blond,F=2.2+w*.33,m=o.marches??5,Y=y+H,W=w/2+.05,k=F/m
  assise(M,w,y,p);corps(M,h,b,l);chaine(M,w,y+.08,Y-.12,p)
  for(let f=0;f<n;f++){const v=y+f*2.7;if(f)bandeau(M,w,v+.02,p);for(const x of [-1,1]){craft.window(M,x*w*.235,v+1.44,w*.21,1.42,r,{stone:true,cols:2,rows:3,box:!f?h.flower:null});M.box(x*w*.235,v+2.40,-.05,.20,.26,.13,p,10,{skip:'b'})}if(!o.nu)for(const x of f||n<2?[-1,1]:[0])ancre(M,x*w*.42,v+2.36)}
  M.box(0,Y+.02,.18,w+.62,.26,.46,p,10,{skip:'b'})
  for(let i=0;i<m;i++){const A=W*(1-i/m)+.13,B=i<m-1?W*(1-(i+1)/m)+.13:.13,g=A-B;M.box(0,Y+k*(i+.5)+.08,.18,2*A,k,.36,b,l,{skip:'u'});for(const s of [-1,1])M.box(s*(A-g/2+.02),Y+k*(i+1)+.13,.18,g+.10,.10,.48,p,10)}
  M.box(0,Y+F+.34,.18,.30,.34,.40,p,10);epi(M,0,Y+F+.60,.18)
  craft.window(M,0,Y+k*1.25,w*.17,1.15,r,{stone:true,arch:true,rows:3});oculus(M,0,Y+k*3.05,.20,p);for(const s of [-1,1])if(m>4)ancre(M,s*w*.24,Y+k*.95)
  derriere(M,h,Y,.36,d,F*.88);cheminee(M,h,w*.22*(h.seed%2?1:-1),Y+F*.34,d*.62);cotes(M,h,{stone:true})
  if(o.palan){M.box(0,Y+k*2.32,-.42,.15,.17,1.1,oak,3);M.cyl(0,Y+k*2.32-.17,-.86,.09,.09,.07,iron,0,8,{rz:PI/2});M.cyl(0,Y+k*2.32-.85,-.86,.012,.012,1.3,0xc9a56b,0,4);M.box(0,Y+k*2.32-1.62,-.86,.40,.34,.40,0xb58a55,11)}
  if(o.ecus)o.ecus.forEach((c,i)=>{const L=o.ecus.length,x=(i<L/2?-1:1)*w*(.20+.125*(i<L/2?i:L-1-i)),y9=Y+k*.62,q=(s,z)=>[[-.21*s,.27*s],[.21*s,.27*s],[.21*s,-.04*s],[0,-.30*s],[-.21*s,-.04*s]].map(([a,e])=>[x+a,y9+e,z]);craft.face(M,q(1.36,-.02),[0,0,-1],p,10);craft.face(M,q(1.16,-.035),[0,0,-1],brass,0);craft.face(M,q(1,-.045),[0,0,-1],c,0);craft.face(M,[[x-.21,y9+.12,-.052],[x+.21,y9+.12,-.052],[x+.21,y9+.02,-.052],[x-.21,y9+.02,-.052]],[0,0,-1],0xf6ead0,0)})
  return {ridge:Y+F+.5}}
 hauts11.volutes=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=h.mur=o.mur??0xf6e6c4,p=o.pierre??0xf3e8cf,F=2.0+w*.33,Y=y+H,W=w/2+.06,P=[[W+.12,.10],[W+.12,.40]],vague=(x0,y0,x1,y1,k)=>{for(let i=0;i<=k;i++){const v=i/k*PI/2;P.push([x0-(x0-x1)*sin(v),y1-(y1-y0)*cos(v)])}}
  assise(M,w,y,p);corps(M,h,c,1);chaine(M,w,y+.08,Y-.10,p)
  for(let f=0;f<n;f++){const v=y+f*2.7;if(f)bandeau(M,w,v+.02,p);for(const x of [-1,0,1]){if(!x&&f===0&&o.enseigne)continue;craft.window(M,x*w*.27,v+1.42,w*.14,1.46,r,{stone:true,cols:2,rows:4,shutter:x?h.shutter:null,box:!f&&!x?h.flower:null})}}
  bandeau(M,w+.16,Y+.02,p,.20);vague(W,.40,W*.54,F*.50,4);P.push([W*.47,F*.50],[W*.47,F*.56]);vague(W*.47,F*.56,W*.27,F*.80,3);P.push([W*.31,F*.80],[W*.31,F*.86]);for(let i=1;i<=4;i++){const v=i/4*PI/2;P.push([W*.31*cos(v),F*.86+W*.31*sin(v)])}
  M.at(0,Y,0,0,()=>{decoupe(M,P,.34,c,1,p);for(const s of [-1,1]){M.cyl(s*(W-.10),.62,.12,.20,.20,.40,p,10,10,{rx:PI/2});M.cyl(s*W*.47,F*.50+.18,.12,.14,.14,.40,p,10,8,{rx:PI/2})}craft.window(M,0,F*.30,w*.19,1.12,r,{stone:true,arch:true,rows:3});oculus(M,0,F*.70,.19,p);epi(M,0,F*.86+W*.31+.12,.14)})
  derriere(M,h,Y,.34,d,F*.78);cheminee(M,h,w*.20*(h.seed%2?1:-1),Y+F*.30,d*.64);cotes(M,h,{stone:true,shutter:h.shutter})
  if(o.balcon){M.box(0,y+.22,-.36,1.7,.14,.78,p,10);for(const s of [-1,1])M.box(s*.6,y+.04,-.26,.16,.26,.5,p,10);for(let i=0;i<9;i++)M.box(-.76+i*.19,y+.68,-.70,.03,.80,.03,iron,0,{skip:'tu'});for(const s of [-1,1])for(const z of [-.5,-.25])M.box(s*.79,y+.68,z,.03,.80,.03,iron,0,{skip:'tu'});M.box(0,y+1.08,-.70,1.64,.05,.06,iron);for(const s of [-1,1])M.box(s*.79,y+1.08,-.36,.05,.05,.72,iron)}
  return {ridge:Y+F}}
 hauts11.croupe=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??0xc3b295,l=o.grain??2,F=1.7+w*.32,Y=y+H,W=w/2,e=W+.42,q=F/W,bas=-.42*q*.7,z0=-.42,z1=d+.25,hk=F*.52,xk=e*(1-(hk-bas)/(F-bas)),zr=z0+(F-hk)*.95,ardoise=o.tile??0x5d6d80
  assise(M,w,y);corps(M,h,c,l);chaine(M,w,y+.08,Y,limestone)
  for(let f=0;f<n;f++){const v=y+f*2.7;for(const x of [-1,1])craft.window(M,x*w*.245,v+1.46,w*.16,1.26,r,{stone:true,cols:2,rows:3,shutter:h.shutter,box:x===(h.seed%2?1:-1)&&!f?h.flower:null})}
  M.at(0,Y,0,0,()=>{for(const s of [-1,1]){pan11(M,[[s*e,bas,z0],[s*e,bas,z1],[0,F,z1],[0,F,zr],[s*xk,hk,z0]],ardoise,[s*F,e,0],{k:[.84,.84,1,1,.95]});craft.face(M,[[s*e,bas-.05,z0],[s*e,bas-.05,z1],[0,F-.08,z1],[0,F-.08,zr],[s*xk,hk-.06,z0]],[-s*F,-e,0],0x4a3026,3,[.8,.8,.6,.6,.7]);const L=hypot(e-xk,hk-bas);M.box(s*(e+xk)/2,(hk+bas)/2-.09,z0+.02,L+.05,.20,.07,h.wood,3,{rz:atan2(hk-bas,s*(xk-e))});M.box(s*(e-.02),bas-.05,(z0+z1)/2,.06,.12,z1-z0,h.wood,3)}
   pan11(M,[[-xk-.06,hk-.05,z0-.08],[xk+.06,hk-.05,z0-.08],[0,F,zr]],ardoise,[0,1,-1],{k:[.86,.86,1]});M.box(0,hk-.12,z0-.02,2*xk+.16,.15,.09,h.wood,3);M.cyl(0,F+.01,(zr+z1)/2,.11,.11,z1-zr,mixColor(ardoise,0x000000,.12),0,6,{rx:PI/2,open:true});for(const s of [-1,1])M.box(s*xk/2,(hk+F)/2,(z0+zr)/2-.02,.13,.10,hypot(xk,F-hk,zr-z0)+.05,mixColor(ardoise,0xffffff,.10),0,{ry:atan2(-s*xk,zr-z0),rx:-atan2(F-hk,hypot(xk,zr-z0))})
   const b=x=>max(0,(1-x/e)*(F-bas)+bas);craft.face(M,[[-W,0,0],[W,0,0],[W,b(W),0],[W*.60,min(hk,b(W*.60)),0],[-W*.60,min(hk,b(W*.60)),0],[-W,b(W),0]],[0,0,-1],c,l,[.9,.9,1,.8,.8,1]);craft.window(M,0,hk*.44,w*.17,.86,r,{stone:true,cols:2,rows:2});craft.face(M,[[-W,0,d],[W,0,d],[0,F-.1,d]],[0,0,1],c,l)
   const s=o.cote??(h.seed%2?1:-1);M.box(s*w*.24,F*.62+.5,d*.52,1.0,3.3,.78,0xb8a78a,2,{skip:'u'});M.box(s*w*.24,F*.62+2.2,d*.52,1.22,.18,1.0,limestone,10);for(const f of [-1,1])M.lathe(s*w*.24+f*.24,F*.62+2.28,d*.52,[[.17,0],[.14,.34],[.18,.40]],0xb9603c,0,9);M.lathe(s*w*.24,F*.62+3.0,d*.52,[[0,0],[.62,0],[.02,.34]],iron,0,4,{from:PI/4});for(const f of [-1,1])for(const g of [-1,1])M.box(s*w*.24+f*.38,F*.62+2.64,d*.52+g*.32,.04,.74,.04,iron,0,{skip:'tu'});const v=M.point(s*w*.24,F*.62+2.7,d*.52);chimneys.push([v.x,v.y,v.z])})
  cotes(M,h,{stone:true});return {ridge:Y+F}}
 hauts11.galerie=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,b=h.wood,g=.86,Y=y+H,clair=mixColor(b,0xffffff,.16),m=o.travees??4,F=1.35+d*.27
  M.box(0,y-.04,-g/2+.12,w+.12,.17,g+.26,b,3);for(let i=0;i<=m;i++){const x=-w/2+.10+i*(w-.20)/m;M.box(x,y-.22,-g/2+.14,.14,.20,g+.18,b,3,{skip:'b'});M.box(x,y-.52,-.02,.10,.86,.10,b,3,{rx:-.80,skip:'tu'})}
  corps(M,h,c,1,{dim:.62});for(let f=0;f<n;f++){const v=y+f*2.7,u=o.porte??(h.seed%2?1:-1);if(f)M.box(0,v,-g/2,w+.1,.14,g+.06,b,3)
   for(let i=0;i<=m;i++){const x=-w/2+.10+i*(w-.20)/m;M.box(x,v+1.32,-g+.07,.13,2.66,.13,b,3,{skip:'tu'});if(i<m){const X=(w-.20)/m;for(const s of [-1,1])M.box(x+(s<0?.17:X-.17),v+2.34,-g+.07,.085,.56,.10,b,3,{rz:s*.80,skip:'tu'})}}
   M.box(0,v+1.02,-g+.07,w+.02,.09,.17,clair,3);M.box(0,v+.20,-g+.07,w,.08,.10,b,3);const k=Math.round(w/.23);for(let i=0;i<k;i++)M.box(-w/2+(i+.5)*w/k,v+.60,-g+.08,.13,.76,.035,i%2?clair:b,3,{skip:'btu'});M.box(0,v+2.60,-g+.07,w+.10,.16,.17,b,3)
   for(const s of [-1,1])for(const q of [1.02,.20])M.box(s*(w/2-.05),v+q,-g/2,.08,.08,g,b,3)
   M.at(u*w*.27,v+.05,0,0,()=>{M.box(0,1.0,-.02,.86,2.0,.06,h.shutter??0x2f7391,11,{skip:'b'});for(const s of [-1,1])M.box(s*.47,1.03,-.04,.10,2.1,.12,b,3,{skip:'b'});M.box(0,2.08,-.04,1.04,.11,.12,b,3,{skip:'b'})});for(const x of [-.05,-.33])craft.window(M,u*w*x,v+1.42,.72,1.12,r,{frame:b,cols:2,rows:3})
   if(!f)for(const s of [-1,1])craft.flowers(M,s*w*.25,v+1.14,-g+.0,w*.26,r,h.flower??palette.fleur[0],palette.fleur[3])}
  M.at(0,Y,(d-g)/2,PI/2,()=>{const q=craft.roof(M,d+g,w,F,h.tile,r,{trim:b,front:.06,back:.06,over:.34,n:5});for(const s of [-1,1])craft.gableWall(M,d+g,F,q,s*(w/2-.02),c,1,s)})
  if(o.linge){const v=y+1.72,L=[0xf6ead0,0x8fb6d6,0xe9b0a0,0xf6ead0,0xd9c25a];M.box(0,v,-g-.10,w*.9,.014,.014,0xd8c9a4);for(let i=0;i<5;i++){const x=(i-2)*w*.17;M.sheet([[x-.20,v,-g-.10,0],[x+.20,v,-g-.10,0],[x+.19,v-.50-.10*(i%2),-g-.12,.05],[x-.19,v-.50-.10*(i%2),-g-.12,.05]],L[i],9)}}
  if(o.filet)o.filet(M,h,g);cheminee(M,h,w*.34*(h.seed%2?1:-1),Y+F*.62,d*.55,1.5);cotes(M,h,{frame:b});return {ridge:Y+F}}
 hauts11.colombier=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,b=h.wood,F=2.1+w*.34,Y=y+H
  assise(M,w,y);corps(M,h,c,1);for(let f=0;f<n;f++){const v=y+f*2.7;for(const s of [-1,1]){M.box(s*(w/2-.09),v+1.35,-.035,.18,2.7,.09,b,3,{skip:'btu'});M.box(s*w*.40,v+.62,-.018,.10,1.15,.08,b,3,{rz:s*.42,skip:'btu'})}for(const q of [.08,2.62])M.box(0,v+q,-.04,w,.15,.10,b,3,{skip:'b'});for(const x of [-1,1])craft.window(M,x*w*(o.ecart??.19),v+1.46,w*.17,1.26,r,{frame:b,cols:2,rows:3,shutter:h.shutter,box:!f?h.flower:null})}
  M.at(0,Y,d/2,0,()=>{const q=craft.roof(M,w,d,F,h.tile,r,{trim:b,n:5,front:.5});craft.gableWall(M,w,F,q,-d/2+.02,c,1);craft.gableWall(M,w,F,q,d/2-.02,c,1,1)
   M.at(0,0,-d/2+.02,0,()=>{[[.52,5],[1.14,4],[1.76,2]].forEach(([v,k],j)=>{const L=k*.52+.24;M.box(0,v-.13,-.11,L,.05,.24,b,3,{skip:'b'});for(const s of [-1,1])M.box(s*(L/2-.12),v-.24,-.07,.06,.20,.12,b,3,{skip:'bt'});for(let i=0;i<k;i++){const x=(i-(k-1)/2)*.52,q=(R,z,c,l)=>craft.face(M,[[x+R,v-.10,z],[x-R,v-.10,z],[x-R,v+.17,z],[x-R*.7,v+.17+R*.72,z],[x,v+.17+R,z],[x+R*.7,v+.17+R*.72,z],[x+R,v+.17,z]],[0,0,-1],c,l);q(.185,-.03,blond,10);q(.112,-.045,0x2a1c1a,0)}})
    for(const [x,v,t,k] of [[-1.02,.42,.3,0],[.28,.42,-.5,1],[.80,1.04,.2,2],[-.50,1.04,2.6,0],[.10,1.66,-.2,1]])M.at(x,v,-.17,t,()=>{const e=[0xf8f4ea,0x9aa3b2,0xb98a64][k];M.ball(0,.09,0,.075,.075,.115,e,0,5);M.ball(0,.185,-.075,.045,.048,.05,e,0,4);M.box(0,.08,.14,.07,.03,.13,mixColor(e,0x444455,.35),0,{rx:.3});M.box(0,.18,-.13,.018,.018,.04,0xe0a030)})
    M.box(0,F*.80,-.34,.12,.14,.62,b,3);epi(M,0,F-.10,-.53)})
   cheminee(M,h,w*.24*(h.seed%2?1:-1),F*.46,d*.18)});cotes(M,h,{frame:b,shutter:h.shutter});return {ridge:Y+F}}
 hauts11.atelier=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,b=h.wood,F=1.9+w*.31,Y=y+H,m=o.travees??5,X=(w-.30)/m,t2=o.frise??[0x7a2a8c,0xd9a441]
  assise(M,w,y);corps(M,h,c,1);for(let f=0;f<n;f++){const v=y+f*2.7;for(const [q,e] of [[.09,.17],[.86,.12],[2.58,.20]])M.box(0,v+q,-.045,w+.02,e,.12,b,3,{skip:'b'});for(let i=0;i<=m;i++)M.box(-w/2+.15+i*X,v+1.35,-.05,i%m?.12:.20,2.66,.13,b,3,{skip:'btu'})
   for(let i=0;i<m;i++){const x=-w/2+.15+(i+.5)*X;craft.window(M,x,v+1.70,X-.30,1.40,r,{frame:b,cols:2,rows:4,sill:false});M.box(x,v+.47,-.02,X-.14,.66,.05,t2[i%2],0,{skip:'b'});M.box(x,v+.47,-.05,.26,.26,.02,t2[(i+1)%2],0,{rz:PI/4,skip:'b'});M.box(x,v+.47,-.06,.11,.11,.02,0xf6ead0,0,{rz:PI/4,skip:'b'})}}
  M.at(0,Y,d/2,0,()=>{const q=craft.roof(M,w,d,F,h.tile,r,{trim:b,n:5,front:.55,over:.5});craft.gableWall(M,w,F,q,-d/2+.02,c,1);craft.gableWall(M,w,F,q,d/2-.02,c,1,1)
   M.at(0,.30,-d/2+.02,0,()=>{const R=w*.215,P=[];for(let i=0;i<=8;i++){const v=-PI/2+PI*i/8;P.push([sin(v)*R,cos(v)*R,-.022])}M.sheet(P,vitre,0,{single:true,glow:.86});arc8(M,R-.01,.17,-.115,-.01,0,{n:9,tons:[b,mixColor(b,0xffffff,.07)],couche:3,clef:0,avance:0,jeu:0,joues:false});for(const v of [-.9,-.3,.3,.9])M.box(sin(v)*R/2,cos(v)*R/2,-.04,.04,R,.04,b,3,{rz:-v,skip:'btu'});M.box(0,-.03,-.09,2*R+.4,.10,.24,b,3,{skip:'b'})})
   for(const s of [-1,1])M.box(s*w*.36,F*.13,-d/2-.02,.10,F*.40,.08,b,3,{rz:s*.78,skip:'btu'});cheminee(M,h,w*.23*(h.seed%2?1:-1),F*.46,d*.18)})
  cotes(M,h,{frame:b});return {ridge:Y+F}}
 hauts11.oriel=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,p=o.pierre??blond,F=2.1+w*.32,Y=y+H,X=o.x??0,a=.60,e=.52,z=-e,top=Y+(X?-.36:n>1?-.30:.25),hc=X?.62:1,cul=o.cul??1,autres=X?[-Math.sign(X)*w*.12,-Math.sign(X)*w*.355]:[-w*.355,w*.355],t2=o.chapeau??0x4a6d94,A=hypot(.34,e),v9=atan2(e,.34)
  assise(M,w,y,p);corps(M,h,c,1);chaine(M,w,y+.08,Y,p)
  const q=[[a+.34,0],[a,z],[-a,z],[-a-.34,0]];for(let i=0;i<3;i++){const [x0,z0]=q[i],[x1,z1]=q[i+1];craft.face(M,[[X+x0,y+.22,z0],[X+x1,y+.22,z1],[X+x1,top,z1],[X+x0,top,z0]],[(i===1?0:i?-1:1),0,-1],p,10,[.9,.9,1,1])}
  const moulure=(Y9,e9=.12)=>{for(let i=0;i<3;i++){const [x0,z0]=q[i],[x1,z1]=q[i+1],L=hypot(x1-x0,z1-z0);M.at(X+(x0+x1)/2,0,(z0+z1)/2,i===1?0:i?atan2(z1-z0,x0-x1):atan2(z1-z0,x0-x1),()=>M.box(0,Y9,-.025,L+.05,e9,.09,p,10,{skip:'b'}))}}
  M.lathe(X,y+.22,-.02,[[.08,-.98*cul],[.22,-.90*cul],[.52,-.46*cul],[.86,-.10],[.98,-.04],[.98,.05]],p,10,12,{sz:.58});for(let f=0;f<n;f++){const v=y+f*2.7+(f?0:.10)
   M.at(X,0,z-.005,0,()=>{craft.window(M,0,v+1.56,.84,1.42,r,{frame:oak,cols:2,rows:4,sill:false});M.box(0,v+.50,-.02,.92,.46,.05,h.shutter??0x2f7391,0,{skip:'b'});M.box(0,v+.50,-.05,.24,.24,.02,brass,0,{rz:PI/4,skip:'b'})});for(const s of [-1,1])M.at(X+s*(a+.17),0,z/2-.004,-s*(PI/2-(PI/2-v9)),()=>craft.window(M,0,v+1.56,A*.56,1.42,r,{frame:oak,cols:1,rows:4,sill:false}))
   moulure(v+.26);moulure(min(v+2.42,top-.07))
   for(const x of autres)craft.window(M,x,v+1.36,w*.13,1.22,r,{stone:true,cols:2,rows:3,box:!f?h.flower:null})}
  M.lathe(X,top,-.02,[[1.16,-.05],[.98,.14],[.60,.62*hc],[.26,1.16*hc],[.04,1.62*hc]],t2,4,12,{sz:.62});if(!X)epi(M,X,top+1.62,-.02)
  M.at(0,Y,d/2,0,()=>{const g=craft.roof(M,w,d,F,h.tile,r,{trim:h.wood,n:5,front:.30});craft.gableWall(M,w,F,g,-d/2+.02,c,1);craft.gableWall(M,w,F,g,d/2-.02,c,1,1);M.at(0,0,-d/2+.02,0,()=>{if(X)craft.window(M,-Math.sign(X)*w*.09,F*.27,w*.15,1.0,r,{stone:true,cols:2,rows:3});else for(const s of [-1,1])craft.window(M,s*w*.17+(n>1?0:s*.35),F*.22,w*.12,.78,r,{stone:true,cols:2,rows:2});oculus(M,0,F*(X?.64:.60),X?.15:.18,p)});cheminee(M,h,w*.24*(h.seed%2?1:-1),F*.46,d*.18)})
  cotes(M,h,{stone:true,shutter:h.shutter});return {ridge:Y+F}}
 hauts11.vernisse=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??0xeedcb8,p=o.pierre??blond,Y=y+H,F=2.5+d*.24,T4=o.email??[0xd8a23c,0x3c7a58,0xa8402c,0x43302e],b=h.wood,over=.40,W=w/2+.34,nx=o.cols??24,ny=12,Yt=t=>F*(1-t)*(1-.30*t)-(F*(1-(d/2)/(d/2+over))*(1-.30*(d/2)/(d/2+over))-.07),Z=t=>d/2-(d/2+over)*t
  assise(M,w,y,p);corps(M,h,c,10);chaine(M,w,y+.08,Y,p);for(let f=0;f<n;f++){const v=y+f*2.7;if(f)bandeau(M,w,v,p);for(const x of [-1,0,1])craft.window(M,x*w*.31,v+1.42,w*.16,1.46,r,{stone:true,cols:2,rows:4,shutter:x?null:h.shutter,box:x&&!f?h.flower:null})}
  M.box(0,Y-.20,.08,w+.20,.20,.40,p,10,{skip:'b'});for(let i=0;i<9;i++)M.box((i-4)*w/9,Y-.37,.0,.16,.16,.18,p,10,{skip:'b'})
  M.at(0,Y,0,0,()=>{for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const t0=1-j/ny,t1=1-(j+1)/ny,x0=-W+2*W*i/nx,x1=-W+2*W*(i+1)/nx,k=abs(i%6-3)+abs(j%6-3),g=k===3?0:k===0||k===6?3:k<3?2:1;pan11(M,[[x0,Yt(t0),Z(t0)],[x1,Yt(t0),Z(t0)],[x1,Yt(t1),Z(t1)],[x0,Yt(t1),Z(t1)]],T4[g],[0,1,-.5],{k:[.95,.95,1,1]})}
   const e=Yt(1),z0=Z(1),zb=d+over;for(const [t0,t1] of [[1,.5],[.5,0]])pan11(M,[[-W,Yt(t0),d-Z(t0)],[W,Yt(t0),d-Z(t0)],[W,Yt(t1),d-Z(t1)],[-W,Yt(t1),d-Z(t1)]],T4[2],[0,1,.5]);craft.face(M,[[-W,e-.05,z0],[W,e-.05,z0],[W,.0,0],[-W,.0,0]],[0,-1,0],0x4a3026,3,[.8,.8,.6,.6]);M.box(0,e-.04,z0,2*W,.10,.10,T4[3],0);M.box(0,e-.04,zb,2*W,.10,.10,T4[3],0)
   for(const s of [-1,1]){for(let j=0;j<4;j++)for(const g of [0,1]){const a=1-j/4,u=1-(j+1)/4,za=g?d-Z(a):Z(a),zu=g?d-Z(u):Z(u);M.box(s*W,(Yt(a)+Yt(u))/2-.06,(za+zu)/2,.09,.22,hypot(zu-za,Yt(u)-Yt(a))+.04,b,3,{rx:-atan2(Yt(u)-Yt(a),zu-za)})}{const X=s*w/2,m=Yt(.5)-.08;craft.face(M,[[X,-.05,.02],[X,-.05,d-.02],[X,m,d-Z(.5)],[X,m,Z(.5)]],[s,0,0],c,10);craft.face(M,[[X,m,Z(.5)],[X,m,d-Z(.5)],[X,Yt(0)-.12,d/2]],[s,0,0],c,10)};epi(M,s*(W-.1),Yt(0)+.05,d/2)}
   M.cyl(0,Yt(0)+.02,d/2,.12,.12,2*W,T4[3],0,7,{rz:PI/2,open:true});for(let i=0;i<9;i++)M.ball((i-4)*2*W/9.4,Yt(0)+.17,d/2,.055,.075,.055,T4[0],0,6)
   if(o.lucarne!==false){const t=.62;lucarne11(M,0,Yt(t)-.10,Z(t)-.42,1.25,r,{toit:T4[3],mur:c,bois:b,h:1.15,fond:1.5,haut:.80,box:h.flower})}})
  for(const s of [-1,1])cheminee(M,h,s*w*.37,Y+F*.52,d*.60,1.35);cotes(M,h,{stone:true});return {ridge:Y+F}}
 hauts11.loge=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??h.wall,b=h.wood,clair=mixColor(b,0xffffff,.18),F=2.3+w*.34,Y=y+H,g=1.15
  M.box(0,y-.03,.13,w+.10,.19,.36,b,3);for(let i=0;i<=5;i++)M.box(-w/2+.12+i*(w-.24)/5,y-.26,.10,.13,.30,.24,b,3,{skip:'t'})
  corps(M,h,c,1);for(let f=0;f<n;f++){const v=y+f*2.7;M.at(0,0,0,0,()=>craft.frames(M,w,v,2.68,r,{wood:b,shutter:h.shutter,flower:null,style:h.seed}))}
  M.at(0,Y,(d-.1)/2,0,()=>{const D=d+.1,q=craft.roof(M,w,D,F,h.tile,r,{trim:b,n:5,front:.55}),z=-D/2,at=x=>q.at(x/q.W)-.12;craft.gableWall(M,w,F,q,z+g+.1,mixColor(c,0x8a6a4a,.22),1);craft.gableWall(M,w,F,q,D/2-.02,c,1,1);M.box(0,.03,z+g/2,w,.10,g+.1,clair,11,{skip:'u'})
   M.at(0,0,z+.10,0,()=>{const x1=w*.20,x2=w*.385;M.box(0,.05,-.02,w+.02,.18,.16,b,3);for(const s of [-1,1]){M.box(s*x1,at(x1)/2,0,.15,at(x1),.15,b,3,{skip:'tu'});M.box(s*x2,at(x2)/2,0,.13,at(x2),.14,b,3,{skip:'tu'})}
    const A=1.72,arc=(a,e,H9)=>{for(let i=0;i<5;i++){const v0=-PI/2+PI*i/5,v1=-PI/2+PI*(i+1)/5,m=(a+e)/2,R=(e-a)/2,X=(sin(v0)+sin(v1))/2*R+m,V=H9+(cos(v0)+cos(v1))/2*R*.8;M.box(X,V,0,.10,hypot((sin(v1)-sin(v0))*R,(cos(v1)-cos(v0))*R*.8)+.04,.12,b,3,{rz:-atan2((sin(v1)-sin(v0))*R,(cos(v1)-cos(v0))*R*.8),skip:'tu'})}};arc(-x1+.07,x1-.07,A)
    const yT=A+w*.20;let lx=w/2;while(lx>.2&&at(lx)<yT+.10)lx-=.03;M.box(0,yT,0,2*lx,.15,.15,b,3);craft.face(M,[[-lx,yT+.04,.02],[lx,yT+.04,.02],[0,q.at(0)-.14,.02]],[0,0,-1],clair,11,[.86,.86,1]);M.box(0,(yT+q.at(0))/2,-.02,.12,q.at(0)-yT-.1,.08,b,3,{skip:'btu'})
    M.box(0,.98,-.03,w*.80,.09,.18,clair,3);const k=Math.round(w*.77/.22);for(let i=0;i<k;i++)M.box(-w*.385+(i+.5)*w*.77/k,.56,-.03,.13,.80,.035,i%2?b:clair,3,{skip:'btu'});for(const s of [-1,1])craft.flowers(M,s*w*.27,1.08,-.14,w*.20,r,h.flower??palette.fleur[2],palette.fleur[3])})
   M.at(0,.08,z+g+.08,0,()=>{M.box(-.10,.95,-.02,.80,1.86,.06,h.shutter??0x3f7d5a,11,{skip:'b'});for(const s of [-1,1])M.box(-.10+s*.45,.98,-.04,.10,1.96,.12,b,3,{skip:'b'});M.box(-.10,1.96,-.04,1.0,.11,.12,b,3,{skip:'b'});if(!R.software){M.at(.86,0,-.42,.5,()=>{M.box(0,.40,0,.40,.05,.38,clair,3);M.box(0,.72,.18,.40,.56,.05,clair,3);for(const a of [-1,1])for(const e of [-1,1])M.box(a*.16,.19,e*.15,.045,.38,.045,b,3,{skip:'tu'})})}})
   cheminee(M,h,w*.24*(h.seed%2?1:-1),F*.46,d*.20)});cotes(M,h,{frame:b,shutter:h.shutter});return {ridge:Y+F}}
 hauts11.planches=(M,h)=>{const {w,d,y,n,H,r,o}=h,c=o.mur??0x4f86a6,b=o.lisere??0xf6efdd,Y=y+H,F=2.0+w*.30,s=o.cote??(h.seed%2?1:-1),xf=-s*w*.16,W=w/2,z0=-.38,z1=d+.25,pas=.34,fil={frame:b,cols:2,rows:3}
  M.box(0,y-.03,.13,w+.10,.19,.36,h.wood,3);for(let i=0;i<=4;i++)M.box(-w/2+.14+i*(w-.28)/4,y-.26,.10,.13,.30,.24,h.wood,3,{skip:'t'});corps(M,h,c,11);const m=Math.round(w/pas);for(let i=1;i<m;i++)M.box(-W+i*w/m,y+H/2,-.018,.045,H,.035,mixColor(c,0xffffff,.13),3,{skip:'btu'});for(const q of [-1,1])M.box(q*(W-.05),y+H/2,-.03,.16,H,.08,b,3,{skip:'t'});for(let f=0;f<=n;f++)M.box(0,y+f*2.7+(f?-.03:.10),-.035,w+.04,.14,.09,b,3,{skip:'b'})
  for(let f=0;f<n;f++){const v=y+f*2.7;for(const x of [-1,1])craft.window(M,x*w*.25,v+1.42,w*.17,1.2,r,{...fil,shutter:h.shutter,box:!f&&x===-s?h.flower:null})}
  M.at(0,Y,0,0,()=>{const P=[[-W,0],[xf,F],[W,0]],pente=(a,e)=>{const [x0,y0]=P[a],[x1,y1]=P[e],k=.40/hypot(x1-x0,y1-y0),bx=x0-(x1-x0)*k,by=y0-(y1-y0)*k,v=[y0-y1>0?1:(x0<x1?-(y1-y0):(y1-y0)),abs(x1-x0),0],u=[(x0<x1?-1:1)*(y1-y0),abs(x1-x0),0];pan11(M,[[bx,by,z0],[bx,by,z1],[x1,y1,z1],[x1,y1,z0]],h.tile,u,{k:[.86,.86,1,1]});craft.face(M,[[bx,by-.06,z0],[bx,by-.06,z1],[x1,y1-.08,z1],[x1,y1-.08,z0]],u.map(q=>-q),0x4a3026,3,[.8,.8,.6,.6]);for(const z of [z0+.01,z1-.01])M.box((bx+x1)/2,(by+y1)/2-.08,z,hypot(x1-bx,y1-by)+.05,.20,.07,b,3,{rz:atan2(y1-by,x1-bx)});M.box(bx,by-.05,(z0+z1)/2,.07,.11,z1-z0,b,3)};pente(0,1);pente(2,1)
   M.cyl(xf,F+.02,(z0+z1)/2,.11,.11,z1-z0,h.tile,0,6,{rx:PI/2,open:true});for(const [z,f] of [[0,-1],[d,1]])craft.face(M,[[-W,0,z],[W,0,z],[xf,F-.05,z]],[0,0,f],c,11,[.92,.92,1]);craft.window(M,xf,F*.34,w*.17,.86,r,{...fil,rows:2});for(let i=1;i<m;i++){const x=-W+i*w/m,q=x<xf?F*(x+W)/(xf+W):F*(W-x)/(W-xf);if(q>.3&&abs(x-xf)>w*.12)M.box(x,q/2-.05,-.018,.045,q-.12,.035,mixColor(c,0xffffff,.13),3,{skip:'btu'})}
   M.cyl(xf,F+.42,z0+.2,.016,.016,.8,iron,0,5);M.at(xf,F+.80,z0+.2,.5,()=>{M.ball(0,0,0,.26,.10,.03,brass,0,8);M.sheet([[-.22,0,0],[-.42,.13,0],[-.37,0,0],[-.42,-.13,0]],brass,0);M.box(.0,.11,0,.14,.06,.02,brass,0,{rz:.3})});cheminee(M,h,s*w*.16,F*.42,d*.5,1.6)})
  cotes(M,h,fil);return {ridge:Y+F}}
}
//@@ cadastre.js
'use strict'
const enLettres11=n=>{
 const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'],D=['','','vingt','trente','quarante','cinquante','soixante','soixante','quatre-vingt','quatre-vingt']
 const cent=(n,fin)=>{if(n<20)return U[n];if(n<100){const d=floor(n/10),u=n%10,dix=d===7||d===9;if(dix)return D[d]+(d===7&&u===1?' et ':'-')+U[10+u];return D[d]+(u?u===1&&d<8?' et un':'-'+U[u]:d===8&&fin?'s':'')}const c=floor(n/100),q=n%100;return (c>1?U[c]+' ':'')+'cent'+(q?' '+cent(q,fin):c>1&&fin?'s':'')}
 if(n<1000)return cent(n,true);const m=floor(n/1000),q=n%1000;return (m>1?cent(m,false)+' ':'')+'mille'+(q?' '+cent(q,true):'')
}
{
 const B=biens,dom=()=>typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'&&!R.software
 function sceau11(c,appuie){
  const g=c.getContext('2d'),S=c.width,r=dice(61),m=S/2;if(!g)return;g.clearRect(0,0,S,S);const bord=k=>{g.beginPath();for(let i=0;i<=60;i++){const v=i*tau/60,q=S*k*(1+.035*sin(v*3+1)+.045*sin(v*5+.4)+.02*sin(v*9));g.lineTo(m+q*sin(v),m+q*cos(v))}g.closePath()}
  g.save();g.shadowColor='#0009';g.shadowBlur=S*.05;g.shadowOffsetY=S*.025;bord(.43);const q=g.createRadialGradient(m*.72,m*.62,S*.04,m,m,S*.48);q.addColorStop(0,'#e2473a');q.addColorStop(.45,'#b3201a');q.addColorStop(1,'#6d0d0c');g.fillStyle=q;g.fill();g.restore()
  if(!appuie){g.save();bord(.43);g.clip();g.globalAlpha=.5;g.fillStyle='#ffb9a8';g.beginPath();g.ellipse(m*.72,m*.60,S*.10,S*.05,-.6,0,7);g.fill();g.restore();return}
  g.beginPath();g.arc(m,m,S*.315,0,7);const f=g.createRadialGradient(m*1.25,m*1.3,S*.05,m,m,S*.33);f.addColorStop(0,'#c22a22');f.addColorStop(1,'#8b1310');g.fillStyle=f;g.fill();g.lineWidth=S*.018;g.strokeStyle='#5b0a09';g.stroke();g.lineWidth=S*.010;g.strokeStyle='#ee6a58';g.beginPath();g.arc(m,m,S*.335,.3,3.4);g.stroke()
  for(let i=0;i<36;i++){const v=i*tau/36;g.fillStyle=i%2?'#7a110f':'#d9402f';g.beginPath();g.arc(m+S*.285*sin(v),m+S*.285*cos(v),S*.010,0,7);g.fill()}
  const art=(blasons[book.worn]||blasons.croix).art,n=art.length,w=max(...art.map(l=>l.length)),p=S*.40/max(n,w);for(const [dx,dy,c2] of [[1,1.1,'#4f0807'],[-.7,-.8,'#f58a75'],[0,0,'#c7302a']]){g.fillStyle=c2;art.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='#')return;g.beginPath();g.roundRect?.(m+(i-w/2)*p+dx*S*.006,m+(j-n/2)*p+dy*S*.006,p*1.04,p*1.04,p*.28);g.fill()}))}
 }
 const clef11='<svg viewBox="0 0 150 52" aria-hidden="true"><defs><linearGradient id="or11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".5" stop-color="#d79a34"/><stop offset="1" stop-color="#8a5310"/></linearGradient></defs><g fill="none" stroke="#5a3410" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><circle cx="27" cy="26" r="15"/><path d="M43 26H136M116 26V41M130 26V44"/></g><g fill="none" stroke="url(#or11)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="27" cy="26" r="15"/><path d="M43 26H136M116 26V41M130 26V44"/></g></svg>'
 let acte=null
 B.proposer=id=>{
  const b=B.liste[id];if(!b||B.aToi(id)||acte)return false;const manque=b.prix-purse.coins
  if(!dom()){speak('Aubin, tabellion',b.dit+'\n'+(manque>0?'Il te manque '+manque+' pièce'+(manque>1?'s':'')+'.':b.nom+' : '+b.prix+' pièces.'),manque>0?[['Je reviendrai',hush]]:[['Signer · '+b.prix+' pièces',()=>{hush();if(B.acheter(id)){coinSound();cheer(.6)}}],['Plus tard',hush]]);return true}
  hush();closeSheet();clearInput();const o=make('div',''),f=make('div','feuille11'),T9=make('h2','','Acte de vente'),p=make('p','corps11'),sig=make('div','signature11'),nom=make('span','',knightName(purse.name)),cire=make('div','cire11'),c=document.createElement('canvas'),clef=make('div','clef11'),row=make('div','row11'),note=make('p','motacte11'),deja=document.activeElement
  o.id='acte11';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Acte de vente : '+b.nom);c.width=c.height=220;sceau11(c,false);cire.append(c);clef.innerHTML=clef11;sig.append(make('small','','Signé'),nom)
  const fort=s=>make('strong','',s);p.append('Moi, Aubin, tabellion de Heaumebourg, je cède à ',fort(knightName(purse.name)),' ',fort(b.nom.replace(/^La /,'la ').replace(/^Le /,'le ').replace(/^L\u2019/,'l\u2019')),', ',(b.lieu[0].toLowerCase()+b.lieu.slice(1))+', ','avec ses murs, son toit et ce qui s\u2019y trouve, contre ',fort(enLettres11(b.prix)+' pièces'),'.')
  const fermer=()=>{if(!acte)return;acte=null;document.removeEventListener('keydown',touche,true);o.classList.remove('la');setTimeout(()=>o.remove(),260);if(pastime?.kind==='acte')pastime=null;hudKey='';deja?.focus?.({preventScroll:true})}
  const touche=e=>{if(e.key==='Escape'&&acte?.etape<2){e.preventDefault();e.stopImmediatePropagation();fermer()}},pose=(...L)=>{row.replaceChildren(...L);L[0]?.focus?.({preventScroll:true})}
  const premier=()=>{note.textContent=manque>0?'Il te manque '+manque+' pièce'+(manque>1?'s':'')+' : un duel, une pêche ou un service, et l\u2019acte t\u2019attendra.':'Ta bourse : '+purse.coins+' pièces.';pose(...manque>0?[button('Je reviendrai',fermer,'gold')]:[button('Signer',signer,'gold'),button('Plus tard',fermer)])}
  const signer=()=>{acte.etape=1;o.classList.add('signe');foley(2300,1500,.5,.05);later(()=>foley(2600,1300,.4,.05),420);later(()=>{if(!acte)return;o.classList.add('coule');foley(420,180,.22,.10);note.textContent='La cire est chaude.';pose(button('Presser le sceau',sceller,'gold'),button('Plus tard',fermer))},1150)}
  const sceller=()=>{if(!acte||acte.etape>1)return;if(!B.acheter(id)){fermer();return}acte.etape=2;row.replaceChildren();o.classList.add('presse');later(()=>{sceau11(c,true);tone(130,82,.16,'sine',.22);foley(300,90,.18,.30);navigator.vibrate?.(18)},190);later(()=>{o.classList.add('scelle');coinSound();note.textContent=b.nom+' est à toi. Voici ta clef.';foley(2600,1900,.22,.10);later(()=>foley(3100,2300,.16,.08),140);pose(button('Prendre la clef',()=>{fermer();feter(b)},'gold'))},720)}
  {const bas=make('div','seing11');bas.append(sig,cire);f.append(T9,p,bas,clef,note,row)}o.append(f);document.body.append(o);acte={etape:0,id};document.addEventListener('keydown',touche,true);pastime={kind:'acte',label:'',shot:null,step(){},key(k){if(k==='leave'&&acte?.etape<2)fermer()},end(){fermer()}};hudKey='';foley(1500,700,.20,.10);void o.offsetWidth;o.classList.add('la');premier();return true
 }
 const later=(fn,ms)=>typeof setTimeout==='function'&&setTimeout(fn,ms)
 function feter(b){
  B.liste[b.id].monte=0;const F=b.F,fin=()=>{hisser11(b,1);if(pastime?.kind==='banniere')pastime=null;hudKey=''};if(!vraiJeu||!roam.active){fin();return}
  veil(()=>{const v=veil;veil=f=>f();try{if(roomNow)leaveRoom(true)}finally{veil=v}
   const c=b.cadre||{},p=b.at(c.u||0,F.bord8-(c.recul||2.6)),w=toWorld(p.x,p.z),h=gateAngle+F.ry+PI;passe=null;if(c.recul!==0){a.x=w.x;a.z=w.z;here={x:p.x,z:p.z}}a.h=h;yaw=h+(c.biais??.32);affiche11(b);hisser11(b,0);let T9=0,note=0
   const air=[[.55,523],[.75,659],[.95,784],[1.35,784],[1.55,880],[1.95,1046]];pastime={kind:'banniere',label:'',shot:{yaw:h+(c.biais??.32),zoom:c.zoom||8.6,pitch:c.pitch??-.02,k:9,y:c.y??1.9},key(){if(T9>1)fin()},end:fin,step(d){
    T9+=d;a.h+=angleDiff(h,a.h)*min(1,d*6);hisser11(b,clamp((T9-.5)/2.3));while(note<air.length&&T9>air[note][0]){tone(air[note][1],air[note][1],.17,'triangle',.10);tone(air[note][1]*.5,air[note][1]*.5,.17,'sawtooth',.025);note++}if(note===air.length&&!this.dit){this.dit=true;a.cheerful=3.2;cheer(.9);say(b.nom+' est à toi',3)}if(T9>4.6)fin()}}})
 }
 B.feter=feter
 wares.registre??={label:'Registre',items:{}};wares.biens={label:'Biens',items:{}}
 {const s=shops.find(s=>s.id==='registre');if(s&&!s.tabs.includes('biens'))s.tabs=[...s.tabs,'biens']}
 {const ouvre=openSheet;openSheet=(shop,...o)=>{if(shop.id==='amenager'&&!shop.tabs.includes('biens')&&B.miens().length)shop={...shop,tabs:[...shop.tabs,'biens']};return ouvre(shop,...o)};wares.amenager??={label:'Aménager',items:{}}}
 const vue=b=>{const i=make('i','vue11');i.style.setProperty?.('--n',b.rang??6);if(b.rang===undefined)i.className+=' chez';return i}
 panes.biens=(body,cta)=>{
  cta.hidden=true;const L=Object.values(B.liste).sort((p,q)=>p.prix-q.prix),miens=L.filter(b=>B.aToi(b.id)),autres=L.filter(b=>!B.aToi(b.id)),ici=roomNow?.bien,refaire=()=>{const h=body.scrollTop;renderSheet();body.scrollTop=h}
  const jour=miens.reduce((s,b)=>s+B.vaut(b.id),0);$('#sheetNote').textContent=miens.length?jour?'Tes biens rapportent '+jour+' pièces par jour, que tu passes ou non.':'Loue un bien ou montres-y tes armures : il rapporte chaque jour.':'On visite avant de payer. Chaque bien s\u2019aménage comme ta maison.'
  const tete=make('div','caisse11');tete.append(make('span','',miens.length?miens.length+' bien'+(miens.length>1?'s':'')+' à ton nom':'Aucun bien à ton nom'));if(B.caisse)tete.append(button('Prendre '+B.caisse+' pièces',()=>{B.vider();refaire()},'gold'))
  const maison=()=>{const c=make('div','bien11 mien'),t=make('div','');t.append(make('strong','','Ta maison'),make('small','','La Grande Place · à toi depuis toujours'));const l=make('div','ligne11');l.append(premier(null));c.append(vue({}),t,l);return c}
  const premier=id=>{const on=B.premier===id&&(id===null||B.aToi(id)),b=button(on?'Tu rentres ici':'Rentrer ici',()=>{B.choisir(id);foley(1300,700,.1,.08);refaire()},on?'on':'');b.setAttribute('aria-pressed',String(on));return b}
  const fiche=b=>{const mien=B.aToi(b.id),c=make('div','bien11'+(mien?' mien':'')),t=make('div',''),l=make('div','ligne11');t.append(make('strong','',b.nom),make('small','',b.lieu));if(!mien)t.append(make('span','prix11',b.prix+' pièces'));else if(B.vaut(b.id))t.append(make('span','prix11',B.vaut(b.id)+' pièces par jour'))
   let bas=null;if(mien){if(ici!==b.id)l.append(button('Y aller',()=>B.aller(b.id),'va11'));l.append(premier(b.id));bas=make('div','usages11');bas.setAttribute('role','group');bas.setAttribute('aria-label','Que faire de '+b.nom);for(const [u,q] of Object.entries(usages11)){const on=B.a[b.id].usage===u,k=button(q.nom,()=>{B.usage(b.id,u);foley(1300,700,.1,.08);refaire()},'usage11'+(on?' on':''));k.setAttribute('aria-pressed',String(on));bas.append(k)}}
   else l.append(button('M\u2019y conduire',()=>{const p=b.at(0,b.F.bord8-.8);guideTo({name:b.nom,x:p.x,z:p.z})}))
   c.append(vue(b),t,l);if(bas)c.append(bas);return c}
  body.replaceChildren(tete,...miens.length?[make('h3','','À toi'),maison(),...miens.map(fiche)]:[],...autres.length?[make('h3','','À vendre'),...autres.map(fiche)]:[])
 }
}
//@@ bienpont.js
'use strict'
function pont11(M){
 const r=dice(441),bois=0x4a3226,mur=0xf6e6c8,toit=0x9c4b33,Z=48.4,cote=(f,fn)=>M.at(0,0,Z,f>0?PI:0,fn)
 M.box(0,4.70,Z,12.0,.38,3.30,limestone,10,{skip:'t'});M.box(0,4.93,Z,12.16,.10,3.50,0xcbb08a,10)
 for(const f of [-1,1])cote(f,()=>{for(let i=0;i<14;i++){const x=-5.65+i*.869;if(abs(x)>2.2){M.box(x,4.42,-1.60,.30,.19,.36,limestone,10,{skip:'bt'});M.box(x,4.24,-1.54,.25,.20,.22,0xcbb08a,10,{skip:'bt'})}}})
 M.box(0,6.22,Z,11.7,2.52,3.24,mur,1,{skip:'ut'});const Y0=4.99,Y1=7.46
 for(const f of [-1,1])cote(f,()=>{
  const z=-1.655,B=(x,y,w,h,o)=>M.box(x,y,z,w,h,.09,bois,3,{skip:'b',...o});B(0,Y0+.08,11.8,.18);B(0,Y1-.08,11.8,.20);B(0,5.62,11.7,.13);for(const x of [-5.78,-3.44,-1.42,1.42,3.44,5.78])B(x,(Y0+Y1)/2,abs(x)>5?.24:.17,Y1-Y0,{skip:'btu'})
  for(const x of [-4.60,-2.52,2.52,4.60]){M.at(x,6.42,-1.62,0,()=>craft.window(M,0,0,1.34,1.24,r,{frame:bois,cols:3,rows:3,sill:false}));M.box(x,5.735,z-.07,1.66,.07,.24,bois,3,{skip:'b'});for(const q of [-1,1])M.box(x*1.004,5.36,z+(q>0?.004:0),1.66,.085,.07,bois,3,{rz:q*.22,skip:'btulr'})}})
 M.at(0,Y1+.06,Z,PI/2,()=>{const q=craft.roof(M,3.24,11.7,3.35,toit,r,{trim:bois,front:.34,back:.34,over:.36,n:5,caps:false});M.cyl(0,q.top+.0,0,.12,.12,12.38,toit,0,6,{rx:PI/2,open:true});for(const s of [-1,1])craft.gableWall(M,3.24,3.35,q,s*5.84,mur,1,s)
  const L9=[0];for(let j=1;j<=20;j++)L9.push(L9[j-1]+hypot(q.W/20,q.at((j-1)/20)-q.at(j/20)));for(const s of [-1,1]){const P=(z,t,e)=>{const h=(3.35*(1+.36-2*.36*t))/q.W,L=hypot(1,h);return [s*(q.W*t+e*h/L),q.at(t,(z+6.19)/12.38)+e/L,z,z+6.19,mix(L9[floor(t*20)],L9[min(20,floor(t*20)+1)],t*20%1)]},los=(z,t,a,b,c,e)=>{M.color(c);const f=M.n,h=3.35/q.W;for(const p of [P(z,t-b,e),P(z+a,t,e),P(z,t+b,e),P(z-a,t,e)])M.vert(p[0],p[1],p[2],s*h,1,0,p[3],p[4],4,0,0,1);s<0?(M.tri(f,f+2,f+1),M.tri(f,f+3,f+2)):(M.tri(f,f+1,f+2),M.tri(f,f+2,f+3))};for(let i=0;i<14;i++){const z=-5.79+i*.89;if(abs(z)>5.9||abs(z)<1.4)continue;los(z,.21,.43,.125,0x3d6b4e,.018);los(z,.21,.25,.072,0xd9a046,.028)}}})
 for(const s of [-1,1])for(const f of [-1,1])cote(f,()=>lucarne11(M,s*3.5,Y1+.52,-1.30,1.16,r,{toit,mur,bois,fond:1.4}))
 const W=2.34;for(const f of [-1,1])cote(f,()=>{const o=f>0?.74:0,z=-1.62-o,B=(y,h=.13)=>M.box(0,y,z-.034,W+.04,h,.10,bois,3,{skip:'b'})
  M.box(0,(o?7.02:8.26),(z-.1)/2,W,o?4.10:1.62,-z-.1,mur,1,{skip:'btu'});for(const s of [-1,1])M.box(s*(W/2-.06),o?7.02:8.26,z-.03,.17,o?4.10:1.62,.10,bois,3,{skip:'btu'});B(7.96);B(9.0);M.at(0,8.48,z,0,()=>craft.window(M,0,0,.94,.84,r,{frame:bois,cols:2,rows:2,sill:false}))
  M.at(0,9.05,(z-.1)/2,0,()=>{pignon11(M,W,-z-.1,1.72,toit,{bois,mur,front:.32,over:.28});M.box(0,.64,(z+.1)/2-.05,.13,1.26,.07,bois,3,{skip:'btu'});M.box(0,.46,(z+.1)/2-.05,1.36,.10,.07,bois,3,{skip:'b'})})
  if(o){for(const [w,d,y] of [[W+.10,.80,4.86],[1.84,.58,4.66],[1.26,.38,4.47]])M.box(0,y,-1.62-d/2,w,.20,d,y>4.8?limestone:0xcbb08a,10,{skip:'b'});M.lathe(0,4.20,-1.70,[[.02,-.12],[.13,-.03],[.24,.17]],limestone,2,8)
   B(5.06);B(5.66);B(7.34,.22);M.at(0,0,z,0,()=>craft.window(M,0,6.50,1.84,1.40,r,{frame:bois,cols:4,rows:3,sill:false}));for(const s of [-1,1]){M.at(s*W/2,6.50,-1.98,-s*PI/2,()=>craft.window(M,0,0,.42,1.40,r,{frame:bois,cols:1,rows:3,sill:false}));for(const [y,h] of [[7.34,.22],[5.66,.13],[5.06,.13]])M.box(s*(W/2+.02),y,-1.98,.09,h,.78,bois,3,{skip:'tu'})}for(const e of [-1,1])M.box(0,5.36,z-.03+(e>0?.004:0),2.1,.085,.08,bois,3,{rz:e*.24,skip:'btulr'})
  }else M.at(0,6.36,-1.66,0,()=>{
   M.cyl(0,0,-.03,.84,.84,.06,0xf2dfb4,1,22,{rx:-PI/2,flat:true});M.cyl(0,0,-.075,.68,.68,.03,0x2a5c94,1,22,{rx:-PI/2,flat:true});for(let i=0;i<11;i++){const v=-1.55+i*.31+PI;M.box(.575*sin(v),.575*cos(v),-.097,i%5?.035:.055,i%5?.12:.17,.012,0xf0c04a,0,{rz:-v,skip:'b'})}M.at(0,.14,-.10,0,()=>craft.sun(M,.62,0xffd35a));M.sheet([[0,.20,-.09],[0,-.34,-.09],[0,-.06,-.46]],iron,0)})})
 M.at(0,10.62,Z,0,()=>{M.lathe(0,0,0,[[.80,-.66],[.76,.02],[.88,.08],[.72,.18]],bois,3,8,{from:PI/8});for(let i=0;i<8;i++){const h=i*PI/4+PI/8;M.box(.60*sin(h),.66,.60*cos(h),.10,1.02,.10,bois,3,{ry:h,skip:'tu'})}
  M.lathe(0,1.14,0,[[.78,0],[.84,.09],[.62,.26],[.48,.56],[.30,.88],[.09,1.12],[.03,1.72]],0x5f9a86,4,8,{from:PI/8});M.lathe(0,.42,0,[[.27,0],[.18,.18],[.13,.38],[.03,.46]],brass,0,9);M.ball(0,2.90,0,.075,.075,.075,brass,0,7);M.cyl(0,3.14,0,.014,.014,.5,iron,0,4,{open:true})
  M.sheet([[-.32,3.26,0],[-.06,3.18,0],[.10,3.20,0],[.24,3.38,0],[.18,3.54,0],[.09,3.42,0],[-.04,3.40,0],[-.24,3.58,0]],brass,0)})
 craft.chimney(M,-4.95,9.15,Z-.50,2.35,r);for(const s of [-1,1])M.at(s*5.86,8.55,Z,-s*PI/2,()=>{M.lathe(0,0,0,[[.30,-.02],[.41,-.02],[.41,.08],[.30,.08]],limestone,2,10,{rx:PI/2});M.cyl(0,0,-.012,.31,.31,.02,0x6f7d92,0,10,{rx:-PI/2,glow:.86,flat:true});for(const v of [0,PI/2])M.box(0,0,-.04,.60,.035,.03,bois,3,{rz:v,skip:'blr'})})
 const lanterne=(x,y,o)=>{M.box(x,y+.02,-.03,.09,.30,.06,iron,0,{skip:'b'});M.box(x,y+.13,-o/2,.035,.035,o,iron,0,{skip:'b'});M.box(x,y-.03,-o*.38,.026,.026,o*.7,iron,0,{rx:-.62,skip:'b'});M.at(x,y-.24,-o,PI/4,()=>{M.lathe(0,0,0,[[.12,-.14],[.165,.12]],0xffdf9a,0,4,{glow:1.25});M.lathe(0,0,0,[[.21,.12],[.05,.30],[0,.38]],iron,0,4);M.lathe(0,0,0,[[.05,-.21],[.14,-.14]],iron,0,4);for(let i=0;i<4;i++)M.box(.145*sin(i*PI/2),-.01,-.145*cos(i*PI/2),.022,.27,.022,iron,0,{ry:-i*PI/2,rx:-.09,skip:'tu'})});const p=M.point(x,y-.24,-o);lamps.push([p.x,p.y,p.z])}
 for(const f of [-1,1])cote(f,()=>M.at(0,0,-1.45,0,()=>{for(const s of [-1,1])lanterne(s*3.42,3.36,.46)}))
 const F=biens.liste.pont?.F;if(F)M.at(F.X,F.y,F.Z,F.ry,()=>percer11(M,F,0))
}
biens.ajouter('pont',{
 nom:'La maison du Pont',prix:400,q:'pont',lieu:'Au-dessus de l\u2019arche, entre la rue et la Grande Place',
 dit:'On passe dessous tous les jours sans lever la tête. Là-haut, une salle longue comme un navire : la place d\u2019un côté, la rue de l\u2019autre.',
 porte:{x:-4.35,z:49.85,ry:PI,c:0x2f6f73},ecriteau:{u:.20,y:3.94,z:-.10},plaque:[-1.21,1.66],
 banniere:[[1.46,7.32,50.26,PI,.44,1.9],[-1.46,7.32,50.26,PI,.44,1.9],[1.20,7.32,46.54,0,.44,1.9],[-1.20,7.32,46.54,0,.44,1.9]],
 cadre:{zoom:10.5,pitch:-.06,y:2.6,biais:-.42,recul:4.2},
 pieces:{
  pont:{titre:'La loge du Pont',w:6.4,d:5.4,h:3.15,zoom:6.9,milieu:[0,-.7],plat:true,porte:{w:1.24,h:2.3,arc:true,c:0x2f6f73},origine:{sol:'dalles',mur:'pierre',bois:'brun'},rai:[.70,-.55,-.25],lights:[[-1.35,1.1,1.75,10.5,true],[1.6,2.5,-.6,9]],
   vue:[-4.4,48.4,.05,PI,'pont rue ouest arene bourg'],vues:{ouest:'pont'},lustre:.6,plafond:3.0,clou:1.7,
   cotes:{nord:{fenetres:[{u:1.55,y:1.75,w:1.0,h:1.2,soleil:true}],masques:[[-2.75,.05,0,1.7]]},ouest:{fenetres:[{u:-.5,y:1.68,w:.72,h:.70,cols:3,rangs:[]}]},est:{baies:[{u:.95,w:1.2,h:2.3,pierre:true}],maconnerie:F=>arc9(F,.95,1.2,2.3)},sud:{baies:[{u:0,w:1.24,h:2.3}]}},
   fixes:[[-1.35,2.05,2.9,1.5]],libres:[[0,-2.0,1.6,1.5],[2.6,-.95,1.3,1.4]],
   garnir(r){r.hauts=[];porche11(r);plafond9(r);cheminee(r,-1.35);wall(r.x-1.35,r.z+r.d/2-.3,2.4,.9,false)
    const M=new Mason(),N=[[-.9,0xf0b43c],[-.45,0x9fb2cc],[0,0xc23a30],[.45,0x2f8f6a],[.9,0x9fb2cc]];M.at(r.x-r.w/2,0,r.z+1.15,-PI/2,()=>{
     M.box(0,1.72,-.035,1.30,.72,.05,0x6a4027,11);for(const s of [-1,1]){M.box(0,1.72+s*.36,-.05,1.36,.05,.08,0x4a2c1c,3);M.box(s*.67,1.72,-.05,.05,.76,.08,0x4a2c1c,3)}for(const [i,[x,c]] of N.entries()){M.cyl(x*.62,1.90,-.085,.010,.010,.06,iron,0,5,{rx:PI/2});M.lathe(x*.62,1.83,-.10,[[.030,-.007],[.040,0],[.030,.007]],i%2?iron:brass,0,9,{rx:PI/2});M.box(x*.62,1.70,-.10,.014,.19,.014,i%2?iron:brass);M.box(x*.62+.025,1.63,-.10,.04,.035,.012,i%2?iron:brass);M.box(x*.62,1.48,-.075,.10,.07,.012,c,9)}})
    M.build(r.murs.ouest)}},
  pont2:{titre:'La salle au-dessus de l\u2019arche',w:11.4,d:5.6,h:3.2,zoom:8.2,milieu:[0,-1.1],plat:true,origine:{sol:'chene',mur:'chaux',bois:'brun'},rai:[.10,-.58,-.80],lights:[[-3.2,2.5,.2,11,true],[3.2,2.5,.2,11]],
   vue:[0,48.4,4.95,0,'hotel coeur nord sud fond mer'],vues:{sud:'rue arene bourg'},plafond:3.05,clou:1.9,
   cotes:{nord:{fenetres:[{u:-4.45,y:1.80,w:1.35,h:1.35,cols:3},{u:-2.45,y:1.80,w:1.35,h:1.35,cols:3},{u:0,y:1.80,w:2.5,h:1.60,cols:4,soleil:true,force:1.2},{u:2.45,y:1.80,w:1.35,h:1.35,cols:3},{u:4.45,y:1.80,w:1.35,h:1.35,cols:3}],soubassement:true},
    sud:{fenetres:[{u:-4.35,y:1.80,w:1.35,h:1.3,cols:3,force:.8},{u:-2.15,y:1.80,w:1.35,h:1.3,cols:3,force:.8},{u:2.15,y:1.80,w:1.35,h:1.3,cols:3,force:.8},{u:4.35,y:1.80,w:1.35,h:1.3,cols:3,force:.8}]},ouest:{baies:[{u:-.55,w:1.2,h:2.25,pierre:true}],maconnerie:F=>arc9(F,-.55,1.2,2.25)},est:{baies:[{u:.55,w:1.2,h:2.25}]}},
   fixes:[[0,-1.95,2.1,1.3],[0,2.42,2.7,.72]],libres:[[4.9,-.55,1.4,1.5],[-4.9,-.55,1.4,1.5]],
   regards:[['Le treuil de la herse',0,-.95,'Deux tours de manivelle et la herse tombait sur la rue. Elle est rouillée dans son logement depuis des années. Les pigeons l\u2019en remercient.']],
   garnir(r){r.hauts=[];plafond9(r);const M=new Mason(),o=livery(),N=r.d/2;M.at(r.x,0,r.z,0,()=>{
     M.box(0,.22,N-.34,2.56,.40,.60,0x6a4027,11);M.box(0,.44,N-.35,2.68,.06,.68,0xa9713f,3);for(let i=-1;i<=1;i++){M.box(i*.84,.21,N-.655,.68,.28,.03,0x8a5a34,11);M.box(i*.84,.51,N-.34,.78,.10,.52,i?o.main:o.two,9,{soft:.33})}for(const [x,c,v] of [[-1.02,o.hem,.3],[1.05,o.main,-.35]])M.at(x,.72,N-.20,0,()=>M.box(0,0,0,.40,.36,.13,c,9,{soft:.34}),{rx:.28,rz:v})
     M.at(0,0,-1.95,0,()=>{for(const s of [-1,1]){for(const q of [-1,1])M.box(s*.80,.50,q*.24,.13,1.10,.13,0x5a3626,3,{rx:q*-.34});M.box(s*.80,.06,0,.17,.12,1.10,0x5a3626,3);M.box(s*.80,.98,0,.17,.16,.30,0x6a4027,3);M.lathe(s*.80,.86,0,[[.055,-.10],[.085,-.09],[.085,.09],[.055,.10]],iron,0,10,{rz:PI/2})}
      M.cyl(0,.86,0,.17,.17,1.36,0x9a6a3c,3,14,{rz:PI/2});for(let i=0;i<13;i++){const x=-.36+i*.06;M.lathe(x,.86,0,[[.172,-.028],[.200,0],[.172,.028]],i%2?0xcdb081:0xb9975e,9,12,{rz:PI/2})}M.lathe(.58,.86,0,[[.16,-.03],[.30,-.03],[.30,.03],[.16,.03]],iron,0,16,{rz:PI/2});for(let i=0;i<12;i++){const h=i*tau/12;M.box(.58,.86+.315*cos(h),.315*sin(h),.05,.07,.05,iron,0,{rx:h+.4})}
      for(const s of [-1,1]){M.cyl(s*.98,.86,0,.028,.028,.24,iron,0,7,{rz:PI/2});M.box(s*1.08,.86+s*.15,0,.045,.36,.05,iron);M.cyl(s*1.19,.86+s*.32,0,.024,.024,.24,0xb98350,3,7,{rz:PI/2})}
      for(const s of [-1,1])M.strand([[s*.30,.86,-.19],[s*.30,.44,-.21],[s*.30,.015,-.21]],()=>.020,0xc3a878,9,6)
      M.box(0,.012,-.16,1.30,.024,.74,0x1a1310,0);for(let i=0;i<8;i++)M.box(-.56+i*.16,.030,-.16,.035,.03,.74,iron);for(const z of [-.50,-.16,.18])M.box(0,.034,z,1.34,.03,.04,iron);for(const s of [-1,1]){M.box(s*.68,.03,-.16,.07,.06,.86,limestone,2);M.box(0,.03,-.16+s*.41,1.43,.06,.07,limestone,2)}})});M.build(town);wall(r.x,r.z-1.95,2.0,.95,false);wall(r.x,r.z+N-.36,2.7,.72,false)}},
  pont3:{titre:'Les combles du Pont',w:6.6,d:10.2,h:1.3,haut:4.5,zoom:7.6,milieu:[0,-.6],origine:{sol:'blanchi',mur:'creme',bois:'clair'},rai:[-.72,-.60,.12],lights:[[0,2.7,-2.4,9,true],[0,2.7,2.6,10]],lustre:1.0,plafond:2.75,clou:1.6,crochet:()=>2.86,
   vue:[0,48.4,8.2,PI/2,'coeur sud front mer'],vues:{est:'rue arene bourg sud',ouest:'hotel coeur nord sud fond'},
   cotes:cotesCombles11({w:6.6,d:10.2,genou:1.3,pente:1.02,lucarnes:[[1,-2.4,.66,2.5],[1,2.4,.66,2.5],[-1,-2.4,.66,2.5],[-1,2.4,.66,2.5]],sud:{baies:[{u:0,w:1.2,h:2.2}]},nord:{fenetres:[{u:0,y:1.95,w:1.9,h:1.5,cols:3,soleil:true}]}}),
   fixes:[],libres:[[0,-4.4,1.5,1.5]],
   garnir(r){r.hauts=[];combles11(r,{genou:1.3,pente:1.02,lucarnes:[[1,-2.4,.66,2.5],[1,2.4,.66,2.5],[-1,-2.4,.66,2.5],[-1,2.4,.66,2.5]],fermes:[-.05,3.9],entrait:2.95})}}},
 passages:[['pont','est',.95,1.2,2.3,'monte','pont2','ouest',-.55,1.2,2.25,{pierre:true,retour:{pierre:true}}],['pont2','est',.55,1.2,2.25,'monte','pont3','sud',0,1.2,2.2]],
 meubles:{pont:[{k:'petite_table',x:1.35,z:.25,h:0},{k:'tabouret',x:1.35,z:-.55,h:0},{k:'tabouret',x:2.25,z:.3,h:1.5},{k:'tonneau',x:2.5,z:1.35,h:0},{k:'chandelles',x:-2.75,z:-1.9,h:0}],
  pont2:[{k:'grande_table',x:-2.6,z:.35,h:0},{k:'banc',x:-2.6,z:1.35,h:0},{k:'banc',x:-2.6,z:-.65,h:0},{k:'bibliotheque',x:5.3,z:1.9,h:PI/2},{k:'fauteuil',x:2.6,z:1.1,h:.5},{k:'tapis_rond',x:2.6,z:.5,h:0}],
  pont3:[{k:'lit',x:-1.9,z:-.1,h:-PI/2},{k:'coffre',x:2.35,z:0,h:PI/2},{k:'tapis_lis',x:0,z:.7,h:0},{k:'chandelles',x:-2.4,z:1.6,h:0}]}
})
//@@ bientour.js
'use strict'
function tour11(M){
 const r=dice(197),q=quayLevel,bois=0x5d4433,clair=0xb98a5c,ardoise=0x47678a,X=57.9,Z=45.9,i0=M.idx.length,R=2.05
 M.at(X,q,Z,0,()=>{
  M.lathe(0,0,0,[[2.72,-2.4],[2.52,.05],[2.26,.60],[2.12,1.1],[2.04,4.6],[2.02,7.7],[2.16,8.1]],0xd8c09b,2,18);for(const y of [3.15,6.05])M.lathe(0,y,0,[[2.05,-.10],[2.20,.0],[2.05,.10]],limestone,10,18)
  for(let i=0;i<7;i++){const a=.5+i*tau/7;M.box(2.0*sin(a),7.15,-2.0*cos(a),.15,.17,.07,0x4a3d36,0,{ry:-a,skip:'b'})}
  for(const [a,y] of [[-.55,1.95],[.75,4.55],[-2.45,4.55],[-1.02,4.55],[2.35,4.55]])M.at(2.045*sin(a),y,-2.045*cos(a),-a,()=>craft.window(M,0,0,.52,.96,r,{stone:true,cols:2,rows:3}))
  const huit=(k,fn)=>{for(let i=0;i<8;i++)M.at(0,0,0,i*PI/4+k*PI/8,()=>fn(i))};huit(1,()=>{M.box(0,7.92,-2.46,.17,.17,1.10,bois,3,{skip:'b'});M.box(0,7.42,-2.36,.15,1.16,.15,bois,3,{rx:-.72,skip:'tu'})})
  M.lathe(0,8.14,0,[[2.0,-.10],[3.02,-.08],[3.06,.05],[2.98,.12]],bois,3,8,{from:PI/8});M.lathe(0,8.24,0,[[2.90,0],[2.86,1.02]],clair,11,8,{from:PI/8});M.lathe(0,9.26,0,[[2.80,-.05],[2.96,-.03],[2.96,.05],[2.70,.05]],bois,3,8,{from:PI/8});M.disc(0,8.30,0,2.80,0x7a5638,11,8)
  huit(1,()=>{M.box(0,9.42,-2.86,.19,2.36,.19,bois,3,{skip:'tu'});M.ball(0,8.16,-3.02,.10,.12,.10,bois,3,6)});huit(0,()=>{const e=2.86*sin(PI/8);for(const s of [-1,1])M.box(s*(e-.30),10.16,-2.66,.10,.72,.10,bois,3,{rz:s*.80,skip:'tu'});M.box(0,8.76,-2.69,.09,1.0,.07,bois,3,{skip:'tub'})})
  M.lathe(0,10.58,0,[[2.74,-.14],[3.0,-.12],[3.0,.06]],bois,3,8,{from:PI/8})
  M.lathe(0,10.56,0,[[3.52,-.20],[3.16,.12],[2.30,1.02],[1.42,2.35],[.72,3.90]],ardoise,4,8,{from:PI/8});M.lathe(0,10.50,0,[[2.9,.04],[3.50,-.17]],0x4a3026,3,8,{from:PI/8})
  M.lathe(0,14.40,0,[[.78,0],[.84,.10],[.60,.16]],bois,3,8,{from:PI/8});M.lathe(0,14.54,0,[[.40,0],[.44,.62]],0xffdf9a,0,8,{from:PI/8,glow:1.1});huit(1,()=>M.box(0,14.86,-.46,.07,.66,.07,bois,3,{skip:'tu'}));M.lathe(0,15.18,0,[[.66,-.06],[.52,.10],[.24,.60],[.05,1.10]],ardoise,4,8,{from:PI/8})
  M.cyl(0,16.62,0,.018,.018,.8,iron,0,5,{open:true});M.ball(0,16.30,0,.085,.085,.085,brass,0,7);M.at(0,16.84,0,-.7,()=>{M.sheet([[-.52,.0,0],[-.40,-.14,0],[.40,-.14,0],[.56,.04,0]],brass,0);for(const [x,h] of [[-.22,.42],[.08,.56],[.34,.36]]){M.sheet([[x-.14,.03,0],[x+.13,.03,0],[x+.10,h,0],[x-.10,h,0]],brass,0)}})
  {const p=M.point(0,14.84,0);lamps.push([p.x,p.y,p.z])}
  M.at(0,0,0,-PI/2-.55,()=>{M.box(0,5.5,-2.55,.14,.14,1.3,bois,3);M.box(0,5.1,-2.35,.10,.9,.10,bois,3,{rx:.85});M.cyl(0,5.32,-3.08,.13,.13,.08,iron,0,9,{rz:PI/2});M.strand([[0,5.24,-3.20],[0,3.2,-3.20],[.02,1.5,-3.18]],()=>.018,0xc9a56b,9,4);M.lathe(.02,.95,-3.18,[[.16,0],[.21,.30],[.19,.52]],0x9a6a3c,3,9)})
 })
 const F=biens.liste.tour?.F;if(F)M.at(F.X,F.y,F.Z,F.ry,()=>{percer11(M,F,i0);craft.bracketLamp(M,1.12,2.55,.40);M.at(0,3.86,-.15,0,()=>{M.box(0,0,0,.72,.78,.16,limestone,10,{skip:'b'});M.at(0,0,-.09,0,()=>craft.sun(M,.62,0xd9982c))})})
}
{const W1=6.6,W2=7.4,W3=6.9,rond=w=>r=>[{x:r.x,z:r.z,r:w/2-.86}],dans=w=>(x,z)=>max(abs(x),abs(z),(abs(x)+abs(z))*.7071)<w/2-.55,socle=(r,c=0xb9a486)=>{const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>M.lathe(0,0,0,[[R0+.24,-1.0],[R0+.20,-.03],[R0-.02,-.012]],c,2,8,{from:PI/8}));M.build(town,{cast:false})}
biens.ajouter('tour',{
 nom:'La tour du Guet',prix:900,q:'mer',lieu:'Au bout du Môle des Voiliers',
 dit:'On y guettait les voiles ennemies. Aujourd\u2019hui on y compte les barques qui rentrent. Du hourd, tout là-haut, tu vois le port entier, la ville et la mer.',
 porte:{x:55.96,z:45.9,ry:PI/2,y:quayLevel,c:0x35566a},ecriteau:[1.85,-1.25,0],plaque:[-1.20,1.70,.02],
 banniere:[[57.9-2.10,quayLevel+7.0,45.9-.62,PI/2+.28,.62,2.5],[57.9-2.10,quayLevel+7.0,45.9+.62,PI/2-.28,.62,2.5]],
 cadre:{zoom:12.5,pitch:-.16,y:4.4,biais:.30,recul:5.4},
 facade:tour11,cache:'tour3',
 pieces:{
  tour:{titre:'Le corps de garde',w:W1,d:W1,h:3.05,octo:true,zoom:6.8,milieu:[0,-.7],dalle9:dalleRonde11(0),sols9:rond(W1),dedans:dans(W1),porte:{w:1.24,h:2.3,arc:true,c:0x35566a},origine:{sol:'dalles',mur:'pierre',bois:'brun'},rai:[.72,-.52,-.20],lights:[[0,1.1,1.95,11,true],[0,2.4,-.9,8]],
   vue:[57.9,45.9,-1.44,PI/2,'mer quai large front hauts'],plafond:2.9,lustre:.8,clou:1.7,crochet:()=>2.86,
   cotes:mursRonds11(W1,3.05,{sud:{baie:{w:1.24,h:2.3}},est:{baie:{w:1.15,h:2.25}},ouest:{fen:{w:1.0,h:1.2,soleil:true}},no:{fen:{w:.70,h:1.0,y:1.85}},so:{fen:{w:.70,h:1.0,y:1.85}},nord:{masques:[[-1.4,1.4,0,1.7]]}}),
   fixes:[[0,2.55,2.7,1.5]],libres:[[0,-2.3,1.5,1.4],[2.4,0,1.2,1.3]],
   garnir(r){r.hauts=[];socle(r);porche11(r,{mur:0xd8c09b,couche:2});plafondRond11(r);cheminee(r,0);wall(r.x,r.z+r.d/2-.3,2.4,.9,false)}},
  tour2:{titre:'La chambre du guetteur',w:W2,d:W2,h:3.15,octo:true,zoom:7.2,milieu:[0,-.5],dalle9:dalleRonde11(0),sols9:rond(W2),dedans:dans(W2),origine:{sol:'chene',mur:'chaux',bois:'brun'},rai:[.66,-.56,-.35],lights:[[-1.8,2.3,.6,10,true],[1.7,2.3,-.4,10]],
   vue:[57.9,45.9,1.75,PI/2,'mer quai large front hauts sud'],plafond:3.0,lustre:.9,clou:1.75,crochet:()=>2.96,
   cotes:mursRonds11(W2,3.15,{sud:{baie:{w:1.15,h:2.25}},est:{baie:{w:1.15,h:2.25}},ouest:{fen:{w:1.7,h:1.35,cols:3,soleil:true}},no:{fen:{w:1.0,h:1.25}},so:{fen:{w:1.0,h:1.25}},nord:{fen:{w:1.0,h:1.25}},ne:{fen:{w:1.0,h:1.25}}}),
   fixes:[],libres:[[0,-2.7,1.5,1.4],[2.75,0,1.2,1.3]],garnir(r){r.hauts=[];socle(r,0x7a5638);plafondRond11(r)}},
  tour3:{titre:'Le hourd',w:W3,d:W3,h:2.7,octo:true,dehors:true,zoom:7.4,milieu:[0,-.4],dalle9:dalleRonde11(0),sols9:rond(W3),dedans:dans(W3),origine:{sol:'blanchi',mur:'chaux',bois:'brun'},rai:[-.30,-.50,-.62],lights:[[0,2.3,0,6,true],[0,2.2,1.4,4]],pris:()=>[[-9,9]],
   vue:[57.9,45.9,6.85,PI/2,'mer quai large front hauts sud nord'],plafond:3.5,lustre:.6,
   cotes:Object.fromEntries(huit11.map(c=>[c,Object.assign(panOuvert11(c,W3,{haut:2.40,H:2.7}),c==='sud'?{baies:[{u:0,w:1.2,h:2.12}]}:{})])),fixes:[],libres:[[0,-2.5,1.5,1.5]],
   garnir(r){r.hauts=[];toitRond11(r,{Y:2.72,faite:6.0});bancsRonds11(r,['est','ouest','nord','ne','no','se','so'])
    const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>{
     M.lathe(0,0,0,[[2.6,-7.8],[2.55,-1.05]],0xd8c09b,2,14);M.lathe(0,0,0,[[2.5,-.42],[R0+.14,-.36],[R0+.16,-.05],[R0-.02,-.012]],0x5d4433,3,8,{from:PI/8});for(let i=0;i<8;i++)M.at(0,0,0,i*PI/4+PI/8,()=>M.box(0,-.80,-2.95,.17,1.3,.17,0x5d4433,3,{rx:-.72,skip:'tu'}))
     for(let i=0;i<8;i++){const h=i*PI/4,q=i%2?.62:1.06;for(const s of [-1,1])M.sheet([[0,i%2?.016:.020,0],[s*.13*cos(h)+.26*sin(h),i%2?.016:.020,-s*.13*sin(h)+.26*cos(h)],[q*sin(h),i%2?.016:.020,q*cos(h)]],s>0?0x28506f:0xf0e2c0,3)}M.lathe(0,.004,0,[[1.12,0],[1.14,.014],[1.18,.014],[1.20,0]],brass,0,36)
     M.box(0,5.75,0,.20,.9,.20,0x5d4433,3);M.cyl(0,4.75,0,.016,.016,1.2,iron,0,5);M.lathe(0,3.72,0,[[.34,0],[.33,.05],[.24,.22],[.20,.40],[.10,.50],[.03,.53]],brass,0,16);M.ball(0,3.70,0,.06,.08,.06,iron,0,8);M.strand([[0,3.66,0],[.02,3.2,0],[0,2.62,.02]],()=>.012,0xc9a56b,9,5);M.ball(0,2.58,.02,.035,.06,.035,0xb52a2a,9,7)});M.build(town)}}},
 passages:[['tour','est',0,1.15,2.25,'monte','tour2','sud',0,1.15,2.25,{pierre:true,retour:{pierre:true}}],['tour2','est',0,1.15,2.25,'monte','tour3','sud',0,1.2,2.12,{pierre:true,retour:{pierre:false}}]],
 meubles:{tour:[{k:'ratelier',x:1.72,z:-1.72,h:3*PI/4},{k:'tonneau',x:1.72,z:1.1,h:0},{k:'banc',x:-2.25,z:0,h:-PI/2}],
  tour2:[{k:'lit',x:-.15,z:1.85,h:0},{k:'gueridon',x:1.5,z:1.55,h:0},{k:'coffre',x:1.95,z:-1.95,h:3*PI/4},{k:'tapis_rond',x:0,z:-.2,h:0}],
  tour3:[{k:'lunette',x:-1.1,z:1.0,h:.7}]}
})}
{const i=links.findIndex(l=>l[0]==='quaisud'&&l[1]==='mole');if(i>=0){links.splice(i,1);nodes.coin11=[32.3,47.5];links.push(['quaisud','coin11'],['coin11','mole'])}}
//@@ bienhotel.js
'use strict'
function hotel11(M){let h=0;craft.pose(M,'maison des Colombes',0,0,0,0,()=>{h=facadeHotel11(M)});return h}
function facadeHotel11(M){
 const r=dice(1216),pierre=0xf0e3ca,pale=0xfbf2de,ombre=0xd6c4a2,ardoise=0x43607f,or=0xe0a63c,W=4.9,X=W/2,i0=M.idx.length,U=1.04
 const bande=(y,h,e,c=pale)=>M.box(0,y,2.4-e/2,W+2*e,h,4.8+e,c,10,{skip:'b'}),mur=(x,y,w,h,d,c,o)=>M.box(x,y,-d/2,w,h,d,c,10,{skip:'b',...o})
 M.box(0,1.70,2.4,W,3.60,4.8,ombre,10,{fade:.86,skip:'tu'});for(let j=0;j<6;j++)for(const s of [-1,1])mur(s*(X-.24),.52+j*.56,.50+(j%2)*.12,.52,.07,pale);M.box(0,.16,2.38,W+.16,.34,4.9,0xc4b08c,10,{skip:'bu',fade:.8});M.box(0,6.55,2.4,W,6.10,4.8,pierre,10,{skip:'tu'})
 bande(3.50,.22,.12);bande(7.06,.18,.09);bande(9.44,.16,.10);bande(9.66,.24,.30);for(let i=0;i<13;i++)mur(-2.34+i*.39,9.50,.15,.16,.26,ombre)
 const croisee=(x,y,w,h,f)=>{craft.window(M,x,y,w,h,r,{stone:true,cols:4,rows:5,frame:0x6b5640,sill:false});mur(x,y,.12,h,.09,pale,{skip:'btu'});mur(x,y+h*.16,w,.11,.09,pale,{skip:'blr'});mur(x,y-h/2-.18,w+.44,.10,.20,pale);if(!f)return;const t=y+h/2+.24;mur(x,t,w+.42,.16,.14,pale);if(f===1){craft.face(M,[[x-w/2-.20,t+.08,-.05],[x+w/2+.20,t+.08,-.05],[x,t+.50,-.05]],[0,0,-1],ombre,10);for(const s of [-1,1])M.box(x+s*(w/4+.10),t+.30,-.11,hypot(w/2+.24,.44),.10,.20,pale,10,{rz:s*-atan2(.44,w/2+.24),skip:'b'})}else M.lathe(x,t+.02,-.12,[[w/2+.05,-.09],[w/2+.24,-.09],[w/2+.24,.08],[w/2+.05,.08]],pale,10,10,{rx:PI/2,arc:PI*.62,from:PI*1.19-PI/2-.0,sz:.70})}
 craft.window(M,-1.16,1.86,1.06,1.55,r,{stone:true,cols:2,rows:4,frame:0x6b5640});for(let i=0;i<5;i++)M.box(-1.16-.40+i*.20,1.86,-.13,.026,1.62,.026,iron,0,{skip:'btu'});for(const v of [-.45,.45])M.box(-1.16,1.86+v,-.13,1.12,.03,.03,iron,0,{skip:'b'})
 for(const s of [-1,1]){mur(U+s*1.10,.34,.40,.68,.44,pale);M.lathe(U+s*1.10,.68,-.24,[[.155,0],[.125,.07],[.118,.80],[.104,1.72],[.13,1.76],[.17,1.88]],pale,10,12);mur(U+s*1.10,2.62,.40,.14,.44,pale)}mur(U,2.80,2.74,.22,.46,pierre);mur(U,2.96,2.92,.10,.56,pale)
 croisee(-1.12,5.22,1.06,2.24,1);croisee(1.12,5.22,1.06,2.24,1);for(const x of [-2.26,0,2.26]){mur(x,5.30,.28,3.20,.09,pale,{skip:'btu'});mur(x,3.74,.36,.18,.13,ombre);mur(x,6.86,.38,.16,.15,ombre)}
 mur(.0,3.68,4.30,.14,.78,pale);for(const x of [-1.9,-.64,.64,1.9])M.box(x,3.48,-.32,.18,.28,.56,ombre,10,{skip:'bt',taper:-.10});for(const s of [-1,1]){mur(s*2.10,4.10,.18,.70,.80,pale);M.ball(s*2.10,4.58,-.70,.10,.11,.10,pale,10,7)}
 for(let i=0;i<14;i++){const x=-1.885+i*.29,v=i%2?.055:0;M.strand([[x,3.75,-.66],[x,3.90,-.79-v],[x,4.02,-.80-v],[x,4.24,-.71],[x,4.46,-.70]],()=>.0165,0x2a2630,0,5);if(i%2)M.ball(x,3.965,-.872,.034,.034,.026,or,0,7)}
 for(const s of [-1,1])for(const z of [-.52,-.30])M.strand([[s*2.10,4.46,z],[s*2.10,4.52,z]],()=>.016,0x2a2630,0,4)
 for(const [y,h9,k] of [[3.785,.032,.62],[4.475,.055,.70]])M.box(0,y,-k,4.02,h9,h9>.04?.075:.035,0x2a2630,0,{soft:.3})
 for(const s of [-1,1]){const P=[];for(let i=0;i<=14;i++){const u=i/14,a=.4+u*5.2,r=.155*(1-.62*u);P.push([s*(.165-r*cos(a)),4.155+r*sin(a),-.742])}M.strand(P,()=>.013,0x2a2630,0,4);M.ball(s*.165,4.155,-.745,.030,.030,.022,or,0,7)}
 for(const s of [-1,1]){craft.window(M,s*1.12,8.14,.92,1.28,r,{stone:true,cols:2,rows:3,frame:0x6b5640});mur(s*1.12,8.92,1.36,.10,.15,pale)}M.cyl(0,8.20,-.05,.40,.40,.10,pale,10,16,{rx:-PI/2,flat:true});M.lathe(0,8.20,-.09,[[.33,-.02],[.40,-.02],[.40,.03],[.33,.03]],or,0,16,{rx:PI/2});M.at(0,8.18,-.12,0,()=>{M.ball(0,0,0,.10,.15,.03,0xffffff,0,8,{rz:-.5});M.ball(-.09,.15,0,.055,.055,.03,0xffffff,0,7);for(const s of [-1,1])M.sheet([[0,.04,-.01],[s*.10,.12,-.01],[s*.27,.17,-.01],[s*.20,.03,-.01],[s*.05,-.06,-.01]],0xffffff,0);M.sheet([[.06,-.10,-.01],[.20,-.17,-.01],[.10,-.23,-.01]],0xffffff,0)})
 const E=.42,Y=9.76,H=14.1,k=[[-X-E,Y,-E],[X+E,Y,-E],[X+E,Y,4.8+.2],[-X-E,Y,4.8+.2]],t=[[-1.15,H,2.35],[1.15,H,2.35]];pan11(M,[k[0],k[1],t[1],t[0]],ardoise,[0,1,-1]);pan11(M,[k[2],k[3],t[0],t[1]],ardoise,[0,1,1]);pan11(M,[k[1],k[2],t[1]],ardoise,[1,1,0]);pan11(M,[k[3],k[0],t[0]],ardoise,[-1,1,0])
 for(const [p,q] of [[k[0],t[0]],[k[1],t[1]]])M.strand([p,q],()=>.06,0x5c6f86,0,5);M.box(0,H+.04,2.35,2.42,.14,.18,0x5c6f86,0);for(let i=0;i<7;i++)M.sheet([[-1.05+i*.35-.10,H+.10,2.35],[-1.05+i*.35+.10,H+.10,2.35],[-1.05+i*.35,H+.44,2.35]],or,0);for(const s of [-1,1])M.lathe(s*1.15,H+.06,2.35,[[.09,0],[.13,.12],[.05,.24],[.08,.40],[0,.86]],or,0,7)
 for(const s of [-1,1]){M.box(s*2.02,12.6,3.0,.66,5.0,.86,pierre,10,{skip:'u'});M.box(s*2.02,14.86,3.0,.82,.16,1.02,pale,10);M.box(s*2.02,15.06,3.0,.70,.26,.90,ombre,10,{skip:'u'});const p=M.point(s*2.02,15.3,3.0);if(s>0)chimneys.push([p.x,p.y,p.z])}
 M.at(0,9.78,-.02,0,()=>{M.box(0,.98,.72,1.62,1.96,1.5,pierre,10,{skip:'bu'});craft.window(M,0,.98,.86,1.30,r,{stone:true,cols:2,rows:3,frame:0x6b5640,sill:false});for(const s of [-1,1]){mur(s*.70,.96,.20,1.92,.12,pale,{skip:'btu'});M.lathe(s*.74,2.10,-.04,[[.08,0],[.11,.09],[.04,.20],[0,.42]],pale,10,6)}mur(0,2.0,1.86,.16,.18,pale);craft.face(M,[[-.84,2.08,-.03],[.84,2.08,-.03],[0,2.92,-.03]],[0,0,-1],pierre,10);for(const s of [-1,1])M.box(s*.43,2.52,-.06,1.20,.11,.18,pale,10,{rz:s*-.785,skip:'b'});M.lathe(0,2.94,-.03,[[.07,0],[.10,.09],[.04,.18],[0,.40]],or,0,6);craft.sun(M,.01);pan11(M,[[-.90,2.0,1.45],[-.90,2.0,.02],[0,2.92,.02],[0,2.92,1.9]],ardoise,[-1,1,0]);pan11(M,[[.90,2.0,.02],[.90,2.0,1.45],[0,2.92,1.9],[0,2.92,.02]],ardoise,[1,1,0])})
 M.at(-X,0,0,0,()=>{const R9=.66;M.lathe(0,3.62,0,[[.04,-1.25],[.16,-1.12],[.30,-.72],[.52,-.30],[.74,-.06],[.76,.06]],pale,10,12);M.lathe(0,3.68,0,[[R9,0],[R9,5.86]],pierre,10,12);for(const y of [3.72,6.60,9.50])M.lathe(0,y,0,[[R9+.01,-.08],[R9+.10,-.04],[R9+.10,.06],[R9+.01,.08]],pale,10,12);M.lathe(0,9.56,0,[[R9+.32,-.12],[R9+.16,.06],[.52,1.0],[.26,2.35],[.04,3.75]],ardoise,4,12);M.lathe(0,9.52,0,[[R9,0],[R9+.31,-.10]],0x4a3a30,3,12);M.lathe(0,13.26,0,[[.05,0],[.11,.12],[.04,.24],[0,.80]],or,0,6)
  for(const [a,y] of [[-.15,5.1],[-1.35,5.1],[-.15,8.05],[-1.35,8.05]])M.at((R9+.005)*sin(a),y,-(R9+.005)*cos(a),-a,()=>craft.window(M,0,0,.34,1.02,r,{stone:true,cols:1,rows:4,frame:0x6b5640,sill:false}))})
 for(const s of [-1,1])M.at(s*X,0,2.7,-s*PI/2,()=>{for(const y of [5.2,8.14])craft.window(M,s*.5,y,.86,y>6?1.2:1.9,r,{stone:true,cols:2,rows:3,frame:0x6b5640})})
 craft.bracketLamp(M,-.28,2.72,.40);const F=biens.liste.hotel?.F;if(F)M.at(U,0,0,0,()=>percer11(M,F,i0));return 14.1
}
{const P=2.62,s=sin(P),c=cos(P),D=square.r+.9,lieu=(u,z)=>[D*s+u*c+z*s,square.z+D*c-u*s+z*c],[px,pz]=lieu(1.04,0),[bx,bz]=lieu(0,-.40)
biens.ajouter('hotel',{
 nom:'L\u2019hôtel des Colombes',prix:12000,q:'est',lieu:'Sur la Grande Place, près de l\u2019arche',
 dit:'La plus belle façade de Heaumebourg. Un portail à colonnes, un balcon sur la place, un salon où l\u2019on danserait à trente. Il attend quelqu\u2019un qui le mérite.',
 porte:{x:px,z:pz,ry:P,c:0x1f3f5c},ecriteau:[-1.75,-.95,0],plaque:[0,3.20,-.60],poteau:false,
 banniere:[[lieu(-1.12,-.86)[0],4.36,lieu(-1.12,-.86)[1],P,.74,1.3],[lieu(1.12,-.86)[0],4.36,lieu(1.12,-.86)[1],P,.74,1.3]],
 cadre:{zoom:11.5,pitch:-.12,y:4.2,biais:.24,recul:3.6},
 pieces:{
  hotel:{titre:'Le vestibule de marbre',w:7.6,d:6.8,h:3.8,zoom:7.6,milieu:[0,-.6],plat:true,porte:{w:1.24,h:2.3,arc:true,c:0x1f3f5c},origine:{sol:'cabochonAzur',mur:'lambrisBlanc',bois:'lait',plafond:'caissons'},rai:[.72,-.55,.20],lights:[[-1.9,2.7,.6,11],[1.9,2.7,.6,11]],lustre:1.3,plafond:3.55,clou:1.9,
   cotes:{nord:{baies:[{u:0,w:1.9,h:2.65,pierre:true}],maconnerie:F=>arc9(F,0,1.9,2.65)},est:{},ouest:{},sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-2.5,y:1.95,w:1.1,h:1.6,dehors:false},{u:2.5,y:1.95,w:1.1,h:1.6,dehors:false}]}},
   fixes:[[-2.75,2.55,1.2,1.2],[2.75,2.55,1.2,1.2]],libres:[[0,-2.6,1.7,1.4],[0,2.5,2.1,1.5]],
   garnir(r){r.hauts=[];porche11(r,{mur:0xf0e3ca});plafond9(r);const M=new Mason(),o=livery();M.at(r.x,0,r.z,0,()=>{for(const s of [-1,1])M.at(s*2.75,0,2.55,0,()=>{
      M.box(0,.09,0,.86,.18,.86,0xcbb795,10);M.box(0,.60,0,.66,.86,.66,0xf0e3ca,10,{skip:'u'});M.box(0,1.07,0,.82,.10,.82,0xfbf2de,10);M.at(0,1.12,0,s*.5,()=>{M.lathe(0,0,0,[[.20,0],[.23,.05],[.12,.12],[.09,.20]],0xf4ead6,10,12);M.ball(0,.42,0,.17,.24,.20,0xffffff,10,12,{rx:-.5});M.ball(0,.70,-.12,.095,.10,.10,0xffffff,10,10);M.lathe(0,.69,-.22,[[.026,0],[0,.08]],or11,0,6,{rx:-PI/2});for(const q of [-1,1])M.sheet([[q*.12,.55,-.02],[q*.34,.86,.08],[q*.30,.50,.20],[q*.16,.30,.16]],0xffffff,10);M.sheet([[-.10,.24,.18],[.10,.24,.18],[.13,.10,.42],[-.13,.10,.42]],0xffffff,10)})})
     M.box(0,.012,.2,1.16,.016,5.6,o.main,9);for(const s of [-1,1])M.box(s*.52,.017,.2,.07,.012,5.6,o.hem,9)});M.build(town);for(const s of [-1,1])wall(r.x+s*2.75,r.z+2.55,.86,.86,false)}},
  hotel2:{titre:'Le grand salon',w:12.2,d:7.8,h:4.0,zoom:8.6,milieu:[0,-1.0],plat:true,origine:{sol:'hongrie',mur:'lambrisBleu',bois:'roi',plafond:'rinceaux',rideau:'aucun'},rai:[.20,-.56,-.80],lights:[[-3.4,2.9,.2,12],[3.4,2.9,.2,12]],lustre:1.6,plafond:3.75,clou:2.0,
   vue:[lieu(0,2.6)[0],lieu(0,2.6)[1],3.75,P+PI,'hotel coeur nord sud fond'],
   cotes:{nord:{fenetres:[{u:-4.7,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5],soleil:true,force:1.1},{u:-2.2,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5]},{u:4.7,y:1.95,w:1.5,h:2.5,cols:2,rangs:[-.5,0,.5]}],masques:[[-.0,3.2,0,1.8]],sansPoteaux:true},sud:{baies:[{u:0,w:1.9,h:2.65,pierre:true}],maconnerie:F=>arc9(F,0,1.9,2.65),sansPoteaux:true},est:{baies:[{u:1.2,w:1.4,h:2.5}],sansPoteaux:true},ouest:{sansPoteaux:true}},
   fixes:[[1.6,3.1,3.0,1.6]],libres:[[0,-3.0,2.1,1.6],[5.2,-1.2,1.5,1.7]],
   garnir(r){r.hauts=[];plafond9(r);cheminee11(r,1.6);wall(r.x+1.6,r.z+r.d/2-.35,2.5,.95,false)}},
  hotel3:{titre:'La chambre d\u2019apparat',w:8.2,d:7.0,h:3.6,zoom:7.8,milieu:[0,-.6],plat:true,origine:{sol:'hongrieNoyer',mur:'millefleursRouge',bois:'roi',plafond:'ciel',rideau:'aucun'},rai:[.24,-.56,-.79],lights:[[-1.9,2.5,.8,11,true],[2.0,2.5,-.2,10]],lustre:1.2,plafond:3.4,clou:1.9,
   vue:[lieu(3.2,2.6)[0],lieu(3.2,2.6)[1],3.75,P+PI,'hotel coeur nord sud fond'],
   cotes:{nord:{fenetres:[{u:-2.4,y:1.95,w:1.4,h:2.3,cols:2,rangs:[-.4,.3],soleil:true},{u:2.4,y:1.95,w:1.4,h:2.3,cols:2,rangs:[-.4,.3]}]},est:{},ouest:{baies:[{u:-1.2,w:1.4,h:2.5}]},sud:{}},
   fixes:[],libres:[[-3.3,-1.2,1.5,1.7]],garnir(r){r.hauts=[];plafond9(r)}}},
 passages:[['hotel','nord',0,1.9,2.65,'monte','hotel2','sud',0,1.9,2.65,{pierre:true}],['hotel2','est',1.2,1.4,2.5,'porte','hotel3','ouest',-1.2,1.4,2.5,{dedans:true}]],
 meubles:{hotel:[{k:'armure',x:-3.2,z:.2,h:-PI/2},{k:'armure',x:3.2,z:.2,h:PI/2},{k:'candelabre',x:-1.55,z:2.75,h:0},{k:'candelabre',x:1.55,z:2.75,h:0}],
  hotel2:[{k:'tapis_orient',x:1.6,z:.7,h:0},{k:'fauteuil',x:.5,z:1.0,h:-.7},{k:'fauteuil',x:2.7,z:1.0,h:.7},{k:'harpe',x:-4.9,z:1.6,h:.4},{k:'banquette',x:-3.3,z:2.9,h:0},{k:'globe',x:-5.3,z:-2.4,h:0},{k:'table_nappe',x:-2.6,z:-1.0,h:0},{k:'candelabre',x:-.4,z:3.3,h:0},{k:'candelabre',x:3.6,z:3.3,h:0}],
  hotel3:[{k:'lit_dais',x:0,z:2.05,h:0},{k:'tapis_orient',x:0,z:-.7,h:0},{k:'commode',x:3.5,z:-.4,h:PI/2},{k:'gueridon',x:-1.7,z:2.7,h:0},{k:'paravent',x:-3.1,z:1.6,h:-PI/3},{k:'chandelles',x:1.6,z:2.9,h:0}]}
})}
const or11=0xe0a63c
//@@ biengrange.js
'use strict'
function grange11(M,b){
 const F=b.F,r=dice(533),bois=0x5a3f2c,planche=0xb58450,mur=0xeedcb8,W=9.4,X=W/2,D=9.0,H=3.25,T9=5.35,i0=M.idx.length
 M.at(F.X,0,F.Z,F.ry,()=>{
  M.box(0,.35,D/2,W+.16,1.5,D+.16,0xb7a283,2,{fade:.72,skip:'bu'});M.box(0,2.15,D/2,W,2.25,D,mur,1,{skip:'btu'});M.box(0,1.75,D-.03,W,3.1,.1,mur,1,{skip:'ftlru'})
  const haut=x=>H+T9*(1-abs(x)/X);for(const [z,f] of [[0,-1],[D,1]]){M.at(0,0,z,0,()=>{for(let i=0;i<16;i++){const x=-X+W*(i+.5)/16,l=W/16-.03,a=haut(x-l/2),e=haut(x+l/2);craft.face(M,[[x-l/2,H-.02,f*.02],[x+l/2,H-.02,f*.02],[x+l/2,e-.12,f*.02],[x-l/2,a-.12,f*.02]],[0,0,f],mixColor(planche,i%3?0x8a5f38:0xd0a068,.10*(i%4)),11)}craft.face(M,[[-X,H,f*.01],[X,H,f*.01],[0,H+T9-.1,f*.01]],[0,0,f],0x4a3222,3)})}
  const B=(x,y,w,h,o,z=-.06,d=.18)=>M.box(x,y,z,w,h,d,bois,3,{skip:'b',...o});B(0,H,W+.1,.30,{},-.08,.24);for(const x of [-4.55,-2.75,-1.32,1.32,2.75,4.55])B(x,(1.1+H)/2,.26,H-1.1,{skip:'btu'});B(0,1.16,W,.18);for(const s of [-1,1]){B(s*3.65,2.18,.16,2.35,{rz:s*-.72,skip:'btu'});B(s*2.02,2.2,.15,1.75,{rz:s*.62,skip:'btu'})}
  B(0,(H+H+T9)/2-.4,.22,T9-1.0,{skip:'btu'});B(0,5.35,5.2,.22);B(0,7.05,2.1,.18);for(const s of [-1,1]){B(s*1.5,4.3,.17,2.35,{rz:s*-.55,skip:'btu'});B(s*2.95,4.0,.18,1.3,{skip:'btu'})}
  M.box(0,6.15,-.05,1.35,1.35,.08,0x2c2018,0,{skip:'b'});for(const s of [-1,1])M.at(s*1.0,6.15,-.13,0,()=>{for(let i=0;i<3;i++)M.box((i-1)*.22,0,0,.20,1.30,.05,planche,11,{skip:'b'});M.box(0,0,-.03,.72,.10,.04,bois,3,{rz:s*.9,skip:'b'})},{});for(let i=0;i<7;i++)M.ball(-.52+i*.17+.05*sin(i*3),5.62+.10*(i%3),-.16-.06*(i%2),.22,.17,.20,i%2?0xd9b45a:0xc49a44,9,6,{bump:.12});M.box(0,7.32,-.75,.18,.20,1.9,bois,3);M.box(0,6.98,-.52,.12,.95,.12,bois,3,{rx:-.85,skip:'tu'});M.cyl(0,7.08,-1.52,.14,.14,.09,iron,0,9,{rz:PI/2});M.strand([[0,6.98,-1.64],[.02,5.4,-1.62],[0,3.9,-1.64]],()=>.020,0xc3a878,9,4);M.lathe(0,3.62,-1.64,[[.0,.32],[.22,.16],[.27,-.02],[.20,-.20],[0,-.26]],0xd9bf8e,9,8)
  for(const s of [-1,1]){M.box(s*1.28,1.45,-1.12,.19,2.9,.19,bois,3,{skip:'tu'});M.box(s*1.28,.10,-1.12,.36,.24,.36,limestone,2,{skip:'u'});M.box(s*1.28,2.86,-.58,.17,.18,1.3,bois,3,{skip:'b'});M.box(s*1.02,2.55,-1.12,.12,.72,.12,bois,3,{rz:s*.78,skip:'tu'})}M.box(0,2.92,-1.12,2.66,.18,.20,bois,3);M.at(0,3.02,-.62,0,()=>chaume11(M,2.6,1.15,1.05,{over:.32,front:.24,back:0,ep:.22,n:3}))
  for(const s of [-1,1])craft.window(M,s*3.65,1.98,.86,.92,r,{frame:bois,cols:2,rows:2,shutter:0x3f7d5a});M.at(0,0,D/2,0,()=>{for(const s of [-1,1])for(const z of [-2.4,.4,3.0])M.at(s*X,0,z,-s*PI/2,()=>{craft.window(M,0,2.35,.80,.80,r,{frame:bois,cols:2,rows:2});for(const q of [-1,1])M.box(q*1.25,(1.1+H)/2,-.05,.22,H-1.1,.14,bois,3,{skip:'btu'});M.box(0,H-.02,-.05,2.9,.22,.16,bois,3,{skip:'b'})})})
  M.at(0,H,D/2,0,()=>chaume11(M,W,D,T9,{over:.85,front:.72,back:.5,ep:.42,rive:0x5c3a22}))
  M.at(X,0,3.4,0,()=>{M.box(1.55,1.05,1.6,3.1,2.3,5.2,mur,1,{skip:'lut',fade:.8});M.box(1.55,.20,1.58,3.2,.9,5.3,0xb7a283,2,{skip:'lbu',fade:.7});pan11(M,[[3.5,2.02,-1.4],[3.5,2.02,4.6],[-.1,3.35,4.6],[-.1,3.35,-1.4]],0xa8452d,[1,2,0]);craft.face(M,[[3.5,1.95,-1.4],[3.5,1.95,4.6],[-.1,3.25,4.6],[-.1,3.25,-1.4]],[-1,-2,0],0x4a3026,3);M.box(3.46,1.98,1.6,.10,.14,6.0,bois,3);M.at(1.75,0,-1.02,0,()=>{M.box(0,1.10,-.02,1.24,2.16,.06,0x2c2018,0,{skip:'b'});M.box(0,.62,-.08,1.14,1.12,.07,0x8c5a34,11,{skip:'b'});for(const v of [.22,1.02])M.box(0,v,-.13,1.10,.10,.04,bois,3,{skip:'b'});for(const s of [-1,1])M.box(s*.68,1.12,-.06,.16,2.24,.16,bois,3,{skip:'b'});M.box(0,2.26,-.07,1.6,.16,.18,bois,3,{skip:'b'});M.lathe(-1.05,1.62,-.10,[[.13,-.03],[.17,0],[.13,.03]],0x6a4027,9,10,{rx:PI/2,sz:1.3})})})
  M.at(0,H+T9+.05,D*.58,0,()=>{M.box(0,.42,0,.96,.90,.96,mur,1,{skip:'u'});for(const s of [-1,1])for(const q of [-1,1])M.box(s*.46,.42,q*.46,.13,.94,.13,bois,3,{skip:'tu'});for(const [x,z] of [[0,-.49],[-.49,0],[.49,0]])for(const q of [-.16,.16])M.box(x+(x?0:q),.52,z+(x?q:0),x?.03:.15,.20,x?.15:.03,0x2c2018,0);M.lathe(0,.88,0,[[.92,-.10],[.80,.06],[.42,.62],[.04,1.15]],0xa8452d,4,4,{from:PI/4});M.lathe(0,2.0,0,[[.04,0],[.09,.10],[.03,.20],[0,.42]],brass,0,6)})
  M.at(-5.35,0,.62,.2,()=>{craft.barrel(M,0,0,.95,0);M.disc(0,.86,0,.26,0x7fb0c4,0,12)});for(const [x,z,t] of [[5.35,.70,.1],[6.42,.80,-.2],[5.85,.74,.05]])M.at(x,t===.05?.62:0,z,t,()=>{M.box(0,.31,0,.98,.60,.62,0xdcbb5c,9,{fade:.76});for(const s of [-1,1])M.box(s*.28,.31,0,.035,.62,.64,0x9a6236,9)});M.at(2.75,1.25,-.22,0,()=>{for(let i=0;i<3;i++){const x=i*.20;M.cyl(x,.1,0,.018,.018,1.7,0x9a6a3c,3,5,{rz:.05*(i-1)});if(i<2)for(const q of [-.08,0,.08])M.box(x+q-.05*(i-1),1.08,0,.018,.30,.018,iron);else M.box(x-.05,1.0,0,.30,.10,.03,iron)}})
  percer11(M,F,i0);craft.bracketLamp(M,-1.62,2.30,.40)})
}
biens.ajouter('grange',{
 nom:'La grange des Lices',prix:1200,q:'lices',lieu:'Au sud des Lices, derrière la clôture',
 dit:'Trente pas de charpente sans un clou, un toit de chaume qui tient chaud en hiver et frais en été. Le foin sent encore bon.',
 porte:{x:-41.5,z:54,ry:PI,c:0x3f7d5a,arc:false},ecriteau:[-2.75,-1.25,0],plaque:[-1.18,1.75,-.09],
 banniere:[[-41.5-3.0,5.05,54.28,PI,.95,2.3],[-41.5+3.0,5.05,54.28,PI,.95,2.3]],
 cadre:{zoom:13,pitch:-.05,y:3.0,biais:.35,recul:5.2},
 facade:grange11,obstacles(b){wall(b.F.X,b.F.Z-4.6,9.4,9.0,7);for(const s of [-1,1]){const o=b.F.at(s*1.28,-1.12);post(o.x,o.z,.17)}},
 pieces:{
  grange:{titre:'La halle de la grange',w:10.6,d:8.6,h:3.4,haut:7.2,zoom:8.2,milieu:[0,-1.1],porte:{w:1.24,h:2.3,arc:false,c:0x3f7d5a},origine:{sol:'tomettes',mur:'chaux',bois:'brun'},rai:[.74,-.56,-.12],lights:[[-2.8,2.6,.8,12,true],[2.9,2.6,.3,11]],lustre:3.0,plafond:3.4,clou:1.9,crochet:()=>3.42,
   vue:[-41.5,49.4,.05,PI,'lices arene bourg faubourg'],vues:{est:'lices',ouest:'lices sud'},
   cotes:{...cotesCombles11({w:10.6,d:8.6,genou:3.4,pente:.74,sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-3.4,y:1.85,w:1.0,h:1.0},{u:3.4,y:1.85,w:1.0,h:1.0}],soubassement:true},nord:{fenetres:[{u:3.2,y:1.95,w:1.5,h:1.3,cols:3},{u:0,y:4.9,w:1.7,h:1.3,cols:3,soleil:true}],masques:[[-1.5,1.5,0,1.7]],baies:[{u:-3.6,w:1.2,h:2.3}]}}),est:{fenetres:[{u:-2.0,y:2.0,w:1.1,h:1.0,soleil:true},{u:1.8,y:2.0,w:1.1,h:1.0}]},ouest:{fenetres:[{u:2.4,y:2.0,w:1.1,h:1.0}],baies:[{u:-1.2,w:1.4,h:2.35}]}},
   fixes:[[0,3.65,2.8,1.5]],libres:[[0,-3.5,1.7,1.5],[-3.6,3.4,1.5,1.5],[-4.4,-1.2,1.4,1.7]],
   garnir(r){r.hauts=[];porche11(r,{mur:0xe6cfa8});combles11(r,{genou:3.4,pente:.74,fermes:[-2.5,.35,2.9],entrait:3.62,couche:28});cheminee(r,0);wall(r.x,r.z+r.d/2-.3,2.4,.9,false)}},
  grange2:{titre:'Le fenil',w:7.0,d:8.0,h:1.25,haut:4.6,zoom:7.4,milieu:[0,-.6],origine:{sol:'blanchi',mur:'creme',bois:'clair'},rai:[.10,-.58,-.80],lights:[[0,2.7,-1.6,10,true],[0,2.6,2.0,9]],lustre:.9,plafond:2.75,clou:1.6,crochet:()=>2.84,
   vue:[-41.5,49.6,4.2,0,'lices sud nord coeur allee est ouest hotel faubourg'],
   cotes:cotesCombles11({w:7.0,d:8.0,genou:1.25,pente:1.0,nord:{fenetres:[{u:0,y:1.75,w:1.8,h:1.7,cols:3,soleil:true}]},sud:{baies:[{u:0,w:1.2,h:2.2}]}}),fixes:[[-2.5,2.6,1.7,1.9]],libres:[[0,-3.3,1.5,1.5]],
   garnir(r){r.hauts=[];combles11(r,{genou:1.25,pente:1.0,fermes:[-1.4,1.5],entrait:2.9});const M=new Mason();M.at(r.x-2.55,0,r.z+2.65,0,()=>{
     M.ball(0,.06,0,1.15,.80,1.15,0xd9b45a,9,16,{bump:.13,cap:PI*.52});M.ball(.62,.02,-.55,.70,.46,.66,0xc9a047,9,12,{bump:.15,cap:PI*.52});for(let i=0;i<26;i++){const v=i*2.4,q=.5+.7*((i*37)%10)/10;M.strand([[q*sin(v),.55-.3*q,q*cos(v)],[q*sin(v)*1.12,.62-.3*q,q*cos(v)*1.12]],()=>.009,i%2?0xe8c870:0xb98f3a,0,3)}M.cyl(.35,.95,-.25,.020,.020,1.5,0x9a6a3c,3,6,{rz:-.32,rx:.12});});M.build(town);wall(r.x-2.5,r.z+2.7,1.7,1.7,false)}},
  grange3:{titre:'L\u2019écurie',w:6.4,d:6.6,h:2.9,zoom:6.9,milieu:[0,-.7],plat:true,origine:{sol:'dalles',mur:'chaux',bois:'brun'},rai:[-.70,-.56,-.2],lights:[[-1.6,2.3,.2,10,true],[1.6,2.3,-.6,9]],lustre:.7,plafond:2.75,clou:1.7,
   vue:[-36.2,49.2,.05,PI,'lices arene bourg faubourg'],vues:{ouest:'lices sud coeur'},
   cotes:{nord:{fenetres:[{u:-1.6,y:2.05,w:.9,h:.7},{u:1.6,y:2.05,w:.9,h:.7}]},est:{baies:[{u:.6,w:1.4,h:2.35}]},ouest:{fenetres:[{u:.9,y:1.9,w:1.1,h:.95,soleil:true}]},sud:{}},
   fixes:[[-1.6,2.35,2.4,1.6],[1.6,2.35,2.4,1.6]],libres:[[2.4,-.6,1.4,1.7]],
   garnir(r){r.hauts=[];plafond9(r);const M=new Mason(),b9=0x7a4f2e,c=0xb07a45;M.at(r.x,0,r.z,0,()=>{
     for(const x of [-3.05,0,3.05]){const e=abs(x)>1?.06:.12;M.box(x,.62,2.15,e,1.20,2.2,c,11,{skip:'u'});M.box(x,1.26,2.15,e+.07,.09,2.24,b9,3);M.box(x,.80,1.05,.17,1.60,.17,b9,3,{skip:'u'});M.ball(x,1.68,1.05,.10,.11,.10,brass,0,9)}
     for(const s of [-1,1])M.at(s*1.55,0,3.0,0,()=>{M.box(0,.42,0,2.7,.10,.50,b9,3);M.box(0,.68,-.24,2.7,.46,.07,c,11);M.box(0,.68,.22,2.7,.46,.06,c,11);for(let i=0;i<7;i++)M.ball(-1.1+i*.36,.84,0,.27,.14,.22,i%2?0xd9b45a:0xc49a44,9,7,{bump:.12});M.box(0,1.18,.02,2.4,.07,.07,b9,3);M.box(0,1.78,-.26,2.4,.07,.07,b9,3);for(let i=0;i<10;i++)M.box(-1.08+i*.24,1.48,-.12,.03,.66,.03,b9,3,{rx:-.44});for(let i=0;i<6;i++)M.ball(-1.0+i*.4,1.50,.02,.24,.20,.17,i%2?0xd9b45a:0xc9a24c,9,7,{bump:.12});for(let i=0;i<5;i++)M.box(-.9+i*.44,.012,-1.1,.36,.014,1.5,i%2?0xd2ad5a:0xc39c48,9,{ry:.1*(i%3-1)})})
    });M.build(town);const S9=new Mason();S9.at(r.x-1.6,0,r.z-r.d/2,PI,()=>{const M=S9
     {M.box(0,1.62,-.05,2.1,.13,.07,b9,3);for(let i=0;i<5;i++){M.cyl(-.84+i*.42,1.60,-.14,.018,.018,.16,brass,0,6,{rx:PI/2});if(i%2)M.lathe(-.84+i*.42,1.36,-.13,[[.13,-.012],[.15,0],[.13,.012]],0x6a3a20,9,14,{rx:PI/2,sz:1.6});else M.strand([[-.84+i*.42,1.58,-.18],[-.92+i*.42,1.1,-.12],[-.84+i*.42,.86,-.12],[-.76+i*.42,1.1,-.12],[-.84+i*.42,1.58,-.18]],()=>.014,0x4a2a18,9,5)}M.lathe(0,2.12,-.05,[[.10,-.022],[.155,-.022],[.155,.022],[.10,.022]],0x9aa4b4,0,14,{rx:PI/2,arc:PI*1.55,from:PI*.225})}});S9.build(r.murs.sud);for(const s of [-1,1])wall(r.x+s*1.55,r.z+3.0,2.7,.6,false);for(const x of [-3.05,0,3.05])wall(r.x+x,r.z+2.1,.16,2.2,false)}}},
 passages:[['grange','nord',-3.6,1.2,2.3,'monte','grange2','sud',0,1.2,2.2],['grange','ouest',-1.2,1.4,2.35,'porte','grange3','est',.6,1.4,2.35,{dedans:true}]],
 meubles:{grange:[{k:'banquet',x:2.1,z:.1,h:PI/2},{k:'banc',x:2.1,z:1.3,h:0},{k:'banc',x:2.1,z:-1.1,h:PI},{k:'tonneau',x:4.6,z:3.5,h:0},{k:'tonneau',x:3.7,z:3.6,h:0},{k:'roue_chariot',x:-1.9,z:3.3,h:0}],
  grange2:[{k:'lit',x:1.9,z:1.6,h:0},{k:'coffre',x:-2.4,z:-1.2,h:-PI/2},{k:'tapis_prairie',x:0,z:-.6,h:0}],grange3:[{k:'tonneau',x:-2.5,z:-1.6,h:0}]}
})
//@@ bienhalle.js
'use strict'
{const bouge=(i,x,z,j,a,b)=>{const f=fleet[i],h=shores.hulls.find(q=>q[0]===f[0]&&q[1]===f[1]);if(h){h[0]=x;h[1]=z}f[0]=x;f[1]=z;const q=ties.find(q=>q[0]===i);if(q){q[1]=a;q[2]=b}}
 bouge(3,49.1,79.6,0,50.75,78.3);bouge(5,48.2,83.9,0,46.6,84.6)
 for(const x of [36.7,39.4,41.95,44.5])for(const z of [78.65,83.75])shores.rounds.push([x,z,.19])
 const X=35.56,B=bornage.find(q=>q.nom==='Chaîne du quai'&&q.pts[0][1]===77.5);if(B&&leve9(X,(77.5+B.pts[1][1])/2)){const fin=B.pts[1][1];bornage.splice(bornage.indexOf(B),1);borne9('Chaîne du quai','quai',[[X,77.5],[X,80.1]],.16,.8);borne9('Chaîne du quai','quai',[[X,82.2],[X,fin]],.16,.8)}}
const maison11h={W:5.7,D:8.4,H:2.95,T:3.3}
function halle11(M,b){
 const {W,D,H,T}=maison11h,F=b.F,r=dice(811),bleu=0x3f7593,clair=0xeadfc6,bois=0x6b5238,toit=0x707c88,rouge=0xc5482f,X=W/2,i0=M.idx.length
 M.at(F.X,F.y,F.Z,F.ry,()=>{
  for(const z of [.35,3.0,5.6,8.15]){for(const u of [-2.55,0,2.55])M.cyl(u,-1.45,z,.18,.15,2.7,0x54412f,3,7,{open:true});for(const s of [-1,1])M.box(s*1.27,-.62,z,2.7,.13,.09,0x54412f,3,{rz:s*.33,skip:'lr'})}for(const s of [-1,1])M.box(s*2.55,-.24,D/2,.20,.22,D+.3,0x54412f,3);M.box(0,-.04,D/2,W+.30,.22,D+.30,bois,11,{fade:.8})
  M.box(0,.07+H/2,D/2,W,H,D,bleu,11,{skip:'tu',fade:.84});for(const s of [-1,1])for(const z of [0,D])M.box(s*(X-.04),.07+H/2,z,.22,H,.22,clair,3,{skip:'tu'});for(const [z,k] of [[-.02,'b'],[D+.02,'f']]){M.box(0,H+.02,z,W+.12,.20,.14,clair,3,{skip:k});M.box(0,.16,z,W+.1,.20,.12,clair,3,{skip:k})}
  M.at(0,0,D,PI,()=>{craft.window(M,1.05,1.72,2.35,1.45,r,{frame:clair,cols:5,rows:3});M.box(-1.62,1.24,-.03,1.12,2.22,.06,rouge,11,{skip:'b'});for(const s of [-1,1])M.box(-1.62+s*.62,1.24,-.05,.13,2.3,.12,clair,3,{skip:'b'});M.box(-1.62,2.42,-.05,1.42,.14,.13,clair,3,{skip:'b'});M.box(-1.62,1.72,-.07,.62,.62,.02,0x6f7d92,0,{glow:.8,skip:'b'});M.lathe(0,H+1.35,-.03,[[.40,-.03],[.52,-.03],[.52,.05],[.40,.05]],clair,3,12,{rx:PI/2});M.cyl(0,H+1.35,-.03,.41,.41,.02,0x6f7d92,0,12,{rx:-PI/2,glow:.8,flat:true});for(const v of [0,PI/2])M.box(0,H+1.35,-.06,.80,.05,.03,clair,3,{rz:v,skip:'b'})})
  M.at(0,H+1.08,-.04,0,()=>{for(const s of [-1,1]){M.box(s*.36,0,0,.68,1.34,.07,rouge,11,{skip:'b'});M.box(s*.78,0,-.01,.13,1.56,.11,clair,3,{skip:'b'})}M.box(0,.74,-.01,1.72,.14,.13,clair,3,{skip:'b'});M.box(0,-.74,-.03,1.72,.12,.18,clair,3,{skip:'b'});const c=0xf6ead0;M.box(0,-.05,-.045,.065,.74,.02,c,0,{skip:'b'});M.box(0,.20,-.045,.36,.06,.02,c,0,{skip:'b'});M.lathe(0,.39,-.045,[[.055,-.01],[.09,-.01],[.09,.01],[.055,.01]],c,0,10,{rx:PI/2});M.lathe(0,-.18,-.045,[[.25,-.01],[.31,-.01],[.31,.01],[.25,.01]],c,0,10,{rx:PI/2,arc:PI,from:PI/2});for(const s of [-1,1])M.sheet([[s*.36,-.14,-.056],[s*.20,-.19,-.056],[s*.33,-.30,-.056]],c,0)})
  M.box(0,H+2.16,-.62,.17,.19,1.6,bois,3);M.box(0,H+1.90,-.36,.11,.70,.11,bois,3,{rx:-.80,skip:'tu'});M.cyl(0,H+1.98,-1.24,.13,.13,.09,iron,0,9,{rz:PI/2});M.strand([[0,H+1.90,-1.35],[.02,H+.3,-1.34],[0,1.0+H*.45,-1.35]],()=>.018,0xc3a878,9,4);M.at(0,.78+H*.45,-1.35,0,()=>{M.lathe(0,0,0,[[.0,.24],[.15,.18],[.17,-.12],[.0,-.17]],0xe6d3a8,9,8);M.strand([[-.14,.05,0],[0,.24,.02],[.14,.05,0]],()=>.014,0x9a7a48,9,4)})
  for(const s of [-1,1]){craft.window(M,s*1.86,1.80,.86,1.12,r,{frame:clair,cols:2,rows:3});for(let i=0;i<3;i++){const y=2.62-.05*i;M.ball(s*(2.52),1.05+i*.36,-.17,.10,.13,.10,[0xe9b23a,rouge,0xf6ead0][(i+(s>0))%3],0,7)}M.cyl(s*2.52,1.55,-.12,.010,.010,1.5,0xc3a878,9,3,{open:true})}
  for(const s of [-1,1])M.at(s*X,0,D/2,-s*PI/2,()=>{for(const u of [-2.3,2.0]){craft.window(M,u,1.80,1.0,1.05,r,{frame:clair,cols:2,rows:3});}
    if(s>0){
     M.cyl(-.15,2.74,-.26,.045,.045,2.5,bois,3,6,{rz:PI/2});for(let i=0;i<4;i++){const a=-1.25+i*.55,e=a+.55,k=v=>-.30-.10*sin(PI*(v+1.25)/2.2);M.sheet([[a,2.70,-.27],[e,2.70,-.27],[e,.55+.12*i,k(e)],[a,.43+.12*i,k(a)]],i%2?0xb5542f:0xc0613a,9)}
    }else{craft.net(M,[-1.25,2.62,-.16],[1.15,2.62,-.16],1.55,{belly:.16,c:0x6f8f86});for(let i=0;i<3;i++)M.at(3.35+i*.22,1.45,-.12,0,()=>{M.cyl(0,0,0,.026,.026,2.5,0xd9b77e,3,5,{rz:.03*(i-1)});M.box(.03*(1-i),1.28,0,.15,.55,.03,i%2?0x2f7391:0xe9b23a,3,{skip:'b'})})}})
  M.at(0,H+.10,D/2,0,()=>pignon11(M,W,D,T,toit,{over:.46,front:.60,back:.55,bois:clair,rive:.20,mur:bleu,couche:11,deux:true}));M.at(0,H+T-.12,D*.60,0,()=>{M.box(0,.30,0,.92,.62,1.5,bleu,11,{skip:'u'});for(const s of [-1,1])for(let i=0;i<4;i++)M.box(s*.47,.14+i*.13,0,.04,.05,1.30,clair,3,{rz:s*.5});M.at(0,.62,0,0,()=>pignon11(M,.92,1.5,.52,toit,{over:.18,front:.18,back:.18,bois:clair,mur:bleu,couche:11,rive:.09}))})
  M.cyl(0,H+T+1.45,D*.60,.018,.018,.9,iron,0,5,{open:true});M.at(0,H+T+1.92,D*.60,.7,()=>{M.sheet([[-.42,0,0],[-.18,.14,0],[.12,.13,0],[.34,.02,0],[.12,-.12,0],[-.18,-.11,0]],brass,0);M.sheet([[-.38,0,0],[-.62,.16,0],[-.56,0,0],[-.62,-.16,0]],brass,0)})
  craft.bracketLamp(M,-1.12,2.62,.40);percer11(M,F,i0)})
}
function terrasse11(M,b){
 const {W,D}=maison11h,F=b.F,bois=0x6b5238,X=W/2
 M.at(F.X,F.y,F.Z,F.ry,()=>{M.box(0,-.04,D+1.55,W,.20,3.0,bois,11,{fade:.8});for(const u of [-2.6,0,2.6]){M.cyl(u,-1.45,D+2.8,.17,.15,2.7,0x54412f,3,7,{open:true});M.box(u,.52,D+2.96,.13,1.12,.13,0xeadfc6,3,{skip:'u'})}for(const s of [-1,1]){M.box(s*(X-.06),.52,D+1.5,.12,1.12,.12,0xeadfc6,3,{skip:'u'});for(const y of [.55,1.02])M.box(s*(X-.06),y,D+1.55,.07,.08,2.9,bois,3)}for(const y of [.55,1.02])M.box(0,y,D+2.96,W,.08,.07,bois,3)})
}
biens.ajouter('halle',{
 nom:'La halle aux Voiles',prix:2500,q:'quai',lieu:'Sur pilotis, au quai des Mouettes',
 dit:'On entend l\u2019eau sous le plancher et les drisses qui claquent dehors. Ouvre la porte du fond : il n\u2019y a plus que la terrasse, et la mer.',
 porte:{x:36.35,z:81.2,ry:PI/2,y:quayLevel,c:0xc5482f,arc:false},ecriteau:{u:1.86,y:3.02,z:-.12},plaque:[-1.19,1.98,-.04],
 banniere:[[36.35-.30,quayLevel+3.0+1.62,81.2-1.35,PI/2,.62,1.75],[36.35-.30,quayLevel+3.0+1.62,81.2+1.35,PI/2,.62,1.75]],
 cadre:{zoom:11,pitch:-.03,y:2.3,biais:.38,recul:3.8},facade:halle11,cache:'halle3',sauf:x=>x>44.9,terrasse:terrasse11,cacheTerrasse:'halle3',
 obstacles(b){wall(36.35+4.25,81.2,8.5,5.7,7)},
 pieces:{
  halle:{titre:'La halle aux Voiles',w:8.4,d:10.0,h:3.1,haut:6.3,zoom:8.2,milieu:[0,-1.3],porte:{w:1.24,h:2.3,arc:false,c:0xc5482f},origine:{sol:'blanchi',mur:'lambris',bois:'clair'},rai:[.16,-.52,-.84],lights:[[-2.2,2.7,.8,11],[2.2,2.7,-.4,11]],lustre:2.7,plafond:3.2,clou:1.85,crochet:()=>3.12,
   vue:[41.35,81.2,-1.44,PI/2,'mer quai large front hauts'],vues:{est:'mer quai large front',ouest:'mer quai front hauts',sud:'quai front'},
   cotes:{...cotesCombles11({w:8.4,d:10.0,genou:3.1,pente:.76,sud:{baies:[{u:0,w:1.24,h:2.3}],fenetres:[{u:-2.6,y:1.85,w:1.0,h:1.15},{u:2.6,y:1.85,w:1.0,h:1.15}]},nord:{fenetres:[{u:-1.55,y:1.85,w:3.3,h:1.75,cols:6,rangs:[-.33,.33],soleil:true,force:1.2},{u:0,y:4.7,w:1.4,h:1.0,cols:3}],baies:[{u:2.55,w:1.3,h:2.3}]}}),est:{fenetres:[{u:-2.6,y:1.9,w:1.2,h:1.1},{u:1.6,y:1.9,w:1.2,h:1.1}]},ouest:{fenetres:[{u:-1.4,y:1.9,w:1.2,h:1.1}],baies:[{u:2.9,w:1.2,h:2.3}]}},
   fixes:[],libres:[[0,-4.2,1.7,1.5],[2.55,4.2,1.6,1.5],[-3.3,2.9,1.5,1.5]],
   garnir(r){r.hauts=[];porche11(r,{mur:0x7fa3b5,couche:11});combles11(r,{genou:3.1,pente:.76,fermes:[-3.0,.4,3.6],entrait:3.32,couche:28})
    const g=group(town);g.userData={plan:[0,-1,0,-3.7]};r.hauts.push(g);const M=new Mason();M.at(r.x+1.9,4.02,r.z-1.2,.06,()=>{buildSmack(M,{L:1.95,W:.60,H:.46,c:0xe9b23a,band:0x2f7391,mast:false,load:0,seed:5});for(const z of [-1.35,1.35])for(const s of [-1,1])M.strand([[s*.52,.32,z],[s*.30,.9,z],[s*.12,1.5,z]],()=>.016,0xc3a878,9,4)});M.build(g)
    const N=new Mason(),D=r.d/2;N.at(r.x+r.w/2,0,r.z,PI/2,()=>{for(let i=0;i<5;i++){const x=-.2-i*.34;N.cyl(x+.35,1.86,-.10,.020,.020,.20,brass,0,6,{rx:PI/2});for(let k=0;k<3;k++)N.lathe(x+.35,1.62,-.07-k*.045,[[.17-.012*k,-.022],[.20-.012*k,0],[.17-.012*k,.022]],i%2?0xcdb081:0xb58f58,9,12,{rx:PI/2,sz:1.25})}});N.build(r.murs.est)}},
  halle2:{titre:'Le grenier à voiles',w:6.8,d:8.4,h:1.2,haut:4.6,zoom:7.5,milieu:[0,-.6],origine:{sol:'blanchi',mur:'creme',bois:'clair'},rai:[.10,-.56,-.82],lights:[[0,2.7,-1.8,10,true],[0,2.7,2.1,10]],lustre:.9,plafond:2.75,clou:1.6,crochet:()=>2.84,
   vue:[41.0,81.2,2.1,PI/2,'mer quai large front hauts'],vues:{est:'mer quai large front',ouest:'mer quai front hauts'},
   cotes:cotesCombles11({w:6.8,d:8.4,genou:1.2,pente:1.02,lucarnes:[[1,1.4,.66,2.45],[-1,1.4,.66,2.45]],nord:{fenetres:[{u:0,y:1.85,w:2.6,h:1.7,cols:5,soleil:true,force:1.2}]},sud:{baies:[{u:0,w:1.2,h:2.2}]}}),fixes:[],libres:[[0,-3.5,1.5,1.5]],
   garnir(r){r.hauts=[];combles11(r,{genou:1.2,pente:1.02,lucarnes:[[1,1.4,.66,2.45],[-1,1.4,.66,2.45]],fermes:[-1.6,3.0],entrait:2.9})}},
  halle3:{titre:'La terrasse sur la mer',w:8.4,d:5.2,h:2.95,dehors:true,jardin:true,zoom:7.8,milieu:[0,-.4],origine:{sol:'blanchi',mur:'lambris',bois:'clair'},rai:[0,-1,0],lights:[[-2.4,2.2,-2.2,0],[2.4,2.2,-2.2,0]],libres:[[1.62,-1.8,1.6,1.4]],fixes:[],
   vue:[47.45,81.2,-1.42,PI/2,'mer quai large front hauts'],
   cotes:{nord:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},est:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},ouest:{haut:()=>.004,nu:true,sansPoteaux:true,sansSabliere:true},sud:{haut:()=>2.95,nu:true,sansPoteaux:true,sansSabliere:true,baies:[{u:-1.62,w:1.3,h:2.3}]}},
   garnir(r){const M=new Mason(),X=r.w/2,Z=r.d/2,clair=0xeadfc6,bois=0x8a6a48,bleu=0x3f7593;M.at(r.x,0,r.z,0,()=>{
      const poteaux=[];for(let i=0;i<=4;i++)poteaux.push([-X+.1+i*(2*X-.2)/4,Z-.1]);for(const s of [-1,1])for(const z of [-Z+.1,-Z/3,Z/3])poteaux.push([s*(X-.1),z]);for(const [x,z] of poteaux){M.box(x,.55,z,.15,1.14,.15,clair,3,{skip:'u'});M.ball(x,1.17,z,.085,.07,.085,clair,3,8);M.cyl(x,-1.4,z,.17,.15,2.6,0x54412f,3,7,{open:true})}
      for(const y of [.50,1.04]){M.box(0,y,Z-.1,2*X-.2,.09,.08,bois,3);for(const s of [-1,1])M.box(s*(X-.1),y,0,.08,.09,2*Z-.2,bois,3)}M.box(0,-.14,0,2*X+.1,.24,2*Z+.1,0x6b5238,3,{skip:'t'})
      M.at(X-1.5,0,Z+.05,0,()=>{for(const s of [-1,1])M.box(s*.24,-.6,.06,.06,1.6,.06,bois,3);for(let i=0;i<5;i++)M.box(0,.02-i*.28,.06,.5,.05,.05,bois,3)});M.lathe(-X+.16,.70,.55,[[.20,-.05],[.28,-.05],[.28,.05],[.20,.05]],0xf6ead0,9,16,{rz:PI/2});for(let i=0;i<4;i++)M.at(-X+.16,.70,.55,0,()=>M.box(0,.24*cos(i*PI/2+.7),.24*sin(i*PI/2+.7),.12,.11,.11,0xc5482f,9,{rx:i*PI/2+.7}));M.box(-X+.1,1.75,Z-.1,.11,1.3,.11,bois,3);M.at(-X+.1,2.55,Z-.1,0,()=>craft.lampBody(M,0,0,0,1.05))});M.build(town)
      const N=new Mason(),r1=dice(77);N.at(r.x,0,r.z-Z,PI,()=>{const u=-1.62,H=2.95;for(const [a,b,y0,y1] of [[-X,u-.65,0,H],[u+.65,X,0,H],[u-.65,u+.65,2.3,H]])N.box((a+b)/2,(y0+y1)/2,.03,b-a,y1-y0,.10,bleu,11,{skip:'b'});for(const x of [-X+.1,X-.1])N.box(x,H/2,-.04,.22,H,.16,clair,3,{skip:'b'});N.box(0,H+.04,-.02,2*X+.1,.18,.24,clair,3);for(const s of [-1,1])N.box(u+s*.74,1.2,-.05,.16,2.4,.12,clair,3,{skip:'b'});N.box(u,2.42,-.05,1.66,.18,.14,clair,3,{skip:'b'});N.at(1.62,1.85,-.03,0,()=>craft.window(N,0,0,3.0,1.6,r1,{frame:clair,cols:6,rows:3}));craft.bracketLamp(N,-.40,2.45,.42)});N.build(r.murs.sud)
      for(const [x,z,w,d] of [[0,Z-.05,2*X,.22],[X-.05,0,.22,2*Z],[-X+.05,0,.22,2*Z]])wall(r.x+x,r.z+z,w,d,false)}}},
 passages:[['halle','ouest',2.9,1.2,2.3,'monte','halle2','sud',0,1.2,2.2],['halle','nord',2.55,1.3,2.3,'porte','halle3','sud',-1.62,1.3,2.3,{retour:{dedans:true}}]],
 meubles:{halle:[{k:'etabli',x:-3.3,z:-.6,h:-PI/2},{k:'grande_table',x:.6,z:1.4,h:0},{k:'banc',x:.6,z:2.5,h:0},{k:'tonneau',x:3.5,z:2.2,h:0},{k:'casier',x:-3.4,z:-3.6,h:-PI/2}],halle2:[{k:'lit',x:-2.1,z:2.6,h:0},{k:'coffre',x:2.4,z:-1.6,h:PI/2},{k:'tapis_lis',x:0,z:1.2,h:0}],halle3:[{k:'banc',x:-1.0,z:-2.0,h:PI}]}
})
{const i=links.findIndex(l=>l[0]==='quainord'&&l[1]==='quaifin');if(i>=0){links.splice(i,1);nodes.halle11=[32.6,81.2];links.push(['quainord','halle11'],['halle11','quaifin'])}}
//@@ bienmoulin.js
'use strict'
const butte11={x:-66,y:3.2,z:92,ry:-.72,moyeu:7.35}
function moulin11(){
 const M=new Mason(),r=dice(607),{x,y,z,ry,moyeu}=butte11,bois=0x6a4a32,clair=0xa97a4c,blanc=0xf6ebd2,pierre=0xc2ae8e
 M.ball(x,-1,z,13,4.6,11,0xa3bf63,8,18,{shade:.12})
 M.at(x,y,z,ry,()=>{
  M.lathe(0,0,0,[[2.86,-1.8],[2.70,0],[2.52,1.45]],pierre,2,16,{fade:.7});M.lathe(0,0,0,[[2.44,1.4],[2.06,4.6],[1.86,6.45]],blanc,1,16);M.lathe(0,1.46,0,[[2.44,-.09],[2.60,-.02],[2.44,.08]],limestone,10,16);M.lathe(0,6.42,0,[[1.86,-.14],[2.04,-.04],[2.04,.10],[1.90,.12]],bois,3,16)
  const v11=PI/4,rampe=(f)=>M.at(0,1.68,0,-v11,f)
  M.lathe(0,1.62,0,[[2.40,-.02],[3.40,-.02],[3.42,.07],[2.40,.08]],clair,11,16);for(let i=0;i<16;i++){const a=i*tau/16;if(i%2===0)M.at(0,0,0,-a,()=>M.box(0,1.12,-2.96,.12,1.15,.12,bois,3,{rx:-.70,skip:'tu'}));if(i===2)continue;M.box(3.30*sin(a),2.16,-3.30*cos(a),.09,1.0,.09,bois,3,{ry:-a,skip:'tu'})}for(const v of [2.18,2.62])M.lathe(0,v,0,[[3.27,-.035],[3.34,-.035],[3.34,.035],[3.27,.035]],clair,3,14,{from:v11+tau/16,arc:tau*14/16})
  rampe(()=>{M.box(0,1.0,-2.36,1.02,2.0,.12,0x2f6f86,11,{skip:'b'});for(const s of [-1,1])M.box(s*.60,1.02,-2.38,.17,2.12,.24,limestone,2,{skip:'b'});M.box(0,2.14,-2.36,1.42,.20,.28,limestone,2,{skip:'b'});for(const v of [.45,1.5])M.box(0,v,-2.44,.92,.07,.03,iron,0,{skip:'b'});M.ball(.32,1.02,-2.46,.045,.045,.045,brass,0,7)
   for(const s of [-1,1]){M.box(s*.43,-.90,-4.05,.08,2.30,.20,bois,3,{rx:.64,skip:'tu'});M.box(s*.43,.02,-3.98,.06,2.05,.06,clair,3,{rx:.64});M.box(s*.43,-.98,-4.72,.08,1.30,.08,bois,3)}for(let i=0;i<7;i++)M.box(0,-.13-i*.25,-3.50-i*.186,.80,.05,.24,clair,3)})
  for(const [a,h] of [[-.62,3.4],[.79,5.1],[2.5,4.4],[-.05,5.1],[2.0,3.3]]){const R=2.44-(h-1.4)*.115;M.at(R*sin(a),h,-R*cos(a),-a,()=>craft.window(M,0,0,.54,.78,r,{frame:bois,cols:2,rows:2,shutter:a<-.5?0x2f6f86:null}))}
  M.lathe(0,6.5,0,[[2.20,-.10],[2.12,.28],[1.86,1.10],[1.30,1.78],[.62,2.18],[.05,2.34]],0x7d6a58,4,16);M.lathe(0,8.80,0,[[.05,0],[.10,.10],[.04,.20],[0,.42]],brass,0,6);M.box(0,moyeu,-1.75,1.10,1.10,.5,bois,3);M.cyl(0,moyeu,-2.35,.20,.17,1.5,bois,3,9,{rx:PI/2});M.lathe(0,moyeu,-3.05,[[.0,-.10],[.24,-.06],[.24,.14],[.10,.18]],iron,0,9,{rx:PI/2})
  M.box(0,4.0,3.36,.17,7.0,.17,bois,3,{rx:-.52,skip:'tu'});for(const s of [-1,1])M.box(s*.42,5.6,2.4,.10,3.2,.10,bois,3,{rx:-.60,rz:s*.24,skip:'tu'});M.lathe(0,.55,5.02,[[.30,-.10],[.34,0],[.30,.10]],bois,3,10,{rx:PI/2})
  M.lathe(1.62,.52,-2.62,[[.10,-.10],[.62,-.10],[.62,.10],[.10,.10]],0xb9ad98,2,18,{rx:PI/2-.24,ry:-.55});for(const [u,v,s] of [[-1.15,-2.95,1],[-.62,-3.08,.86],[-.9,-3.45,.94]])craft.sack(M,u,v,0xe6d6b0,s,-.02)})
 const haut=(X,Z)=>{const w=toWorld(X,Z),e=1-((X-x)/13)**2-((Z-z)/11)**2;return max(lande.sol(w.x,w.z),e>0?-1+4.6*sqrt(e):-9)};for(let i=0;i<17;i++){const v=i/16,X=mix(-53.3,-61.2,v)+1.5*sin(PI*v)+.3*sin(i*2.1),Z=mix(79.4,90.3,v)+.3*cos(i*1.7);M.at(X,haut(X,Z)+.02,Z,i*1.3,()=>M.lathe(0,0,0,[[.46,-.14],[.44,.03],[.36,.06],[0,.07]],i%2?0xc9b898:0xb8a685,2,7,{sx:1.15,sz:.86}))}
 M.build(town,{cast:false})
 const S=new Mason();for(let k=0;k<4;k++)S.at(0,0,0,0,()=>{S.box(0,2.3,0,.13,4.6,.1,oak,3);S.box(.46,2.7,0,.05,3.6,.05,oak,3);S.box(.86,2.7,0,.05,3.6,.05,oak,3);for(let i=0;i<8;i++)S.box(.46,.95+i*.5,0,.86,.05,.05,oak,3);for(let j=0;j<3;j++)S.sheet([[.08,.95+j*1.17,.03,0],[.86,.95+j*1.17,.03,.03],[.86,2.12+j*1.17,.03,.03],[.08,2.12+j*1.17,.03,0]],j%2?0xc4513a:0xf8efdc,9)},{rz:k*PI/2})
 const h=group(town,x,y+moyeu,z);h.rotation.y=ry;const g=group(h,0,0,-3.0);S.build(g,{cast:false});return g
}
function portillon11(M,b){const F=b.F;M.at(F.X,F.y,F.Z,F.ry,()=>{for(const s of [-1,1]){M.box(s*.80,.78,0,.22,1.6,.22,oak,3,{fade:.7});M.ball(s*.80,1.66,0,.13,.13,.13,brass,0,9)}M.at(-.80,1.95,-.02,0,()=>{M.box(0,-.05,0,.10,.7,.10,oak,3);M.box(.36,.26,-.03,.86,.26,.05,0xc99a5c,11);craft.face(M,[[.79,.13,-.056],[.99,.26,-.056],[.79,.39,-.056]],[0,0,-1],0xc99a5c,11)})})}
{const W1=7.8,W2=7.0,rond=w=>r=>[{x:r.x,z:r.z,r:w/2-.86}],dans=w=>(x,z)=>max(abs(x),abs(z),(abs(x)+abs(z))*.7071)<w/2-.55,socle=(r,c)=>{const M=new Mason(),R0=r.w/2/cos(PI/8);M.at(r.x,0,r.z,0,()=>M.lathe(0,0,0,[[R0+.26,-1.0],[R0+.20,-.03],[R0-.02,-.012]],c,2,8,{from:PI/8}));M.build(town,{cast:false})}
 const roue=(M,R,n,c=0x8a5f3a)=>{M.lathe(0,0,0,[[R-.20,-.07],[R,-.07],[R,.07],[R-.20,.07],[R-.20,-.07]],c,3,28,{rx:PI/2});for(let i=0;i<4;i++)M.box(0,0,i%2?.004:0,.15,2*R-.25,.11,c,3,{rz:i*PI/4});M.lathe(0,0,0,[[.0,-.14],[.22,-.14],[.22,.14],[0,.14]],0x5d3f28,3,12,{rx:PI/2});for(let i=0;i<n;i++){const v=i*tau/n;M.box((R+.05)*sin(v),(R+.05)*cos(v),0,.09,.17,.11,0xd1a86c,3,{rz:-v})}}
biens.ajouter('moulin',{
 nom:'Le moulin de la Butte',prix:1800,q:'lices',lieu:'Sur sa butte, au couchant des Lices',
 dit:'De là-haut, la ville tient dans le creux de la main. Les roues grincent un peu la nuit ; on s\u2019y fait, et l\u2019on dort comme un sac de farine.',
 porte:{x:-52.4,z:79.4,ry:-PI/2,c:0x2f6f86,arc:false,haut:.04,z0:-.04,av:-.12},marche:false,ecriteau:[1.55,-.75,0],plaque:[.80,1.12,-.13],
 vantail(M,F){M.at(.10,.12,0,0,()=>{for(let i=0;i<6;i++)M.box(.06+i*.235,.50,0,.19,.98-.05*abs(i-2.5),.05,i%2?0xf6ead0:0x1f4d9c,11);for(const y of [.22,.80])M.box(.65,y,.045,1.36,.10,.05,0x8a5a34,3);M.box(.65,.51,.045,1.42,.09,.045,0x8a5a34,3,{rz:.40});M.ball(1.22,.62,-.05,.04,.04,.04,brass,0,7)})},
 banniere:[[-66+3.46*.98,3.2+2.62,92-3.46*.20,-PI/2+.20,.86,1.9]],
 cadre:{zoom:15,pitch:-.17,y:3.6,biais:.12,recul:3.4},facade:portillon11,
 pieces:{
  moulin:{titre:'La chambre des meules',w:W1,d:W1,h:3.2,octo:true,zoom:7.6,milieu:[0,-2.05],dalle9:dalleRonde11(0),sols9:rond(W1),dedans:dans(W1),porte:{w:1.24,h:2.3,arc:true,c:0x2f6f86},origine:{sol:'tomettes',mur:'chaux',bois:'brun'},rai:[.10,-.56,-.82],lights:[[-1.9,2.5,-.6,10,true],[1.9,2.5,.6,10]],plafond:3.05,lustre:2.2,clou:1.8,crochet:()=>3.02,
   vue:[butte11.x,butte11.z,5.0,2.29,'lices allee faubourg fond hotel'],
   cotes:mursRonds11(W1,3.2,{sud:{baie:{w:1.24,h:2.3}},est:{baie:{w:1.15,h:2.25,pierre:false}},nord:{fen:{w:1.4,h:1.35,cols:3,soleil:true}},ne:{fen:{w:.9,h:1.15}},no:{fen:{w:.9,h:1.15}},ouest:{fen:{w:.9,h:1.15}}}),
   fixes:[[0,.25,3.0,3.0]],libres:[[0,-2.8,1.5,1.4],[2.95,0,1.2,1.3]],
   vivre(r,d){r.tours=(r.tours||0)+d*.42;const g=r.roues;if(g){g[0].rotation.z=r.tours*1.6;g[1].rotation.y=-r.tours*3.0}},
   garnir(r){r.hauts=[];socle(r,0xb9a486);porche11(r,{mur:0xe9dcc0,couche:2});plafondRond11(r)
    const M=new Mason(),b=0x6a4a32,c=0xa97a4c;M.at(r.x,0,r.z+.25,0,()=>{
      M.lathe(0,0,0,[[1.36,0],[1.36,.72]],c,11,18);for(const y of [.14,.60])M.lathe(0,y,0,[[1.36,-.04],[1.40,-.04],[1.40,.04],[1.36,.04]],iron,0,18);M.lathe(0,.72,0,[[1.44,0],[1.44,.09],[0,.09]],b,3,18);M.lathe(0,.81,0,[[1.02,0],[1.02,.20],[0,.20]],0xb7ab96,2,24)
      M.at(0,0,0,2.4,()=>{M.box(0,.70,-1.52,.36,.07,.42,c,3,{rx:-.42});for(const s of [-1,1])M.box(s*.19,.76,-1.52,.03,.12,.42,b,3,{rx:-.42});M.at(0,0,-1.98,0,()=>{craft.sack(M,0,0,0xeadcb8,1.0,0);M.ball(0,.52,0,.17,.07,.17,0xfffaf0,0,10)})})
      for(const s of [-1,1])for(const q of [-1,1])M.box(s*.80,1.42,q*.80,.09,1.26,.09,b,3,{skip:'u'});for(const s of [-1,1]){M.box(0,2.02,s*.80,1.70,.09,.09,b,3);M.box(s*.80,2.02,0,.09,.09,1.70,b,3)}M.lathe(0,1.38,0,[[.13,0],[.74,.62],[.80,.64],[.80,.72]],c,11,4,{from:PI/4});M.disc(0,1.98,0,.66,0xe3bd5e,9,4,1)})
    for(let i=0;i<3;i++)craft.sack(M,r.x-2.35+i*.52,r.z+2.35+.18*(i%2),i%2?0xd9c69a:0xe6d6b0,1-.08*i,0);M.build(town);post(r.x,r.z+.25,1.46);wall(r.x-1.85,r.z+2.4,1.4,.5,false)
    if(R.software)return
    const A=group(town,r.x,2.62,r.z+.25),B=group(town,r.x,1.01,r.z+.25),N=new Mason(),P=new Mason();A.rotation.x=PI/2;roue(N,1.12,26);N.cyl(0,0,.05,.13,.13,1.3,b,3,9,{rx:PI/2});N.build(group(A),{cast:true});P.lathe(0,0,0,[[.12,0],[.98,0],[1.0,.05],[1.0,.24],[.96,.28],[.12,.28],[.12,0]],0xc4b8a2,2,24);for(let i=0;i<8;i++)P.box(.56*sin(i*PI/4),.285,.56*cos(i*PI/4),.03,.014,.72,0x8f8472,0,{ry:i*PI/4+.35});P.box(0,.33,0,.62,.06,.10,iron);P.build(group(B));r.roues=[A.children[0],B.children[0]]}},
  moulin2:{titre:'La chambre du rouet',w:W2,d:W2,h:2.5,octo:true,zoom:7.2,milieu:[0,-1.4],dalle9:dalleRonde11(0),sols9:rond(W2),dedans:dans(W2),origine:{sol:'blanchi',mur:'chaux',bois:'brun'},rai:[.10,-.54,-.84],lights:[[-1.7,2.2,-.4,10,true],[1.7,2.2,-.6,9]],plafond:2.9,lustre:1.6,clou:1.6,crochet:()=>2.9,
   vue:[butte11.x,butte11.z,8.0,2.29,'lices allee faubourg fond hotel'],
   cotes:mursRonds11(W2,2.5,{sud:{baie:{w:1.15,h:2.15,pierre:false}},nord:{fen:{y:1.45,w:1.5,h:1.2,cols:3,soleil:true}},ne:{fen:{y:1.5,w:.95,h:1.05}},no:{fen:{y:1.5,w:.95,h:1.05}},est:{fen:{y:1.5,w:.95,h:1.05}},ouest:{fen:{y:1.5,w:.95,h:1.05}}}),
   fixes:[[0,1.62,3.0,.95]],libres:[[0,-2.55,1.5,1.4]],vivre(r,d){r.tours=(r.tours||0)+d*.42;const g=r.roues;if(g){g[0].rotation.z=r.tours;g[1].rotation.z=-r.tours*2.2}},
   garnir(r){r.hauts=[];socle(r,0x7a5638);toitRond11(r,{Y:2.52,faite:5.2});const M=new Mason(),b=0x6a4a32;M.at(r.x,0,r.z,0,()=>{for(const s of [-1,1])for(const z of [1.05,2.95])M.box(s*.52,1.0,z,.17,2.0,.17,b,3,{skip:'u'});for(const z of [1.05,2.95])M.box(0,1.98,z,1.4,.20,.24,b,3);M.box(0,.09,2.0,1.3,.16,2.2,b,3)});M.build(town);wall(r.x,r.z+2.0,1.35,2.1,false)
    if(R.software)return
    const A=group(town,r.x,2.22,r.z+1.62),B=group(town,r.x,1.02,r.z+2.42),N=new Mason(),P=new Mason();roue(N,1.02,30);N.cyl(0,0,.55,.17,.17,2.6,b,3,10,{rx:PI/2});for(const z of [-.55,1.35])N.lathe(0,0,z,[[.175,-.05],[.20,-.05],[.20,.05],[.175,.05]],iron,0,10,{rx:PI/2});N.build(group(A));roue(P,.44,12,0x9a6d44);P.build(group(B));r.roues=[A.children[0],B.children[0]]}}},
 passages:[['moulin','est',0,1.15,2.25,'monte','moulin2','sud',0,1.15,2.15]],
 meubles:{moulin:[{k:'tonneau',x:2.53,z:1.18,h:0},{k:'banc',x:-2.12,z:-.94,h:-PI/2}],moulin2:[{k:'lit',x:-1.75,z:-.35,h:-PI/2},{k:'coffre',x:1.26,z:-1.55,h:3*PI/4},{k:'tapis_prairie',x:.4,z:-.5,h:0}]}
})}
//@@ pouces.js
'use strict'
const pouces={marge:30,course:1.3,rose:''}
{const affiche=updateHud;updateHud=()=>{affiche();const p=paused&&!ended&&!$('#menu').open;if(pouces.pause!==p){pouces.pause=p;document.body?.classList.toggle('pausee',p)}}}
{
 const pad=$('#pad'),dom=typeof document.createElement==='function'&&!!pad?.getBoundingClientRect&&!!document.body
 const libre=()=>!$('#menu').open&&!paused&&!(typeof stage==='object'&&stage)&&$('#finish').hidden!==false&&!(roam.active&&(pastime||sheet||veiled))
 const boutons=()=>[...$('#keys').children].filter(o=>o.offsetParent!==null)
 const proche=(x,y,k)=>{let best=null,d=1e9;for(const o of boutons()){const r=o.getBoundingClientRect(),q=hypot(x-r.left-r.width/2,y-r.top-r.height/2)-r.width/2;if(q<d){d=q;best=o}}return d<k?best:null}
 const deplacer=(dx,dy)=>{pouces.x=dx;pouces.y=dy;pad.style.translate=dx||dy?dx.toFixed(1)+'px '+dy.toFixed(1)+'px':''}
 const poser=(x,y)=>{const r=pad.getBoundingClientRect(),R9=r.width/2,cx=clamp(x,R9*.82,innerWidth*.6),cy=clamp(y,R9,innerHeight-R9*.82);deplacer((pouces.x||0)+cx-r.left-R9,(pouces.y||0)+cy-r.top-R9)}
 if(dom){
  const diriger=steer,lacherDoigt=release
  steer=e=>{const r=pad.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,L=hypot(dx,dy),but=r.width/2*pouces.course;if(L>but)deplacer((pouces.x||0)+dx*(1-but/L),(pouces.y||0)+dy*(1-but/L));diriger(e)}
  release=id=>{const c=stick===id&&id!==null;lacherDoigt(id);if(c){pad.classList.remove('tenu');deplacer(0,0)}}
  document.addEventListener('pointerdown',e=>{
   if(e.button>0||e.target!==C||!libre())return
   const x=e.clientX,y=e.clientY,id=e.pointerId
   if(stick===null&&x<innerWidth*.44&&y>innerHeight*.34&&e.pointerType!=='mouse'){e.preventDefault();e.stopImmediatePropagation();poser(x,y);stick=id;pad.classList.add('tenu');steer(e);pad.setPointerCapture(id);return}
   if(roam.active)return
   const o=proche(x,y,pouces.marge);if(o){e.preventDefault();e.stopImmediatePropagation();o.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:id,pointerType:e.pointerType,clientX:x,clientY:y,button:0,isPrimary:e.isPrimary}))}
  },{capture:true})
  pad.addEventListener('pointerdown',()=>pad.classList.add('tenu'))
  const enfonce=new Map(),hit=$('#hit')
  document.addEventListener('pointerdown',e=>{const o=e.target.closest?.('#keys button');if(!o||paused)return;enfonce.set(e.pointerId,{o,x:e.clientX,y:e.clientY});o.classList.add('presse');if(o===hit&&!a.carry)hit.classList.add('rose');navigator.vibrate?.(7)},{passive:true})
  document.addEventListener('pointermove',e=>{
   const q=enfonce.get(e.pointerId);if(!q)return
   if(q.o===hit){const dx=e.clientX-q.x,dy=e.clientY-q.y,s=hypot(dx,dy)<13?'':abs(dy)>abs(dx)?dy<0?'haut':'bas':dx<0?'gauche':'droite';if(s!==pouces.rose){pouces.rose=s;hit.dataset.sens=s}return}
   if(q.o.id==='guard'&&guard===e.pointerId){const o=proche(e.clientX,e.clientY,-8);if(o&&o!==q.o){release(e.pointerId);q.o.classList.remove('presse');q.o=o;o.classList.add('presse');queueAction(o.id)}}
  },{passive:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{const q=enfonce.get(e.pointerId);if(!q)return;enfonce.delete(e.pointerId);q.o.classList.remove('presse');if(q.o===hit){hit.classList.remove('rose');hit.dataset.sens=pouces.rose=''}},{passive:true})
 }
}
//@@ final.js
'use strict'
const final9={p:null,t:0,duree:2.5,k:0}
{
 const F=final9,pos=V(),but=V(),vers=V()
 const vainqueur=()=>{if(typeof equipe33==='object'&&equipe33.on)return equipe33.heros();const A=fight.tally?.(a)??a.hp,B=fight.tally?.(b)??b.hp;return A===B?null:A>B?a:b}
 const leve=(p,u)=>{p.pose=u>.01?(A,B)=>{(p.gaucher?A:B).lerp(V(p.gaucher?-.72:.72,.98+.02*sin(t*3),-.16),u)}:null;p.point=u>.01&&p.armed?[mix(-.3,p.gaucher?.25:-.25,u),mix(.44,1.36,u)]:null}
 const ranger=()=>{if(F.p){F.p.pose=null;F.p.point=null}F.p=null;F.t=F.k=0;document.body?.classList.remove('fin')}
 F.ceder=()=>{F.p=null;F.t=F.k=0}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){ranger();teteNue(b,false)}
  if(name!=='tick'||roam.active)return
  if(!(closing>0)||!bot){if(F.p&&!ended)ranger();return}
  if(!F.p){const p=vainqueur();if(!p||p.k==='fall'||closing<1)return;F.p=p;F.t=0;F.cote=p.gaucher?1:-1;document.body?.classList.add('fin')
   const h1=angle(p,other(p));F.cap=[1.85,-1.85].map(k=>h1+k).sort((x,y)=>abs(angleDiff(x+PI,yaw))-abs(angleDiff(y+PI,yaw)))[0];F.de=null}
  const p=F.p;F.t+=e.d;if(!p.k)p.h+=angleDiff(F.cap,p.h)*min(1,e.d*7);leve(p,ease((F.t-.55)/.5))
  if(F.t>.42&&p.head.visible&&p.outfit==='armure'&&!p.nue9){if(!R.software&&typeof epilogue==='object'&&epilogue.oter)epilogue.oter({},p);else{teteNue(p,true);p.aPeindre=true;foley(1300,420,.14,.2)}burst(p,p.h,'block',1.7)}
 })
 fight.cadre=()=>{
  const p=F.p;if(!p||roam.active||typeof gentle!=='undefined'&&gentle&&!ended)return
  const k=ease(F.t/1.25);if(k<=0)return
  const large=camera.aspect>1,L=large?3.6:4.3,az=F.cap+PI+F.cote*.3,cx=camera.position.x-p.x,cz=camera.position.z-p.z;F.de??={az:atan2(cx,cz),r:hypot(cx,cz),y:camera.position.y}
  const A9=F.de.az+angleDiff(az,F.de.az)*k,R9=mix(F.de.r,L,k);pos.set(p.x+sin(A9)*R9,0,p.z+cos(A9)*R9);pos.y=mix(F.de.y,max(p.floor+1.5,level(pos.x,pos.z)+.7),k)
  but.set(p.x,p.floor+(large?1.38:.98),p.z);const dx=but.x-pos.x,dz=but.z-pos.z,q=hypot(dx,dz)||1,d=large?.6*camera.aspect:0;but.x+=-dz/q*d;but.z+=dx/q*d
  camera.getWorldDirection(vers).multiplyScalar(camera.position.distanceTo(but)).add(camera.position)
  camera.position.copy(pos);vers.lerp(but,k);camera.lookAt(vers);const f=mix(camera.fov,large?38:44,k);if(abs(camera.fov-f)>.01){camera.fov=f;camera.updateProjectionMatrix()}
 }
}
//@@ lumiere.js
'use strict'
if(!R.software){
 for(const q of [[hemi.color,0xe2e8ff,0xd8e4ff,0xe3c2d6,0x6d84cc],[hemi.groundColor,0xd3a384,0xcca488,0xb98a94,0x544c80],[sunMain.color,0xffdba6,0xffecca,0xffab62,0x9db4f2]])addHour(...q)
 const jourAvant=daylight;let vu=''
 daylight=function(){
  const h48=heures48;jourAvant();const abri=!!shownIn&&abri13.on;if(abri!==R.toneMappingExposure>3&&R.toneMappingExposure>0)R.toneMappingExposure=abri?abri13.expo-abri13.tons.expo*abri13.tiede:1
  const k=[shownGold,shownDusk,shownNight,shownIn,abri].join()+(abri?abri13.cle():'');if(k===vu&&(!abri||hemi.intensity===abri13.pose))return;vu=k;if(abri){abri13.eclairer();abri13.pose=hemi.intensity;R.toneMappingExposure=abri13.expo-abri13.tons.expo*abri13.tiede;return}if(coolSun){coolSun.color.copy(abri13.dehors);coolSun.position.copy(abri13.dou)}if(shownIn||h48===heures48)return
  const n=1-shownNight;hemi.intensity*=mix(1,.72,n);sunMain.intensity*=mix(1,1.46,n);if(coolSun)coolSun.intensity*=mix(1,.55,n)
 }
 shownDusk=-1
}
const abri13={on:true,feu:1,tiede:0,tons:{ciel:.52,soleil:.68,lisere:.80,lampes:1.10,expo:.32,or:.38},expo:5.25,essayage:[.84,1.72],clair:0,force:1,salle:null,lieu:null,pose:0,dehors:coolSun?.color.clone(),dou:coolSun?.position.clone()}
if(!R.software){
 const A=abri13,T3=(...h)=>h.map(x=>new T.Color(x)),heure=(L,o,k,n)=>o.copy(L[0]).lerp(L[1],k).lerp(L[2],n),mi=(L,k,n)=>mix(mix(L[0],L[1],k),L[2],n),c9=new T.Color(),d9=new T.Color()
 const ciel13=T3(0xdce9ff,0xe6cfe0,0x7f93dc),soleil13=T3(0xfff0d8,0xffc78f,0xa9b8f0),lisere13=T3(0xc4dcff,0xb9bdf0,0x7f9cf5),forces13={ciel:[.96,.86,.72],soleil:[1.02,.98,.50],lisere:[.62,.56,.74],lampes:[.94,1.0,1.06]}
 const murs13=new T.Color(0xf2dcc4),sol13=new T.Color(0xcfa487),neige13=new T.Color(0xe4efff),blanc13=new T.Color(0xfff3e2),flammes13={foyer:new T.Color(0xffa65a),lanterne:new T.Color(0xffb870),lustre:new T.Color(0xffc684),rue:new T.Color(0xffad33)}
 const or13=new T.Color(0xffd6a2),vit13=r=>r&&!r.dehors&&(r.k==='logis'||r.k==='chez'||typeof devis9==='object'&&!!devis9[r.k])?1:0
 const temps=()=>typeof saisons12==='object'?saisons12.air:null
 const fenetres13=r=>r?.fen?.length?clamp(r.fen.reduce((s,q)=>s+4*q[5]*q[6]*(q[7]??1),0)/4.2):.4
 let tour=0,clef=''
 A.cle=()=>{const ouverte=typeof sheet==='object'&&!!sheet;if(tour++%6&&!ouverte&&!A.clair&&A.lieu===roomNow)return clef;A.lieu=roomNow;const {k,n}=soleil9(),q=temps(),but=ouverte&&(sheet.mine||sheet.large)?1:0;A.clair=abs(but-A.clair)<.02?but:mix(A.clair,but,.14);return clef=[roomNow?.k,roomNow?.k==='chez'?chez7.k:'',k.toFixed(2),n.toFixed(2),A.clair.toFixed(2),q?Math.round(q.voile*40):0,q?Math.round(q.sol*40):0,interieur.u.uSolA.value.getHex()].join()}
 A.eclairer=()=>{
  const {k,n}=soleil9(),q=temps(),f=fenetres13(roomNow),v=max(q?.voile||0,(q?.brume||0)*.8),g=(q?.sol||0)*f,j=A.clair,v9=vit13(roomNow)*A.feu*(1-j),w9=A.tiede=v9*mix(1,.86,n),o9=v9*mix(1,.45,n)
  heure(ciel13,c9,k,n).lerp(neige13,.45*g*(1-n));hemi.color.copy(murs13).lerp(c9,.35+.55*f).lerp(blanc13,.6*j);hemi.color.lerp(or13,A.tons.or*o9);hemi.intensity=mix(mi(forces13.ciel,k,n)*(1+.14*g),A.essayage[0],j)*mix(1,A.tons.ciel,w9)
  c9.copy(interieur.u.uSolA.value);const m=max(c9.r,c9.g,c9.b,.02);hemi.groundColor.copy(sol13).lerp(c9.multiplyScalar(.62/m),.35)
  heure(soleil13,sunMain.color,k,n).lerp(d9.setHex(0xe8ecf6),.55*v*(1-n));sunMain.intensity=mix(mi(forces13.soleil,k,n)*mix(1,.80,v),A.essayage[1],j);sunMain.color.lerp(or13,A.tons.or*.9*o9);sunMain.intensity*=mix(1,A.tons.soleil,w9);if(j)sunMain.color.lerp(blanc13,.8*j)
  if(coolSun){heure(lisere13,coolSun.color,k,n);coolSun.intensity=mi(forces13.lisere,k,n)*mix(1,A.tons.lisere,w9);const w=toWorld(6.2,2.6);coolSun.position.set(w.x,2.8,w.z)}
  A.force=mi(forces13.lampes,k,n)*mix(1,.45,j)*mix(1,A.tons.lampes,v9)
  if(roomNow&&A.temps!==(A.temps=[roomNow.k,k.toFixed(2),n.toFixed(2),Math.round(v*20)].join()))interieur.regler(roomNow)
 }
 {const avant=drawRoom;drawRoom=()=>{avant();const r=roomNow;if(!r?.lights||!A.on)return;A.salle=r;r.lights.forEach(([,y,,,flick],i)=>{const l=(i?b:a).accents.lamp;l.color.copy(y<1.7?flammes13.foyer:flick?flammes13.lanterne:flammes13.lustre);l.decay=3;if(!r.dehors)l.intensity*=A.force})}}
 listeners.push(name=>{if(name==='draw'&&A.salle&&(!roomNow||!A.on)){A.salle=null;for(const p of [a,b]){const l=p.accents.lamp;l.color.copy(flammes13.rue);if(l.decay>2.5)l.decay=2}}})
 {const avant=interieur.regler;interieur.regler=r=>{avant(r);const q=temps(),u=interieur.u;if(!q||!A.on||r?.dehors)return;const v=max(q.voile,q.brume*.8);u.uJourC.value.multiplyScalar(mix(1,.20,v));u.uCielC.value.lerp(d9.setRGB(.92,.97,1.04),.6*v*(1-soleil9().n)).multiplyScalar(1+.18*q.sol)}}
 {const rendre=R.render;R.render=function(s,c){if(s!==world||c===camera||!roam.active||town.visible||R.getRenderTarget())return rendre.call(R,s,c)
  const q=temps()||{},g={dusk:lens.dusk,night:lens.night,indoor:lens.indoor},w={voile:q.voile,sol:q.sol,brume:q.brume};Object.assign(lens,{dusk:.12,night:0,indoor:0});Object.assign(q,{voile:0,sol:0,brume:0});daylight();try{return rendre.call(R,s,c)}finally{Object.assign(lens,g);Object.assign(q,w);daylight()}}}
}
const contact={carte:null,piece:null,cadre:[-62,-34,128,146],fait:'',passes:null}
if(!R.software&&R.capabilities.isWebGL2&&airs.uContact&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))){
 const G=contact,plein=new T.Mesh(new T.PlaneGeometry(2,2),null),toile=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1);plein.frustumCulled=false;toile.add(plein)
 const trace=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,
  vertexShader:'varying float vY;void main(){vec4 p=modelMatrix*vec4(position,1.);vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:'varying float vY;void main(){float s=gl_FrontFacing?1.:-1.;gl_FragColor=vec4(s>0.&&vY>.2&&vY<1.4?1.:0.,vY>1.4?s:0.,vY>3.1?s:0.,1.);}'})
 const flou=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()},larg:{value:V(.7,2.4,6)}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D src;uniform vec2 pas;uniform vec3 larg;varying vec2 vUv;void main(){vec3 s=vec3(0.);float w=0.;
   for(int i=-8;i<=8;i++){float k=float(i)/8.,g=exp(-k*k*3.);s+=g*clamp(vec3(texture2D(src,vUv+pas*larg.r*k).r,texture2D(src,vUv+pas*larg.g*k).g,texture2D(src,vUv+pas*larg.b*k).b),0.,1.);w+=g;}
   gl_FragColor=vec4(s/w,1.);}`})
 const toileDe=(w,h,type)=>new T.WebGLRenderTarget(w,h,{type,depthBuffer:false,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=toileDe(4,4,T.HalfFloatType),s=new T.Scene();s.add(new T.Mesh(plein.geometry,trace));plein.material=flou;R.setRenderTarget(q);try{R.compile(s,oeil);R.compile(toile,oeil)}finally{R.setRenderTarget(null);q.dispose()}})
 const matte=o=>o.isMesh&&!o.isInstancedMesh&&o.geometry?.attributes.normal&&!o.geometry.attributes.joint&&!o.geometry.attributes.mat&&(o.material?.isMeshLambertMaterial||o.material?.isMeshPhongMaterial)&&!o.userData.sand
 function fixes(piece,ville){
  const L=[];town.updateWorldMatrix(true,true)
  if(piece)town.traverse(o=>{if(!matte(o)||!o.visible)return;const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const c=g.boundingSphere.center.clone().applyMatrix4(o.matrixWorld),p=toTown(c.x,c.z);if(p.x>piece.x0-1&&p.x<piece.x1+1&&p.z>piece.z0-1&&p.z<piece.z1+1)L.push(o)})
  else{
   if(ville)for(const o of town.children)if(matte(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o)
   const arene=o=>{if(o===town||o===backdrop||!o.visible)return;if(matte(o)&&o.receiveShadow){const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const s=g.boundingSphere;if(s.radius<34&&hypot(s.center.x,s.center.z)<44)L.push(o)}for(const c of o.children)arene(c)};for(const o of land.children)arene(o)
  }
  return L
 }
 function* poserContact(piece,ville){
  for(const de=t;ville&&!piece&&typeof tas14==='object'&&tas14.vient()&&t-de<40;)yield 'attend'
  const c=piece?[piece.x0-1.2,piece.z0-1.2,piece.x1-piece.x0+2.4,piece.z1-piece.z0+2.4]:G.cadre,[x0,z0,w,d]=c,k=piece?64:8,W=Math.round(w*k),H=Math.round(d*k)
  const objets=fixes(piece,ville),scene=new T.Scene();scene.matrixWorldAutoUpdate=false
  for(const o of objets){const m=new T.Mesh(o.geometry,trace);m.matrixAutoUpdate=false;m.matrixWorld.copy(o.matrixWorld);m.frustumCulled=false;scene.add(m)}
  const mailles=scene.children,cam=new T.OrthographicCamera(-w/2,w/2,d/2,-d/2,1,120),m=toWorld(x0+w/2,z0+d/2),h=toWorld(0,-1);cam.position.set(m.x,60,m.z);cam.up.set(h.x,0,h.z);cam.lookAt(m.x,0,m.z);cam.updateMatrixWorld();cam.updateProjectionMatrix()
  const A=toileDe(W,H,T.HalfFloatType),B=toileDe(W,H,T.UnsignedByteType),fin=toileDe(W,H,T.UnsignedByteType)
  const tient=(vers,efface,dessin)=>{const avant=R.getRenderTarget(),fond=R.getClearColor(new T.Color()),voile=R.getClearAlpha(),auto=R.autoClear,ombres=R.shadowMap.autoUpdate;R.autoClear=efface;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(vers);dessin();R.setRenderTarget(avant);R.setClearColor(fond,voile);R.autoClear=auto;R.shadowMap.autoUpdate=ombres}
  let fait=false;try{
  for(let i=0;i<mailles.length||!i;i+=48){tient(A,!i,()=>{scene.children=mailles.slice(i,i+48);R.render(scene,cam)});yield}
  const passe=(de,vers,x,y,L)=>{flou.uniforms.src.value=de.texture;flou.uniforms.pas.value.set(x/w,y/d);flou.uniforms.larg.value.set(...L);plein.material=flou;tient(vers,true,()=>R.render(toile,oeil))},L1=piece?[.3,.8,1.6]:[.55,1.9,6],L2=piece?[.12,.35,.8]:[.2,.8,3.4]
  passe(A,B,1,0,L1);yield;passe(B,fin,0,1,L1);yield;passe(fin,B,1,0,L2);yield;passe(B,fin,0,1,L2);fait=true
  }finally{A.dispose();B.dispose();if(!fait)fin.dispose()}
  return {rt:fin,cadre:c,n:objets.length}
 }
 const montrer=p=>{airs.uContact.value=p.rt.texture;airs.uCadre.value.set(p.cadre[0],p.cadre[1],1/p.cadre[2],1/p.cadre[3])}
 function* refaire(etat){const lieu=roomNow,p=yield* poserContact(lieu||null,etat.endsWith('1'));if(lieu){G.piece?.rt.dispose();G.piece=p}else{G.carte?.rt.dispose();G.carte=p;p.etat=etat}if(roomNow===lieu)montrer(p)}
 G.refaire=etat=>etaler(refaire(etat),'contact')
 let attente=0;airs.uPlan.value.set(gC,gS)
 listeners.push((name,e)=>{
  if(name==='room'||name==='meuble')G.fait=''
  if(name==='draw')G.tenir()
 })
 G.tenir=(presse=false)=>{
  const etat=roomNow?'p'+roomNow.k:'m'+wanted+(builtTown&&soils.laid&&!(typeof aisance==='object'&&aisance.file.length)?1:0);if(etat===G.fait||!coulisses.pret)return false
  if(!roomNow&&G.carte&&G.carte.etat===etat){montrer(G.carte);G.fait=etat;return false}
  if(!presse&&++attente<3)return false;attente=0;G.fait=etat;G.refaire(etat);return true
 }
}
//@@ parvis.js
'use strict'
const parvis29={m:null,k:null,etages:{chambre:1,armes:0,pont2:1,pont3:2,tour2:1,hotel2:1,hotel3:2,grange2:1,grange3:2,halle2:1,moulin2:1,'grenier-saline':1,'grenier-voilerie':1},pans:/^(tour|moulin)/,sans:['cave']}
if(typeof T.ShaderMaterial==='function'&&typeof town==='object'){
 const P=parvis29,u={uDemi:{value:new T.Vector2(5,4)},uVers:{value:new T.Vector2(0,1)},uFond:{value:new T.Vector3(0x12/255,0x0c/255,0x14/255)},uNeige:{value:0},uForce:{value:1},uJour:{value:0},uPans:{value:0}}
 const matiere=new T.ShaderMaterial({uniforms:u,vertexShader:`varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
uniform vec2 uDemi,uVers;uniform vec3 uFond;uniform float uNeige,uForce,uJour,uPans;varying vec2 vP;
float hz(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float br(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+1.),f.x),f.y);}
void main(){
 // Le bord de la pièce, sans angle vif : un carré à peine rond, ou les huit pans d'une tour. d : combien l'on s'en éloigne.
 float k=uPans>.5?2.:9.,R=max(length(vP),.01),d=R*(1.-pow(pow(abs(vP.x)/uDemi.x,k)+pow(abs(vP.y)/uDemi.y,k),-1./k)),loin=smoothstep(9.5,1.6,d);vec2 vers=vP/R;
 // Les pavés : des rangs décalés, de largeurs inégales, aux coins ronds, posés à peine de travers.
 vec2 p=vP+.05*vec2(br(vP*.7),br(vP*.7+9.));float rang=floor(p.y/.40),dl=hz(vec2(rang,3.)),W=mix(.50,.72,dl),cx=(p.x+dl*5.)/W,col=floor(cx),px=max(fwidth(vP.x),fwidth(vP.y));
 vec2 S=vec2(W,.40)*.5,f=(vec2(fract(cx),fract(p.y/.40))-.5)*vec2(W,.40),q=abs(f)-S+.07,o=max(q,0.);float b=.07-length(o)-min(max(q.x,q.y),0.);
 float net=smoothstep(.09,.015,px),fin=smoothstep(.012,.003,px),joint=(1.-smoothstep(.007,.012+px*1.2,b))*net,pente=(1.-smoothstep(.012,.036+px,b))*net;
 float id=hz(vec2(col,rang)),grain=br(vP*11.)*.45+br(vP*31.)*.35*net+(fin>.01?br(vP*83.)*.30*fin:0.);
 vec3 c=mix(vec3(.26,.245,.225),vec3(.43,.415,.39),id)*(.66+.62*grain);c*=1.-.86*joint;
 vec2 g=o.x+o.y>1e-4?normalize(o)*sign(f):(q.x>q.y?vec2(sign(f.x),0.):vec2(0.,sign(f.y))),n=g*pente*.62+(vec2(br(vP*13.),br(vP*13.+5.))-.5)*.30*net+(fin>.01?(vec2(br(vP*41.),br(vP*41.+5.))-.5)*.22*fin:vec2(0.))+(vec2(id,hz(vec2(rang,col)))-.5)*.16;
 // La neige : elle couvre presque tout, comme en ville ; quelques pavés percent, là où l'on est passé.
 float tas=br(vP*.42+3.)*.60+br(vP*1.7)*.24+br(vP*7.)*.16,s=uNeige*max(smoothstep(.33,.47,tas+.06*joint-.03*pente),joint*.60);c=mix(c,vec3(.74,.80,.90),s);n*=1.-.75*s;
 // La lumière de la pièce rase le sol et dore ce qui la touche ; au pied du mur, l'ombre.
 float face=.14+.86*smoothstep(-.10,.95,dot(vers,uVers)),I=uForce*face*exp(-d*.62)*smoothstep(-.02,.30,d),l=clamp(.60-dot(n,vers)*1.5,0.,1.7);
 vec3 L=vec3(1.0,.50,.20)*1.05*I*l+mix(vec3(.030,.040,.070),vec3(.085,.105,.145),uJour)*clamp(1.+dot(n,vec2(-.5,.8)),.3,1.7)*smoothstep(-.14,.50,d);
 gl_FragColor=vec4(c*L,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(uFond,gl_FragColor.rgb,loin);
}`,fog:false})
 matiere.name='parvis29';const m=P.m=new T.Mesh(new T.PlaneGeometry(34,32).rotateX(-PI/2),matiere);m.name='parvis29';m.visible=false;m.receiveShadow=m.castShadow=false;m.userData.scenery=false;m.renderOrder=-13;town.add(m)
 const garde=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,fog:false}),rend=new T.ShaderMaterial({colorWrite:false,side:T.DoubleSide,depthFunc:T.AlwaysDepth,vertexShader:'void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=vec4(p.xy,p.w*.999999,p.w);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'})
 garde.name=rend.name='carreau29'
 if(typeof aisance==='object')aisance.figurants.push(()=>{const g=new T.Group(),q=new T.PlaneGeometry(.1,.1);g.add(new T.Mesh(q,garde),new T.Mesh(q,rend));return g})
 P.garder=r=>{if(!r.murs||typeof alentour9!=='object'||!alentour9.lieux?.[r.k])return;for(const c in r.murs){const mur=r.murs[c];if(!mur||mur.userData.garde29)continue;mur.userData.garde29=true;const W=r.cotes?.[c]||{},A=[],I=[],pan=(x0,x1,y0,y1,z)=>{const n=A.length/3;A.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z);I.push(n,n+1,n+2,n,n+2,n+3)}
   for(const f of W.fenetres||[])if(f.dehors!==false)pan(f.u-f.w/2-.02,f.u+f.w/2+.02,f.y-f.h/2-.02,f.y+f.h/2+.02,.215);for(const v of W.vides||[])pan(v[0]-.02,v[1]+.02,v[2]-.02,v[3]+.02,.235);for(const q of r.issues||[])if(q.cote===c&&alentour9.porte?.(r,q))pan(q.u-q.w/2-.12,q.u+q.w/2+.12,-.02,q.h+.14,(q.fond||1.75)+.02)
   if(!A.length)continue;const G=new T.BufferGeometry(),w=murDe(r,c);G.setAttribute('position',new T.Float32BufferAttribute(A,3));G.setIndex(I);[[garde,-14],[rend,-12]].forEach(([x,o])=>{const e=new T.Mesh(G,x);e.position.set(w.x,0,w.z);e.rotation.y=w.ry;e.renderOrder=o;e.userData.ecran=true;mur.add(e)})}}
 P.poser=()=>{
  const r=roam?.active?roomNow:null,va=!!r&&!r.dehors&&!P.sans.includes(r.k)&&!r.parvis;m.visible=va;if(!va){P.k=null;return}
  if(P.k!==r){P.k=r;const n=P.etages[r.k]||0;m.position.set(r.x,-.335-3.35*n,r.z);u.uDemi.value.set(r.w/2+.25,r.d/2+.25);u.uForce.value=n?.42/n:1;u.uPans.value=P.pans.test(r.k)?1:0}
  P.garder(r)
  const v=toTown(camera.position.x,camera.position.z),x=v.x-r.x,z=v.z-r.z,l=hypot(x,z)||1;u.uVers.value.set(x/l,z/l);u.uNeige.value=clamp(airs.uEtat12?.value.x||0);u.uJour.value=({matin:.8,jour:1,soir:.4,nuit:0})[mood]??P.jour()}
 P.jour=()=>{const [d,n]=moodAt(realHour());return clamp((1-n)*(1-.5*d))}
 listeners.push(name=>{if(name==='draw'||name==='room')P.poser()})
}
//@@ figurines.js
'use strict'
const figurines={pret:false,formes:new Map(),nes:[],recettes:new Map(),attendues:new Map()}
function degonfler(src,taille){
 const out=new Uint8Array(taille);let p=0,o=0,mot=0,nb=0
 const lire=n=>{while(nb<n){mot|=src[p++]<<nb;nb+=8}const v=mot&(1<<n)-1;mot>>>=n;nb-=n;return v}
 const arbre=L=>{const c=new Uint16Array(16),d=new Uint16Array(16),q=new Uint16Array(L.length);for(const l of L)c[l]++;c[0]=0;for(let i=1;i<16;i++)d[i]=d[i-1]+c[i-1];for(let i=0;i<L.length;i++)if(L[i])q[d[L[i]]++]=i;return {c,q}}
 const signe=a=>{let code=0,un=0,k=0;for(let l=1;l<16;l++){code|=lire(1);const n=a.c[l];if(code-n<un)return a.q[k+code-un];k+=n;un=un+n<<1;code<<=1}throw Error('fichier abîmé')}
 const L0=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],L1=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],D0=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],rang=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]
 for(let fin=0;!fin;){
  fin=lire(1);const genre=lire(2)
  if(!genre){mot=nb=0;const n=src[p]|src[p+1]<<8;p+=4;out.set(src.subarray(p,p+n),o);p+=n;o+=n;continue}
  let a,b
  if(genre===1){const l=new Uint8Array(288);l.fill(8,0,144);l.fill(9,144,256);l.fill(7,256,280);l.fill(8,280);a=arbre(l);b=arbre(new Uint8Array(30).fill(5))}
  else{
   const nl=lire(5)+257,nd=lire(5)+1,nc=lire(4)+4,l=new Uint8Array(19);for(let i=0;i<nc;i++)l[rang[i]]=lire(3)
   const c=arbre(l),t9=new Uint8Array(nl+nd);for(let i=0;i<nl+nd;){const v=signe(c);if(v<16)t9[i++]=v;else{const x=v===16?t9[i-1]:0,n=v===16?3+lire(2):v===17?3+lire(3):11+lire(7);t9.fill(x,i,i+n);i+=n}}
   a=arbre(t9.subarray(0,nl));b=arbre(t9.subarray(nl))
  }
  for(let v;(v=signe(a))!==256;){
   if(v<256){out[o++]=v;continue}
   const n=L0[v-257]+lire(L1[v-257]),k=signe(b),d=D0[k]+lire(k<2?0:(k>>1)-1);for(let i=0;i<n;i++,o++)out[o]=out[o-d]
  }
 }
 return out
}
function retoucher(cle,role,P,I,lod){
 const tire=(j,k)=>{P[j]*=k;P[j+2]*=k},bec=!lod&&cle==='heaume-bec'
 if(role===8){
  const bouts=[];let loin=0;for(let j=0;j<P.length;j+=3)if(abs(hypot(P[j],P[j+2])-.5155)<.0016&&abs(P[j+1])<.115){const a=abs(atan2(P[j],-P[j+2]));bouts.push([j,a]);loin=max(loin,a)}
  for(const [j,a] of bouts)if(a>loin-.02)tire(j,loin<.9?.935:.962)
 }
 if(!bec||role!==0&&role!==8)return
 const pas=(a,b,x)=>ease(clamp((x-a)/(b-a),0,1));for(let j=0;j<P.length;j+=3){
  const y=P[j+1],h=hypot(P[j],P[j+2]),a=abs(atan2(P[j],-P[j+2])),vaut=r=>abs(h-r)<.0016
  if(role?y<-.1&&a<1.35&&h>.42&&h<.5:y<-.06&&y>-.3&&a<1.16&&vaut(.519-.03*pas(-.12,-.29,y))||y<-.198&&y>-.292&&a<1.02&&vaut(.47))tire(j,role?.93:.955)
 }
 const n=P.length/3,p=Int32Array.from({length:n},(_,i)=>i),chef=i=>{while(p[i]!==i)i=p[i]=p[p[i]];return i},C=new Map();for(let i=0;i<I.length;i+=3){p[chef(I[i])]=chef(I[i+1]);p[chef(I[i+1])]=chef(I[i+2])}
 for(let i=0;i<n;i++){const k=chef(i),c=C.get(k)||[0,0,0,[]];for(let q=0;q<3;q++)c[q]+=P[i*3+q];c[3].push(i);C.set(k,c)}
 for(const [sx,sy,sz,L] of C.values()){
  const x=sx/L.length,y=sy/L.length,z=sz/L.length;if(L.length>40||z>-.41||y>-.1||y<-.23||abs(x)<.1)continue
  const parti=[[.115,-.151,-.668],[.148,-.135,-.608],[.186,-.121,-.547],[.233,-.112,-.482]].some(q=>hypot(x-q[0],y-q[1],z-q[2])<.006),monte=[[.199,-.141,-.528],[.25,-.131,-.454]].some(q=>hypot(x-q[0],y-q[1],z-q[2])<.006)?.0105:0
  const sort=y<-.2&&z>-.45?.012/hypot(x,z):0;for(const i of L)parti?P.set([x*.8,y-.02,z],i*3):P.set([x*(1+sort)+(P[i*3]-x)*.78-monte*.1,y+(P[i*3+1]-y)*.78+monte,z*(1+sort)+(P[i*3+2]-z)*.78-monte*.3],i*3)
 }
}
function limerBord(P,I){
 const n=P.length/3,cle=new Map(),id=new Int32Array(n),X=[],E=new Map(),V9=new Map(),milieu=v=>abs(X[v][0])<2e-4;for(let i=0;i<n;i++){const k=Math.round(P[i*3]*4e3)+','+Math.round(P[i*3+1]*4e3)+','+Math.round(P[i*3+2]*4e3);let v=cle.get(k);if(v===undefined){v=X.length;cle.set(k,v);X.push([P[i*3],P[i*3+1],P[i*3+2]])}id[i]=v}
 const m=X.length;for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){const a=id[I[i+k]],b=id[I[i+(k+1)%3]];if(a===b)continue;const q=min(a,b)*m+max(a,b);E.set(q,(E.get(q)||0)+1)}
 for(const [q,c] of E){if(c!==1)continue;const a=Math.floor(q/m),b=q%m;if(milieu(a)&&milieu(b))continue;for(const [x,y] of [[a,b],[b,a]]){const L=V9.get(x);L?L.push(y):V9.set(x,[y])}}
 const vus=new Set();let change=false
 for(const s of [...V9.keys()].sort((x,y)=>V9.get(x).length-V9.get(y).length)){if(vus.has(s))continue;const B=[];for(let c=s;c!==undefined;c=V9.get(c).find(x=>!vus.has(x))){vus.add(c);B.push(c)}
  if(B.length<13)continue;let dents=0,l=0;for(let i=1;i<B.length-1;i++){const a=X[B[i-1]],b=X[B[i]],e=X[B[i+1]],u=b.map((v,j)=>v-a[j]),w=e.map((v,j)=>v-b[j]),lu=hypot(...u),lw=hypot(...w);l+=lu;if(u[0]*w[0]+u[1]*w[1]+u[2]*w[2]<.5*lu*lw)dents++}
  if(dents<.28*B.length||l/B.length>.0175)continue;change=true
  for(let tour=0;tour<24;tour++){const f=tour%2?-.57:.55,Y=B.map(c=>{const L=V9.get(c),p=X[c];if(L.length>2)return p;const a=X[L[0]],b=L.length>1?X[L[1]]:milieu(c)?[-a[0],a[1],a[2]]:null;return b?p.map((v,j)=>v+f*((a[j]+b[j])/2-v)):p});B.forEach((c,i)=>{X[c]=Y[i]})}}
 if(change)for(let i=0;i<n;i++)P.set(X[id[i]],i*3)
}
function degorger(P,role){const bas=role===4?.010:0;for(let j=0;j<P.length;j+=3){const x=P[j],y=P[j+1],z=P[j+2];if(y<.688||z>.04||hypot(x,y-.95,z)>.49)continue;P[j+1]=mix(y,.688+(y-.688)*.12-bas,ease(clamp((.04-z)/.20)))}}
function polirDents(P,N,D){const m=new Map(),q=v=>Math.round(v*1e4);for(let i=0;i<P.length/3;i++){const c=Math.round(D[i*3+2]*100);if(c<1||c>9)continue;const k=q(P[i*3])+','+q(P[i*3+1])+','+q(P[i*3+2]),l=m.get(k);if(l)l.push(i);else m.set(k,[i])}
 for(const l of m.values()){if(l.length<2)continue;let x=0,y=0,z=0;for(const i of l){x+=N[i*3];y+=N[i*3+1];z+=N[i*3+2]}const s=hypot(x,y,z);if(s<.3*l.length)continue;for(const i of l){N[i*3]=x/s;N[i*3+1]=y/s;N[i*3+2]=z/s}}}
function* morceler(B,formes){
 const n=B[0]|B[1]<<8|B[2]<<16,h=formes.entete=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n))),au=[4+n];h.s.forEach((x,i)=>au[i+1]=au[i]+x)
 const nombre=k=>{let v=0,q=0,b;do{b=B[au[k]++];v|=(b&127)<<q;q+=7}while(b>127);return v},ecart=k=>{const z=nombre(k);return z&1?-(z+1)/2:z/2},court=()=>{const v=B[au[0]]|B[au[0]+1]<<8;au[0]+=2;return v}
 for(const [cle,lod,k] of h.p){
  const L=[]
  for(let i=0;i<k;i++){
   const v=court(),f=court(),role=B[au[0]++],os=B[au[0]++],drap=B[au[0]++],P=new Float32Array(v*3),N=new Float32Array(v*3),D=new Float32Array(v*3),I=new Uint32Array(f*3)
   for(let c=0;c<3;c++){let x=0;for(let j=0;j<v;j++)P[j*3+c]=(x+=ecart(1))*h.u}
   for(let c=0;c<2;c++){let x=0;for(let j=0;j<v;j++)N[j*3+c]=(x+=ecart(2))/(h.n||1023)*2-1}
   for(let j=0;j<v*3;j+=3){let x=N[j],y=N[j+1];const z=1-abs(x)-abs(y);if(z<0){const q=x;x=(1-abs(y))*(x<0?-1:1);y=(1-abs(q))*(y<0?-1:1)}const s=1/hypot(x,y,z);N[j]=x*s;N[j+1]=y*s;N[j+2]=z*s}
   if(drap&4)for(let c=0;c<3;c++)for(let j=0;j<v;j++)D[j*3+c]=B[au[3]++]/140
   else{for(let j=0;j<v;j++){D[j*3]=role;D[j*3+1]=B[au[3]++]/140}if(drap&2)for(let j=0;j<v;j++)D[j*3+2]=B[au[3]++]/200}
   let haut=0;for(let j=0;j<I.length;j++){const a=haut-nombre(4);I[j]=a;if(a===haut)haut++}
   if(drap&1)for(let j=0;j<v*3;j+=3){const x=N[j];if(!x||abs(P[j])>1e-4||role!==4&&role!==5&&abs(x)>.1)continue;const s=1/hypot(N[j+1],N[j+2]);if(s<4){N[j]=0;N[j+1]*=s;N[j+2]*=s}}
   if(os===20&&!h.juste)retoucher(cle,role,P,I,lod)
   if(cle.startsWith('suit')&&(joints[os]==='body'||joints[os]==='plastron'))degorger(P,role)
   if(os===20&&!lod&&cle.startsWith('heaume-')&&!/lion|crane/.test(cle)){limerBord(P,I);polirDents(P,N,D)}
   L.push({P,N,D,I,os,double:!!(drap&1)})
  }
  formes.set(cle+'~'.repeat(lod),L);yield cle
 }
}
async function lireFigurines(B,souffle){let quart=0;const formes=new Map();for(const _ of morceler(B,formes))if(performance.now()>quart){await souffle();quart=performance.now()+7}return formes}
async function deplier(buf){
 const Z=new Uint8Array(buf),taille=new DataView(buf).getUint32(0,true)
 try{const b=new Uint8Array(await new Response(new Blob([Z.subarray(4)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());if(b.length===taille)return b}catch{}
 return degonfler(Z.subarray(4),taille)
}
function assembler(L,reste){
 const faits=new Set();let v=0,f=0;for(const q of L){const k=q.double?2:1;v+=q.P.length/3*k;f+=q.I.length*k;faits.add(q.os);if(q.double&&jumelle(q.os)!==q.os)faits.add(jumelle(q.os))}
 let R9=null;if(reste){const J=reste.attributes.skinIndex,X=reste.index,map=new Map(),idx=[];for(let i=0;i<X.count;i+=3)if(!faits.has(J.getX(X.getX(i))))for(let k=0;k<3;k++){const a=X.getX(i+k);if(!map.has(a))map.set(a,map.size);idx.push(map.get(a))}if(idx.length){R9={map,idx};v+=map.size;f+=idx.length}}
 const P=new Float32Array(v*3),N=new Float32Array(v*3),D=new Float32Array(v*3),J=new Uint16Array(v*4),W=new Float32Array(v*4),I=v>65535?new Uint32Array(f):new Uint16Array(f);let a=0,e=0
 for(const q of L)for(let m=0;m<(q.double?2:1);m++){
  const n=q.P.length/3,os=m?jumelle(q.os):q.os;P.set(q.P,a*3);N.set(q.N,a*3);D.set(q.D,a*3);if(m)for(let i=0;i<n;i++){P[(a+i)*3]*=-1;N[(a+i)*3]*=-1}
  for(let i=0;i<n;i++){J[(a+i)*4]=os;W[(a+i)*4]=1}
  for(let i=0;i<q.I.length;i+=3){I[e++]=a+q.I[i];I[e++]=a+q.I[i+(m?2:1)];I[e++]=a+q.I[i+(m?1:2)]}
  a+=n
 }
 if(R9){const A=reste.attributes;for(const [de,vers] of R9.map){const i=a+vers;for(let c=0;c<3;c++){P[i*3+c]=A.position.array[de*3+c];N[i*3+c]=A.normal.array[de*3+c];D[i*3+c]=A.dye.array[de*3+c]}J[i*4]=A.skinIndex.array[de*4];W[i*4]=1}for(const i of R9.idx)I[e++]=a+i}
 const g=new T.BufferGeometry(),set=(k,x,s)=>g.setAttribute(k,new T.BufferAttribute(x,s));set('position',P,3);set('normal',N,3);set('dye',D,3);set('skinIndex',J,4);set('skinWeight',W,4);g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingSphere();return g
}
const jumelle=os=>{const n=joints[os];return n.endsWith('R')&&joints.includes(n.slice(0,-1)+'L')?joints.indexOf(n.slice(0,-1)+'L'):os}
const cintre=(x,y)=>-.05-.105*(1-(x/.45)**2)-.02*(1-(y/.6)**2)
const faceEcu12=(kind,d=.046)=>{const L=[];for(let i=0;i<96;i++){const a=i*tau/96,x=sin(a),y=cos(a),r=(kind==='ecu'?y>0?min(.45/max(.001,abs(x)),(.46+.01925*min(6.6,Math.tan(clamp(a>PI?a-tau:a,-1.2,1.2))**2))/max(.001,y)):1/hypot(x/.45,y/.66):min(.42/max(.001,abs(x)),.52/max(.001,abs(y)),.58)-.13*Math.exp(-(angleDiff(a,.62)**2)/.02))-d;L.push([r*x,r*y])}return L}
function brodees12(kind,art,finesse=132){
 const u=.365,y0=kind==='ecu'?-.015:.01,D=art.dessin,champ=faceEcu12(kind).flatMap(([x,y])=>[-x/u,(y0-y)/u]),plafond=finesse>110?3700:finesse>70?1800:900,tailler=plafond=>brodeur12.relief(D,{pose:(x,y,h)=>{const X=-x*u,Y=y0-y*u;return [X,Y,cintre(X,Y)-h*u]},finesse:Math.round(finesse*(D.figs.length>4?.84:1)),champ,pas:finesse>110?.42:.56,serre:.31,ample:1.8,biseau:.030,hauts:[.014,.026,.028,.050],plafond})
 let q;for(let i=0,p=plafond;i<4;i++){q=tailler(p);const trop=q.I.length/3/(plafond+300);if(trop<=1)break;p*=.86/trop}const n=q.P.length/3,K=new Float32Array(n*3)
 for(let i=0;i<n;i++){const c=q.U[i*4];K[i*3]=c<0?hue.ink:hue.fil0+c;K[i*3+1]=c<0?1:q.U[i*4+1];K[i*3+2]=c<0?0:q.U[i*4+2]*.5}
 return {P:new Float32Array(q.P),N:new Float32Array(q.N),D:K,I:new Uint32Array(q.I),os:joints.indexOf('ecu'),double:false}
}
function armoiries(kind,art,lod=0){
 if(art.dessin)return brodees12(kind,art,[132,84,60][lod]||60)
 const P=[],N=[],D=[],I=[],c=.0625,e=.0125,h=.017,y0=kind==='ecu'?.272:.292,plein=(x,y)=>art[y]?.[x]==='#',pt=(x,y,k,nx,ny,ton)=>{const L=hypot(nx,ny,1),dx=-.4667*x/.45,q=hypot(dx,1);P.push(x,y,cintre(x,y)-k);N.push((nx-dx*.9/q)/L,ny/L,-1/L);D.push(hue.gold,ton,0);return P.length/3-1}
 const tri=(a,b,d)=>{const X=P[b*3]-P[a*3],Y=P[b*3+1]-P[a*3+1],U=P[d*3]-P[a*3],W=P[d*3+1]-P[a*3+1];X*W-Y*U<0?I.push(a,b,d):I.push(a,d,b)}
 art.forEach((row,j)=>[...row].forEach((q,i)=>{
  if(q!=='#')return;const cx=(i-4.5)*c,cy=y0-j*c,k=c/2,plat=[]
  for(const [sx,sy] of [[-1,1],[1,1],[1,-1],[-1,-1]]){
   const libreX=!plein(i+sx,j),libreY=!plein(i,j-sy),x=cx+sx*k,y=cy+sy*k,tour=sx*sy<0
   if(libreX||libreY)plat.push([x-(libreX?sx*e:0),y-(libreY?sy*e:0)])
   else if(plein(i+sx,j-sy))plat.push([x,y])
   else{const p=[[x-sx*e,y],[x,y-sy*e]];if(tour)p.reverse();plat.push(...p);const a=pt(...p[0],h,sx,sy,1.1),b=pt(...p[1],h,sx,sy,1.1),d=pt(x,y,-.004,sx,sy,.8);tri(a,b,d)}
  }
  const o=plat.map(p=>pt(...p,h,0,0,1));for(let m=1;m<o.length-1;m++)tri(o[0],o[m],o[m+1])
  for(const [ux,uy] of [[1,0],[-1,0],[0,1],[0,-1]])if(!plein(i+ux,j-uy)){
   const vx=uy,vy=ux,bout=s=>{const libre=!plein(i+vx*s,j-vy*s);return [cx+ux*(k-e)+vx*s*(k-(libre?e:0)),cy+uy*(k-e)+vy*s*(k-(libre?e:0)),cx+ux*k+vx*s*k,cy+uy*k+vy*s*k]},A=bout(-1),B=bout(1),t=uy>0?1.25:uy<0?.72:.96,a=pt(A[0],A[1],h,ux*.9,uy*.9,t),b=pt(B[0],B[1],h,ux*.9,uy*.9,t),d=pt(A[2],A[3],-.004,ux*.9,uy*.9,t*.8),f=pt(B[2],B[3],-.004,ux*.9,uy*.9,t*.8);tri(a,b,d);tri(b,f,d)
  }
 }))
 return {P:new Float32Array(P),N:new Float32Array(N),D:new Float32Array(D),I:new Uint32Array(I),os:joints.indexOf('ecu'),double:false}
}
const ronds13=new WeakMap()
function arrondirEcu13(q){
 if(ronds13.has(q))return ronds13.get(q);let r=q
 if(q.D[0]===hue.brass){
  const {P,N,D,I}=q,n=P.length/3,p=[...P],m=[...N],d=[...D],f=[],cle=i=>Math.round(P[i*3]*2e4)+','+Math.round(P[i*3+1]*2e4)+','+Math.round(P[i*3+2]*2e4),S=new Map(),K=Array.from({length:n},(_,i)=>cle(i))
  for(let i=0;i<n;i++){const s=S.get(K[i])||[0,0,0];for(let c=0;c<3;c++)s[c]+=N[i*3+c];S.set(K[i],s)}for(const s of S.values()){const l=hypot(...s)||1;for(let c=0;c<3;c++)s[c]/=l}
  const ec=(a,b)=>hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]),long=(a,b)=>max(P[a*3+1],P[b*3+1])<.02&&ec(a,b)>.05,nom=(a,b)=>a<b?a+'_'+b:b+'_'+a,faits=new Map()
  const milieu=(a,b)=>{const k=nom(a,b);if(faits.has(k))return faits.get(k);const A=S.get(K[a]),B=S.get(K[b]);let u=0,v=0,l=0;for(let c=0;c<3;c++){const e=P[b*3+c]-P[a*3+c];u+=e*A[c];v-=e*B[c];l+=(N[a*3+c]+N[b*3+c])**2}const i=p.length/3;l=sqrt(l)||1;for(let c=0;c<3;c++){p.push((P[a*3+c]+P[b*3+c])/2-(u*A[c]+v*B[c])/8);m.push((N[a*3+c]+N[b*3+c])/l);d.push((D[a*3+c]+D[b*3+c])/2)}faits.set(k,i);return i}
  const pris=new Set()
  for(let t=0;t+5<I.length;t+=6){const A=[I[t],I[t+1],I[t+2]],B=[I[t+3],I[t+4],I[t+5]],k=A.findIndex(i=>!B.includes(i)),y=B.find(i=>!A.includes(i));if(k<0||y===undefined||B.filter(i=>A.includes(i)).length!==2)continue
   const x=A[k],a=A[(k+1)%3],b=A[(k+2)%3]
   if(ec(x,a)+ec(y,b)>ec(a,y)+ec(b,x)){if(!long(x,a)||!long(y,b))continue;const g=milieu(x,a),h=milieu(y,b);f.push(x,g,b,g,h,b,g,a,h,a,y,h)}else{if(!long(a,y)||!long(b,x))continue;const g=milieu(a,y),h=milieu(b,x);f.push(x,a,h,a,g,h,g,y,h,y,b,h)}
   pris.add(t).add(t+3)}
  for(let t=0;t<I.length;t+=3)if(!pris.has(t)){const k=[0,1,2].find(j=>faits.has(nom(I[t+j],I[t+(j+1)%3])));if(k===undefined){f.push(I[t],I[t+1],I[t+2]);continue}const a=I[t+k],b=I[t+(k+1)%3],e=I[t+(k+2)%3],g=milieu(a,b);f.push(a,g,e,g,b,e)}
  if(pris.size)r={...q,P:new Float32Array(p),N:new Float32Array(m),D:new Float32Array(d),I:new Uint32Array(f)}
 }
 ronds13.set(q,r);return r
}
function figurine(base,lod=0){
 const cle=base+'~'.repeat(lod);if(figurines.formes.has(cle))return figurines.formes.get(cle)
 const m=/^ecu-(ecu|targe)-(.+)$/.exec(base),L0=figurines.morceaux?.get(m?'ecu-'+m[1]+'~'.repeat(lod):cle),L=L0&&!lod&&m?.[1]==='ecu'?L0.map(arrondirEcu13):L0,coupe=base.startsWith('suit-')&&base.slice(5);if(!L)return lod&&figurines.morceaux?.has(base)?figurine(base,lod-1):null
 const g=assembler(m?[...L,armoiries(m[1],(blasons[m[2]]||blasons.croix).art,lod)]:coupe?[...L,...emprunter(coupe,lod)]:L,base==='suit'?figurines.reste?.[lod]:coupe&&figurine('suit',lod));figurines.formes.set(cle,g);return g
}
function poserFigurines(morceaux){
 figurines.morceaux=morceaux;if(typeof peau9==='object')lireRelief(morceaux.entete.cartes);if(morceaux.has('suit'))figurines.reste=[0,1,2].map(l=>stock('suit',forgeSuit,l))
 remplacer(()=>true);figurines.pret=true;revoirPhotos()
}
function enAttendant(base,lod=0){
 const m=/^(heaume|ecu)-(.+)$/.exec(base),g=m&&cousine[m[1]][m[2]]&&figurine(m[1]+'-'+cousine[m[1]][m[2]],lod);if(!g)return null
 const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);q.boundingSphere=g.boundingSphere;return q
}
function remplacer(si){
 const neuf=new Map();for(const [cle,vieux] of forged){const base=cle.replace(/~+$/,'');if(!si(base))continue;const g=figurine(base,cle.length-base.length)||enAttendant(base,cle.length-base.length);if(g&&g!==vieux){neuf.set(vieux,g);forged.set(cle,g)}}
 for(const p of tousLesChevaliers())for(const s in p.worn||{}){const w=p.worn[s],g=forged.get(w.key+(p.light?'~'.repeat(+p.light):''));if(g&&w.m.geometry!==g)w.m.geometry=g}
 world.traverse(o=>{if(o.isMesh&&neuf.has(o.geometry))o.geometry=neuf.get(o.geometry)})
}
function emprunter(coupe,lod){
 const L=[];for(const [nom,ou,role,ton,dy] of figurines.recettes.get(coupe)?.emprunts||[]){
  const q=figurines.morceaux.get('corps-'+nom+(lod?'~':''))?.[0];if(!q)continue
  const deux=ou.endsWith('RL'),os=joints.indexOf(deux?ou.slice(0,-1):ou),gauche=ou.endsWith('L')&&!deux,long=['bras','avant','cuisse','mollet'].includes(nom),P=q.P.slice(),N=q.N.slice(),D=new Float32Array(P.length),I=q.I.slice()
  for(let i=0;i<P.length;i+=3){if(long){P[i]*=-1;P[i+1]*=-.34;let x=-N[i],y=-N[i+1]/.34,z=N[i+2];const s=1/hypot(x,y,z);N[i]=x*s;N[i+1]=y*s;N[i+2]=z*s}P[i+1]+=dy;if(gauche){P[i]*=-1;N[i]*=-1}D[i]=hue[role];D[i+1]=(q.D[i]+q.D[i+1]+q.D[i+2])/3*ton}
  if(gauche)for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}
  L.push({P,N,D,I,os,double:deux})
 }
 return L
}
const torsesNus={gladiateur:true},panoplieDe=k=>{const n=/^(?:suit|heaume|ecu)-(.+)$/.exec(k)?.[1];return cousine.heaume[n]?n:undefined}
async function lireTexte(nom){const r=await fetch(nom+'.txt?v=85');if(!r.ok)throw r.status;const brut=atob((await r.text()).trim()),o=new Uint8Array(brut.length);for(let i=0;i<brut.length;i++)o[i]=brut.charCodeAt(i);return lireFigurines(await deplier(o.buffer),()=>new Promise(f=>setTimeout(f,0)))}
function demander(nom){
 if(R.software||!figurines.pret||figurines.attendues.has(nom))return
 figurines.attendues.set(nom,lireTexte('panoplie-'+nom).then(m=>{
  for(const [k,L] of m)figurines.morceaux.set(k,L);figurines.recettes.set(nom,m.entete)
  remplacer(k=>panoplieDe(k)===nom);for(const p of tousLesChevaliers())couper(p);revoirPhotos()
 }).catch(()=>{setTimeout(()=>figurines.attendues.delete(nom),20000)}))
}
function couper(p){
 if(R.software||!p.suit?.isSkinnedMesh||!figurines.pret)return
 for(const s of ['heaume','ecu']){const n=p.look&&panoplieDe(s+'-'+p.look[s]);if(n)demander(n)}
 const c=wares.armure.items[p.look?.armure]?.coupe||'',prete=figurines.recettes.has(c);if(c&&!prete)demander(c)
 const g=prete&&figurine('suit-'+c,+p.light||0)||stock('suit',forgeSuit,p.light);if(p.suit.geometry!==g)p.suit.geometry=g
 p.coupe=prete?c:'';dyeSuit(p,{peau:[p.skinMat.color.getHex(),.05],camp:p.team===red?red:blue});torseVu(p);coiffer(p)
}
const mariages={viking:'cornes',general:'panache',tonnelier:'panache'}
const frontPris9=new Set(['samourai','oni','general','dragon','lion','crane','lune'])
const cimierMarie=(k,h,n)=>h==='general'?stock('cimier-gerbe',()=>forgeCrest('gerbe'),n):figurines.recettes.has(h)&&figurine('cimier-'+k+'-'+h,n)
function coiffer(p){
 const w=p.worn?.cimier,k=w?.key.slice(7);if(k==='flamme'){if(typeof brasier==='object')brasier.poser(p);return}if(k==='eventail'){const c=frontPris9.has(p.look?.heaume)?'-court':'',g=stock(w.key+c,()=>forgeCrest(k+c),p.light);if(w.m.geometry!==g)w.m.geometry=g;return}if(!Object.values(mariages).includes(k))return
 const h=p.look?.heaume,g=mariages[h]===k&&cimierMarie(k,h,+p.light||0)||stock(w.key,()=>forgeCrest(k),p.light);if(w.m.geometry!==g)w.m.geometry=g
}
function torseVu(p){if(p.outfit!=='armure')return;const nu=!!torsesNus[p.coupe]&&p.chair,cede=p.corps&&p.corps.fer?.torse<=0;p.shorts.visible=nu||!!cede;p.shorts.children.forEach((m,i)=>m.visible=!i)}
const tousLesChevaliers=()=>new Set([...fighters,...(typeof crew==='object'?crew:[]),...(typeof mannequin==='object'&&mannequin?[mannequin]:[]),...figurines.nes])
{const trace=drawAccents;let image=0;drawAccents=(p,d)=>{p.accents.image=image;trace(p,d)}
 listeners.push(name=>{if(name!=='draw')return;image++;if(paused&&!roam?.active)return;for(const p of tousLesChevaliers()){const x=p.accents;if(x&&(x.stars.visible||x.swipe.visible)&&(image-(x.image||0)>6||!p.root.visible||p.root.position.y<-20))x.stars.visible=x.swipe.visible=false}})}
function revoirPhotos(){if(typeof photos!=='object')return;for(const [cle,c] of photos){let [k,id]=cle.split(':');if(k==='tenue')id=cle.slice(6);if(['armure','heaume','ecu','cimier','champion','chevalier','tenue'].includes(k)&&!wishes.some(w=>w[2]===c))wishes.push([k,id,c])}}
{
 const fin=()=>fineness>.7?0:fineness>.4?1:2,ou=(cle,vieux)=>{const n=panoplieDe(cle);if(n)demander(n);const g=figurine(cle,fin())||n&&enAttendant(cle,fin());return g?{suitGeometry:()=>g}:vieux()},suit0=forgeSuit,tete0=forgeHead,ecu0=forgeShield,cimier0=forgeCrest
 forgeSuit=()=>figurines.reste?ou('suit',suit0):suit0();forgeHead=k=>ou('heaume-'+k,()=>tete0(k));forgeCrest=k=>ou('cimier-'+k,()=>cimier0(k))
 forgeShield=(k,art)=>ou('ecu-'+k+(art?'-'+(art.clef||Object.keys(blasons).find(n=>blasons[n].art===art)||'croix'):''),()=>ecu0(k,art))
}
const poX=V(),poY=V(),poZ=V(),poD=V(),poQ=new T.Quaternion(),poM=new T.Matrix4(),plisse=.66
function tenir(p,d){
 for(const m of p.hands){
  if(m.perdu)continue
  const f=m.f,lame=p.sword.visible&&p.sword.parent===m.hand,etat=lame?1:p.shield.visible&&p.shield.parent===m.hand?2:0
  poY.subVectors(m.elbow.position,m.hand.position).normalize()
  if(etat){
   poD.set(0,etat-1,etat-2).applyQuaternion((lame?p.sword:p.shield).quaternion);const s=clamp(poD.dot(poY),-plisse,plisse),c=sqrt(1-s*s)
   poZ.copy(poD).addScaledVector(poY,-poD.dot(poY));if(poZ.lengthSq()<1e-4)poZ.set(-f,0,0);poZ.normalize()
   poX.copy(poZ).multiplyScalar(-f*c).addScaledVector(poY,-f*s);poY.multiplyScalar(c).addScaledVector(poZ,-s)
  }else{
   const salut=p.salute>0&&f>0;poZ.set(salut?0:-f,0,salut?-1:.25);poZ.addScaledVector(poY,-poZ.dot(poY));if(poZ.lengthSq()<1e-3)poZ.set(0,0,1);poZ.normalize();poX.crossVectors(poY,poZ)
  }
  poZ.crossVectors(poX,poY);poQ.setFromRotationMatrix(poM.makeBasis(poX,poY,poZ))
  const g=m.garde9??={etat,k:1,de:poQ.clone(),q:poQ.clone()};if(g.etat!==etat){g.etat=etat;g.k=0;g.de.copy(g.q)}
  if(g.k<1){g.k=min(1,g.k+d*7);poQ.copy(g.de.clone().slerp(poQ,ease(g.k)))}g.q.copy(poQ)
  m.b.fist.quaternion.copy(poQ)
 }
}
if(!R.software){const bouger=animate;animate=function(p,d){bouger(p,d);if(figurines.pret){if(typeof ajuster==='function')ajuster(p,d);tenir(p,d);if(p.chair)tournerCorps(p)}}}
const peaux=new Map(),membresNus=[['epaule','bras','avant','coude','poing'],['cuisse','mollet','genou','pied']]
const peauDe=c=>{if(!peaux.has(c)){const m=new T.MeshPhongMaterial({color:c,vertexColors:true,specular:0});m.userData.peau=true;m.customProgramCacheKey=()=>'peau';m.onBeforeCompile=s=>teint.eclairer(s);peaux.set(c,m)}return peaux.get(c)}
function chair(nom,lod,gauche){
 const cle='corps-'+nom+(lod?'~':'')+(gauche?'-':'');if(figurines.formes.has(cle))return figurines.formes.get(cle)
 const q=figurines.morceaux?.get('corps-'+nom+(lod?'~':''))?.[0];if(!q)return null
 const P=q.P.slice(),N=q.N.slice(),I=q.P.length/3>65535?q.I.slice():new Uint16Array(q.I);if(gauche){for(let i=0;i<P.length;i+=3){P[i]*=-1;N[i]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(q.D,3));g.setIndex(new T.BufferAttribute(I,1));g.computeBoundingSphere();figurines.formes.set(cle,g);return g
}
function incarner(p){
 if(R.software||!p.hands||!figurines.morceaux?.has('corps-torse'))return
 const lod=+p.light||0;if(!p.chair){
  p.chair=true;[p.hands,p.legs].forEach((L,k)=>L.forEach(o=>o.skin.forEach((m,i)=>{m.geometry=chair(membresNus[k][i],lod,o.f<0);const os=k?i<2:i===1||i===2;if(!os){m.scale.setScalar(1);m.position.set(0,0,0)}else m.scale.set(1,m.scale.y,1)})))
  const t=p.shorts.children;t[0].geometry=chair('torse',lod);t[0].scale.setScalar(1);t[0].position.set(0,0,0)
  const g=p.bare.geometry=p.bare.geometry.clone();g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(.96),3))
  const b=figurine('braies',lod);if(b){t[1].geometry=b;t[1].material=p.hard;t[1].position.set(0,0,0);t[1].scale.setScalar(1);for(const m of t.slice(2))m.geometry=rien9}
 }
 const avant=p.skinMat,m=avant.userData.peau?avant:peauDe(avant.color.getHex());p.skinMat=m;for(const q of [...[...p.hands,...p.legs].flatMap(o=>o.skin),p.bare,p.shorts.children[0]])if(q.material===avant)q.material=m
}
function lireRelief(c){
 if(!c)return;const q=c.torse,[x0,x1,nx]=q.x,[y0,y1,ny]=q.y,lire=(x,y)=>{const u=clamp((x-x0)/(x1-x0))*(nx-1),v=clamp((y-y0)/(y1-y0))*(ny-1),i=min(nx-2,floor(u)),j=min(ny-2,floor(v)),z=(a,b)=>q.z[b*nx+a]/1000;return mix(mix(z(i,j),z(i+1,j),u-i),mix(z(i,j+1),z(i+1,j+1),u-i),v-j)}
 peau9.torse=(x,y)=>{const e=.02;return [x,y,-lire(x,y),-(lire(x+e,y)-lire(x-e,y))/(2*e),-(lire(x,y+e)-lire(x,y-e))/(2*e),-1]}
 for(const k of ['avant','mollet']){const {n,m,r}=c[k],R0=(a,y)=>{const u=((a/tau*n)%n+n)%n,v=clamp(y+.5)*(m-1),i=floor(u),j=min(m-2,floor(v)),z=(p,o)=>r[o*n+p%n]/1000;return mix(mix(z(i,j),z(i+1,j),u-i),mix(z(i,j+1),z(i+1,j+1),u-i),v-j)}
  peau9[k]=f=>(x,Y)=>{const q=R0(x*f,Y);return [q*sin(x),Y,-q*cos(x),sin(x),0,-cos(x)]}}
}
const rien9=new T.BufferGeometry();rien9.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));rien9.setAttribute('normal',new T.BufferAttribute(new Float32Array(9),3))
const osA=V(),osB=V(),osC=V()
function tourner(m,pli){
 osB.set(0,1,0).applyQuaternion(m.quaternion);osC.copy(pli).addScaledVector(osB,-pli.dot(osB));if(osC.lengthSq()<1e-5)osC.set(0,0,-1).addScaledVector(osB,osB.z);osC.normalize().negate();osA.crossVectors(osB,osC);m.quaternion.setFromRotationMatrix(poM.makeBasis(osA,osB,osC))
}
const pliA=V()
function plier(m,haut,bas,pli){
 osB.subVectors(haut.position,bas.position).normalize();osC.copy(pli).addScaledVector(osB,-pli.dot(osB));if(osC.lengthSq()<1e-5)osC.set(0,0,-1);osC.normalize().negate();osA.crossVectors(osB,osC).normalize();m.quaternion.setFromRotationMatrix(poM.makeBasis(osA,osB,osC))
}
function tournerCorps(p){
 const nu=p.outfit!=='armure'
 for(const o of p.hands)if(nu||o.nu){
  const [,haut,bas,coude,main]=o.skin;pliA.addVectors(o.shoulder.position,o.hand.position).multiplyScalar(-.5).add(o.elbow.position);if(o.perdu||pliA.lengthSq()<1e-4)pliA.set(o.f*.4,-.6,.7)
  tourner(haut,pliA);if(!o.perdu){tourner(bas,pliA);plier(coude,haut,bas,pliA);if(o.garde9)main.quaternion.copy(o.garde9.q)}
 }
 for(const o of p.legs)if(nu||o.nu){pliA.set(0,0,-1);tourner(o.thigh,pliA);if(!o.perdu){tourner(o.shin,pliA);plier(o.knee,o.thigh,o.shin,pliA)}}
}
if(!R.software&&typeof limbMesh==='function'){
 const membre0=limbMesh,envols=new Map()
 limbMesh=function(p,z){
  if(!p.chair)return membre0(p,z)
  const bras=z.startsWith('bras'),g=z.endsWith('G'),c=p.skinMat.color.getHex(),cle=(bras?'b':'j')+(g?'-':'')+c;let q=envols.get(cle)
  if(!q){
   const o=new T.Group(),m=(nom,y,s=1,rx=0)=>{const k=new T.Mesh(chair(nom,1,g),material(c));k.position.y=y;k.scale.y=s;k.rotation.z=rx;o.add(k)};if(bras){m('avant',-.03,.34,PI);m('coude',.14);m('poing',-.24)}else{m('mollet',0,.34,PI);m('genou',.17);m('pied',-.19)}
   cyl(o,0,bras?.245:.262,0,.1,.06,redCut,18);cyl(o,0,bras?.255:.273,0,.07,.06,softCut,16);batch(o);q=o.children[0];envols.set(cle,q)
  }
  const m=new T.Mesh(q.geometry,q.material);m.castShadow=true;return m
 }
}
if(!R.software){
 const visage0=donnerVisage;donnerVisage=function(p,v){visage0(p,v);if(p.chair)incarner(p);if(p.suit)dyeSuit(p,{peau:[p.skinMat.color.getHex(),.05]})}
 const naitre=fighter;fighter=function(...r){const p=naitre(...r);figurines.nes.push(p);if(figurines.pret)incarner(p);return p}
 const habiller=dress;dress=function(p,look){habiller(p,look);couper(p)}
 const quitter=undress;undress=function(p){quitter(p);couper(p)}
 const porter=wear;wear=function(p,kind,armed){const r=porter(p,kind,armed);if(p.chair)torseVu(p);return r}
 const morceau=pieceOf,ecorces=new Map();pieceOf=function(m,list){
  const g=m.geometry;if(!list||!p9Peau(g))return morceau(m,list)
  if(!ecorces.has(g)){const D=g.attributes.dye,X=g.index.array,idx=[];for(let i=0;i<X.length;i+=3)if(Math.round(D.getX(X[i]))!==hue.peau)idx.push(X[i],X[i+1],X[i+2]);const e=new T.BufferGeometry();for(const k in g.attributes)e.setAttribute(k,g.attributes[k]);e.setIndex(idx);ecorces.set(g,e)}
  return morceau({geometry:ecorces.get(g)},list)
 }
}
const p9Peau=g=>{if(g.userData.peau===undefined){const D=g.attributes.dye;g.userData.peau=false;for(let i=0;i<D.count;i++)if(Math.round(D.getX(i))===hue.peau){g.userData.peau=true;break}}return g.userData.peau}
async function chargerFigurines(){
 poserFigurines(await lireTexte('chevalier'));for(const p of tousLesChevaliers()){incarner(p);couper(p)}
}
if(!R.software&&typeof fetch==='function'&&typeof document.createElement==='function')chargerFigurines().catch(()=>{})
//@@ ajustage.js
'use strict'
const ajustage={on:true,formes:new WeakMap(),n:24,charniere:{'':[.092,.362,.88],gladiateur:[.04,.382,.88],viking:[.078,.368,.88],croise:[.098,.372,.89],noir:[.1,.366,.88],samourai:[.068,.378,.87],general:[.048,.384,.87],tonnelier:[.020,.405,.885]}}
{
 const N=ajustage.n,pasA=tau/N,D0=.045,ND=8,NF=2*N
 const rh=(C,sx,cz)=>C[1]/hypot(sx,cz/C[2])
 const traine=d=>1-.4*ease((d-.27)/.16)
 const semer=(G,k,f)=>{const P=G.attributes.position.array,D=G.attributes.dye.array,J=G.attributes.skinIndex,X=G.index.array;for(let i=0;i<X.length;i+=3)if(J.getX(X[i])===k)for(let a=0;a<=4;a++)for(let b=0;b<=4-a;b++){const c=o=>(P[X[i]*3+o]*(4-a-b)+P[X[i+1]*3+o]*a+P[X[i+2]*3+o]*b)/4;f(c(0),c(1),c(2),D[X[i]*3+2])}}
 const ranger14=L=>{
  const O=[],B=[],n=L.length/3,couper=I=>{
   const lo=[9,9,9],hi=[-9,-9,-9];for(const i of I)for(let c=0;c<3;c++){lo[c]=min(lo[c],L[i*3+c]);hi[c]=max(hi[c],L[i*3+c])}
   if(I.length>6){let c=0;for(let k=1;k<3;k++)if(hi[k]-lo[k]>hi[c]-lo[c])c=k;I.sort((x,y)=>L[x*3+c]-L[y*3+c]);const m=I.length>>1;couper(I.slice(0,m));couper(I.slice(m));return}
   const q=lo.map((v,c)=>(v+hi[c])/2);let r=0;for(const i of I)r=max(r,hypot(L[i*3]-q[0],L[i*3+1]-q[1],L[i*3+2]-q[2]));B.push(...q,r+1e-5,O.length*3,(O.length+I.length)*3);O.push(...I)}
  if(n)couper(Array.from({length:n},(_,i)=>i));const S=new Float32Array(n*3);O.forEach((i,k)=>{for(let c=0;c<3;c++)S[k*3+c]=L[i*3+c]});S.blocs14=new Float64Array(B);return S}
 const releves=new WeakMap()
 function* relever(G,coupe){
  let F=null
  const peau=(nom,na,nb,spherique)=>{
   const R=new Float32Array(na*nb),S=new Float32Array(na*nb*3),L=[]
   semer(G,joints.indexOf(nom),(x,y,z)=>{const r=spherique?hypot(x,y,z):hypot(x,z),A=Math.floor((atan2(x,-z)/tau+1)%1*na)%na,B=spherique?min(nb-1,Math.floor(Math.acos(clamp(y/max(r,1e-6),-1,1))/PI*nb)):clamp(Math.floor((y+.2)/.44*nb),0,nb-1),o=B*na+A;if(r>R[o]){R[o]=r;S[o*3]=x;S[o*3+1]=y;S[o*3+2]=z}})
   R.forEach((r,o)=>{if(r)L.push(S[o*3],S[o*3+1],S[o*3+2])});return ranger14(L)}
  const C=ajustage.charniere[coupe]||ajustage.charniere[''],Q=new Float32Array(NF*ND).fill(-9);F={C,cuisse:{},genou:{},repos:Q,long:.05};for(const c of 'LR'){F.cuisse[c]=peau('thigh'+c,14,8);yield;F.genou[c]=peau('knee'+c,14,7,true);yield}
  semer(G,0,(x,y,z,m)=>{if(m<.4||m>.5)return;const r=hypot(x,z)||1e-6,a=r-rh(C,x/r,z/r),b=y-C[0],d=hypot(a,b);if(d<.02||b>-.004)return;const o=Math.floor((atan2(x,-z)/tau+1)%1*NF)%NF*ND+min(ND-1,Math.floor(d/D0));F.long=max(F.long,d);Q[o]=max(Q[o],atan2(a,-b))})
  yield;const plein=Q.slice(),lit=(s,o)=>o<0||o>=ND?-9:plein[(s+NF)%NF*ND+o]
  for(let s=0;s<NF;s++)for(let o=0;o<ND;o++)if(plein[s*ND+o]<-8){let v=-9;for(let e=1;e<4&&v<-8;e++)v=max(lit(s-e,o),lit(s+e,o));for(let e=1;e<ND&&v<-8;e++)v=max(lit(s,o-e),lit(s,o+e));Q[s*ND+o]=v<-8?.25:v}
  ajustage.formes.set(G,F);releves.delete(G)
 }
 const etape=(G,coupe)=>{let g=releves.get(G);if(!g)releves.set(G,g=relever(G,coupe));g.next()}
 ajustage.gabarit=(G,coupe='')=>{while(!ajustage.formes.has(G))etape(G,coupe);return ajustage.formes.get(G)}
 ajustage.relever=(G,coupe='')=>{if(!G?.attributes?.dye||!G.attributes.skinIndex||ajustage.formes.has(G))return false;etape(G,coupe);return true}
 ajustage.plier=(v,w,A,C)=>{
  if(w<.7){const R0=rh(C,-.97,.243),a=v.x*-.97+v.z*.243-R0,b=v.y-C[0],c=cos(A[N]),s=sin(A[N]),e=a*c-b*s-a;v.x-=.97*e;v.z+=.243*e;v.y=C[0]+b*c+a*s;return v}
  const r=hypot(v.x,v.z)||1e-6,sx=v.x/r,cz=v.z/r,k=(atan2(sx,-cz)/pasA+N)%N,i=Math.floor(k)%N,f=k-Math.floor(k),b=v.y-C[0],R0=rh(C,sx,cz),a=r-R0,q=(A[i]+(A[(i+1)%N]-A[i])*f)*w*clamp(-b/.012)*traine(hypot(a,b)),c=cos(q),s=sin(q),R1=R0+a*c-b*s
  v.set(sx*R1,C[0]+b*c+a*s,cz*R1);return v
 }
 const inv=new T.Matrix4(),M=new T.Matrix4(),L9=new T.Matrix4(),P1=new T.Matrix4(),H=V(),K=V(),A9=V(),B9=V(),Y=V(),U=V(),X=V()
 const cible=new Float32Array(N)
 const arc14=(y,x)=>{const a=x<0?-x:x,b=y<0?-y:y,m=b>a?a/b:b/a,s=m*m;let r=m*(.999866+s*(-.3302995+s*(.180141+s*(-.085133+s*.0208351))));if(b>a)r=1.5707963267948966-r;if(x<0)r=PI-r;return y<0?-r:r}
 const bornes14=F=>{const Q=F.repos,B=new Float32Array(NF*ND),T9=new Float32Array(ND).fill(9);for(let s=0;s<NF;s++)for(let o=0;o<ND;o++){let v=9;for(let i=-1;i<2;i++)for(let j=max(0,o-1);j<=min(ND-1,o+1);j++)v=min(v,Q[(s+i+NF)%NF*ND+j]);B[s*ND+o]=v;T9[o]=min(T9[o],v)}F.pres14=B;F.tour14=T9;return F}
 let pp=null,ll=null,Sc=null,Sg=null,C14=null,hx=0,hy=0,hz=0,ax=0,ay=0,az=0,haut=2,touche=false
 function poser(bas,ouvre,pourVoir=false){
  const l=ll;H.set(hx,hy,hz).add(U.set(0,-bas,0).applyMatrix4(L9));A9.set(ax,ay,az);Y.copy(A9).sub(H);const q=Y.lengthSq();B9.copy(X).addScaledVector(Y,-X.dot(Y)/q).normalize();if(ouvre)B9.applyAxisAngle(U.copy(Y).normalize(),l.f<0?-ouvre:ouvre);K.copy(H).lerp(A9,.5).addScaledVector(B9,sqrt(max(.002,.34**2-q/4)))
  U.copy(K).sub(H);const n=U.length();U.transformDirection(M);if(Math.acos(clamp(-U.y,-1,1))>haut){
   const h=hypot(U.x,U.z);if(h<.05){U.x=0;U.z=-1}else{U.x/=h;U.z/=h}const v=sin(haut);U.set(U.x*v,-cos(haut),U.z*v).applyMatrix4(L9).multiplyScalar(n);K.copy(H).add(U);Y.copy(A9).sub(K);const e=Y.length();if(e<.34)A9.copy(K).addScaledVector(Y,.34/max(e,.05))}
  if(pourVoir){frame3(l.b.thigh,H,K,B9);frame3(l.b.knee,H,A9,B9,.5,true);l.b.knee.position.copy(K);return}
  jamber13(pp,l,H,K,A9,B9);l.knee.position.copy(K);l.foot.position.copy(A9)
 }
 function saillie(S,o,e){
  o.updateMatrix();const m=P1.multiplyMatrices(M,o.matrix).elements,C=C14,bas=C[0],marge=ajustage.marge,devant=ajustage.devant,w=1/m[15],m0=m[0],m1=m[1],m2=m[2],m4=m[4],m5=m[5],m6=m[6],m8=m[8],m9=m[9],m10=m[10],m12=m[12],m13=m[13],m14=m[14]
  const B=S.blocs14,haute=sqrt(m1*m1+m5*m5+m9*m9)*w
  for(let j=0;j<B.length;j+=6){
   const v0=(m1*B[j]+m5*B[j+1]+m9*B[j+2]+m13)*w-bas+marge,r0=B[j+3]*haute+1e-6;if(v0+r0<e||v0-r0>.45)continue
   for(let k=B[j+4],n=B[j+5];k<n;k+=3){
    const x=S[k],y=S[k+1],z=S[k+2];let v=(m1*x+m5*y+m9*z+m13)*w-bas+marge;if(v<e||v>.45)continue
    const ux=(m0*x+m4*y+m8*z+m12)*w,uz=(m2*x+m6*y+m10*z+m14)*w,r=hypot(ux,uz)||1e-6,g=r-rh(C,ux/r,uz/r);v=min(v,(devant-g)*3,(g+.045)*3);if(v>e)e=v}
  }
  return e
 }
 const depasse=()=>saillie(Sg,ll.b.knee,saillie(Sc,ll.b.thigh,0)),essai=(b,o)=>{poser(b,o,vif14.on);touche=true;return depasse()},sol14=(b,o)=>{const e=essai(b,o);return max(e,.14-K.y)}
 function ecarter(p,l,F,d){
  if(l.perdu)return 0
  const nu=p.outfit!=='armure'||l.nu,m=nu?l.thigh:l.b.thigh,demi=nu?-m.scale.y/2:m.scale.y*.17,c=l.f<0?'L':'R',C=F.C,t=l.ajuste9??={bas:0,ouvre:0}
  Y.set(0,1,0).applyQuaternion(m.quaternion);H.copy(m.position).addScaledVector(Y,demi);K.copy(l.knee.position);A9.copy(l.foot.position)
  if(nu)B9.copy(K).sub(U.copy(H).add(A9).multiplyScalar(.5)).normalize();else B9.set(0,0,-1).applyQuaternion(m.quaternion)
  pp=p;ll=l;Sc=F.cuisse[c];Sg=F.genou[c];C14=C;touche=false;hx=H.x;hy=H.y;hz=H.z;ax=A9.x;ay=A9.y;az=A9.z;const fond=max(0,U.copy(H).applyMatrix4(M).y-C[0]+ajustage.creux);haut=mix(2,ajustage.haut,clamp((ay-.17)/.09));X.copy(B9)
  U.copy(K).applyMatrix4(M);const vif=d?min(12,(t.k??=U.clone()).distanceTo(U)/d):0;(t.k??=V()).copy(U);t.vif=vif
  let bas=0,ouvre=0;U.copy(K).sub(H).transformDirection(M);let e=Math.acos(clamp(-U.y,-1,1))>haut?essai(0,0):(nu&&poser(0,0),depasse())
  for(let i=0;i<6&&e>.004&&bas<fond;i++){bas=min(fond,bas+e*1.1);e=essai(bas,0)}
  if(e>.004){const sens=abs(t.ouvre)>.05?(t.ouvre<0?-1:1):sol14(bas,.35)<=sol14(bas,-.35)?1:-1;ouvre=sens*ajustage.ouvre*ease(e/.08)}
  if(d){t.bas=bas>t.bas?min(bas,t.bas+d*(2.2+.8*vif)):bas+(t.bas-bas)*Math.exp(-d*10);t.ouvre+=clamp(ouvre-t.ouvre,-d*(4+1.5*vif),d*(4+1.5*vif))}else{t.bas=bas;t.ouvre=ouvre}
  if(touche||t.bas>.001||abs(t.ouvre)>.01){poser(t.bas,t.ouvre);e=depasse()}
  return e
 }
 Object.assign(ajustage,{haut:1.55,marge:.017,devant:.10,creux:.265,ouvre:1.25,hausse:.13})
 function pousser(L,mat,F){
  const C=F.C,R=F.repos,B=F.pres14,T9=F.tour14,m=mat.elements,w=1/m[15],m0=m[0],m1=m[1],m2=m[2],m4=m[4],m5=m[5],m6=m[6],m8=m[8],m9=m[9],m10=m[10],m12=m[12],m13=m[13],m14=m[14],bas=C[0],ray=C[1],plat=1/(C[2]*C[2]),loin=F.long+.03,l1=loin+1e-6,l2=l1*l1
  const P9=L.blocs14,ample=sqrt(max(m0*m0+m1*m1+m2*m2,m4*m4+m5*m5+m6*m6,m8*m8+m9*m9+m10*m10))*w*1.001
  for(let j=0;j<P9.length;j+=6){
  if(vif14.on){
   const x=P9[j],y=P9[j+1],z=P9[j+2],e=P9[j+3]*ample*1.15,b=(m1*x+m5*y+m9*z+m13)*w-bas;if(b-e>l1||b+e<-l1)continue
   const ux=(m0*x+m4*y+m8*z+m12)*w,uz=(m2*x+m6*y+m10*z+m14)*w,x2=ux*ux,z2=uz*uz,r=sqrt(x2+z2)
   if(r>.12+e){const a=r*(1-ray/sqrt(x2+z2*plat)),d=sqrt(a*a+b*b);if(d-e>l1)continue
    if(d>e&&!(a<0&&a+e>=0&&b+e>0)){const s=e/d,q=arc14(a,-b)+s*(1+.5708*s*s);if(q<-.2002)continue
     let bas9=9;for(let o=d-e>=.36?ND-1:(d-e)/D0|0,f=d+e>=.36?ND-1:(d+e)/D0|0;o<=f;o++)if(T9[o]<bas9)bas9=T9[o]
     if(q+.034/max(d-e,.05)+1e-4<=bas9)continue}}
  }
  for(let i=P9[j+4],n9=P9[j+5];i<n9;i+=3){
   const x=L[i],y=L[i+1],z=L[i+2],b=(m1*x+m5*y+m9*z+m13)*w-bas;if(b>l1||b<-l1)continue
   const ux=(m0*x+m4*y+m8*z+m12)*w,uz=(m2*x+m6*y+m10*z+m14)*w
   if(vif14.on){
    const x2=ux*ux,z2=uz*uz,r2=x2+z2;if(r2<.0143)continue
    const a9=sqrt(r2)*(1-ray/sqrt(x2+z2*plat)),d2=a9*a9+b*b;if(d2>l2||d2<.0012249)continue
    const q9=arc14(a9,-b);if(q9<-.2001)continue
    const d9=sqrt(d2),g=d9<=.2?0:d9>=.3?1:(d9-.2)*10,e9=q9+(.02+.014*g*g*(3-2*g))/(d9<.05?.05:d9)+4e-5,o9=d9>=.36?ND-1:d9/D0|0;if(e9<=T9[o9])continue
    const k9=(arc14(ux,-uz)/pasA+N)%N,s9=k9|0,f9=k9-s9
    if(f9>2e-4&&f9<.9998){const n=s9*2+(f9<.5?0:1),h=d9<=.27?0:d9>=.43?1:(d9-.27)/.16,c=(d9-.035)/.075,p=c>=1?1:c*c*(3-2*c),v9=(e9-B[n*ND+o9])/(1-.4*h*h*(3-2*h))*p+1e-5;if(v9<=cible[s9]&&v9<=cible[(s9+1)%N])continue}
   }
   const r=hypot(ux,uz);if(r<.12)continue
   const sx=ux/r,cz=uz/r,a=r-rh(C,sx,cz),d=hypot(a,b);if(d>loin)continue
   const q=atan2(a,-b),pres=ease((d-.035)/.075);if(q<-.2||!pres)continue;const k=(atan2(sx,-cz)/pasA+N)%N,s=Math.floor(k)%N,t=(s+1)%N,o=min(ND-1,Math.floor(d/D0)),e=q+(.02+.014*ease((d-.2)/.1))/max(d,.05),tr=traine(d),v=(e-R[Math.floor((atan2(sx,-cz)/tau+1)%1*NF)%NF*ND+o])/tr*pres
   cible[s]=max(cible[s],v);cible[t]=max(cible[t],v)
  }}
 }
 ajustage.jupe=(p,d,F)=>{
  cible.fill(0);if(!F.pres14)bornes14(F);let vite=-1
  for(const l of p.legs){
   const vl=l.ajuste9?l.ajuste9.vif||0:30;if(vl>vite)vite=vl
   if(l.perdu)continue;const c=l.f<0?'L':'R'
   l.leg.updateMatrix();L9.multiplyMatrices(inv,l.leg.matrix)
   l.b.thigh.updateMatrix();pousser(F.cuisse[c],M.multiplyMatrices(L9,l.b.thigh.matrix),F);l.b.knee.updateMatrix();pousser(F.genou[c],M.multiplyMatrices(L9,l.b.knee.matrix),F)
  }
  const pente=ajustage.pente;for(let n=0;n<2;n++)for(let i=0;i<2*N;i++){const g=(i+N-1)%N,o=i%N,j=N-1-o,h=(j+1)%N;cible[o]=max(cible[o],cible[g]-pente);cible[j]=max(cible[j],cible[h]-pente)}
  const A=p.plis9??=new Float32Array(N+1),k=d?1-Math.exp(-d*ajustage.retombe):1,leve=13+3*vite;for(let i=0;i<N;i++){const c=min(cible[i],2.1);A[i]=c>A[i]?d?min(c,A[i]+d*leve):c:A[i]+(c-A[i])*k}
  A[N]=max(A[16],A[17],A[18])
  return A
 }
 Object.assign(ajustage,{pente:.24,retombe:6})
 globalThis.ajuster=(p,d,G=p.suit?.geometry,coupe=p.coupe||'')=>{
  if(!ajustage.on||p.light>1||p.outfit!=='armure'||!G?.attributes?.dye)return
  if((typeof stage==='object'&&stage||roam.active&&p!==a)&&!R.software&&ajustage.relever(G,coupe))return
  const F=ajustage.gabarit(G,coupe);p.body.updateMatrix();inv.copy(p.body.matrix).invert()
  const lie=p.emp9?.actif&&!ajustage.essai9;let reste=0;for(const l of p.legs){if(lie){l.ajuste9=null;continue}l.leg.updateMatrix();M.multiplyMatrices(inv,l.leg.matrix);L9.copy(l.leg.matrix).invert().multiply(p.body.matrix).setPosition(0,0,0);reste=max(reste,ecarter(p,l,F,d))}
  const h=lie?0:p.souleve9||0,g=p.souleve9=min(ajustage.hausse,d?reste>h?min(reste,h+d*.7):reste+(h-reste)*Math.exp(-d*8):reste);if(g>.001){p.body.position.y+=g;p.body.updateMatrix();inv.copy(p.body.matrix).invert()}
  if(p.outfit!=='armure')return
  const A=ajustage.jupe(p,d,F),u=p.cloak.userData.plis?.value;if(u){for(let i=0;i<N;i+=4){const q=u[i>>2];q.x=A[i];q.y=A[i+1];q.z=A[i+2];q.w=A[i+3]}u[6].set(F.C[0],F.C[1],F.C[2],A[N])}
 }
}
//@@ melee.js
'use strict'
const melee={actif:false,cfg:null,quota:1,delai:.6,large:1,p1:null,p2:null,tiers:false,vol:false,dedans:false,volDe:null,vrai:null,choisi:null,envie:null,enviA:0,tourne:0,vy:0,yaw0:0,prochain:0,donne:0,bal:0,secours:0,partage:-9,compte:[0,0],attaquants:0,alertes:0}
const rival0=b,OFFENSE9=new Set(['hit','kick','rush','grip','plonge'])
{
 const M=melee,reserve={[blue]:[],[red]:[]},alea=(m,n)=>m+(n-m)*Math.random(),dom=typeof document.createElement==='function'&&!!document.body
 const LIENS=new Set(['hold','held','lutte','croise']),enPrise=p=>LIENS.has(p.k)||!!p.sous||!!p.monte
 M.enPrise=enPrise
 const avec=M.avec=(p,q,f)=>{
  const P=M.p1,Q=M.p2,T9=M.tiers,B=b,S=skill,G=manner,W=wire;if(W?.equipe)wire=equipe33.fil(p,q);M.p1=p;M.p2=q;M.tiers=p!==a&&q!==a;b=p===a?(q===a?B:q):p;skill=b.force9??S;manner=b.maniere9===undefined?G:b.maniere9
  try{return f()}finally{wire=W;M.p1=P;M.p2=Q;M.tiers=T9;if(P){b=B;skill=S;manner=G}else{b=M.vrai;reglage(b)}}
 }
 const deux=other
 other=p=>{
  if(!M.actif)return deux(p);if(p===M.p1)return M.p2;if(p===M.p2)return M.p1
  if(M.vol)return M.dedans?M.volDe:(M.volDe=p,victimeDe(p))
  return p.cible||deux(p)
 }
 const presents=()=>fighters,vivant=p=>!p.hors,ennemi=(p,q)=>q!==p&&(M.cfg.solo||p.camp!==q.camp)
 M.alerter=p=>alerter(p);M.ennemis=p=>fighters.filter(q=>ennemi(p,q)&&vivant(q))
 M.debout=c=>{let n=0;for(const p of fighters)if(p.camp===c&&vivant(p))n++;return n}
 function victimeDe(p){
  let o=null,best=null,D=1e9;for(const x of barrels)if(x.state==='air'&&x.owner===p&&!x.spent){o=x;break}
  if(!o)return p.cible||deux(p);for(const q of fighters)if(ennemi(p,q)&&vivant(q)){const d=dist(o,q);if(d<D){D=d;best=q}}
  return best||p.cible||deux(p)
 }
 const cibler=M.cibler=q=>{
  if(!q)return;const vieux=M.vrai;M.vrai=a.cible=q;if(!M.p1){b=q;reglage(q)}if(q===vieux)return
  vieux?.gaze?.(0xffc048);q.lastMeter=-1;q.lastTenue='';mirePing=1;M.tourne=t;signal('cible',{p:q})
 }
 const reglage=q=>{if(!M.actif)return;skill=q.force9??skill;manner=q.maniere9===undefined?null:q.maniere9}
 const lier=(p,q)=>{p.lien9=q;q.lien9=p;p.cible=q;q.cible=p;if(p===a)cibler(q);else if(q===a)cibler(p)},delier=p=>{const q=p.lien9;p.lien9=null;if(q?.lien9===p)q.lien9=null}
 function renfort(team,i){
  const L=reserve[team];if(L[i])return L[i]
  const p=fighter(team,1);Object.assign(p,{x:0,z:0,h:0,k:'',u:0,d:.5,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,loot:null,carry:null,second:false,air:null,look:null,armed:true,act:0,hp:maxHP,tenue:1,extra:true})
  p.accents.lamp.visible=false;p.accents.stars.visible=p.accents.swipe.visible=false
  const fl=p.cape.flush;let tour9=0;p.cape.flush=tout=>{if(!tout&&p.fin9>1&&++tour9%2)return;fl(tout)}
  L[i]=p;cacher(p);return p
 }
 M.renfort=renfort
 function cacher(p){p.root.visible=p.shadow.visible=false;p.accents.stars.visible=p.accents.swipe.visible=p.accents.signal.visible=false}
 const montrer=p=>{p.root.visible=p.shadow.visible=true}
 M.affiner=(p,n)=>{
  if(R.software||!p.extra||p.fin9===n)return;p.fin9=n;p.light=n
  const forme=k=>{const c=k+'~'.repeat(n);return typeof figurine==='function'&&figurines.pret&&figurine(k,n)||forged.get(c)}
  for(const s in p.worn||{}){const g=forme(p.worn[s].key);if(g)p.worn[s].m.geometry=g}
  for(const k in p.weapons){const g=forged.get('arme'+k+'~'.repeat(n));if(g)p.weapons[k].children[0].geometry=g}
  if(typeof couper==='function')couper(p)
  for(const s in p.worn||{})p.worn[s].m.castShadow=n<2&&s!=='cimier';for(const k in p.weapons)p.weapons[k].children[0].castShadow=!n;for(const m of p.cape.children)m.castShadow=n<2
 }
 {const anime=animate;animate=(p,d)=>{if(!p.extra)return anime(p,d);const L=p.light;p.light=0;try{anime(p,d)}finally{p.light=L}}}
 if(!R.software&&typeof later==='function'){const naitre=()=>{const q=[[blue,0],[red,0],[red,1],[blue,1]].find(([c,i])=>!reserve[c][i]);if(!q)return;if((paused||ended)&&!stage&&coulisses.pret&&figurines.pret&&!roam?.active&&!(typeof aisance==='object'&&aisance.calme?.())){renfort(...q);later(naitre,420)}else later(naitre,900)};later(naitre,6000)}
 M.former=cfg=>{
  M.quitter(true);M.cfg=cfg;M.actif=true;M.quota=cfg.quota||1;M.delai=cfg.delai??.6;M.secours=cfg.secours||0;a.camp=0;let n=0
  b=M.vrai=rival0;fighters.length=0;fighters.push(a,rival0);rival0.fiche9=cfg.rivaux[0];rival0.camp=1
  cfg.rivaux.slice(1).forEach((c,i)=>{const p=renfort(red,i);p.fiche9=c;p.camp=cfg.solo?i+2:1;fighters.push(p)})
  cfg.allies?.forEach((c,i)=>{const p=renfort(blue,i);p.fiche9=c;p.camp=0;fighters.push(p)})
  for(const p of fighters){p.hors=p.absent=false;p.lien9=null;p.cible=null;montrer(p)}
  a.cible=rival0;rival0.cible=a;fight.melee=pas;if(dom)etiqueter()
 }
 M.quitter=doux=>{
  if(!M.actif)return;M.actif=false;fight.melee=null;b=M.vrai=rival0;skill=niveaux[niveau];manner=null
  for(const p of fighters){Object.assign(p,{cible:null,lien9:null,hors:false,absent:false,assaut:0,force9:undefined,maniere9:undefined,camp:undefined,coin:null});if(p.extra){drop(p);cacher(p)}}
  fighters.length=0;fighters.push(a,rival0);montrer(a);if(!roam.active)montrer(rival0);b.lastMeter=-1;b.lastTenue='';a.lastMeter=-1;if(dom)etiqueter();M.cfg=null
 }
 M.poser=(p,x,z,h)=>{Object.assign(p,{x,z,h,prevX:x,prevZ:z,floor:level(x,z)});p.root.position.set(x,p.floor,z);p.root.rotation.y=h;for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();p.fige9=null;p.road=null}
 fight.place=()=>{
  if(!M.actif)return;if(M.cfg.placer){M.cfg.placer();return}const S=fighters.filter(p=>p!==a&&p.camp===0),E=fighters.filter(p=>p.camp!==0),n=E.length,pont=layout==='pont',vers=(p,x,z)=>M.poser(p,x,z,atan2(x,z))
  if(M.cfg.solo){fighters.forEach((p,i)=>{const w=-.96+i*tau/fighters.length,r=pont?4.6:3.9;pont?vers(p,[-4.6,4.6,-1.6,1.6][i],i<2?0:i*1.1-2.7):vers(p,r*sin(w),r*cos(w))});return}
  if(pont){vers(a,-2.4,.3);S.forEach((p,i)=>vers(p,-4.5-1.2*i,i?-.9:.9));E.forEach((p,i)=>vers(p,2.3+1.7*i,[-.3,.9,-.9][i]));return}
  const ux=-.888,uz=.46,px=.46,pz=.888,D=S.length?3.1:2.6,pose=(p,s,c,r)=>vers(p,ux*s*(D+r)+px*c,uz*s*(D+r)+pz*c)
  pose(a,1,0,0);S.forEach((p,i)=>pose(p,1,(i?-1:1)*1.95,.75));E.forEach((p,i)=>pose(p,-1,n===2?(i?-1.35:1.35):n===3?[0,2.15,-2.15][i]:0,i?.55:0))
 }
 const lourd=p=>p.k==='evade'?.15:p.k==='rush'||p.k==='hit'?3:p.guarding?2.6:hypot(p.x,p.z)>radius-.02?5:p.k==='fall'?6:p===a?1.5:1
 function corps(){
  if(typeof glissades9==='function')glissades9()
  for(const p of fighters)if(!(p.hors&&p.pose9))terrain(p)
  if(typeof fatal==='object'&&fatal.S)return
  const n=fighters.length
  for(let k=0;k<4;k++){
   let bouge=false
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    const p=fighters[i],q=fighters[j];if(p.absent||q.absent||p.air||q.air||p.lien9===q&&enPrise(p)||p.sous===q||q.sous===p)continue
    const L=dist(p,q);if(L>1.7||abs(p.floor-q.floor)>1.21)continue
    const veille=ennemi(p,q)&&(p.cible===q||q.cible===p),aTerre=p.k==='fall'||q.k==='fall',mort=p.hors||q.hors,need=mort?.8:aTerre?(veille?1.39:1.15):veille?1.66:1.3,over=min(need-L,need-L>.3?ecart14():9);if(over<.0001)continue
    if(p.fil33&&q.fil33)continue
    const P=p.fil33?1e6:q.fil33?1e-6:mort?(p.hors?9:.1):lourd(p),Q=q.fil33?1e6:p.fil33?1e-6:mort?(q.hors?9:.1):lourd(q),r=P/(P+Q),h=L>.001?angle(p,q):i*1.7+j;move(p,h,-over*(1-r));move(q,h,over*r);bouge=true
    if(p.hors)bound(p,radius-.3);else terrain(p);if(q.hors)bound(q,radius-.3);else terrain(q)
   }
   if(!bouge)break
  }
 }
 function attribuer(force){
  if(!force&&t-M.partage<.35)return;M.partage=t
  for(const p of fighters){
   if(p===a||p.hors||p.fil33||enPrise(p)||p.k&&p.k!=='fall'&&p.cible&&vivant(p.cible))continue
   let best=null,C=1e9;const ami=p.camp===0&&!M.cfg.solo
   for(const q of fighters)if(ennemi(p,q)&&vivant(q)){
    let c=dist(p,q)+2.4*abs(p.floor-q.floor);for(const o of fighters)if(o!==p&&o!==q&&vivant(o)&&o.cible===q)c+=o===a?(ami?3.4:0):M.cfg.solo?2.6:3.6
    if(q===p.cible)c-=2.4;if(q===p.vexe&&t-p.vexeA<4)c-=3;if(q===a)c-=M.cfg.solo?0:1.4;if(q.k==='fall')c+=q.sol?4:1;if(enPrise(q)&&q.lien9!==p)c+=3
    if(ami&&(a.k==='fall'||enPrise(a))&&q.cible===a)c-=4.5
    if(c<C){C=c;best=q}
   }
   if(best&&best!==p.cible){p.cible=best;p.assaut=0;p.road=null;p.repli=null;if(ami)M.dire?.(p,best)}
  }
 }
 M.attribuer=attribuer
 const assaille=(p,q)=>p!==a&&!p.fil33&&p.cible===q&&vivant(p)
 function tours(){
  for(const q of fighters){
   if(!vivant(q))continue;let n=0,actifs=0,seul=null;for(const p of fighters)if(assaille(p,q)){n++;seul=p}
   if(!n)continue;const place=q===a?M.quota:2
   if(n===1){if(!(seul.assaut>t+5))seul.assaut=1e9;if(q===a)M.attaquants=1;continue}
   for(const p of fighters)if(assaille(p,q)&&p.assaut){
    if(p.assaut===1e9)p.assaut=t+1.2
    const occupe=OFFENSE9.has(p.k)&&!p.done;if(p.assaut<t+.3&&t-p.dernier9<9&&!p.k&&!p.repli&&(abs(p.floor-q.floor)>.7||dist(p,q)>3.6))p.assaut=t+.7
    if(!occupe&&(p.assaut<t||p.k==='fall'||p.k==='hurt'||p.sous||p.repli||(p.coups9||0)-p.tourN>=p.tourMax)){p.assaut=0;p.souffle9=t+alea(.7,1.5)}else actifs++
   }
   if(q===a)M.attaquants=actifs
   if(actifs>=place||t<M.prochain||q.k==='fall'||enPrise(q)||closing>0)continue
   let best=null,C=1e9;for(const p of fighters)if(assaille(p,q)&&!p.assaut&&!p.k&&!p.sol){let c=dist(p,q)+(p.souffle9>t?3:0)+(q===a&&dehors(p)?2.6:0)+(p.weapon==='hands'?3:0)-.5*min(6,t-(p.dernier9??-9));if(c<C){C=c;best=p}}
   if(best){best.assaut=t+alea(2.4,3.9);best.tourN=best.coups9||0;best.tourMax=2+Math.floor(3*Math.random());best.dernier9=t;best.wait=clamp(best.wait,.1,.32);if(q===a)M.prochain=t+.55}
  }
 }
 const portee=(p,k)=>k==='hit'?.394*weaponStats[p.weapon].duration:k==='rush'?rushStart*moveTimes.rush+.1:k==='kick'?.24:.17
 const reste=p=>p.done?9:p.k==='hit'?((p.geste?gestes[p.geste].at[0]:.394)-p.u)*p.d:p.k==='rush'?(rushStart+.08-p.u)*p.d:p.k==='kick'?(.365-p.u)*p.d:p.k==='grip'?(.5-p.u)*p.d:9
 function permis(p,k){
  const q=other(p);if(enPrise(q)&&q.lien9!==p)return false;if(q!==a)return p.assaut>0
  if(!(p.assaut>t))return false
  const c=portee(p,k);for(const o of fighters)if(o!==p&&o!==a&&o.cible===a&&OFFENSE9.has(o.k)&&abs(reste(o)-c)<.36)return false
  if(dehors(p)){if(!(t-p.alerte<2.2)){p.alerte=t;M.alertes++;p.wait=M.delai;alerter(p);return false}if(t-p.alerte<M.delai)return false}
  return true
 }
 {const agit=act;act=(p,k,...r)=>{if(!M.actif||p===a||p.fil33||!OFFENSE9.has(k))return agit(p,k,...r);if(!permis(p,k)){p.wait=max(p.wait,.07);return}const n=p.act;agit(p,k,...r);if(p.act!==n)p.coups9=(p.coups9||0)+1}}
 const ailes=[.62,.8,1.1,1.5,1.8]
 function ronde(p,q,L,h,d){
  const w=p.pas??={v:0,h:0};if(p.guarding){w.v=0;w.h=h;return true}
  p.wait=max(p.wait,.22);p.jambes=min(recul.reserve,(p.jambes||0)+d*.3);p.haleine=max(0,(p.haleine||0)-d)
  const loin=p.loin9??=alea(3.3,4.1),R0=loin+(enPrise(q)||q.k==='fall'?.5:0)+(p.weapon==='spear'?.3:0);if(L>R0+1.5||abs(p.floor-q.floor)>.7)return false
  const face=q===a?yaw+PI:p.coin??h,large=ailes[M.cfg.cran??1];if(q===a){let g=0;for(const o of fighters)if(o!==p&&vivant(o)&&o.cible===a){const e=angleDiff(angle(o,a),face);g+=e<0?-1:1}const e=angleDiff(h,face);p.cote9=abs(e)>.25?Math.sign(e):g>0?-1:1;p.vise9=face+p.cote9*large}else p.vise9=p.coin??=h
  const e=angleDiff(p.vise9,h),ts=clamp(e*1.7,-1,1),rs=clamp((R0-L)*1.3,-1,1);let X=cos(h)*ts*1.75+sin(h)*rs*1.7,Z=-sin(h)*ts*1.75+cos(h)*rs*1.7
  if(abs(e)<.16&&abs(R0-L)<.35){
   p.feint9??=t+alea(.8,2);if(t>p.feint9){const u=(t-p.feint9)/.62;if(u>1){p.feint9=t+alea(1.3,3.2);X=Z=0}else{const s=sin(tau*u)*2.5;X=-sin(h)*s;Z=-cos(h)*s}}else{X=cos(h)*.42*sin(t*.9+p.camp+p.loin9*5);Z=-sin(h)*.42*sin(t*.9+p.camp+p.loin9*5)}
  }
  for(const o of fighters)if(o!==p&&o!==q&&vivant(o)){const D=dist(p,o);if(D<2&&D>.01){const f=(2-D)*1.7;X+=(p.x-o.x)/D*f;Z+=(p.z-o.z)/D*f}}
  let v=hypot(X,Z);if(v<.05){w.v=0;w.h=h;return true}
  let k=atan2(-X,-Z);const x=p.x-sin(k)*.9,z=p.z-cos(k)*.9
  if(hypot(x,z)>radius-.7||!clearWay(p.x,p.z,x,z)){const n=issue(p,q,h);if(n===null||L>R0){w.v=0;w.h=h;return true}k=n;v=1.3}
  w.v=min(2.3,v);w.h=k;return true
 }
 {const pas0=fight.pas;fight.pas=(p,q,L,h,d)=>{
  if(!M.actif)return pas0(p,q,L,h,d)
  if(p.weapon==='hands'&&p.gear&&q.k!=='fall'&&fight.quest?.(p,q))return false
  if(q.k==='fall'||p.carry)return pas0(p,q,L,h,d)
  if(enPrise(q)&&q.lien9!==p||!(p.assaut>t))if(ronde(p,q,L,h,d))return true
  return pas0(p,q,L,h,d)
 }}
 {const s0=fight.step;fight.step=(p,u,d)=>M.actif&&p.held&&p!==a?dist(p,other(p))>1.9?1.1:0:s0(p,u,d)}
 function devant(){
  if(!OFFENSE9.has(a.k)||a.done||enPrise(a))return b
  const P=(a.k==='rush'?2.5:a.k==='hit'?a.geste?fight.reach(a):weaponStats[a.weapon].reach:2.2)+.3,cote=q=>cos(angle(a,q)-a.dir);if(vivant(b)&&dist(a,b)<P&&cote(b)>.45||a.k==='grip'&&b.k==='fall')return b
  let best=null,D=P;for(const q of fighters)if(ennemi(a,q)&&vivant(q)&&q.k!=='fall'&&abs(q.floor-a.floor)<.85){const L=dist(a,q);if(L<D&&cote(q)>.6){D=L;best=q}}
  return best||b
 }
 function balayer(avant){
  if(avant||!a.done||a.k!=='hit'||!a.geste||M.bal===a.act||!(a.geste==='fauche'||a.geste==='revers'||a.geste==='appuye'&&a.weapon==='axe'))return
  M.bal=a.act;const arc=a.geste==='appuye'?-1.1:gestes[a.geste].arc-.1
  for(const q of fighters)if(q!==M.touche&&ennemi(a,q)&&vivant(q)&&q.k!=='fall'&&!evading(q)&&!(enPrise(q))&&abs(q.floor-a.floor)<.85&&dist(a,q)<fight.reach(a)+.12&&cos(angle(a,q)-a.dir)>arc)avec(a,q,()=>impact(q,angle(a,q),weaponStats[a.weapon].force*.8,false,'hit'))
 }
 M.arreter=f=>{const paire=(p,q)=>avec(p,q,()=>{const L=p.light;p.light=0;try{f(p,q)}finally{p.light=L}});paire(a,M.touche||b);for(const p of fighters)if(p!==a&&!p.hors&&(p===b||p.cible===a))paire(p,other(p))}
 function pas(d){
  M.yaw0=yaw;for(const p of fighters){const s=p.sous;if(s&&(s.k!=='lutte'||!s.monte)){s.monte=null;p.sous=null}}
  for(const p of fighters)if(p.lien9&&!enPrise(p)&&!enPrise(p.lien9))delier(p)
  attribuer();tours();viser(d);if(!(b.assaut>t)){b.guet=max(b.guet||0,t+.3);if(b.air&&!b.air.but)b.air.choix=true}
  if(!(a.hors&&a.pose9>1.6)){const q=M.touche=devant(),fait=a.done;avec(a,q,()=>tick(a,q,d));if((a.k==='hold'||a.monte)&&M.vrai!==q)cibler(q);balayer(fait);if(a.hors&&M.cfg.reseau&&a.k==='fall'){a.u=min(a.u,.58);if(a.u>=.57&&!a.air)a.pose9=(a.pose9||0)+d}}
  for(const p of fighters){
   if(p===a)continue
   if(p.hors){if(p.pose9>1.6)continue;if(p.k==='fall'&&p.u>=.57&&!p.air)p.pose9=(p.pose9||0)+d}
   const q=other(p),hs=hitStop;avec(p,q,()=>tick(p,q,d));if(p!==a&&q!==a)hitStop=hs;if(p.hors&&p.k==='fall')p.u=min(p.u,.58)
  }
  corps()
 }
 {const anime=animate;animate=(p,d)=>{if(M.actif&&p.hors&&p.pose9>1.6)return;anime(p,d)}}
 {const frappe=impact;impact=(p,...r)=>{
  if(!M.actif)return frappe(p,...r)
  if(p.hors)return false
  if(M.vol){const q=M.volDe;M.dedans=true;try{if(q&&!ennemi(q,p)||enPrise(p))return false;return avec(q||other(p),p,()=>frappe(p,...r))}finally{M.dedans=false}}
  const q=M.p2?(p===M.p2?M.p1:M.p2):p===b?a:other(p);if(q&&q!==p&&!ennemi(q,p))return false
  if(enPrise(p)&&p.lien9&&p.lien9!==q)return false
  if(p!==a&&q&&q!==p.cible){p.vexe=q;p.vexeA=t}
  return M.p2?frappe(p,...r):avec(q,p,()=>frappe(p,...r))
 }}
 {const vole=barrelTick;barrelTick=d=>{if(!M.actif)return vole(d);M.vol=true;M.dedans=false;try{vole(d)}finally{M.vol=false}}}
 {const lache=releaseHold;releaseHold=p=>{if(!M.actif||!p.lien9||M.p2===p.lien9&&M.p1===p)return lache(p);const q=p.lien9;avec(p,q,()=>lache(p));delier(p)}}
 {const jette=shove;shove=p=>{if(!M.actif||!p.lien9)return jette(p);const q=p.lien9;avec(p,q,()=>jette(p))}}
 const aDeux=f=>{const L=fighters.slice();fighters.length=0;fighters.push(a,b);try{return f()}finally{fighters.length=0;fighters.push(...L)}}
 {const c0=fight.croise;fight.croise=(p,q)=>{if(!M.actif||!c0)return c0?.(p,q);if(M.tiers)return false;const o=p===a?q:p,r=aDeux(()=>c0(p,q));if(r)lier(a,o);return r}}
 if(typeof decroiser==='function'){const d0=decroiser;decroiser=g=>M.actif?aDeux(()=>avec(a,b,()=>d0(g))):d0(g)}
 {const s0=slam;slam=p=>{if(!M.actif)return s0(p);const o=underHammer(p);let q=p===a?b:other(p),D=hypot(q.x-o.x,q.z-o.z);for(const e of fighters)if(ennemi(p,e)&&vivant(e)){const L=hypot(e.x-o.x,e.z-o.z);if(L<D){D=L;q=e}}avec(p,q,()=>s0(p));const w=waves.at(-1);if(w){w.vus=w.hit?[q]:[];w.hit=true}}}
 {const w0=waveStep;waveStep=d=>{w0(d);if(!M.actif)return
  for(const w of waves)if(w.vus)for(const q of fighters)if(ennemi(w.p,q)&&vivant(q)&&!w.vus.includes(q)){const L=hypot(q.x-w.x,q.z-w.z);if(!(w.r>=L-.35&&L<=w.far))continue;w.vus.push(q)
   if(!evading(q)&&!q.air&&q.k!=='fall'&&!enPrise(q)&&abs(q.floor-w.floor)<.45&&!closing)avec(w.p,q,()=>{w.p.wave=Math.round(3+4*w.charge);q.daze=.5+.35*w.charge;if(impact(q,atan2(w.x-q.x,w.z-q.z),4.6,false,'onde')){q.sonne=t+.9+.5*w.charge;q.balance=min(q.balance,3)}else q.daze=0})}}}
 {const dit=say;say=(s,d)=>{if(!M.tiers)dit(s,d)}}
 {const j0=jolt,s0=suspend,c0=cheer;jolt=(h,p)=>{if(!M.tiers)j0(h,p)};suspend=(s,r)=>{if(!M.tiers)s0(s,r)};cheer=i=>c0(M.tiers?i*.4:i)}
 M.reste=()=>{const C=new Set();for(const p of fighters)if(vivant(p))C.add(M.cfg.solo?p:p.camp);return C.size>1}
 fight.hors=p=>{
  if(!M.actif)return false
  if(p===a){
   if(M.secours>0&&M.debout(0)>1){M.secours--;a.souffles=1;const r=fight.rise(a);if(r){a.reserve=max(a.reserve,1);signal('secours',{p:a})}return r}
   p.hors=true;if(M.cfg.reseau){p.pose9=0;p.assaut=0;p.sol=null;drop(p);signal('vaincu',{p,par:other(p)});for(const q of fighters)if(q.cible===p)q.cible=null;attribuer(true);return M.reste()}
   const q=meilleur();if(q)cibler(q);return false
  }
  p.hors=true;p.pose9=0;p.assaut=0;p.sol=null;drop(p);if(enPrise(p)&&p.lien9)releaseHold(p);signal('vaincu',{p,par:other(p)})
  for(const q of fighters)if(q!==a&&q.cible===p)q.cible=null;attribuer(true)
  if(M.cfg.reseau)return M.reste();const reste=M.cfg.solo?M.ennemis(a).length>0:M.debout(0)>0&&fighters.some(q=>q.camp===1&&vivant(q));return reste||!!M.cfg.suite?.(p)
 }
 M.absent=p=>{Object.assign(p,{hors:true,pose9:9,absent:true,x:60,z:60,floor:0,k:'',u:0,cible:null,assaut:0,hp:0});cacher(p);p.root.position.set(60,0,60)}
 M.entrer=(p,fiche,x,z)=>{
  p.fiche9=fiche;Object.assign(p,{absent:false,hors:false,pose9:0,k:'',u:0,d:.5,air:null,sol:null,tapis:0,lien9:null,sous:null,monte:null,cible:null,repli:null,rompt:0,carry:null,loot:null,balance:0,force:0,alt:0,wobble:0,wobbleSpeed:0,tenue:1,rest:0,guarding:false,guardUntil:0,block:0,wait:1.1,attacks:0,assaut:0,tourN:0,rushReady:0,nextThrow:t+4,grace:t+.8,alerte:-9,souffle9:0,dernier9:-9,vexe:null,coin:null,jambes:recul.reserve,held:0,charge:0,geste:null,quest9:null,pas:{v:0,h:0}})
  if(!R.software&&p.root.visible&&p.x<50)burst(p,0,'dust');montrer(p);mend(p);M.equiper(p);p.hp=fiche.vie||maxHP;M.poser(p,x,z,atan2(x-a.x,z-a.z));burst(p,p.h,'dust');foley(500,120,.3,.2);M.partage=-9
 }
 {const compte=fight.tally;fight.tally=p=>{if(!M.actif)return compte?.(p)??p.hp;const moi=!a.hors&&!M.ennemis(a).length;if(moi)return p===a?1:0;if(a.hors)return p===a?0:1
  const S=c=>fighters.reduce((s,q)=>s+((M.cfg.solo?q===a:q.camp===0)===c&&vivant(q)?q.souffles*100+q.hp:0),0),n=c=>fighters.filter(q=>(M.cfg.solo?q===a:q.camp===0)===c&&vivant(q)).length;return p===a?S(true)/max(1,n(true)):S(false)/max(1,n(false))}}
 const menace=q=>dist(a,q)+.75*abs(angleDiff(angle(a,q),yaw))+(q.assaut>t&&q.cible===a?-1.5:0)+(q.cible===a?-.8:.9)+(q.k==='fall'?2.4:0)+(q===b?-1.7:0)+(enPrise(q)&&q.lien9!==a?2:0)+(q===M.choisi?-6:0)
 function viser(d){
  if(b.lien9===a||a.lien9||closing>0||a.hors&&M.cfg.reseau)return
  if(b.hors||!vivant(b)||!ennemi(a,b)){M.envie??=t;if(t-M.enviT>.55||!M.enviT){if(!M.enviT){M.enviT=t;return}const q=meilleur();M.enviT=0;if(q){M.choisi=null;cibler(q)}}return}
  M.enviT=0;if(M.choisi&&(M.choisi.hors||dist(a,M.choisi)>11))M.choisi=null
  if(a.k&&a.k!=='hurt'&&a.k!=='fall'||b.k==='fall'&&dist(a,b)<3.3&&!b.sol)return
  const q=meilleur();if(!q||q===b){M.envie=null;return}
  if(M.envie!==q){M.envie=q;M.enviA=t}else if(t-M.enviA>.3){M.envie=null;cibler(q)}
 }
 const meilleur=()=>{let best=null,C=1e9;for(const q of fighters)if(ennemi(a,q)&&vivant(q)){const c=menace(q);if(c<C){C=c;best=q}}return best}
 M.suivant=()=>{
  const L=M.ennemis(a).filter(q=>q!==b);if(!L.length||a.lien9)return false
  const o=q=>{const e=angleDiff(angle(a,q),yaw);return ((angleDiff(angle(a,b),yaw)-e)%tau+tau)%tau};const q=L.sort((x,y)=>o(x)-o(y))[0];M.choisi=q;cibler(q);tone(880,1320,.08,'sine',.06);return true
 }
 {const l0=fight.lock;fight.lock=()=>{if(M.actif&&!roam.active&&!ended){if(!fight.locked)setMire(true);else M.suivant();return}l0()}}
 M.designer=(dx,dy)=>{
  const w=atan2(-dx,-dy);let best=null,C=.9;for(const q of M.ennemis(a)){if(q===b)continue;const e=abs(angleDiff(angleDiff(angle(b.hors?a:b,q),yaw),w)),f=abs(angleDiff(angleDiff(angle(a,q),yaw),w)),c=min(e,f)+.03*dist(a,q);if(c<C){C=c;best=q}}
  if(best&&!a.lien9){M.choisi=best;cibler(best);tone(880,1320,.08,'sine',.06);return true}return false
 }
 {const pris=new Map()
  document.addEventListener('pointerdown',e=>{if(M.actif&&!paused&&!e.target?.closest?.('button,header,dialog,.sheet,#pad'))pris.set(e.pointerId,[e.clientX,e.clientY,globalThis.performance?.now?.()??0])},{capture:true,passive:true})
  document.addEventListener('pointerup',e=>{const o=pris.get(e.pointerId);if(!o)return;pris.delete(e.pointerId);if(!M.actif||paused||(performance.now()-o[2])>300)return
   const dx=e.clientX-o[0],dy=e.clientY-o[1],L=hypot(dx,dy);if(L>38)M.designer(dx,dy);else if(L<12&&dom){let best=null,D=70;for(const q of M.ennemis(a)){const s=M.ecran(q,1.1);if(s.z<1){const l=hypot(s.x-e.clientX,s.y-e.clientY);if(l<D){D=l;best=q}}}if(best&&best!==b&&!a.lien9){M.choisi=best;cibler(best);tone(880,1320,.08,'sine',.06)}}},{capture:true,passive:true})
  document.addEventListener('pointercancel',e=>pris.delete(e.pointerId),{capture:true,passive:true})}
 const orienter=()=>{
  if(!M.actif||a.k||a.lien9||a.carry)return;const o=controls();if(o.strength<.55)return
  const e0=dist(a,b)<4.4&&!b.hors?abs(angleDiff(angle(a,b),o.dir)):9;if(e0<.62)return
  let best=null,C=.55;for(const q of fighters)if(ennemi(a,q)&&vivant(q)&&q!==b&&q.k!=='fall'&&dist(a,q)<4.2){const e=abs(angleDiff(angle(a,q),o.dir));if(e<C){C=e;best=q}}
  if(best){M.choisi=null;cibler(best)}
 }
 {const f0=queueAction;queueAction=k=>{if(M.actif&&['hit','kick','rush','grip'].includes(k)&&!roam.active)orienter();f0(k)};const c0=fight.call;fight.call=(k,s)=>{orienter();c0(k,s)}}
 const oeil={x:0,z:0,s:0,c:1,tan:1}
 function situer(){
  const w=1-ease((dist(a,b)-7.35)/3.17),k=.5*w,back=zoom*(fight.pres||1)*cos(pitch);oeil.s=sin(yaw);oeil.c=cos(yaw);oeil.x=a.x+(b.x-a.x)*k+oeil.s*back;oeil.z=a.z+(b.z-a.z)*k+oeil.c*back;oeil.tan=.4557*max(.3,camera.aspect||1.4)
 }
 const dehors=M.dehors=p=>{const X=p.x-oeil.x,Z=p.z-oeil.z,z=-(X*oeil.s+Z*oeil.c),x=X*oeil.c-Z*oeil.s;return z<.6||abs(x)>z*oeil.tan*.97}
 function recadrer(d){
  let besoin=0;const s=sin(yaw),c=cos(yaw),w=1-ease((dist(a,b)-7.35)/3.17),fx=a.x+(b.x-a.x)*.5*w,fz=a.z+(b.z-a.z)*.5*w,T9=.4557*max(.3,camera.aspect||1.4)
  for(const q of fighters)if(q!==a&&vivant(q)&&dist(a,q)<8.5){const X=q.x-fx,Z=q.z-fz,x=abs(X*c-Z*s)+.75,z=-(X*s+Z*c);besoin=max(besoin,x/T9-z)}
  const but=a.monte||a.sous?1:min(clamp(besoin/(zoom*cos(pitch)),fighters.length>3?1.12:1,1.5),max(1.04,1.5-.11*max(0,hypot(oeil.x,oeil.z)-radius)));M.large=mix(M.large,but,min(1,d*(but>M.large?1.9:.9)))
 }
 listeners.push((name,e)=>{
  if(name==='town'&&e.open)M.quitter()
  if(!M.actif)return
  if(name==='grip'||name==='lutte')lier(e.p,e.q)
  else if(name==='round'){
   M.large=1.1;M.pente=undefined;M.choisi=M.envie=null;M.enviT=0;M.tourne=-9;M.vy=0;M.prochain=t+1.1;M.partage=-9;M.alertes=0;M.bal=0;M.secours=M.cfg.secours||0
   for(const p of fighters){
    Object.assign(p,{hors:false,pose9:0,lien9:null,assaut:0,souffle9:0,dernier9:-9,alerte:-9,vexe:null,coin:null,loin9:undefined,feint9:undefined,tourN:0,tourMax:3})
    if(p===a){p.souffles=p.reserve=M.cfg.souffle??2;continue}
    M.equiper(p);p.hp=p.fiche9.vie||maxHP
   }
   reading=null;showReading?.();a.cible=rival0;cibler(rival0);attribuer(true);situer()
  }
  else if(name==='tick'){
   recadrer(e.d);if(!roam.active&&!fingers.size&&fight.locked){
    const v=clamp(angleDiff(yaw,M.yaw0)/max(e.d,1e-4),-3.4,3.4);M.vy=mix(M.vy,v,1-Math.exp(-e.d*(t-M.tourne<1?5:11)));yaw=M.yaw0+M.vy*e.d
    const n=fighters.length-1-fighters.filter(p=>p.hors).length,but=n<2?.3:n<3?.43:.52;if(M.pente===undefined)M.pente=pitch;if(abs(pitch-M.pente)<.004||pitch<.26)M.pente=pitch=mix(pitch,but,min(1,e.d*1.5))}else{M.vy=0;if(fingers.size)M.pente=9}
   for(const p of fighters)if(!p.absent&&!p.air)bound(p,radius)
   fight.pres=M.large;situer()
   const F9=typeof fatal==='object'?fatal:null,S9=F9?.S;for(const p of fighters)if(p.extra)M.affiner(p,p===b||p===S9?.p||p===S9?.q||F9?.melee?.soignes.has(p)?0:dist(p,a)<6.5&&!p.hors?1:2)
  }
 })
 M.equiper=p=>{
  const c=p.fiche9;p.force9=c.force;p.maniere9=c.maniere||null;p.nom9=c.nom;p.souffles=p.reserve=c.souffles??0
  if(c.look)dress(p,{...starter,...c.look});else undress(p);equip(p,p.gear?c.arme||'sword':'hands');p.cape.reset?.();if(typeof donnerVisage==='function')donnerVisage(p,visageDe(c.nom,c.visage))
  if(p.extra){p.fin9=undefined;M.affiner(p,1)}
 }
 let eclat9=null;if(!R.software&&typeof softDot==='function'){eclat9=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff3c4,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}));eclat9.visible=false;eclat9.renderOrder=5;world.add(eclat9)}
 listeners.push(name=>{if(name!=='tick'||!eclat9)return;let p=null;if(M.actif)for(const q of fighters)if(q!==a&&q!==b&&q.cible===a&&q.k==='hit'&&q.sword.visible&&(q.geste==='plongeant'&&q.u>.3&&q.u<.46||q.geste==='appuye'&&q.u>.24&&(q.held||q.u<.36)))p=q
  eclat9.visible=!!p;if(p){p.sword.localToWorld(eclat9.position.set(0,0,-({spear:2,hammer:1,axe:1.1}[p.weapon]||1.3)));eclat9.scale.setScalar(max(.01,p.held?.3+.5*p.charge+.05*sin(t*40):.55*sin(PI*clamp((p.u-.3)/.16))));eclat9.material.color.setHex(p.held&&p.charge>=1?0xffb23c:0xfff3c4)}})
 const projete=V();M.ecran=(p,h=2.35)=>{projete.set(p.x,p.floor+h,p.z).project(camera);return {x:(projete.x+1)*innerWidth/2,y:(1-projete.y)*innerHeight/2,z:projete.z}}
 let boite=null,compte=null,fleches=[];const fiches=new Map()
 function etiqueter(){
  if(!boite){boite=make('div');boite.id='melee9';boite.setAttribute('aria-hidden','true');for(let i=0;i<3;i++){const f=make('i','fleche9');f.innerHTML='<svg viewBox="0 0 40 40"><path d="M20 3l14 25q-14-7-28 0z"/></svg>';boite.append(f);fleches.push({o:f,p:null,fin:0})}compte=make('div');compte.id='debout9';$('#board').append?.(compte);document.body.append(boite)}
  boite.hidden=compte.hidden=!M.actif;document.body.classList.toggle('melee',M.actif);for(const [p,f] of fiches)f.o.hidden=true;if(!M.actif)return
  for(const p of fighters)if(p!==a){let f=fiches.get(p);if(!f){const o=make('div','tete9'),n=make('b'),j=make('u'),d=make('q');o.append(d,n,el9('i',j));boite.append(o);fiches.set(p,f={o,n,j,d,hp:-1,nom:'',cls:'',x:0,y:0,dit:0})}f.o.hidden=false;f.hp=-1}
 }
 const el9=(tag,...k)=>{const e=make(tag);e.append(...k);return e}
 M.bulle=(p,s,d=1.7)=>{const f=fiches.get(p);M.dernierMot=s;if(!f)return;f.d.textContent=s;f.d.classList.add('on');f.dit=t+d}
 const place9=M.place=(X0,Y,dx,l,L,W,E)=>{const G=L.filter(([,,y0,y1])=>Y>y0-2&&Y-15<y1+2),libre=x=>x>l&&x<W-l&&G.every(([X,h])=>abs(x-X)>=l+h+3);if(libre(X0))return X0;let x=null,C=1e9
  for(const [X,h] of G)for(const c of [X-l-h-4,X+l+h+4])if(abs(c-X0)<=E&&libre(c)){const d=abs(c-X0)+.3*abs(c-X0-dx);if(d<C){C=d;x=c}}return x}
 const ranger9=M.ranger=petit=>{if(!(--M.cale9>0)){M.cale9=90;M.fixes9=['#aBody','#bBody'].map((q,i)=>{const o=$(q)?.getBoundingClientRect?.();return o?.width?[(o.left+o.right)/2+(i?-17:29),o.width/2+(i?19:31),o.top,o.bottom-4]:null}).filter(Boolean)}
  const L=[...M.fixes9],l=clamp(innerWidth*.056,52,70)/2+3,E=petit?118:132,poser=(f,x,h,y0,tu)=>{L.push([x,h,y0,f.Y]);const k=x.toFixed(1)+' '+f.Y.toFixed(1);if(f.k9!==k){f.k9=k;f.o.style.transform=`translate(${x.toFixed(1)}px,${f.Y.toFixed(1)}px) translate(-50%,-100%)`}if(f.tu9!==tu){f.tu9=tu;f.o.style.opacity=tu?'0':''}}
  for(const moi of [true,false])for(const p of fighters){const f=fiches.get(p);if(!f?.vu||(p===b)!==moi)continue
   if(moi){f.dx=0;poser(f,f.X,max(clamp(innerWidth*.066,60,82)/2+3,(p.nom9||'').length*(petit?3.9:4.4)),f.Y-38,false);continue}
   const x=place9(f.X,f.Y,f.dx||0,l,L,innerWidth,E);if(x===null){f.dx=0;f.o.style.opacity='0';f.tu9=true;continue}f.dx=mix(f.dx||0,x-f.X,.22);poser(f,f.X+f.dx,l,f.Y-15,false)}}
 let vuCompte=''
 function peindre9(){
  if(!boite)return;camera.updateMatrixWorld();const on=!stage&&!ended&&!(closing>0)&&!roam.active;if(boite.hidden===on)boite.hidden=!on
  const petit=innerHeight<=520,plafond=petit?108:msg>0?clamp(innerHeight*.17,95,173)+71:144;M.haut9=M.haut9?mix(M.haut9,plafond,.16):plafond
  for(const p of fighters){
   const f=fiches.get(p);if(!f)continue
   const s=M.ecran(p,p.k==='fall'?1.25:p.head.visible&&p.plume.visible?2.62:2.4),vu=on&&!p.hors&&s.z<1&&s.x>-40&&s.x<innerWidth+40&&s.y>0,cls='tete9 '+(p.camp===0?'azur':'gueules')+(p===b?' vise':'')+(p.assaut>t&&p.cible===a?' monte':'')+(p!==b&&s.y<M.haut9-20?' serre':'')
   
   if(f.vu!==vu){f.vu=vu;f.o.style.display=vu?'':'none'}if(!vu)continue
   if(f.cls!==cls){f.cls=cls;f.o.className=cls}if(f.hp!==p.hp){f.hp=p.hp;f.j.style.width=max(0,p.hp)+'%'}if(f.nom!==p.nom9){f.nom=p.nom9;f.n.textContent=p.nom9||''}
   if(f.dit&&t>f.dit){f.dit=0;f.d.classList.remove('on')}
   f.X=s.x;f.Y=max(s.y,p===b?M.haut9:M.haut9-26)
  }
  ranger9(petit)
  for(const f of fleches){
   const p=f.p,oui=on&&p&&t<f.fin&&!p.hors&&dehors(p);if(f.oui!==oui){f.oui=oui;f.o.classList.toggle('on',!!oui)}if(!oui){f.p=null;continue}
   const e=angleDiff(angle(a,p),yaw),X=innerWidth*(.5-.445*sin(e)),Y=innerHeight*(.5-.36*cos(e));f.o.style.transform=`translate(${X.toFixed(0)}px,${Y.toFixed(0)}px) translate(-50%,-50%) rotate(${(-e*180/PI).toFixed(0)}deg)`
  }
  const cle=M.cfg.solo?'s'+M.ennemis(a).length:fighters.map(p=>(p.camp===0?'a':'b')+(p.hors?0:1)).join('')
  if(cle!==vuCompte){vuCompte=cle;const rang=(c,L)=>{const o=make('span',c);o.append(...L.map(p=>make('i',p.hors?'':'on')));return o};compte.replaceChildren(rang('azur',fighters.filter(p=>p.camp===0)),rang('gueules',fighters.filter(p=>p.camp!==0)));compte.setAttribute('aria-label',M.cfg.solo?'Encore '+M.ennemis(a).length+' adversaires':'Debout : '+M.debout(0)+' contre '+M.debout(1))}
 }
 {const c0=fight.cadre;fight.cadre=()=>{c0?.();if(M.actif&&dom)peindre9()}}
 {const affiche=updateHud;updateHud=()=>{affiche();if(!M.actif)return;const s=M.cfg.titre?.()||(limitSeconds?$('#modeName').textContent.replace(/^Duel · /,''):'');setText('#modeName',s);if(dom&&M.pastille!==!!s){M.pastille=!!s;$('#board').classList.toggle('nu9',!s)}}}
 function alerter(p){
  const e=angleDiff(angle(a,p),yaw);signal('alerte',{p,cote:sin(e)>0?-1:1,dos:cos(e)<-.3})
  const f=fleches.find(f=>f.p===p)||fleches.find(f=>!f.p||t>=f.fin)||fleches[0];if(f){f.p=p;f.fin=t+1.5}
  if(!audioOn())return;const n=sound.currentTime,g=sound.createGain(),pan=sound.createStereoPanner?.();if(pan){pan.pan.value=clamp(-sin(e)*1.2,-1,1);g.connect(pan);pan.connect(master)}else g.connect(master)
  for(const [k,f0] of [[0,cos(e)<-.3?392:523],[.11,cos(e)<-.3?587:784]]){const o=sound.createOscillator();o.type='triangle';o.frequency.value=f0;o.connect(g);o.start(n+k);o.stop(n+k+.12)}
  g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(.16,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+.3)
 }
 listeners.push((name,e)=>{
  if(!M.actif||name!=='tick'||closing>0||msg>0||a.k||stage||t<(M.conseil||0))return;const L=M.ennemis(a).length;if(L<2||(met9.suivant||0)>1){M.conseil=t+5;return}
  if(!M.conseil){M.conseil=t+5;return}learn9('suivant',(met9.suivant||0)+1);M.conseil=t+30;say('La petite cible passe au rival suivant',2.6)})
 let motA=-9
 const parle=(p,s,pause=3.6)=>{if(!p||t-motA<pause||closing>0)return false;motA=t;M.bulle(p,s);return true},allie=()=>fighters.filter(p=>p!==a&&p.camp===0&&vivant(p)&&!M.cfg?.solo&&p.k!=='fall').sort((x,y)=>dist(x,a)-dist(y,a))[0]
 M.dire=(p,q)=>{if(a.k==='fall'||enPrise(a))parle(p,'J\u2019arrive !',2.4);else if(Math.random()<.5)parle(p,un9(['Je le tiens !','Celui-là est pour moi !','Je m\u2019en occupe !']),6)}
 const un9=L=>L[Math.floor(Math.random()*L.length)]
 listeners.push((name,e)=>{
  if(!M.actif||M.cfg.solo)return
  if(name==='round')motA=t
  else if(name==='alerte')parle(allie(),e.dos?'Derrière toi !':e.cote<0?'À gauche !':'À droite !',1.6)
  else if(name==='secours')parle(allie(),'Relève-toi, je te couvre !',0)
  else if(name==='vaincu'){if(e.p.camp===1)parle(allie(),e.par===a?un9(['Bien joué !','Quel coup !']):'Un de moins !',2)}
  else if(name==='tapis'&&e.p===a)parle(allie(),'Tiens bon !',1.5)
 })
}
//@@ maitre.js
'use strict'
const esprit9=p=>{const f=forceQui(p);return f>=1.13?2:f>1.005?1:0}
const ruses9={
 patience:'attendre ton coup dans le vide',estoc:'piquer de très loin',enfonce:'briser la garde, puis assommer',feinte:'faire semblant, puis frapper',perchoir:'monter pour te tomber dessus',
 tonnerre:'faire trembler le sol',riposte:'attendre derrière l\u2019écu, puis répondre',tonneau:'lancer tout ce qui roule',glisse:'frapper, puis disparaître',charges:'foncer, et frapper dans la foulée',etreinte:'te ceinturer en pleine course',tournoie:'passer sur ton flanc',toutes:'changer sans cesse de manière'}
const maitre={on:true,compte:{}}
{
 const alea=(m,n)=>m+(n-m)*Math.random(),de=L=>L[Math.floor(Math.random()*L.length)],note=k=>{maitre.compte[k]=(maitre.compte[k]||0)+1}
 const tete=p=>p.tete9??={suite:null,suiteA:0,feinte:null,vu:-1,garde:-1,rythme:null,ruse:null,ruseA:t+alea(3,6),dernier:'',fuit:0,geste:null}
 const oublier=()=>{for(const p of fighters)p.tete9=null}
 const frais=q=>q.essai9&&q.essai9.act===q.act?q.essai9:null,arme9=p=>weaponStats[p.weapon],allonge=p=>arme9(p).reach
 const ruseDe=p=>maniereDe(p)?.ruse||''
 const entrain=p=>clamp(forceQui(p)*1.15-.1,.28,1.25)
 const finContact=q=>q.k==='hit'?q.geste?gestes[q.geste].at[1]:.56:q.k==='kick'?.59:q.k==='rush'?rushEnd:q.k==='grip'?.55:9
 const vide=q=>{const e=frais(q);return !!e&&!e.touche&&!q.air&&q.u>finContact(q)&&q.u<.93}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){oublier();maitre.dit=false;return}
  if(name==='act')e.p.essai9={act:e.p.act,touche:false}
  else if(name==='hit'||name==='guard'||name==='parry'||name==='croise'){for(const p of [e.p,e.q])if(p?.essai9)p.essai9.touche=true
   if(name==='hit'&&e.p!==a&&e.p.tete9){e.p.tete9.suite=null;if(e.p.tete9.feinte)e.p.tete9.feinte=null;if(e.p.tete9.ruse&&e.p.tete9.ruse!=='perchoir')finir(e.p)}
   if(name==='parry'&&e.p!==a&&maitre.on&&bot&&!wire&&(esprit9(e.p)||ruseDe(e.p)==='riposte')){suivre(e.p,[de(['revers1','plongeant'])]);note('réponse')}
   if(name==='guard'&&e.p!==a&&maitre.on&&bot&&!wire&&e.kind==='hit'&&esprit9(e.p)&&Math.random()<.35+.25*esprit9(e.p)){e.p.guardUntil=t+.04;suivre(e.p,[de(['hit','revers1','hit'])]);note('riposte')}}
  else if(name==='break'&&maitre.on&&bot&&!wire){const p=other(e.p);if(p&&p!==a&&p!==e.p&&(esprit9(p)||ruseDe(p)==='enfonce')){suivre(p,[p.weapon==='hammer'||p.weapon==='axe'?'plongeant':de(['plongeant','appuye'])]);note('après garde brisée')}}
 })
 const suivre=(p,L)=>{const T9=tete(p);T9.suite=L;T9.suiteA=t+1.5;p.wait=0}
 const suites={
  sword:[['hit','hit','revers1'],['revers1','revers2'],['hit','fauche','plongeant'],['hit','kick','hit'],['fauche','hit','hit']],
  sun:[['hit','hit','plongeant'],['revers2','revers1'],['fauche','plongeant'],['hit','kick','appuye']],
  spear:[['hit','appuye'],['hit','hit','kick'],['fauche','hit','appuye'],['hit','revers1']],
  axe:[['hit','plongeant'],['fauche','appuye'],['kick','plongeant'],['revers1','hit']],
  hammer:[['hit','kick'],['kick','plongeant'],['fauche','hit']],
  hands:[['hit','hit','revers1'],['hit','kick'],['hit','grip'],['fauche','hit','appuye']]}
 const tenu=(p,x)=>p.letGo=t+arme9(p).duration*gestes.appuye.d*.3+x
 function jouer(p,k){
  if(k==='kick'||k==='grip'||k==='rush')return k
  if(k!=='hit'){p.next=k==='revers1'?{k:'revers',side:1}:k==='revers2'?{k:'revers',side:-1}:{k};if(k==='appuye')tenu(p,alea(.12,.4))}else p.next=null
  return 'hit'
 }
 const plan0=rivalPlan
 rivalPlan=(p,q,when)=>{
  const vieux=plan0?.(p,q,when);if(!maitre.on||when!=='attack')return vieux
  const T9=tete(p),E=esprit9(p);if(T9.suite?.length&&t<T9.suiteA){const k=T9.suite.shift();T9.suiteA=t+1.6;return jouer(p,k)}
  if(vieux||!E&&!(Math.random()<.22*entrain(p)))return vieux
  if(q.guarding&&Math.random()<.4)return null
  if(E&&!T9.feinte&&Math.random()<.13+.1*E&&!p.corps?.jambe){feinter(p);return 'hit'}
  if(Math.random()<.3+.22*E){const L=suites[p.weapon].filter(s=>s.join()!==T9.dernier),s=de(L);T9.dernier=s.join();T9.suite=s.slice(1);T9.suiteA=t+1.6;note('suite');return jouer(p,s[0])}
  return null
 }
 function feinter(p,n=1){const T9=tete(p);T9.feinte={n,fin:t+arme9(p).duration*gestes.appuye.d*.3+alea(.05,.16)};p.next={k:'appuye'};p.letGo=t+9;note('feinte')}
 function ranger(p){
  const T9=tete(p),f=T9.feinte;if(!f)return
  if(p.k!=='hit'||p.geste!=='appuye'||!p.held){if(t>f.fin+.3||p.k&&p.k!=='hit')T9.feinte=null;return}
  if(t<f.fin)return
  Object.assign(p,{k:'',u:0,held:0,charge:0,geste:null,done:true});if(f.n>1){T9.feinte=null;feinter(p,f.n-1);act(p,'hit');return}
  T9.feinte=null;suivre(p,[de(['hit','revers1','fauche','hit'])]);p.wait=Math.random()<.4?.24:.03
 }
 {const garde0=rivalGuards;rivalGuards=(p,q,L)=>{
  if(!maitre.on)return garde0(p,q,L)
  const T9=tete(p),veille=T9.ruse==='riposte'&&t<T9.fin;if(veille&&!p.k&&L<4){if(q.k==='kick'&&!q.done&&q.u<.2&&T9.garde!==q.act){T9.garde=q.act;if(Math.random()<.25*entrain(p)){finir(p);act(p,'evade');return false}}
   if(q.k==='hit'&&!q.done&&q.act!==T9.garde){const reste=((q.geste?gestes[q.geste].at[0]:.394)-q.u)*q.d;if(reste<.2){T9.garde=q.act;if(Math.random()<.3+.3*entrain(p)){p.guarding=false;p.guardTime=t;p.sharp=true}}}return true}
  const g=garde0(p,q,L),E=esprit9(p);if(g||p.k||!E)return g
  if(q.act===T9.garde||q.done||L>3.1||q.k!=='hit'||q.held)return false;const reste=((q.geste?gestes[q.geste].at[0]:.394)-q.u)*q.d;if(reste>.19||reste<.02)return false
  T9.garde=q.act;if(Math.random()<.1+.18*E){if(Math.random()<.3&&fight.able?.(p,'evade')!==false){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.05;return false}p.sharp=Math.random()<.06+.14*E;p.guardUntil=t+(p.sharp?.26:.4);p.wait=.1;note('vigilance');return true}
  return false
 }}
 function danser(p,q,L,h,d){
  const T9=tete(p),w=p.pas??={v:0,h:0},r=T9.rythme;if(!r||t>r.fin)T9.rythme={vif:!r?.vif,fin:t+alea(1.8,4.2),d:alea(.2,.6)}
  if(!(p.wait>.1)||p.guarding||p.repli||p.rompt>t||p.carry)return false
  p.wait-=d*(T9.rythme.vif?1.9:.8)*(.85+.2*esprit9(p));const but=max(allonge(q)+T9.rythme.d,allonge(p)-.1),R0=clamp((but-L)*1.6,-1,1),s=p.orbit||1;if(L>but+1.6)return false
  let X=sin(h)*R0*2.2+cos(h)*s*(T9.rythme.vif?1.5:.9),Z=cos(h)*R0*2.2-sin(h)*s*(T9.rythme.vif?1.5:.9);const v=hypot(X,Z),k=atan2(-X,-Z),x=p.x-sin(k)*.9,z=p.z-cos(k)*.9
  if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z)){p.orbit=-s;return false}
  w.v=min(2.5,v);w.h=k;return true
 }
 const finir=p=>{const T9=tete(p);T9.ruse=null;T9.ruseA=t+alea(4.5,9)/entrain(p)}
 function perchoir(p,q){
  let best=null,C=11;for(const g of grounds()){if(g.deck)continue;const u=(g.top+g.end)/2,s=g.side*u;for(const v of [-1,1]){const o=g.axis==='x'?{x:s,z:v*(g.width-.7)}:{x:v*(g.width-.7),z:s},c=dist(p,o)+.6*dist(q,o);if(c<C+6&&dist(q,o)<9){if(!best||c<best.c)best={...o,c}}}}
  return best
 }
 const commencer={
  patience:(p,q,L)=>L<4.2&&{fin:t+alea(2.2,3.6)},
  estoc:(p,q,L)=>L>2.7&&L<allonge(p)+1.5&&abs(p.floor-q.floor)<.4&&{geste:'appuye',tenir:alea(.35,.6),fin:t+1.7},
  tonnerre:(p,q,L)=>p.weapon==='hammer'&&L>1.6&&L<4&&abs(p.floor-q.floor)<.3&&{geste:'appuye',tenir:alea(.45,.85),fin:t+2.2},
  enfonce:(p,q,L)=>q.guarding&&L<2.2&&{suite:['kick','plongeant']},
  feinte:(p,q,L)=>L<allonge(p)+.7&&{feinte:Math.random()<.45?2:1,fin:t+1.6},
  perchoir:(p,q,L)=>{if(q.floor>.6||p.corps?.jambe)return null;const o=perchoir(p,q);return o&&{but:o,fin:t+8}},
  riposte:(p,q,L)=>L<3.2&&!p.carry&&fight.able?.(p,'guard')!==false&&hasShield(p)&&p.tenue>.6*(p.fond??1)&&{fin:t+alea(1.3,2.3)},
  tonneau:(p,q,L)=>{if(L<3.6||L>10||p.carry||fight.able?.(p,'pickup')===false)return null;const o=barrels.filter(o=>o.state==='ground'&&abs(o.y-.48-p.floor)<.55&&dist(o,p)<6&&dist(o,q)>2.4).sort((x,y)=>dist(x,p)-dist(y,p))[0];return o&&{but:o,fin:t+6}},
  glisse:(p,q,L)=>L<allonge(p)+.2&&{suite:['hit'],fuit:true},
  charges:(p,q,L)=>L>3&&L<7&&abs(p.floor-q.floor)<.5&&fight.elance(p)&&{charge:1,fin:t+3},
  etreinte:(p,q,L)=>L>2.6&&L<6&&abs(p.floor-q.floor)<.3&&fight.elance(p)&&fight.able?.(p,'grip')!==false&&{ceinture:true,fin:t+2},
  tournoie:(p,q,L)=>L<3.4&&L>1.7&&{flanc:Math.random()<.5?-1:1,fin:t+1.6}}
 function ruser(p,q,L,h,d){
  const T9=tete(p),w=p.pas??={v:0,h:0}
  if(!T9.ruse){
   if(t<T9.ruseA||q.k==='fall'||p.repli||p.guarding||p.carry||p.weapon==='hands'||!(Math.random()<d*1.6*entrain(p)))return false
   let k=ruseDe(p);if(k==='toutes')k=de(['patience','feinte','riposte','perchoir','charges','tournoie','glisse','enfonce']);const r=commencer[k]?.(p,q,L);if(!r){if(ruseDe(p)==='toutes')T9.ruseA=t+.5;return false}
   Object.assign(T9,{fin:0,geste:null,tenir:0,suiteR:null,but:null,fuit:false,charge:0,ceinture:false,flanc:0},r);T9.ruse=k;note('ruse '+k);signal('ruse',{p,k});if(!melee.actif&&!maitre.dit&&msg<=0){maitre.dit=true;say('Sa ruse : '+ruses9[ruseDe(p)],2)}
   if(r.suite){suivre(p,r.suite.slice());if(!r.fuit)finir(p);else T9.fin=t+1.8}
   if(r.feinte){feinter(p,r.feinte);act(p,'hit');finir(p);return true}
   if(r.geste){p.next={k:r.geste};act(p,'hit');if(p.k==='hit'){tenu(p,r.tenir)}finir(p);return true}
   if(r.ceinture){act(p,'rush');if(p.k==='rush')p.ceinture=true;finir(p);return true}
  }
  if(t>T9.fin){finir(p);return false}
  switch(T9.ruse){
   case 'patience':{
    p.wait=max(p.wait,.12);const but=allonge(q)+.28,R0=clamp((but-L)*1.9,-1,1),s=p.orbit||1;let X=sin(h)*R0*2.4+cos(h)*s*.8,Z=cos(h)*R0*2.4-sin(h)*s*.8;const k=atan2(-X,-Z),x=p.x-sin(k)*.9,z=p.z-cos(k)*.9;if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z)){p.orbit=-s;if(L<1.9)finir(p);return false}w.v=min(2.6,hypot(X,Z));w.h=k;return true}
   case 'riposte':w.v=L>2.7?1.2:0;w.h=h;p.wait=max(p.wait,.08);return true
   case 'perchoir':{
    if(p.floor-q.floor>1.2){
     if(p.floor-q.floor>=ressorts.reglages.haut&&L>1.7&&L<ressorts.reglages.portee&&Math.random()<d*3.2){if(ressorts.plonger(p)){p.wait=.7;finir(p);return true}}w.v=dist(p,T9.but)>.5?1.6:0;w.h=angle(p,T9.but);return true}
    const o=route(p,T9.but);w.v=2.65*(maniereDe(p)?.speed||1)*1.12;w.h=angle(p,o);if(L<1.7&&p.floor<.5){finir(p);return false}return true}
   case 'tonneau':{const o=T9.but;if(p.carry){finir(p);return false}if(o.state!=='ground'){finir(p);return false}if(dist(p,o)<1.45){grab(p,o);p.wait=.32;p.nextThrow=t+7;finir(p);w.v=0;return true}w.v=2.7*(maniereDe(p)?.speed||1);w.h=angle(p,route(p,o));return true}
   case 'glisse':
    if(!T9.suite?.length&&T9.fuit&&!p.k){const k=issue(p,q,h);if(k!==null){act(p,'evade');if(p.k==='evade'){p.dir=k;p.dodgeSide=sin(k-p.h)>0?1:-1;p.wait=alea(.35,.8)}}finir(p)}return false
   case 'charges':
    if(T9.charge){const n=p.act;if(!p.k&&L>1.9&&L<7.5)act(p,'rush');if(p.act===n){finir(p);return false}T9.charge=0;T9.fin=t+2.4;w.v=0;w.h=h;return true}
    if(q.k!=='fall'&&L<allonge(p)+1.2)suivre(p,[de(['revers1','fauche','hit'])]);finir(p);return false
   case 'tournoie':{const k=h+T9.flanc*(PI/2-.25);act(p,'evade');if(p.k==='evade'){p.dir=k;p.dodgeSide=sin(k-p.h)>0?1:-1;suivre(p,[de(['revers1','hit','fauche'])])}finir(p);w.v=0;w.h=h;return true}
  }
  return false
 }
 {const pas0=fight.pas;fight.pas=(p,q,L,h,d)=>{
  if(!maitre.on||p===a||!bot||wire||school||!maniereDe(p)&&!esprit9(p))return pas0(p,q,L,h,d)
  const T9=tete(p),E=esprit9(p),libre=!melee.actif||p.assaut>t&&!(melee.enPrise(q)&&q.lien9!==p)
  if(!libre||q.k==='fall'){if(T9.ruse)finir(p);T9.suite=null;return pas0(p,q,L,h,d)}
  if(E||T9.ruse==='patience'){if(vide(q)&&T9.vu!==q.act&&L<allonge(p)+.75){T9.vu=q.act;if(Math.random()<(T9.ruse==='patience'?.9:.42+.2*E)){if(T9.ruse)finir(p);suivre(p,[q.k==='rush'||q.geste?de(['hit','plongeant','revers1']):'hit']);p.repli=null;note('punition')}}}
  if(T9.suite?.length&&t<T9.suiteA&&!p.guarding){p.wait=min(p.wait,.03);if(L>allonge(p)-.05&&L<allonge(p)+1.4){const w=p.pas??={v:0,h:0};w.v=3.1;w.h=h;return true}return p.repli?pas0(p,q,L,h,d):false}
  if(fight.las?.(p)){T9.suite=null;return pas0(p,q,L,h,d)}
  if(energie.on&&(E||forceQui(p)>=1)&&q.tenue<.13&&L<allonge(p)+1.7&&T9.presse!==Math.floor(t/1.5)){T9.presse=Math.floor(t/1.5);if(Math.random()<.35+.2*E){suivre(p,[de(['hit','revers1','plongeant','kick'])]);note('à bout')}}
  if(ruser(p,q,L,h,d))return true
  if(E&&!p.k&&danser(p,q,L,h,d))return true
  return pas0(p,q,L,h,d)
 }}
 listeners.push((name,e)=>{if(name==='tick'&&maitre.on&&bot&&!wire&&!roam.active)for(const p of fighters)if(p!==a&&p.tete9?.feinte){if(melee.actif)melee.avec(p,p.cible||a,()=>ranger(p));else ranger(p)}})
}
//@@ varier.js
'use strict'
const variete={on:true,heure:'or',arene:'',defi:null,fait:false}
{
 const V9=variete,de=L=>L[Math.floor(Math.random()*L.length)],autre=(L,x)=>de(L.filter(k=>k!==x))
 const heures={or:[.6,0,1],matin:[.46,0,.8],midi:[.4,0,.7],soir:[.8,0,1],vepres:[.92,.3,1]},H=()=>heures[V9.heure]||heures.or
 V9.heures=heures
 V9.poser=()=>{if(!V9.on||roam.active)return;const [soir,nuit]=H();lens.dusk=max(lens.dusk,soir);lens.night=nuit}
 const choisie=()=>keep.get('arene',null)!==null||wanted!=='all'
 const libre=()=>V9.on&&panoplies.on&&bot&&!wire&&!tour&&!school&&!(typeof gala==='object'&&gala.playing)&&(modeCourant!=='defi')&&(!foeLook||!!foeLook.passant||!!foeLook.melee||!!foeLook.legende)
 const piocher=()=>{
  if(!libre()||!purse.duels)return {arene:'',heure:'or'}
  const L=melee.actif||compositions[modeCourant]?['all','x','z','marche']:['all','x','z','marche','pont'];return {arene:choisie()?'':V9.arene?autre(L,V9.arene):de(L.slice(1)),heure:autre(Object.keys(heures),V9.heure)}
 }
 let promis=null;const contexte=()=>[libre(),!!purse.duels,choisie(),V9.arene,V9.heure,!!(melee.actif||compositions[modeCourant])].join()
 V9.prevoir=()=>{const c=contexte();if(promis?.c!==c)promis={c,...piocher()};return promis}
 V9.tirer=()=>{const p=V9.prevoir();promis=null;V9.arene=p.arene;V9.heure=p.heure}
 {const avant=staging;staging=()=>avant()||(libre()?V9.arene:'')}
 V9.decor=()=>{const a0=V9.arene,p=V9.prevoir();V9.arene=p.arene;try{return staging()||wanted}finally{V9.arene=a0}}
 {const r0=reset;reset=(...x)=>{V9.tirer();r0(...x)}}
 const petits={
  ecu:{texte:'Gagne sans perdre ton écu',prime:10,fin:(f,e)=>e.win&&f.ecu},
  desarme:{texte:'Désarme-le',prime:12,vu:f=>f.desarme},
  parades:{texte:'Trois parades parfaites',prime:12,n:3,vu:f=>f.parades},
  gestes:{texte:'Frappe de trois façons',prime:8,n:3,vu:f=>f.gestes.size},
  debout:{texte:'Gagne sans aller au tapis',prime:14,fin:(f,e)=>e.win&&!f.tapis},
  sol:{texte:'Cogne-le deux fois au sol',prime:10,n:2,vu:f=>f.sol},
  brise:{texte:'Brise deux fois sa garde',prime:10,n:2,vu:f=>f.brise},
  tonneau:{texte:'Touche-le avec un tonneau',prime:10,vu:f=>f.tonneaux},
  vif:{texte:'Gagne en moins de 90 secondes',prime:12,fin:(f,e)=>e.win&&f.duree<90},
  heaume:{texte:'Fais voler son heaume d\u2019un coup',prime:8,vu:f=>f.heaumes}}
 V9.petits=petits;let chip=null,dernier='',vuTexte=''
 const dom=typeof document.createElement==='function'&&!!document.body
 function ecrire(){
  if(!dom)return;if(!chip){chip=make('div','chip');chip.id='petit9';chip.setAttribute('role','status');document.body.append(chip)}
  const d=V9.defi&&petits[V9.defi];chip.hidden=!d;if(!d)return;const n=d.n?min(d.n,+d.vu(faits9)||0):0,s=(V9.fait?'Réussi · +'+d.prime+' pièces':d.texte+(d.n&&n?' · '+n+' sur '+d.n:''));if(s!==vuTexte){vuTexte=s;chip.textContent=s;chip.classList.toggle('fait9',V9.fait)}
 }
 listeners.push((name,e)=>{
  if(name==='round'){V9.fait=false;V9.defi=null;faits9.heaumes=0;vuTexte='';if(libre()&&purse.duels&&!contract&&!melee.actif&&!foeLook?.legende){const L=Object.keys(petits).filter(k=>k!=='ecu'||hasShield(a));V9.defi=dernier=autre(L,dernier)}ecrire();V9.poser();return}
  if(name==='town'){V9.defi=null;V9.heure='or';ecrire();return}
  if(name==='bare'&&e.p!==a&&e.z==='tete'&&e.kind!=='sol')faits9.heaumes=(faits9.heaumes||0)+1
  if(name==='tick'&&V9.on&&!roam.active){V9.poser()
   const d=V9.defi&&petits[V9.defi];if(d&&!V9.fait&&d.vu&&!(closing>0)&&(+d.vu(faits9)||0)>=(d.n||1)){V9.fait=true;tone(659,988,.22,'triangle',.09);cheer(.6)}if(d)ecrire()}
  if(name==='draw'&&V9.on&&!roam.active&&!R.software){const [,nuit,or]=H();lens.gold=or;if(nuit){airs.uNight.value=nuit;airs.uGlow.value=max(airs.uGlow.value,.9)}}
 })
 {const avant=bonus;bonus=e=>{const l=avant(e),d=V9.defi&&petits[V9.defi];if(d){if(!V9.fait&&d.fin?.(faits9,e)){V9.fait=true;ecrire()}if(V9.fait)l.push(['Petit défi',d.prime])}return l}}
}
//@@ modes.js
'use strict'
const nomsNiveaux={ecuyer:'Écuyer',chevalier:'Chevalier',duel:'Champion',maitre:'Maître d\u2019armes',legende:'Légende'},phrasesNiveaux={ecuyer:'Il débute, laisse-toi le temps',chevalier:'Il rend coup pour coup',duel:'Il lit tes habitudes',maitre:'Il feinte, il punit, il change de rythme',legende:'Il ne te laissera rien'}
let modeCourant='duel'
const lireAnnales=s=>{const o=s||{},n=x=>Number.isFinite(+x)?max(0,Math.floor(+x)):0;return {gagnes:{...o.gagnes},lice:{ecuyer:n(o.lice?.ecuyer),chevalier:n(o.lice?.chevalier),duel:n(o.lice?.duel),maitre:n(o.lice?.maitre),legende:n(o.lice?.legende)},legendes:clamp(n(o.legendes),0,8),defi:typeof o.defi==='string'?o.defi:'',defis:n(o.defis)}},annales=lireAnnales(keep.get('modes',null))
const garderAnnales=()=>keep.set('modes',annales)
const tousNiveaux=Object.keys(nomsNiveaux),gagnes9=k=>{const n=annales.gagnes[k]||0;return n?n+(n>1?' victoires':' victoire'):''}
const modes9=[
 {cle:'duel',nom:'Duel',phrase:'Un contre un, jusqu\u2019au dernier souffle.',regles:'Chacun peut se relever. Le duel s\u2019arrête quand l\u2019un des deux reste à terre.',prime:'40 pièces, plus selon la force du rival',camps:[1,1],niveaux:tousNiveaux,image:'mode-duel.webp',progres:()=>gagnes9('duel')||(purse.wins?purse.wins+(purse.wins>1?' victoires':' victoire'):'')},
 {cle:'deux',nom:'Seul contre deux',phrase:'Ils sont deux, et ils se relaient.',regles:'Tes rivaux ne se relèvent pas. Toi, deux fois, et la chute du premier te rend un peu de vie. Une flèche prévient de ce qui vient dans ton dos.',prime:'75 pièces',camps:[1,2],niveaux:tousNiveaux,image:'mode-deux.webp',progres:()=>gagnes9('deux')},
 {cle:'paire',nom:'Deux contre deux',phrase:'Ton allié occupe l\u2019un, l\u2019autre est pour toi.',regles:'Un camp perd quand il n\u2019a plus personne debout. Ton allié te couvre une fois si tu tombes pour de bon.',prime:'50 pièces',camps:[2,2],niveaux:tousNiveaux,image:'mode-paire.webp',progres:()=>gagnes9('paire')},
 {cle:'trois',nom:'Trois contre trois',phrase:'Six chevaliers sur le sable, deux bannières.',regles:'Un camp perd quand il n\u2019a plus personne debout. Un allié te couvre une fois si tu tombes pour de bon.',prime:'60 pièces',camps:[3,3],niveaux:tousNiveaux,image:'mode-trois.webp',progres:()=>gagnes9('trois')},
 {cle:'melee',nom:'Mêlée',phrase:'Quatre chevaliers, chacun pour soi.',regles:'Le dernier debout l\u2019emporte. Chacun se relève une fois.',prime:'70 pièces',camps:[1,1,1,1],niveaux:tousNiveaux,image:'mode-melee.webp',progres:()=>gagnes9('melee')},
 {cle:'lice',nom:'Tenir la lice',phrase:'Ils arrivent par vagues. Combien en tiendras-tu ?',regles:'Chaque vague est plus dure. Entre deux, tu reprends un peu de vie. Ton record est gardé.',prime:'9 pièces par vague, 20 de plus toutes les trois',camps:[1,3],niveaux:['ecuyer','chevalier','duel'],image:'mode-lice.webp',progres:n=>{const r=annales.lice[n||niveau]||0;return r?'Record : '+r+(r>1?' vagues':' vague'):''}},
 {cle:'legendes',nom:'Les Légendes',phrase:'Huit noms qu\u2019on murmure. À battre l\u2019un après l\u2019autre.',regles:'Un seul rival à la fois, toujours redoutable. Vaincu, il te laisse passer au suivant.',prime:'70 à 210 pièces la première fois, 60 ensuite',camps:[1,1],niveaux:[],image:'mode-legendes.webp',progres:()=>annales.legendes>=8?'Les huit sont tombées':annales.legendes?annales.legendes+' sur 8 · '+legendes9[annales.legendes].nom:'La première : '+legendes9[0].nom},
 {cle:'defi',nom:'Défi du jour',phrase:'Une épreuve différente chaque jour.',regles:'Mode, arène, arme et condition changent à minuit. Autant d\u2019essais que tu veux, une récompense par jour.',prime:'90 pièces, une fois par jour',camps:[1,1],niveaux:[],image:'mode-defi.webp',progres:()=>{const d=defiDuJour();return annales.defi===d.jour?'Réussi aujourd\u2019hui':d.titre+' · '+d.texte}}]
for(const m of modes9)Object.defineProperty(m,'etat',{enumerable:true,get(){try{return m.progres()||''}catch{return ''}}})
const modeDe=cle=>modes9.find(m=>m.cle===cle)||modes9[0]
const legendes9=[
 {nom:'Aldemar des Trois Ponts',mot:'Il ne frappe que ceux qui se découvrent',conseil:'Ne frappe pas dans le vide : il attend l\u2019ouverture.',force:1.02,arme:'sword',look:tenue9('argent','droit','blanc','echiquier','ecu','mer','croix'),manner:{speed:1.08,calm:.95,guard:1.1,rush:.4,coeur:.5,wit:.8,ruse:'patience'}},
 {nom:'Ermeline la Pointe',mot:'Tu ne verras que le fer de sa lance',conseil:'Entre dans sa distance, reste collé à elle.',force:1.04,arme:'spear',look:tenue9('jade','bec','eventail','givre','targe','rosee','soleil'),manner:{speed:1.16,calm:.9,guard:1,rush:.35,far:2.78,coeur:.35,wit:.8,ruse:'estoc',gout:{appuye:1.6}}},
 {nom:'Hurlin Brise-Garde',mot:'Aucun écu ne lui a tenu tête',conseil:'Esquive son pied, ne reste pas derrière ton écu.',force:1.06,arme:'axe',look:tenue9('gladiateur','gladiateur','flamme','levant','gladiateur','braise','forge'),manner:{speed:1.1,calm:.92,guard:.9,rush:.7,coeur:.85,wit:.7,ruse:'enfonce',gout:{plongeant:1.8}}},
 {nom:'Les Yeux de Braise',mot:'Deux feintes, puis la vraie',conseil:'Garde l\u2019écu haut une seconde de plus que tu ne crois.',force:1.08,arme:'sword',look:tenue9('dragon','loup','flamme','nuit','rayon','braise','renard'),manner:{speed:1.2,calm:.82,guard:1,rush:.8,coeur:.6,wit:.85,ruse:'feinte'}},
 {nom:'Sire Corbin',mot:'Il tombe du ciel',conseil:'Lève la tête, et roule quand l\u2019ombre arrive.',force:1.1,arme:'sword',look:tenue9('noir','noir','flamme','nuit','noir','obsidienne','renard'),manner:{speed:1.22,calm:.9,guard:1,rush:.6,coeur:.45,wit:.85,ruse:'perchoir'}},
 {nom:'La Mère des Marteaux',mot:'Quand elle lève la masse, la terre attend',conseil:'Écarte-toi au cercle, puis frappe pendant qu\u2019elle relève la masse.',force:1.12,arme:'hammer',look:tenue9('viking','viking','cornes','foret','viking','claire','forge'),manner:{speed:1.02,calm:.95,guard:1,rush:.5,coeur:.9,wit:.8,ruse:'tonnerre',gout:{appuye:1.5}}},
 {nom:'Frère Silence',mot:'Il pare d\u2019abord. Il répond toujours',conseil:'Varie tes coups : il pare ceux que tu répètes.',force:1.14,arme:'sword',look:tenue9('croise','croise','blanc','hermine','croise','rosee','rempart'),manner:{speed:1.1,calm:.86,guard:1.45,rush:.35,coeur:.6,wit:1,ruse:'riposte'}},
 {nom:'Le Heaume sans Nom',mot:'Il a appris de tous les autres',conseil:'Il change de manière en plein combat. Change aussi.',force:1.16,arme:'sun',look:tenue9('or','couronne'in heads?'couronne':'droit','dragon','levant','rayon','braise','soleil'),manner:{speed:1.2,calm:.8,guard:1.25,rush:.6,coeur:.7,wit:1,ruse:'toutes',learns:true}}]
const primesLegende=[70,85,100,115,135,155,180,210]
const epreuves9={
 sansgarde:{texte:'sans jamais bloquer',vrai:f=>!f.garde},
 debout:{texte:'sans aller au tapis',vrai:f=>!f.tapis},
 vif:{texte:'en moins de deux minutes',vrai:f=>f.duree<120},
 parades:{texte:'avec deux parades parfaites',vrai:f=>f.parades>=2},
 gestes:{texte:'avec trois coups différents',vrai:f=>f.gestes.size>=3},
 brise:{texte:'en brisant une garde',vrai:f=>f.brise>0},
 sol:{texte:'en cognant au sol',vrai:f=>f.sol>0},
 tonneau:{texte:'avec un tonneau qui touche',vrai:f=>f.tonneaux>0}}
const jour9=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function defiDuJour(jour=jour9()){
 if(defiDuJour.vu?.jour===jour)return defiDuJour.vu
 let h=2166136261;for(const c of jour)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const r=n=>{h=Math.imul(h^h>>>15,2246822507)>>>0;h=(h^h>>>13)>>>0;return h%n},de=L=>L[r(L.length)]
 const mode=de(['duel','deux','paire','trois','melee','duel','deux']),arene=mode==='duel'?de(['all','x','z','marche','pont']):de(['all','x','z','marche']),arme=de(['sword','spear','axe','hammer','sword']),force=de(['chevalier','chevalier','duel']),condition=de(Object.keys(epreuves9)),graine=r(1e9)
 return defiDuJour.vu={jour,mode,arene,arme,force,condition,graine,titre:modeDe(mode).nom,texte:'gagne '+epreuves9[condition].texte,detail:courtNames[arene]+', '+{sword:'à l\u2019épée',spear:'à la lance',axe:'à la hache',hammer:'au marteau'}[arme]}
}
const crans9={ecuyer:0,chevalier:1,duel:2,maitre:3,legende:4},equipiers9=['Aubin Pied-Léger','Flore Belle-Garde','Garin Tient-Bon','Isaure Clair-Matin','Perrin du Grand-Pré','Oriane C\u0153ur-Franc'],fraterne9=()=>garrison.map(k=>k.look)
let dernierTirage=[]
const fiche9=(r,plus={})=>({nom:r.nom,look:r.look,arme:r.arme||'sword',maniere:{...r.manner,learns:false},force:niveaux[niveau],souffles:0,ruse:r.manner?.ruse,...plus})
function tirerRivaux(n,hasard=Math.random,equipe=false){
 const date=hasard!==Math.random,L=passants.filter(r=>r.look&&!(equipe&&r.look.armure==='email')&&(date||!dernierTirage.includes(r.nom))),out=[]
 for(let i=L.length-1;i>0;i--){const j=Math.floor(hasard()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
 for(const r of L)if(out.length<n&&(n>3||!out.some(o=>(o.arme||'sword')===(r.arme||'sword'))))out.push(r);for(const r of L)if(out.length<n&&!out.includes(r))out.push(r)
 if(!date)dernierTirage=out.map(r=>r.nom);return out
}
const allies9=(n,hasard=Math.random)=>{const noms=[...equipiers9].sort(()=>hasard()-.5),L=[tenue9('acier','droit','blanc','azur','ecu','claire','croix'),tenue9('argent','bec','panache','givre','targe','mer','soleil'),tenue9('email','barbute','ailes','azur','rond','rosee','rempart')].sort(()=>hasard()-.5)
 return Array.from({length:n},(_,i)=>({nom:noms[i],look:L[i],arme:['sword','spear','axe'][Math.floor(hasard()*3)],force:{ecuyer:.55,chevalier:.68,duel:.8,maitre:.95,legende:1}[niveau],souffles:1,maniere:{speed:1.05,calm:1.45,guard:1.25,rush:.35,coeur:.7,wit:.3}}))}
const doux9=()=>niveau==='ecuyer'?{calm:1.5}:{}
const rivaux9=(n,h,equipe)=>tirerRivaux(n,h,equipe).map(r=>{const f=fiche9(r);f.maniere={...f.maniere,calm:(f.maniere.calm||1)*(doux9().calm||1)};return f})
const tenaces9=L=>L.map((f,i)=>({...f,souffles:crans9[niveau]>=(i?2:1)?1:0})),equipe9=(n,h)=>({rivaux:tenaces9(rivaux9(n,h,true)),allies:allies9(n-1,h),souffle:2,secours:1,quota:crans9[niveau]>1?2:1})
const compositions={
 deux:h=>({rivaux:rivaux9(2,h),souffle:2,regain:25,quota:crans9[niveau]>3?2:1}),
 paire:h=>equipe9(2,h),
 trois:h=>equipe9(3,h),
 melee:h=>({rivaux:rivaux9(3,h).map(f=>({...f,souffles:1})),solo:true,souffle:1,quota:1}),
 lice:()=>lice9.monter()}
const delais9={ecuyer:.8,chevalier:.65,duel:.55,maitre:.46,legende:.4}
const vagues9=[[1,.4,80],[2,.4,60],[1,.7,100],[2,.55,75],[3,.4,60],[2,.7,90],[1,1.05,100],[3,.6,75],[2,1,95],[3,.85,90]]
const lice9={n:0,tenues:0,attente:0,equipe:[]}
{
 const L=lice9,decale=()=>({ecuyer:-.12,chevalier:0,duel:.16}[niveau]??0)
 const composer=n=>{const [k,f,v]=vagues9[min(n,vagues9.length)-1],plus=max(0,n-vagues9.length)*.04,force=clamp(f+decale()+plus,.3,1.16);return tirerRivaux(k).map((r,i)=>fiche9(r,{force,vie:Math.min(100,v+(i?0:10)+max(0,n-10)*4),maniere:{...r.manner,learns:false,calm:(r.manner?.calm||1)*(n<4?1.3:1.08)}}))}
 L.monter=()=>{L.n=1;L.tenues=0;L.attente=0;const c=composer(1);while(c.length<3)c.push({nom:'',look:null,arme:'sword',force:.4,souffles:0,absent:true});return {rivaux:c,souffle:2,quota:1,vagues:true,suite:()=>true,titre:()=>'Vague '+L.n}}
 L.finie=()=>{L.tenues=L.n;L.attente=2.6;const plein=a.hp;a.hp=min(maxHP,a.hp+(L.n%3?22:40));a.lastMeter=-1;a.tenue=1;if(a.corps){a.corps.sang=0;for(const z of spots9)if(a.corps.fer[z]>0)a.corps.fer[z]=min(places[z].fer,a.corps.fer[z]+1)}
  const relief9=L.n%3===0&&a.souffles<2;if(relief9){a.souffles++;a.reserve=max(a.reserve,a.souffles)}say('Vague '+L.n+' tenue'+(a.hp>plein?'  +'+(a.hp-plein)+' PV':'')+(relief9?'  et un souffle':''),2.2);tone(392,784,.3,'triangle',.1);cheer(1.3);signal('vague',{n:L.n,tenue:true})}
 L.entrer=()=>{
  L.n++;const c=composer(L.n),dispo=fighters.filter(p=>p!==a),h0=yaw,M=melee;M.quota=L.n>7?2:1;M.cfg.cran=min(4,1+(L.n>>2));M.delai=max(.42,.7-.03*L.n)
  c.forEach((f,i)=>{let x,z,R9=8.6;for(let k=0;k<14;k++){const w=h0+(i-(c.length-1)/2)*.55+(k%2?1:-1)*k*.22,X=a.x-R9*sin(w),Z=a.z-R9*cos(w),q=max(1,hypot(X,Z)/(radius-1.4));x=X/q;z=Z/q;if(level(x,z)<.05&&!platformAt(x,z,.6)&&hypot(x-a.x,z-a.z)>4)break}M.entrer(dispo[i],f,x,z)})
  M.vrai=null;M.cibler(dispo[0]);say('Vague '+L.n+(c.length>1?'  ·  ils sont '+(c.length===2?'deux':'trois'):''),1.9);tone(196,294,.4,'sawtooth',.05);signal('vague',{n:L.n})}
 listeners.push((name,e)=>{
  if(modeCourant!=='lice'||!melee.actif)return
  if(name==='round'){fighters.filter(p=>p.fiche9?.absent).forEach(melee.absent);say('Vague 1',1.8)}
  if(name==='tick'&&!(closing>0)&&!a.hors){if(L.attente>0){if((L.attente-=e.d)<=0)L.entrer()}else if(!fighters.some(p=>p!==a&&!p.hors))L.finie()}
 })
}
function lancerMode(cle,{niveau:n}={}){
 const m=modes9.find(m=>m.cle===cle);if(!m)return false
 if(niveaux[n]&&(m.niveaux.includes(n)||m.cle==='defi')){niveau=n;keep.set('niveau',n);const o=$('#rival');if(o)o.value=n}
 if($('#menu')?.open){oldPause=false;$('#menu').close()}
 if(roam?.active)roam.leave()
 bot=true;tour=null;contract=cle==='duel'?contract:null;foeLook=null;manner=null;skill=niveaux[niveau];modeCourant=m.cle;panoplies.garde=false;reset();return true
}
const ruelle9={arene:''}
{const avant=staging;staging=()=>{const s=avant();return s||(wire||foeLook&&!foeLook.passant&&!foeLook.melee&&!foeLook.legende?'':ruelle9.arene)}}
let defiEnCours=null
{const r0=reset;reset=(...x)=>{
 const special=!bot||wire||foeLook&&!foeLook.passant&&!foeLook.melee&&!foeLook.legende;ruelle9.arene='';defiEnCours=null
 if(wire?.equipe){equipe33.former();r0(...x);return}
 if(special){melee.quitter();if(!wire)modeCourant='duel';r0(...x);return}
 let quoi=modeCourant,hasard=Math.random
 if(quoi==='defi'){const d=defiEnCours=defiDuJour();quoi=d.mode;ruelle9.arene=d.arene;niveau9.force=niveau;niveau=d.force;let g=d.graine%2147483646+1;hasard=()=>(g=g*16807%2147483647)/2147483647}
 else if(compositions[quoi]&&wanted==='pont')ruelle9.arene='all'
 if(foeLook&&(foeLook.melee||foeLook.legende))foeLook=null
 if(quoi==='legendes'){const L=legendes9[min(annales.legendes,7)];melee.quitter();foeLook={name:L.nom,look:{...starter,...L.look},legende:L};manner=L.manner}
 else if(compositions[quoi]){const c=compositions[quoi](hasard);c.cran??=crans9[niveau];c.delai??=delais9[niveau];foeLook={name:c.rivaux[0].nom+(suite9[quoi]||''),look:{...starter,...c.rivaux[0].look},melee:true};manner=null;melee.former(c)}
 else{melee.quitter();if(defiEnCours){const q=tirerRivaux(1,hasard)[0];foeLook={name:q.nom,look:{...starter,...q.look},passant:q};panoplies.garde=true}}
 r0(...x);if(niveau9.force){niveau=niveau9.force;niveau9.force=''}
}}
const niveau9={force:''},suite9={deux:' et son acolyte',paire:' et son acolyte',trois:' et les siens',melee:' et deux autres'}
let faits9={gestes:new Set()}
const compteur9=()=>({debut:t,garde:0,tapis:0,parades:0,gestes:new Set(),brise:0,sol:0,tonneaux:0,desarme:0,ecu:true,duree:0,moi:0,recus:0})
listeners.push((name,e)=>{if(name!=='vaincu'||!melee.actif||!melee.cfg.regain||e.p===a||!(a.hp>0)||!melee.ennemis(a).length)return;const v=min(maxHP-a.hp,melee.cfg.regain);a.hp+=v;a.lastMeter=-1;a.tenue=1;say('Plus qu\u2019un !'+(v?'  +'+v+' PV':''),1.8)})
listeners.push((name,e)=>{
 const f=faits9
 if(name==='round'){faits9=compteur9();if(!bot)return
  if(foeLook?.legende){const L=foeLook.legende;skill=L.force;manner={...L.manner};if(b.gear)equip(b,L.arme);say(L.nom,2.6)}
  if(defiEnCours){const d=defiEnCours;if(!melee.actif){skill=niveaux[d.force]}if(a.gear&&a.outfit==='armure')equip(a,d.arme);say('Défi du jour  ·  '+d.texte,3.2)}
  else if(melee.actif&&!wire&&modeCourant!=='lice')say(modeDe(modeCourant).nom,2)
  el('#again',o=>{if(!tour&&!wire)o.textContent='Rejouer'})
  return}
 if(!bot||roam.active)return
 if(name==='tick'){if(a.guarding)f.garde+=e.d;f.duree=t-f.debut}
 else if(name==='tapis'&&e.p===a)f.tapis++
 else if(name==='parry'&&e.p===a)f.parades++
 else if(name==='style'&&e.p===a)f.gestes.add(e.k)
 else if(name==='break'&&e.q!==a&&e.p!==a&&e.p.cible!==undefined||name==='break'&&e.p===b)f.brise++
 else if(name==='hit'){if(e.q===a){f.moi+=e.points;if(e.kind==='lutte')f.sol++;if(e.kind==='barrel')f.tonneaux++}else if(e.p===a)f.recus+=e.points}
 else if(name==='disarm'&&e.p!==a)f.desarme++
 else if(name==='shield'&&e.p===a)f.ecu=false
})
const prix9={deux:75,paire:50,trois:60,melee:70},poidsNiveau={ecuyer:.6,chevalier:1,duel:1.3,maitre:1.6,legende:2}
{const base=payday;payday=e=>{
 if(paid||!bot||wire)return base(e)
 const m=modeCourant,d=defiEnCours,L=foeLook?.legende
 if(!melee.actif&&!L&&!d){const g=base(e);if(g&&e.win&&!tour&&!foeLook?.champion){const plus=niveau==='maitre'?25:niveau==='legende'?55:0;if(plus){purse.coins+=plus;savePurse();g.total+=plus;g.lines.push([nomsNiveaux[niveau],plus])}annales.gagnes.duel=(annales.gagnes.duel||0)+1;garderAnnales()}return g}
 paid=true;const lines=[]
 if(m==='lice'){const n=lice9.tenues;if(n)lines.push([n+(n>1?' vagues tenues':' vague tenue'),Math.round(n*9*(poidsNiveau[niveau]||1))]);if(n>=3)lines.push(['Paliers',20*Math.floor(n/3)]);if(!n)lines.push(['Vaillance',8]);if(n>annales.lice[niveau]){if(annales.lice[niveau])lines.push(['Nouveau record',15]);annales.lice[niveau]=n}}
 else if(L){const i=legendes9.indexOf(L);if(!e.win)lines.push(['Vaillance',20]);else if(i===annales.legendes){lines.push([L.nom,primesLegende[i]]);annales.legendes++}else lines.push(['Victoire',60])}
 else{const p=Math.round((d?prix9[d.mode]||40:prix9[m])*(d?poidsNiveau[d.force]:poidsNiveau[niveau]));lines.push(e.win?['Victoire',p]:e.draw?['Égalité',Math.round(p/2)]:['Vaillance',Math.round(p*.28)])}
 if(d&&e.win&&epreuves9[d.condition].vrai(faits9)&&annales.defi!==d.jour){annales.defi=d.jour;annales.defis++;lines.push(['Défi du jour',90])}
 if(e.win){if(a.hp>=10&&!e.draw)lines.push(['Vie restante',Math.floor(a.hp/10)*2]);annales.gagnes[d?'defi':m]=(annales.gagnes[d?'defi':m]||0)+1}
 garderAnnales();const total=lines.reduce((s,l)=>s+l[1],0);purse.coins+=total;purse.duels++;if(e.win)purse.wins++;savePurse();return lastGain={total,lines}
}}
listeners.push((name,e)=>{
 if(name!=='end'||!bot||wire)return
 const d=defiEnCours,L=foeLook?.legende,v=(s)=>setText('#verdict',s),encore=s=>el('#again',o=>o.textContent=s)
 if(modeCourant==='lice'&&melee.actif){v(lice9.tenues?'Tu as tenu '+lice9.tenues+(lice9.tenues>1?' vagues':' vague'):'La lice t\u2019a échappé');encore('Recommencer')}
 else if(L){if(e.win){const suite=legendes9[annales.legendes];v(annales.legendes>=8&&L===legendes9[7]?'Les huit Légendes sont tombées !':L.nom+' est à terre !');encore(suite?'Légende suivante':'Rejouer')}else encore('Retenter')}
 else if(d){const ok=e.win&&epreuves9[d.condition].vrai(faits9);if(e.win)v(ok?'Défi réussi !':'Gagné, mais pas '+epreuves9[d.condition].texte);encore(ok?'Rejouer':'Réessayer')}
 else if(melee.actif){if(e.win)v(modeCourant==='melee'?'Dernier debout !':'Victoire !');encore(e.win?'Rejouer':'Revanche')}
})
{const s0=fight.score;fight.score=()=>{
 if(!melee.actif&&!foeLook?.legende)return s0?.()
 if(foeLook?.legende)return a.hp>0?s0?.()||'':foeLook.legende.conseil
 if(modeCourant==='lice'){const r=annales.lice[niveau];return 'Record : '+max(r,lice9.tenues)+(max(r,lice9.tenues)>1?' vagues':' vague')+' · '+nomsNiveaux[niveau]}
 const n=melee.ennemis(a).length,q=n===1?'un rival':n===2?'deux rivaux':'trois rivaux';if(melee.cfg.solo)return n?'Il reste '+q+' debout':'Les trois autres sont à terre';const amis=melee.debout(0);return n?'Il reste '+q+' debout':a.hors||amis>1?amis+' des tiens debout':'Tous tes rivaux sont à terre'
}}
el('#play',o=>{const usual=o.onclick;o.onclick=(...x)=>{modeCourant='duel';if(foeLook?.melee||foeLook?.legende)foeLook=null;return usual?.(...x)}})
listeners.push((name,e)=>{if(name==='town'&&e.open){modeCourant='duel';defiEnCours=null}})
{const s=$('#rival');if(s?.append&&typeof Option==='function'&&typeof document.createElement==='function')for(const k of ['maitre','legende'])if(![...s.options||[]].some(o=>o.value===k))s.append(new Option(nomsNiveaux[k]+' · '+phrasesNiveaux[k].toLowerCase(),k))}
//@@ presente.js
'use strict'
const presente={vus:'',max:12,portes:{azur:22*PI/20,gueules:12*PI/20}}
const roles9={
 'Le Heaume Rouge':'Rival de toujours|38|61|2','Brune la Faucheuse':'Hache des basses terres|31|44|4','Odon Tête-de-Fer':'Marteau du Nord|27|45|1','Isabeau des Marais':'Lame des roseaux|35|47|3',
 'Le Taureau d\u2019Ambre':'Gladiateur des sables|52|70|6','S\u0153ur Acier':'Gardienne du vieux pont|40|49|5','Perceval Sans-Selle':'Lancier à pied|22|39|1','Mahaut Poing-Dur':'Lutteuse de foire|29|41|2',
 'Renart le Bref':'Ombre des ruelles|33|52|3','La Dame de Braise':'Flamme du Levant|47|58|7','Baudouin Double-Fond':'Tonnelier du port|19|40|1','Le Chevalier d\u2019Ivoire':'Orgueil de la cour|44|51|8',
 'Gisèle Casse-Noix':'Masse de la reine|36|50|2','Thierry des Brumes':'Guetteur du phare|30|42|4','Le Corbeau bleu':'Veilleur des tours|41|55|5','Aude Tout-Droit':'Bannière du roi|48|57|6',
 'Ysoir le Bûcheron':'Champion des forêts|54|78|3','Dame Alizée':'Championne des lances|58|76|5','Barnabé Tonnelet':'Champion du port|46|80|2','Fulmine l\u2019Éclair':'Championne des charges|63|79|7',
 'Gontran la Muraille':'Champion des remparts|66|81|9','Hersende Main-de-Fer':'Championne de lutte|69|84|6','Le Loup de Heaumebourg':'Champion de la ville|91|97|14',
 'Aldemar des Trois Ponts':'Première Légende|74|82|9','Ermeline la Pointe':'Deuxième Légende|80|87|11','Hurlin Brise-Garde':'Troisième Légende|88|95|12','Les Yeux de Braise':'Quatrième Légende|93|99|15',
 'Sire Corbin':'Cinquième Légende|101|106|18','La Mère des Marteaux':'Sixième Légende|112|116|21','Frère Silence':'Septième Légende|120|122|33','Le Heaume sans Nom':'Dernière Légende|144|144|144',
 'Kaede Sang-Froid':'Sabre du silence|42|53|5','Le Démon du Gué':'Terreur des passeurs|45|62|4','Dame Wen':'Générale des lances|51|60|8','Gueule-Ouverte':'Crocs du marais|34|54|2',
 'Le Gardien du Seuil':'Portier des tombeaux|49|56|7','Le Roi d\u2019Autrefois':'Couronne sans royaume|57|73|6','Renarde de Minuit':'Voleuse de victoires|39|59|3',
 'Aubin Pied-Léger':'Éclaireur de ta bannière|18|30|2','Flore Belle-Garde':'Rempart de ta bannière|26|37|3','Garin Tient-Bon':'Roc de ta bannière|24|35|1','Isaure Clair-Matin':'Lance de ta bannière|21|33|2','Perrin du Grand-Pré':'C\u0153ur de ta bannière|15|29|1','Oriane C\u0153ur-Franc':'Élan de ta bannière|28|40|4'}
const lirePalmares=s=>{const o=s||{},n=x=>Number.isFinite(+x)?max(0,Math.floor(+x)):0,L={};for(const [k,v] of Object.entries(o.eux&&typeof o.eux==='object'?o.eux:{}).slice(-90))if(Array.isArray(v))L[k]=[n(v[0]),n(v[1]),v[2]==null?null:n(v[2]),n(v[3]),n(v[4])];return {serie:n(o.serie),mieux:max(n(o.mieux),n(o.serie)),eux:L}},palmares=lirePalmares(keep.get('palmares',null))
{
 const P=presente,dom=typeof document.createElement==='function'&&!!document.body,garder=()=>keep.set('palmares',palmares)
 const brouille=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h}
 P.palme=(nom,gagnes)=>{
  const r=roles9[nom]?.split('|'),h=brouille(nom),e=palmares.eux[nom];let titre=r?.[0]||'',v,d,s
  if(r)[v,d,s]=[+r[1],+r[2],+r[3]];else if(gagnes){v=gagnes;d=0;s=0}else{d=12+h%40;v=Math.round(d*(.35+.003*((h>>>8)%100)));s=min(v,(h>>>16)%4)}
  if(e){v+=e[0];if(d)d+=e[1];s=e[2]??s}return {titre,v,d,s,toi:e?.[3]||0,lui:e?.[4]||0}
 }
 P.noter=(nom,gagne,face)=>{
  if(!nom)return;const L=palmares.eux,e=L[nom]??=[0,0,null,0,0];if(Object.keys(L).length>90)delete L[Object.keys(L)[0]]
  e[1]++;if(gagne){e[2]=(e[2]??+(roles9[nom]?.split('|')[3]||0))+1;e[0]++}else if(gagne===false)e[2]=0;if(face&&gagne!==undefined)e[gagne?4:3]++
 }
 const grades=[[100,'Légende vivante'],[60,'Gloire de Heaumebourg'],[40,'Orgueil des gradins'],[25,'Bras d\u2019acier'],[15,'Garde de fer'],[10,'Fine lame'],[6,'Main sûre'],[3,'Lame de la lice'],[1,'Jeune lame'],[0,'Nouvelle recrue']]
 P.monTitre=()=>annales.legendes>=8?'Fléau des Légendes':gala.book.titres?'Couronne du Grand Tournoi':laurels.titres?'Dragon des Huit Heaumes':grades.find(g=>purse.wins>=g[0])[1]
 P.nom=p=>p===a?knightName(purse.name):melee.actif?p.nom9||'Le Heaume Rouge':!foeLook?'Le Heaume Rouge':typeof foeLook.name==='string'?foeLook.name:knightName(foeLook.name)
 P.qui=p=>{
  const moi=p===a,M=melee.actif,ami=moi||M&&p.camp===0,solo=M&&melee.cfg.solo,F=moi||M?null:foeLook,L=F?.legende,nom=P.nom(p),look=moi?myLook():M?p.fiche9?.look&&{...starter,...p.fiche9.look}:F?.look
  const e=moi?{titre:P.monTitre(),v:purse.wins,d:purse.duels,s:palmares.serie,toi:0,lui:0}:wire&&!M?{...P.palme(nom,1),v:wire.k.wins,d:0,s:0}:P.palme(nom,F?.wins)
  if(!e.titre)e.titre=wire?online.get(wire.peer)?.ti||'En direct':'De passage en lice';const mot=moi?'':F?.champion?.motto||L?.mot||F?.passant?.mot||passants.find(r=>r.nom===nom)?.mot||''
  const role=moi?solo?'Toi':'En azur':ami?'À tes côtés':L?'Légende · '+(legendes9.indexOf(L)+1)+' sur 8':gala.playing?galaRounds[gala.round]:tour&&F?.champion?rounds[tour.at]:solo?'Chacun pour soi':modeCourant==='lice'&&M?'Vague '+lice9.n:'En gueules'
  return {p,moi,nom,...e,mot,role,camp:ami?'azur':'gueules',cape:look&&wares.cape.items[look.cape],blason:blasons[look?.blason]||blasons.croix,teinte:ami?blue:red}
 }
 {const base=payday;payday=e=>{const g=base(e);if(g){try{retenir(e)}catch{}}return g}}
 function retenir(e){
  const lice=modeCourant==='lice'&&melee.actif;if(!lice&&!e.draw){palmares.serie=e.win?palmares.serie+1:0;palmares.mieux=max(palmares.mieux,palmares.serie)}
  for(const p of fighters)if(p!==a&&!p.absent){const n=P.nom(p);if(lice){if(!p.hors)P.noter(n,true,true)}else if(melee.actif&&p.camp===0)P.noter(n,e.draw?undefined:e.win);else P.noter(n,e.draw?undefined:e.win?false:melee.cfg?.solo&&p.hors?undefined:true,!e.draw)}
  garder()
 }
 listeners.push((name,e)=>{if(name==='vaincu'&&modeCourant==='lice'&&melee.actif&&e.p!==a){P.noter(P.nom(e.p),false,true);garder()}
  if(name==='gala'&&e.phase==='resultat'&&!e.bout.p.me&&!e.bout.q.me){const w=e.bout.won,l=w===e.bout.p?e.bout.q:e.bout.p;P.noter(w.name,true);P.noter(l.name,false);garder()}})
 const hexa=c=>'#'+new T.Color(c).getHexString(T.SRGBColorSpace)
 const champ12=(()=>{const L=[],W=132,H=156,e=12,va=(...P)=>{const n=P.length-1;for(let i=1;i<=8;i++){const u=i/8,v=1-u,c=n===2?[v*v,2*u*v,u*u]:[v*v*v,3*u*v*v,3*u*u*v,u*u*u];L.push([0,1].map(k=>P.reduce((s,p,j)=>s+p[k]*c[j],0)))}};L.push([e,e+4]);va([e,e+4],[W*.25,e-1],[W/2,e+3]);va([W/2,e+3],[W*.75,e-1],[W-e,e+4]);L.push([W-e,H*.5]);va([W-e,H*.5],[W-e,H*.78],[W*.66,H*.92],[W/2,H-e]);va([W/2,H-e],[W*.34,H*.92],[e,H*.78],[e,H*.5]);return L.flatMap(([x,y])=>[(x-66)/41,(y-68)/41])})()
 P.ecu=(g,cape,b,couleur)=>{
  const W=132,H=156,forme=e=>{g.beginPath();g.moveTo(e,e+4);g.quadraticCurveTo(W*.25,e-1,W/2,e+3);g.quadraticCurveTo(W*.75,e-1,W-e,e+4);g.lineTo(W-e,H*.5);g.bezierCurveTo(W-e,H*.78,W*.66,H*.92,W/2,H-e);g.bezierCurveTo(W*.34,H*.92,e,H*.78,e,H*.5);g.closePath()}
  const metal=(a9,b9,c9)=>{const q=g.createLinearGradient(8,0,W-14,H*.9);q.addColorStop(0,a9);q.addColorStop(.48,b9);q.addColorStop(1,c9);return q},plat=(e,c)=>{forme(e);g.fillStyle=c;g.fill()},nuance=(c,k)=>{const q=new T.Color(c);k<0?q.multiplyScalar(1+k):q.lerp(new T.Color(0xffffff),k);return '#'+q.getHexString(T.SRGBColorSpace)}
  g.clearRect(0,0,W,H);plat(1,'#2a1205');plat(3,metal('#fff6c9','#e6a83c','#7c4410'));plat(7.5,metal('#8d5016','#d08c2a','#ffe7a2'));plat(11,'#2a1205')
  const plein=b.art.dessin&&b.art.dessin.champ.p!=='sans'&&armorial12.image(b.art,264,{champ:champ12,cle:'ecu',x:-66/41,y:-68/41,l:132/41,h:156/41}),reflet=()=>{const l=g.createLinearGradient(0,0,W*.8,H);l.addColorStop(0,'#fff7');l.addColorStop(.36,'#fff0');l.addColorStop(1,'#0006');g.fillStyle=l;g.fillRect(0,0,W,H);g.globalAlpha=.16;g.fillStyle='#fff';g.beginPath();g.ellipse(W*.26,H*.10,W*.62,H*.27,-.32,0,tau);g.fill();g.restore()}
  if(plein){g.save();forme(12.5);g.clip();g.drawImage(plein,0,0,W,H);reflet();return}
  g.save();forme(12.5);g.clip();const c1=cape?.main??couleur,c2=cape?.second??c1,champ=(c,x,w)=>{const q=g.createLinearGradient(0,0,W*.4,H);q.addColorStop(0,nuance(c,.16));q.addColorStop(.5,hexa(c));q.addColorStop(1,nuance(c,-.5));g.fillStyle=q;g.fillRect(x,0,w,H)};champ(c1,0,W);if(c2!==c1)champ(c2,W/2,W/2)
  g.strokeStyle='#ffffff14';g.lineWidth=1;for(let i=-H;i<W;i+=9)for(const s of [1,-1]){g.beginPath();g.moveTo(i,s>0?0:H);g.lineTo(i+H,s>0?H:0);g.stroke()}
  parade.embleme(g,b.art,25,27,82,b.color)
  reflet()
 }
 P.broder=function*(b){const D=b?.art?.dessin;if(!D)return;yield* D.champ.p!=='sans'?armorial12.broder(b.art,264,{champ:champ12,cle:'ecu',x:-66/41,y:-68/41,l:132/41,h:156/41}):armorial12.broder(b.art,224);yield* armorial12.broder(b.art,320)}
 const ecuDe=(f,cls)=>{const k=make('canvas',cls),g=k.getContext('2d');k.width=264;k.height=312;g.scale?.(2,2);P.ecu(g,f.cape,f.blason,f.teinte);return k}
 const dessins={laurier:'<path d="M12 21.500C5.500 19 3.500 12 5.500 5M12 21.500C18.500 19 20.500 12 18.500 5"/><path class="p" d="M5.300 8.200Q2 7 2.300 3.600q3.300 1 3 4.600zM4.700 12.600Q1.200 12.200.7 8.900q3.600.2 4 3.700zM6.200 17Q2.900 17.600 1.500 14.400q3.500-.6 4.700 2.600zM18.700 8.200Q22 7 21.700 3.600q-3.300 1-3 4.600zM19.300 12.600q3.500-.4 4-3.700-3.600.2-4 3.700zM17.800 17q3.300.6 4.700-2.600-3.500-.6-4.700 2.600z"/>',epees:'<path d="M3.500 2.500l13 14.500M20.500 2.500l-13 14.500M4 14.500l6 6M20 14.500l-6 6M7 17.500L3.500 21M17 17.500l3.500 3.500"/>',flamme:'<path class="p" d="M12.600 1.200c.6 4.600 6.200 6.600 6.200 12.900 0 4.600-3 7.900-6.800 7.900s-6.800-3.200-6.800-7.500c0-3.200 2-4.600 2.300-7.500 1.900.9 2.700 2.300 2.900 4 1.700-2.300 2.800-5.500 2.200-9.800z"/>'}
 const icone=k=>{const s=make('i','ico10');s.innerHTML='<svg viewBox="0 0 24 24">'+dessins[k]+'</svg>';return s},el5=(tag,cls,...k)=>{const e=make(tag,cls);e.append(...k.filter(x=>x!==null&&x!==''));return e}
 const chiffres=f=>!f.v&&!f.d?[['','Premier combat','epees']]:[[f.v,f.v>1?'victoires':'victoire','laurier'],...(f.d?[[f.d,f.d>1?'duels':'duel','epees']]:[]),...(f.d&&f.v>=f.d&&f.d>2?[['','Aucune défaite','flamme']]:f.s>1?[[f.s,'de suite','flamme']]:[])]
 P.chiffres=chiffres
 let toile=null;const plaques=[],lots={}
 function dresser(){
  if(!dom||toile)return;toile=make('div');toile.id='annonce';toile.setAttribute('aria-hidden','true')
  for(const c of ['azur','gueules']){const e=make('div','plaque '+c);toile.append(e);plaques.push(e)}
  lots.camp=make('div','camp9');lots.face=make('div','face9');toile.append(lots.camp,lots.face,make('i','passe','Touche pour passer'));document.body.append(toile)
 }
 const remplir=(q,f,{seul=false,amis=[]}={})=>{
  const corps=el5('div','',make('small','',f.role),make('strong','',f.nom),make('em','',f.titre),el5('p','chiffres9',...chiffres(f).map(([n,mot,k])=>el5('span','',icone(k),n===''?'':make('b','',String(n)),make('u','',mot)))))
  if(seul&&f.mot)corps.append(make('q','',f.mot));if(f.toi+f.lui)corps.append(make('s','','Entre vous : '+f.toi+' à '+f.lui));if(amis.length)corps.append(el5('p','amis9',...amis.map(o=>el5('span','',ecuDe(o),make('u','',o.nom)))))
  q.replaceChildren(ecuDe(f),corps);q.classList.toggle('long9',f.nom.length>18)
 }
 const montre=(i,on)=>plaques[i]?.classList.toggle('on',on),tait=()=>{montre(0,false);montre(1,false);for(const k in lots)lots[k].classList.remove('on')}
 P.tait=tait;P.scene=(oui,bref)=>{for(const p of fighters){const o=p.rond11??=p.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=!oui||!!bref}if(!dom)return;if(oui)dresser();document.body.classList.toggle('scene',oui);document.body.classList.toggle('breve',!!(oui&&bref));if(!oui&&toile)tait()}
 const camps9={1:'',2:'deux',3:'trois',4:'quatre'},ecrireCamp=(L,bleu)=>{if(!dom)return;const v=L.reduce((s,f)=>s+f.v,0);lots.camp.className='camp9 '+(bleu?'azur':'gueules');lots.camp.replaceChildren(...L.map(f=>ecuDe(f)),el5('div','',make('strong','',bleu?'Ton camp':'En face'),make('u','',v+(v>1?' victoires':' victoire')+' à '+(camps9[L.length]||L.length))))}
 const ecrireFace=()=>{if(!dom)return;const L=foeLook?.legende,m=modeDe(modeCourant),s=P.titre?.()||(melee.actif?m.nom:L?'Les Légendes':gala.playing?gala.theme.name:tour?'Tournoi des Huit Heaumes':'Duel');lots.face.replaceChildren(make('strong','',s),make('u','',gala.playing?galaRounds[gala.round]:tour?rounds[tour.at]:layouts[layout]||''))}
 const presents=()=>fighters.filter(p=>!p.absent),amis=()=>presents().filter(p=>p===a||melee.actif&&p.camp===0),eux=()=>presents().filter(p=>p!==a&&!(melee.actif&&p.camp===0))
 P.cle=()=>modeCourant+'|'+presents().map(P.nom).join('|')
 P.poser=(p,x,z,h)=>{Object.assign(p,{x,z,h,prevX:x,prevZ:z,floor:level(x,z)});p.root.position.set(x,p.floor,z);p.root.rotation.y=h;for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();if(p.elan9)Object.assign(p.elan9,{neuf:true,cle:null,vx:0,vz:0,lx:x,lz:z})}
 P.place=(camp,s=1,r=14.4)=>{const h=P.portes[camp];return [r*sin(h)+s*cos(h),r*cos(h)-s*sin(h),h]}
 const visibles=L=>{for(const p of fighters){const on=L.includes(p)&&!p.absent;p.root.visible=p.shadow.visible=on;if(!on)p.accents.stars.visible=p.accents.swipe.visible=false}}
 const degager=(x,z)=>{for(const o of barrels)if(o.state==='ground'&&hypot(o.x-x,o.z-z)<6.6){o.state='away';o.ecarte9=true}for(const L of [plinths,strays])for(const o of L)if(hypot(o.x-x,o.z-z)<6.6)o.root.visible=false},remettre=()=>{for(const o of barrels)if(o.ecarte9){o.ecarte9=false;if(o.state==='away')o.state='ground'}for(const L of [plinths,strays])for(const o of L)if(o.model&&!(o.ready>t))o.root.visible=true}
 P.degager=degager;P.remettre=remettre
 const bete=(p,on)=>{const q=pals.get(a);if(p!==a||!q||escorte.acte)return;if(on){q.avant9=[q.x,q.z,q.h,q.g.visible];const h=p.h,s=1.32,f=.38;q.x=p.x-s*cos(h)-f*sin(h);q.z=p.z+s*sin(h)-f*cos(h);q.h=h;q.y=level(q.x,q.z);q.g.visible=a.outfit==='armure'}else if(q.avant9){[q.x,q.z,q.h]=q.avant9;q.g.visible=q.avant9[3];q.avant9=null;q.y=level(q.x,q.z)}q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0)}
 P.bete=bete
 P.cadre=(p,{phi=0,D=4.6,y=.95,vise=1.36,cote=0,f=37}={})=>{const haut=clamp((1.2-camera.aspect)/.75),k=1+.42*haut,h=p.h+phi,o=p.sol9??p.floor,c=cote*(1-haut);return {p:[p.x-sin(h)*D*k,o+y,p.z-cos(h)*D*k],c:[p.x-cos(h)*c,o+vise-.42*haut,p.z+sin(h)*c],f:f+12*haut}}
 P.plans=(kind,avant=0)=>{
  const F=presents(),A=amis(),E=eux(),n=F.length,solo=melee.actif&&melee.cfg.solo,L=[],camps=solo?0:+(A.length>1)+ +(E.length>1);let rang=0
  const T9=L.temps=n>4?.336:.36,tous=floor((P.max-.05-avant)/T9),bout=avant?4.5:n>4?4.5:n===4&&!solo?4:5,libres=tous-bout-3*camps,lui=min(n===2?avant?6:12:8,floor(libres/(n+.1))),moi=min(n===2?avant?6:12:9,libres-lui*(n-1)),fin=bout*T9,dc=3*T9
  const plan=(quoi,d,o)=>{const de=L.length?L.at(-1).a:avant;L.push({quoi,d,de,a:de+d,...o})};L.debut=avant
  const un=p=>{const f=P.qui(p),i=+(f.camp!=='azur'),d0=(p===a?moi:lui)*T9,gros=parade.prises(p,d0,rang++,T9),g=gros.reduce((s,q)=>s+q.d,0),e0=Math.ceil(apparat.duree(p)/T9-.12)*T9,e=apparat.longue(p)?e0:min(d0-g,e0)
   plan('qui',g+e,{p,f,e,debut(){const [x,z,h]=P.place(f.camp);visibles([p]);degager(x,z);P.poser(p,x,z,h);tait();if(dom)remplir(plaques[i],f,{seul:n===2});this.k=-1;this.dit=0;this.H={};parade.ouvrir(p,f);if(i||p!==a)signal('entree',{acte:i&&E[0]===p?'gueules':'nom',p});this.tour(0)},
    tour(x){let j=0,s=0;while(j<gros.length&&x>=s+gros[j].d-1e-6)s+=gros[j++].d;if(j===this.k)return;parade.finir(p);this.k=j;this.x0=s
     if(j<gros.length)parade.tourner(p,gros[j],i);else{const [x,z,h]=P.place(f.camp);P.poser(p,x,z,h);bete(p,true);apparat.debut(p,e);if(!i&&p===a)signal('entree',{acte:'azur',p})}},
    pas(x,k){this.tour(x);const X=x-this.x0,la=this.k>=gros.length;if(la){apparat.pas(p,X,k);parade.heros(p,f,X,k,this.H)}else parade.pas(p,X,k);const S9=la?apparat.en:null
     if(!this.dit&&(la?X>(S9?.E.dit?(S9.E.dit-S9.t0)/S9.v:min(.22,d0*.1)):n>2&&x>.1)){this.dit=1;montre(i,true);if(!S9?.n18)parade.geste('plaque',1,()=>{foley(2400,900,.3,.1);foley(300,90,.18,.3)})}if(this.dit===1&&x>g+e-.14){this.dit=2;montre(i,false)}},
    vue(x){return this.k<gros.length?parade.vue(p,x-this.x0):parade.vueHeros(apparat.vue(p,x-this.x0,i?.92:p===a&&(escorte.avec||pals.get(a)?.g.visible)?escorte.cote:-.92),this.H)},fin(){parade.fermer(p);apparat.fin(p);bete(p,false);montre(i,false)}})}
  const camp=(L9,bleu)=>plan('camp',dc,{p:L9[0],debut(){const c=bleu?'azur':'gueules',M=L9.length,rang=[...L9];if(M>2)[rang[0],rang[1]]=[rang[1],rang[0]];visibles(rang);parade.ouvrir(L9[0],P.qui(L9[0]));parade.etendard.lacher();rang.forEach((p,i)=>{const u=i-(M-1)/2,[x,z,h]=P.place(c,1.1+u*1.62,14.5+.34*abs(u));P.poser(p,x,z,h+u*.1);apparat.camp(p,i)});this.m=rang[M>>1];this.o={x:rang.reduce((s,p)=>s+p.x,0)/M,z:rang.reduce((s,p)=>s+p.z,0)/M,h:P.portes[c],floor:0};degager(this.o.x,this.o.z);ecrireCamp(L9.map(P.qui),bleu);lots.camp?.classList.add('on');parade.geste('camp',1,()=>foley(1500,500,.34,.13));signal('entree',{acte:'camp'})},
   pas(x,k){for(const p of L9)apparat.campPas(p,x)},vue(x){return P.cadre(this.o,{phi:mix(-.36,.12,x/dc),D:mix(6.3,5.6,x/dc)+(L9.length>2?1.3*clamp((1.2-camera.aspect)/.75):0),y:mix(.5,.8,x/dc),vise:1.24,f:44})},fin(){for(const p of L9)apparat.fin(p);parade.fermer(L9[0]);lots.camp?.classList.remove('on')}})
  A.sort((p,q)=>(q===a)-(p===a)).forEach(un);if(A.length>1&&!solo)camp(A,true);E.forEach(un);if(E.length>1&&!solo)camp(E,false)
  plan('salut',fin,{fin(){this.face?.fin()}});return L
 }
 P.placer=depart=>{remettre();for(const [p,x,z,h] of depart)P.poser(p,x,z,h);for(const p of fighters){p.root.visible=p.shadow.visible=!p.absent}}
 P.face=()=>{ecrireFace();lots.face?.classList.add('on')}
 P.large=(aspect=camera.aspect)=>{
  const L=presents(),n=L.length,moy=f=>L.reduce((s,p)=>s+f(p),0)/n,m=[moy(p=>p.x),1.05+moy(p=>p.floor),moy(p=>p.z)],haut=clamp((1.2-aspect)/.75),f9=45+(n>2?14:8)*haut,ty=Math.tan(f9*PI/360),tx=ty*aspect;let choix=null
  for(let i=0;i<=11;i++)for(const f of i?[1,-1]:[1])for(const y of n>2?[1.5,2.4,3.3]:[.7])for(let D=6.4;D<17.5;D+=.85){
   const h=yaw+f*i*.09,o=[m[0]+sin(h)*D,m[1]+y,m[2]+cos(h)*D];if(hypot(o[0],o[2])>18.4)break;if(level(o[0],o[2])>o[1]-.7)continue
   const V9=L.map(p=>{const dx=p.x-o[0],dz=p.z-o[2],d=max(.1,-dx*sin(h)-dz*cos(h));return {p,d,x:(dx*cos(h)-dz*sin(h))/d/tx,y:(p.floor+1.75-o[1])/d,r:.62/d/tx}});if(V9.some(v=>v.d<2.6))continue
   const bas=atan2(y,D),vu=(v,h9)=>Math.tan(atan2(v.p.floor+h9-o[1],v.d)+bas)/ty
   let gene=0;V9.forEach((v,j)=>{gene+=max(0,abs(v.x)+v.r-.97)*4+max(0,-.9-vu(v,0))*2+max(0,vu(v,2.5)-1)*2;for(const w of V9.slice(j+1)){const e=abs(v.x-w.x)-.85*(v.r+w.r);if(e<0)gene+=min(1,-e/(v.r+w.r))*(abs(v.y-w.y)>.09?.45:1)}})
   const cout=i*.22+D*.16+(n>2?abs(y-2.4)*.12:0);if(choix&&gene*10+cout>=choix.note)continue
   for(const v of V9)for(let k=1;k<9;k++){const w=k/9;if(level(mix(o[0],v.p.x,w),mix(o[2],v.p.z,w))>mix(o[1],v.p.floor+1.4,w)){gene+=1;break}}
   const note=gene*10+cout;if(!choix||note<choix.note)choix={note,gene,p:o,c:m,f:f9,h,D,y}}
  return choix||{p:[m[0]+sin(yaw)*8,m[1]+1,m[2]+cos(yaw)*8],c:m,f:f9}
 }
 P.bref=()=>{if(!dom)return;const [A,B]=[amis().sort((p,q)=>(q===a)-(p===a)),eux()].map(L=>L.map(P.qui));remplir(plaques[0],A[0],{amis:A.slice(1)});if(B[0])remplir(plaques[1],B[0],{amis:B.slice(1)});montre(0,true);montre(1,true)}
 P.brefFin=()=>{montre(0,false);montre(1,false)}
 let pile=null
 listeners.push((name,e)=>{
  if(!dom||name!=='vague'||e.tenue||!melee.actif)return;if(!pile){pile=make('div');pile.id='billets9';pile.setAttribute('role','status');document.body.append(pile)}
  const L=eux().map(P.qui);pile.replaceChildren(...L.map((f,i)=>{const b=el5('div','billet9',ecuDe(f),el5('div','',make('strong','',f.nom),make('u','',f.titre+' · '+f.v+(f.v>1?' victoires':' victoire'))));b.style.setProperty('--i',i);return b}));clearTimeout(P.efface);P.efface=setTimeout(()=>pile.replaceChildren(),3800)
 })
 listeners.push(name=>{if((name==='round'||name==='town')&&pile)pile.replaceChildren();if(name==='round')entree.lever()})
}
//@@ apparat.js
'use strict'
const apparat={en:null,essai:null}
const entreesDe={'Brune la Faucheuse':'corbeaux','Odon Tête-de-Fer':'tambour','Isabeau des Marais':'petales','Le Taureau d\u2019Ambre':'geant','S\u0153ur Acier':'banniere','Perceval Sans-Selle':'foule','Mahaut Poing-Dur':'tambour','Renart le Bref':'cape','La Dame de Braise':'flammes','Baudouin Double-Fond':'foule','Le Chevalier d\u2019Ivoire':'petales','Gisèle Casse-Noix':'geant','Thierry des Brumes':'cape','Le Corbeau bleu':'corbeaux','Aude Tout-Droit':'banniere',
 'Ysoir le Bûcheron':'geant','Dame Alizée':'petales','Barnabé Tonnelet':'tambour','Fulmine l\u2019Éclair':'foudre','Gontran la Muraille':'statue','Hersende Main-de-Fer':'cape','Le Loup de Heaumebourg':'flammes',
 'Aldemar des Trois Ponts':'banniere','Ermeline la Pointe':'petales','Hurlin Brise-Garde':'geant','Les Yeux de Braise':'flammes','Sire Corbin':'ciel','La Mère des Marteaux':'foudre','Frère Silence':'statue','Le Heaume sans Nom':'corbeaux',
 'Kaede Sang-Froid':'petales','Le Démon du Gué':'flammes','Dame Wen':'banniere','Gueule-Ouverte':'foudre','Le Gardien du Seuil':'statue','Le Roi d\u2019Autrefois':'corbeaux','Renarde de Minuit':'cape',
 'Aubin Pied-Léger':'foule','Flore Belle-Garde':'banniere','Isaure Clair-Matin':'petales','Oriane C\u0153ur-Franc':'cape'}
const entrees9={}
{
 const A=apparat,P=presente,etape=(a0,a1,x)=>ease((x-a0)/(a1-a0)),alea=(m=1,n)=>n===undefined?Math.random()*m:m+(n-m)*Math.random(),riche=!R.software
 const neutre={w:0,a:[-.544,.165,-.37],b:[.558,.055,-.292],l:[-.337,.44],c:{},s:null},noms9c=['px','py','pz','rx','ry','rz','tx','ty','tz','bas']
 const film=(...K)=>{let was={...neutre};return K.map(([x,k])=>was={...was,w:1,v:0,...k,c:k.c?{...was.c,...k.c}:was.c,x})}
 const mainA=V(),mainB=V()
 function poser(p,F,X){
  let i=0;while(i<F.length-2&&X>F[i+1].x)i++;const m=F[i],n=F[i+1]||m,q=clamp((X-m.x)/max(.001,n.x-m.x)),u=n.v?q*q*(1.6-.6*q):ease(q),w=mix(m.w,n.w,u),me=p.mise9??={};for(const k of noms9c)me[k]=mix(m.c[k]||0,n.c[k]||0,u)*w
  me.s=w>.5?(u<.5?m.s:n.s)||null:null;const a9=m.a.map((v,j)=>mix(v,n.a[j],u)),b9=m.b.map((v,j)=>mix(v,n.b[j],u));me.a=a9;me.b=b9;me.w=w
  p.pose=w>.01?(A9,B9)=>{A9.lerp(mainA.set(...me.a),me.w);B9.lerp(mainB.set(...me.b),me.w)}:null;p.point=w>.01&&p.armed?[mix(-.337,mix(m.l[0],n.l[0],u),w),mix(.44,mix(m.l[1],n.l[1],u),w)]:null;return me
 }
 const lacher=p=>{p.pose=p.point=null;p.mise9=null}
 const piste=(K,X)=>{const n=K.length-1;if(X<=K[0][0])return K[0].slice(1);if(X>=K[n][0])return K[n].slice(1);let i=0;while(X>K[i+1][0])i++;const p=K[i],q=K[i+1],h=q[0]-p[0],u=(X-p[0])/h,v=1-u
  const pente=(k,j)=>{if(!k||k===n)return 0;const a9=(K[k][j]-K[k-1][j])/(K[k][0]-K[k-1][0]),b9=(K[k+1][j]-K[k][j])/(K[k+1][0]-K[k][0]);return a9*b9<=0?0:2*a9*b9/(a9+b9)}
  return p.slice(1).map((y,j)=>v*v*(1+2*u)*y+u*u*(3-2*u)*q[j+1]+h*u*v*(v*pente(i,j+1)-u*pente(i+1,j+1)))}
 const tenir=(p,G,X)=>{const m=p.mise9;if(!m)return;if(G.b)m.b=piste(G.b,X);if(G.a)m.a=piste(G.a,X);if(G.l&&p.point)p.point=piste(G.l,X);if(G.c){const c=piste(G.c,X);G.noms.forEach((k,i)=>{m[k]=c[i]})}if(G.s){let q=null;for(const o of G.s)if(X>=o[0])q=o;if(q)m.s=q.slice(1)}}
 {const c0=fight.corps,o9={};fight.corps=(p,d)=>{let o=c0?.(p,d);const m=p.mise9;if(!m)return o;if(!o){o=o9;for(const k of noms9c)o[k]=0}for(const k of noms9c)if(k!=='bas')o[k]+=m[k]||0;return o}}
 {const p0=fight.pieds;fight.pieds=p=>p.mise9?.s||p0?.(p)||null}
 {const an=animate;animate=(p,d)=>{if(p.mise9?.bas)p.bond=(p.bond||0)-p.mise9.bas;an(p,d)}}
 {const an=animate;animate=(p,d)=>{an(p,d);const q=p.cime9;if(q){p.plume.rotation.x+=q[0];p.plume.rotation.z+=q[1]}}}
 const secousse=v=>{A.tremble=max(A.tremble||0,v)},boum=(f=92,v=.34,l=.5)=>{tone(f,f*.42,l,'triangle',v);foley(380,80,l*.8,v*1.1)},clameur=v=>{for(const k of [0,1])tribunes.joie[k]=max(tribunes.joie[k],v)}
 const devant=(o,s=0,f=0)=>[o.x-f*sin(o.h)+s*cos(o.h),o.z-f*cos(o.h)-s*sin(o.h)]
 const poussiere=(x,z,o)=>{if(riche)fumees.poussiere?.(x,level(x,z),z,o)},onde=(x,z,r,f=.6)=>{if(riche)fumees.onde?.(x,level(x,z),z,r,f)}
 const bout=(p,s,v=V())=>p.sword.localToWorld(v.set(0,0,-(allonge9[p.weapon]||1.3)*mix(.22,1,s)))
 const canal=()=>{if(!audioOn())return null;try{const g=sound.createGain();g.gain.value=1;g.connect(master);const vers=(v,d)=>{try{const n=sound.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(max(.0001,g.gain.value),n);g.gain.exponentialRampToValueAtTime(max(.0001,v),n+d)}catch{}};return {g,taire:(d=.15)=>vers(0,d),rendre:(d=.01)=>vers(1,d)}}catch{return null}}
 A.monde=1;A.liste=entrees9;A.portee=()=>entrees9[purse.entree]?purse.entree:'base'
 A.de=p=>p===a?A.portee():entrees9[entreesDe[P.nom(p)]]?entreesDe[P.nom(p)]:'base'
 A.version=(cle,d)=>{const E=entrees9[cle];return E.court&&d<E.T-.2?E.court:E};A.longue=p=>p===a&&!!entrees9[A.de(p)].court;A.duree=p=>{const E=entrees9[A.de(p)];return E.court&&p!==a?E.court.T:E.T}
 A.debut=(p,d,cle=A.de(p))=>{
  A.fin();const E=A.version(cle,d),t0=clamp(E.T-d,0,E.bref),S=A.en={p,cle,E,d,t0,v:clamp((E.T-t0)/d,1,1.5),X:t0,x:p.x,z:p.z,h:p.h,sol:level(p.x,p.z),fait:{},arme:p.armed,bleu:P.qui(p).camp==='azur',look:p.look||(p===a?myLook():null)}
  S.une=(k,x,f)=>{if(S.X>=x&&!S.fait[k]){S.fait[k]=1;f()}};p.salute=0;p.sol9=p.floor;E.debut?.(p,S);A.pas(p,0,0);return S
 }
 A.pas=(p,x,k)=>{
  const S=A.en;if(!S||S.p!==p)return;const de=S.X;S.X=S.t0+x*S.v;const d=S.X-de;S.de=de;if(S.E.film)poser(p,S.E.film,S.X);S.E.pas?.(p,S,S.X,d);A.monde=S.lent??1;if(stage)stage.lent=A.monde;A.tremble=max(0,(A.tremble||0)-k*2.6);grains.vit(k)
 }
 A.vue=(p,x,cote)=>{
  const S=A.en,X=S?.X||0,T9=S?.E.T||2.6,o=S?{x:S.x,z:S.z,h:S.h,floor:S.sol}:p,u=clamp(X/T9),v=S?.E.vue?.(p,S,X,u)||{},r=P.cadre(o,{phi:-mix(.7,.36,ease(u)),D:mix(4.9,4.2,ease(u)),y:mix(.46,.72,u),f:39,cote,...v}),q=A.tremble||0
  if(v.oeil)r.p=v.oeil;if(v.but)r.c=v.but;if(v.haut)r.c[1]+=v.haut
  if(v.vers){r.c=[mix(r.c[0],v.vers[0],v.poids??1),mix(r.c[1],v.vers[1],v.poids??1),mix(r.c[2],v.vers[2],v.poids??1)]}
  if(q>.002){r.p[0]+=.12*q*sin(t*71);r.p[1]+=.12*q*sin(t*83+1);r.p[2]+=.12*q*sin(t*77+2)}return r
 }
 A.fin=p=>{const S=A.en;if(p)lacher(p);if(!S||p&&S.p!==p)return;S.E.fin?.(S.p,S);lacher(S.p);S.p.armed=S.arme;S.p.floor=level(S.p.x,S.p.z);S.p.cime9=null;A.en=null;A.tremble=0;A.jour=A.monde=1;if(stage)stage.lent=1;grains.fin()}
 const plomb={zenith:0x131a31,milieu:0x2c3757,bas:0x596079,halo:0x4d5980},clair={},teinteP=new T.Color()
 A.peindre=(jour=1,libre=1)=>{
  const n=libre?A.nuit||0:0,U=n>.004?skyDome?.material?.uniforms:null;if(U)for(const q in plomb)if(U[q]){(clair[q]??=new T.Color()).copy(U[q].value);U[q].value.lerp(teinteP.setHex(plomb[q]),n)}
  const nuit0=airs.uNight?.value;if(U)airs.uNight.value=max(nuit0,n*.8)
  const L=[hemi,sunMain,coolSun].filter(Boolean),avant=L.map(l=>l.intensity);L.forEach(l=>l.intensity*=jour*(libre?A.jour??1:1));animateCrowd();if(!parade.image())R.render(world,camera);L.forEach((l,i)=>l.intensity=avant[i]);if(U){airs.uNight.value=nuit0;for(const q in plomb)if(U[q])U[q].value.copy(clair[q])}
 }
 const levee=film([0,{w:0}],[.16,{w:0}],[.46,{a:[-.52,.3,-.34],b:[.46,1.0,-.26],l:[.05,1.36],c:{rx:.1,tx:.12}}],[1,{}])
 A.camp=(p,i)=>{p.retard9=i*.06};A.campPas=(p,x)=>poser(p,levee,x-(p.retard9||0))
 const grains={max:300,libre:0,A:null,m:null,fin(){this.vif=0;if(this.m)this.m.visible=false},vit(d){this.vif=max(0,(this.vif||0)-d);if(this.m)this.m.visible=this.vif>0},naitre(){},jette(){}}
 A.grains=grains
 if(riche){
  const matiere=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,fog:false,side:T.DoubleSide,uniforms:{uTemps:{value:0}},
   vertexShader:`attribute vec4 lieu,elan,genre,teinte;uniform float uTemps;varying vec2 q;varying vec4 c,m;
   void main(){float k=genre.x,t=genre.y,g=genre.z,vie=elan.w,age=uTemps-lieu.w;q=position.xy;if(age<0.||age>=vie){gl_Position=vec4(2.,2.,2.,1.);return;}
    float u=age/vie,A=1.,tour=g*6.2832;vec3 p=lieu.xyz,D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 e=vec2(t);c=vec4(teinte.rgb,1.);
    if(k<.5){p+=elan.xyz*age;p.y+=.55*age*age;p.xz+=.05*vec2(sin(age*13.+g*30.),cos(age*11.+g*40.))*u;e=t*vec2(.62,1.25)*(.45+.9*sin(3.1416*min(1.,u*.9+.12)));tour=.35*sin(age*9.+g*20.);A=smoothstep(1.,.35,u);}
    else if(k<1.5){p+=elan.xyz*age;p.y+=.2*age*age;p.xz+=.16*vec2(sin(age*3.+g*20.),cos(age*2.6+g*31.))*u;e*=1.-.5*u;tour=0.;A=smoothstep(0.,.1,u)*(1.-u)*(.6+.4*sin(uTemps*23.+g*60.));}
    else if(k<2.5){float a=genre.w+elan.z*age,r=mix(elan.x,elan.x*teinte.w,u*u);p+=vec3(cos(a)*r,elan.y*age+.08*sin(age*3.+g*30.),sin(a)*r);tour+=age*(2.+4.*g);e*=vec2(1.,.35+.65*abs(sin(age*(4.+3.*g)+g*9.)));A=smoothstep(0.,.08,u)*smoothstep(1.,.8,u);}
    else if(k<3.5){p+=elan.xyz*(1.-exp(-age*2.2))/2.2;p.y-=.62*age;p.x+=.2*sin(age*2.3+g*20.);tour=.9*sin(age*2.3+g*20.)+g*6.;e*=vec2(.34,1.2);A=smoothstep(1.,.75,u);}
    else if(k<4.5){e*=.9+.1*sin(uTemps*17.+g*40.);tour=0.;A=smoothstep(0.,.12,u)*smoothstep(1.,.6,u);}
    else if(k>5.5){p+=elan.xyz*age+vec3(.16*sin(age*1.1+g*30.),.07*sin(age*1.7+g*50.),.16*cos(age*.9+g*41.))*(k>7.5?1.8:1.);
     if(k<6.5){tour=0.;A=smoothstep(0.,.25,u)*smoothstep(1.,.6,u)*(.35+.65*pow(.5+.5*sin(uTemps*(1.3+2.*g)+g*60.),2.));}else if(k<7.5){tour=0.;A=smoothstep(0.,.3,u)*smoothstep(1.,.65,u);}
     else if(k<8.5){tour+=age*(.6+g);A=smoothstep(0.,.1,u)*smoothstep(1.,.8,u);}else{tour+=age*(1.6+3.*g);e*=vec2(.62,1.)*vec2(.3+.7*abs(sin(age*(2.6+2.*g)+g*9.)),1.);A=smoothstep(0.,.08,u)*smoothstep(1.,.82,u);}}
    else{p+=elan.xyz*(1.-exp(-age*1.6))/1.6;p.y-=.75*age*age*.6;tour+=age*(2.+4.*g);e*=vec2(1.,.35+.65*abs(sin(age*(4.+3.*g)+g*9.)));A=smoothstep(1.,.75,u);}
    float s=sin(tour),n=cos(tour);vec2 z=vec2(n*position.x*e.x-s*position.y*e.y,s*position.x*e.x+n*position.y*e.y);p+=D*z.x+H*z.y;vec4 v=viewMatrix*vec4(p,1.);c.a=A*smoothstep(.3,1.1,-v.z);m=vec4(k,u,g,0.);gl_Position=projectionMatrix*v;}`,
   fragmentShader:`uniform float uTemps;varying vec2 q;varying vec4 c,m;
   float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
   float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
   void main(){float k=m.x,u=m.y,g=m.z,r=length(q),a=0.,plein=1.;vec3 o=c.rgb;if(c.a<.004)discard;
    if(k<.5){float y=q.y*.5+.5,n=n2(vec2(q.x*2.2+g*9.,y*3.-uTemps*5.))-.5,l=.86*sqrt(max(0.,sin(3.1416*min(1.,pow(y,.6)*.94+.05))))*(1.-.4*y),d=1.-abs(q.x+n*.5*y)/max(l,.01);a=smoothstep(0.,.3,d)*smoothstep(1.02,.66,y);o=mix(vec3(.86,.07,.0),vec3(1.,.30,.015),smoothstep(.05,.5,d));o=mix(o,vec3(1.,.70,.20),smoothstep(.5,1.,d)*smoothstep(.8,.05,y));o=mix(o,o.bgr*vec3(.8,1.,1.25),c.r<.5?1.:0.);a*=min(1.,c.a*1.25);plein=.8;}
    else if(k<1.5){a=pow(max(0.,1.-r),2.)*c.a;o=mix(o,vec3(1.,.95,.8),smoothstep(.4,.05,r))*1.8;plein=.1;}
    else if(k>3.5&&k<4.5){a=pow(max(0.,1.-r),2.2)*c.a;plein=0.;}
    else if(k>2.5&&k<3.5){float x=abs(q.x),l=.9*sqrt(max(0.,1.-q.y*q.y))*(.72+.28*q.y);a=smoothstep(l,l-.12,x)*c.a;o*=.65+.5*smoothstep(.12,.0,x)+.25*step(.5,fract(q.y*7.+x*3.));}
    else if(k>5.5&&k<6.5){a=pow(max(0.,1.-r),2.4)*c.a;o=mix(o,vec3(1.,.97,.86),smoothstep(.35,.0,r))*1.5;plein=0.;}
    else if(k>6.5&&k<7.5){a=smoothstep(1.,.78,r)*(.7+.3*smoothstep(.45,.9,r))*c.a*.2;plein=.1;}
    else if(k>7.5&&k<8.5){float z=.62+.38*abs(cos(atan(q.y,q.x)*3.));a=smoothstep(z,z-.35,r)*c.a*.95;o*=1.1;}
    else if(k>8.5){float w=.72*sqrt(max(0.,1.-q.y*q.y))*(1.-.35*q.y),x=abs(q.x);a=smoothstep(w,w-.12,x)*c.a;o*=.72+.5*smoothstep(.10,.02,x)+.16*step(.5,fract(q.y*4.+x*3.));}
    else{float w=.62*sqrt(max(0.,1.-q.y*q.y))*(1.12-.42*q.y),x=abs(q.x);a=smoothstep(w,w-.1,x)*step(q.y,.93-.35*smoothstep(.2,0.,x))*c.a;o*=.72+.42*smoothstep(-1.,.7,q.y)-.18*smoothstep(.1,.0,x);}
    if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(o,1.)).rgb*a,a*plein);}`})
  const N=grains.max,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.instanceCount=N
  grains.A=['lieu','elan','genre','teinte'].map((nom,j)=>{const d=new Float32Array(N*4);if(!j)for(let i=0;i<N;i++)d[i*4+3]=1e6;const b=new T.InstancedBufferAttribute(d,4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,b);return b})
  const m=grains.m=new T.Mesh(g,matiere);m.frustumCulled=false;m.renderOrder=5;m.visible=false;world.add(m)
  const lin=new Map(),teinte=c=>{let q=lin.get(c);if(!q){const k=new T.Color(c);lin.set(c,q=[k.r,k.g,k.b])}return q}
  const liens=[]
  grains.suivre=fn=>{const P9=grains.A[0].array;let n=0;liens.forEach((l,i)=>{if(!l)return;const u=(t-l.de)/l.vie;if(u>=1){liens[i]=null;return}fn(l.s,u,l.x,l.y,l.z,(x,y,z)=>{P9[i*4]=x;P9[i*4+1]=y;P9[i*4+2]=z;n++})});if(n)grains.A[0].needsUpdate=true}
  grains.jette=(k,x,y,z,u,v,w,taille,vie,c=0xffffff,{angle=0,plus=1,dans=0,s}={})=>{const n=grains.libre,i=n*4;grains.libre=(n+1)%N;liens[n]=s===undefined?null:{s,x,y,z,de:t,vie};const L=[[x,y,z,t%3600+dans],[u,v,w,vie],[k,taille,alea(),angle],[...teinte(c),plus]];L.forEach((q,j)=>grains.A[j].array.set(q,i));for(const b of grains.A)b.needsUpdate=true;grains.vif=max(grains.vif||0,vie+dans)}
  grains.vit=d=>{grains.vif=max(0,(grains.vif||0)-d);m.visible=grains.vif>0;matiere.uniforms.uTemps.value=t%3600}
 }
 entrees9.base={name:'Le salut',price:0,note:'Deux pas, la lame devant la visière, et un regard droit dans les yeux.',T:3.1,bref:1.15,regard:1,
  film:film([0,{a:[-.6,.02,-.2],b:[.62,.0,-.2],l:[-.5,-.36],c:{}}],[.42,{}],[.84,{a:[-.62,.0,-.16],b:[.1,.72,-.5],l:[.02,1.5],c:{rx:.02,tx:-.12}}],[1.2,{c:{rx:-.08,tx:-.26,py:-.02}}],[1.46,{c:{rx:.08,tx:.1,py:.01}}],[1.74,{v:1,a:[-.66,.3,-.4],b:[.9,-.02,-.02],l:[-1.2,-.3],c:{ry:-.14,rx:.09,tx:.05,bas:.05,py:.0},s:[-.07,-.14,.12,.12]}],[3.1,{}]),
  debut(p,S){const [x,z]=devant(S,0,-.86);P.poser(p,x,z,S.h)},
  pas(p,S,X,d){const u=etape(0,.7,X)-etape(0,.7,X-d);if(u>0)move(p,S.h,.86*u);if(X>=.7&&!S.la){S.la=1;p.x=S.x;p.z=S.z}S.une('fer',.86,()=>{tone(1320,1290,.7,'sine',.07);tone(1980,1950,.5,'sine',.03)})
   S.une('fend',1.58,()=>{foley(2500,420,.24,.34);foley(700,1500,.16,.14)});S.une('campe',1.76,()=>{boum(84,.34,.4);secousse(.42);onde(S.x,S.z,1.7,.55);poussiere(S.x,S.z,{n:10,v:2,taille:.34,force:.42,haut:.4,rayon:.34});cheer(.9)});clameur(X>1.7?1.35:.9)},
  vue:(p,S,X,u)=>({phi:-mix(.74,.34,ease(clamp(X/2.7))),D:mix(4.7,4.3,ease(clamp(X/2.4)))-.16*etape(1.66,1.8,X),y:mix(.34,.6,ease(u)),vise:mix(1.32,1.4,u),cote:(S.bleu?-1:1)*(p===a&&escorte.avec?.5:.8),f:40})}
 A.outils={film,poser,piste,tenir,canal,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains}
}
//@@ pompes.js
'use strict'
{
 const A=apparat,P=presente,L=entrees9,{film,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,riche,grains}=A.outils
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold},emblemeDe=p=>blasons[(p===a?myLook():p.look)?.blason]||blasons.croix
 const objets={},cacher=o=>{o.visible=false;return o},hexa9=c=>'#'+new T.Color(c).getHexString(T.SRGBColorSpace),choc=(x,t0,h=.13,b=.22)=>x<t0?ease(1+(x-t0)/h):1-ease((x-t0)/b)
 const etoffe=(nx,ny,W,H)=>{
  const g=new T.BufferGeometry(),n=(nx+1)*(ny+1),I=[],U=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){U.push(i/nx,1-j/ny);if(i<nx&&j<ny){const q=j*(nx+1)+i;I.push(q,q+nx+1,q+1,q+1,q+nx+1,q+nx+2)}}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const c=document.createElement('canvas');c.width=W;c.height=H;const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;const m=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide,transparent:true,alphaTest:.5}));m.frustumCulled=false;m.castShadow=true;world.add(cacher(m))
  return {m,g,c,map,nx,ny,pose(fn){const P9=g.attributes.position.array;let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++,k+=3){const q=fn(i/nx,j/ny);P9[k]=q[0];P9[k+1]=q[1];P9[k+2]=q[2]}g.attributes.position.needsUpdate=true;lisser(g)}}
 }
 const peindre=(o,p,{fanion=false,taille=.6,haut=.42}={})=>{
  const g=o.c.getContext('2d'),W=o.c.width,H=o.c.height,c=capeDe(p),b=emblemeDe(p),or=hexa9(c.hem??gold);g.clearRect(0,0,W,H);g.save();g.beginPath();if(fanion){g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,H*.99);g.lineTo(W/2,H*.8);g.lineTo(0,H*.99)}else g.rect(0,0,W,H);g.clip()
  g.fillStyle=hexa9(c.main);g.fillRect(0,0,W,H);if(c.second!==undefined&&c.second!==c.main){g.fillStyle=hexa9(c.second);if(fanion)g.fillRect(W/2,0,W/2,H);else for(const x of [0,W*.5])g.fillRect(x,0,W*.25,H)}
  const e=W*.045;g.lineWidth=e;g.strokeStyle=or;g.lineJoin='miter';g.beginPath();if(fanion){g.moveTo(e*.9,-e);g.lineTo(e*.9,H*.955);g.lineTo(W/2,H*.755);g.lineTo(W-e*.9,H*.955);g.lineTo(W-e*.9,-e)}else{g.moveTo(-e,H-e*1.2);g.lineTo(W+e,H-e*1.2)}g.stroke()
  const n=b.art.length,q=W*taille*(fanion?1:.36)/n,x0=W/2-q*n/2,y0=H*haut-q*n/2;if(!armorial12.coller(g,b.art,x0-q*.4,y0-q*.4,q*(n+.8),{drap:c.main}))for(const [d,k] of [[q*.18,'#0005'],[0,hexa9(b.color)]]){g.fillStyle=k;for(let y=0;y<n;y++)for(let x=0;x<b.art[y].length;x++)if(b.art[y][x]==='#')g.fillRect(x0+x*q+d-.4,y0+y*q+d-.4,q+.8,q+.8)}
  g.restore();o.map.needsUpdate=true
 }
 A.broder=function*(cle,look){const o=cle==='banniere'?[256,.6]:cle==='cape'?[512,.62*.36]:null,b=blasons[look?.blason]||blasons.croix,c=wares.cape.items[look?.cape],n=b.art.length;if(o&&c&&b.art.dessin)yield* armorial12.broder(b.art,armorial12.finesse(o[0]*o[1]/n*(n+.8)),{drap:c.main})}
 const naitre={
  tambour(){const M=new Mason();M.lathe(0,0,0,[[.30,0],[.36,.05],[.40,.3],[.40,.42],[.36,.68],[.33,.74]],0x9a2a22,0,22);for(let i=0;i<11;i++){const h=i*tau/11,k=h+tau/22;for(const [u,v] of [[h,k],[k,h+tau/11]])M.strand([[.385*sin(u),u===h?.67:.07,.385*cos(u)],[.415*sin((u+v)/2),.37,.415*cos((u+v)/2)],[.385*sin(v),v===k?.07:.67,.385*cos(v)]],[.012,.012,.012],0xf2e2bc,0,4)}
   for(const y of [.05,.69])M.lathe(0,y,0,[[.375,-.045],[.41,-.03],[.41,.03],[.375,.045]],0xe5a93c,4,22);M.lathe(0,.72,0,[[.372,0],[.36,.035],[0,.05]],0xf4e6c8,0,22);M.lathe(0,-.02,0,[[.0,0],[.3,0],[.3,.03]],0x5a3320,3,18);for(let i=0;i<3;i++){const h=i*tau/3+.5;M.cyl(.27*sin(h),-.06,.27*cos(h),.035,.045,.14,0x6a3d24,3,7)}const g=cacher(group(world));M.build(g);objets.tambour=g
   objets.mailloches=[0,1].map(()=>{const N9=new Mason();N9.cyl(0,0,-.17,.017,.021,.44,0xc99a5c,3,7,{rx:PI/2});N9.ball(0,0,-.41,.072,.072,.085,0xf3e4c4,0,10);const q=cacher(new T.Group());N9.build(q);world.add(q);return q})},
  banniere(){const M=new Mason();M.cyl(0,1.64,0,.028,.036,3.3,0x8a5a34,3,9);M.lathe(0,3.28,0,[[.05,-.03],[.062,.02],[.03,.07],[.055,.12],[0,.3]],0xf0b848,4,9);M.cyl(0,3.08,-.02,.02,.02,1.22,0x8a5a34,3,7,{rz:PI/2});for(const f of [-1,1])M.ball(f*.63,3.08,-.02,.045,.045,.045,0xf0b848,4,8);M.lathe(0,0,0,[[0,-.22],[.04,-.02],[.045,.1]],0x5a5866,0,7);const g=cacher(group(world));M.build(g);objets.mat=g;objets.drapeau=etoffe(12,14,256,384)},
  manteau(){objets.manteau=etoffe(26,16,512,320)},
  socle(){const M=new Mason();M.lathe(0,0,0,[[.98,0],[1.0,.07],[.86,.12],[.8,.3],[.9,.36],[.92,.43],[0,.43]],0xcbbf9f,2,16);M.lathe(0,.2,0,[[.832,-.05],[.85,0],[.832,.05]],0xb3a582,2,16);const g=cacher(group(world));M.build(g);objets.socle=g
   const f=new T.IcosahedronGeometry(.1,0),q=f.attributes.position;for(let i=0;i<q.count;i++){const s=1+.5*sin(q.getX(i)*61+q.getY(i)*47+q.getZ(i)*83);q.setXYZ(i,q.getX(i)*s,q.getY(i)*s*.72,q.getZ(i)*s*.9)}f.computeVertexNormals()
   const m=new T.InstancedMesh(f,new T.MeshLambertMaterial({color:0xcdc2a6,flatShading:true}),64);m.frustumCulled=false;m.castShadow=true;m.count=0;world.add(cacher(m));objets.eclats=m},
  corbeaux(){
   const P9=[],N9=[],K9=[],I=[],A9=[],noir=[.020,.022,.036],encre=[.010,.011,.020],corne=[.36,.26,.12],clair9=[1,.80,.36],pt=(x,y,z,n=[0,1,0],c=noir,e=0)=>{const l=hypot(...n)||1;P9.push(x,y,z);N9.push(n[0]/l,n[1]/l,n[2]/l);K9.push(...c);A9.push(e);return P9.length/3-1},tri=(...k)=>I.push(...k)
   const tour9=(L,c)=>{let was=null;for(const [z,r,y=0] of L){const now=[];for(let k=0;k<=9;k++){const h=k*tau/9;now.push(pt(sin(h)*r,y+cos(h)*r*.92,z,[sin(h),cos(h),z<-.18?-.8:z>.1?.5:-.1],typeof c==='function'?c(z,h):c))}if(was)for(let k=0;k<9;k++)tri(was[k],now[k],was[k+1],was[k+1],now[k],now[k+1]);was=now}}
   tour9([[-.238,.036,.034],[-.215,.066,.036],[-.17,.090,.034],[-.12,.086,.022],[-.06,.090,.002],[.01,.106,-.014],[.08,.090,-.008],[.135,.052,.004],[.165,.020,.010]],(z,h)=>cos(h)<-.2?encre:noir);tour9([[-.345,.002,.010],[-.29,.020,.024],[-.225,.036,.032]],corne)
   for(const f of [-1,1]){const c0=pt(f*.080,.060,-.196,[f,.3,-.7],clair9);let was=null;for(let k=0;k<=7;k++){const h=k*tau/7,q=pt(f*(.074-.010*cos(h)),.060+.027*cos(h),-.194-.027*sin(h)+.004,[f,.3,-.7],clair9);if(was!==null)f>0?tri(c0,was,q):tri(c0,q,was);was=q}}
   {const q0=pt(0,.024,.12),L=[-.105,-.054,0,.054,.105].map((x,k)=>pt(x,.012,.335-.03*abs(k-2)));for(let k=0;k<4;k++)tri(q0,L[k],L[k+1]);const b0=pt(0,.012,.12,[0,-1,0],encre),M9=[-.105,-.054,0,.054,.105].map((x,k)=>pt(x,.002,.335-.03*abs(k-2),[0,-1,0],encre));for(let k=0;k<4;k++)tri(b0,M9[k+1],M9[k])}
   for(const f of [-1,1])for(const [dessus,c] of [[1,noir],[0,encre]]){
    const n=[0,dessus?1:-1,0],y=dessus?.030:.020,v=(x,z,e)=>pt(f*x,y,z,[f*.25*(e>1?1:.4),n[1],-.2],c,e),face=(a0,b0,c0)=>(f>0)===!!dessus?tri(a0,c0,b0):tri(a0,b0,c0)
    const a0=v(.045,-.10,1),b0=v(.045,.085,1),a1=v(.15,-.135,1),b1=v(.15,.105,1),a2=v(.26,-.13,1.4),b2=v(.26,.115,1.4),a3=v(.36,-.085,2),b3=v(.33,.10,2);for(const [p0,p1,p2,p3] of [[a0,a1,b0,b1],[a1,a2,b1,b2],[a2,a3,b2,b3]]){face(p0,p1,p2);face(p1,p3,p2)}
    for(let k=0;k<5;k++){const u=k/4,w=(k+1)/5,x0=mix(.36,.33,k/5),z0=mix(-.085,.10,k/5),x1=mix(.36,.33,w),z1=mix(-.085,.10,w),L=.205-.085*u,cap=.18+1.02*u,tx=(x0+x1)/2+L*cos(cap),tz=(z0+z1)/2+L*sin(cap)*.9,m0=v(x0,z0,2),m1=v(x1,z1,2),m2=v(tx,tz,2),m3=v((x0+x1)/2+L*.72*cos(cap)-.016*sin(cap),(z0+z1)/2+L*.72*sin(cap)+.018,2);face(m0,m2,m1);face(m2,m3,m1)}
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K9,3));g.setAttribute('aile',new T.Float32BufferAttribute(A9,1));g.setIndex(I)
   const mat=new T.MeshPhongMaterial({vertexColors:true,specular:0x3f5590,shininess:26,side:T.DoubleSide}),vol=objets.vol={value:0};mat.customProgramCacheKey=()=>'corbeau9';mat.onBeforeCompile=s=>{s.uniforms.uVol=vol;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aile;uniform float uVol;').replace('#include <begin_vertex>',`#include <begin_vertex>
    #ifdef USE_INSTANCING
    {float g=fract(sin(float(gl_InstanceID)*12.98)*43758.5),b=sin(uVol*(15.+5.*g)+g*40.),x=abs(position.x);if(aile>.5){transformed.y+=x*b*1.05+(aile>1.5?(x-.25)*sin(uVol*(15.+5.*g)+g*40.-1.)*1.2:0.);transformed.x*=1.-.22*abs(b);}transformed.y-=.03*b;}
    #endif`)}
   const m=new T.InstancedMesh(g,mat,46);m.frustumCulled=false;m.castShadow=true;m.count=0;world.add(cacher(m));objets.corbeaux=m},
  eclair(){const g=new T.BufferGeometry(),n=6*150;g.setAttribute('position',new T.BufferAttribute(new Float32Array(3*n),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(3*n),3));const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=6;world.add(cacher(m));objets.eclair=m}
 }
 if(riche)for(const k in naitre)if(k!=='corbeaux'||layered)coulisses.file.push(naitre[k])
 const pret=(...k)=>k.every(q=>objets[q])
 L.foule={name:'Salut à la foule',price:60,note:'Un tour sur toi, les bras au ciel, et les gradins lancent des fleurs.',T:3.3,bref:1.1,
  film:film([0,{w:0}],[.34,{a:[-.74,1.04,-.12],b:[.7,1.06,-.14],l:[-.5,1.25],c:{rx:.12,tx:.2}}],[2.2,{}],[2.6,{a:[-.34,.3,-.42],b:[.88,.34,-.06],l:[-1.35,.5],c:{rx:-.32,tx:-.14,py:-.05,bas:.05},s:[-.02,.16,.04,-.2]}],[3,{}],[3.3,{w:0,c:{rx:0,tx:0,py:0,bas:0}}]),
  pas(p,S,X){p.h=S.h+tau*etape(.3,2.2,X);S.une('fleurs',.2,()=>{if(riche)fumees.fleurs?.(S.x,S.z,{n:70,duree:.9,rayon:2.1});cheer(1.3)});S.une('ola',.5,()=>{tribunes.ola.prete=0;tribunes.lancerOla?.()});clameur(1.4)
   if(p.mise9&&X>.3&&X<2.3){const w=sin(X*11)*.13;p.mise9.a[0]-=w*.7;p.mise9.b[0]+=w*.7;p.mise9.a[1]+=abs(w)*.4;p.mise9.b[1]+=abs(w)*.4}},
  vue:(p,S,X,u)=>({phi:mix(-1.1,-.3,ease(u)),D:mix(5.6,4.6,ease(u)),y:mix(.5,1.5,ease(u)),f:41})}
 const temps=[.5,.92,1.34,1.55,1.76,2.32]
 L.tambour={name:'Tambour de guerre',price:90,note:'Six coups. Au dernier, toute l\u2019arène tape du pied.',T:3.4,bref:.85,
  debut(p,S){p.armed=false;const o=objets.tambour;if(!o)return;const [x,z]=devant(S,0,.86);o.position.set(x,level(x,z)+.1,z);o.visible=true;S.o=[x,z];objets.mailloches.forEach((m,i)=>{m.visible=true;p.hands[i].hand.add(m)})},
  film:film([0,{a:[-.2,.62,-.62],b:[.2,.62,-.62],c:{rx:-.05}}],[2.7,{}],[2.95,{a:[-.62,1.0,-.2],b:[.5,1.04,-.26],l:[0,1.4],c:{rx:.16,tx:.16}}],[3.4,{}]),
  pas(p,S,X,d){let q=[0,0];temps.forEach((k,i)=>{const v=choc(X,k)*(abs(X-k)<.24?1:0);if(i===5)q=q.map(o=>max(o,v));else q[i%2]=max(q[i%2],v)
    S.une('coup'+i,k,()=>{boum(i===5?66:88+(i%2)*10,i===5?.55:.36,i===5?.8:.42);secousse(i===5?1.3:.6);clameur(i===5?1.5:.9);if(S.o){onde(S.o[0],S.o[1],i===5?3.2:1.5,.7);poussiere(S.o[0],S.o[1],{n:i===5?16:6,v:i===5?3:1.6,taille:.3,haut:.4,rayon:.4})}if(i===5)cheer(1.5)})})
   const me=p.mise9;if(me&&X<2.62){me.a[1]-=.36*q[0];me.b[1]-=.36*q[1];me.py=-.04*max(...q);me.rx=-.06-.1*max(...q);me.ry=.1*(q[0]-q[1]);me.tx=.1-.12*max(...q)}objets.mailloches?.forEach((m,i)=>m.rotation.set(mix(.75,-.42,q[i]),i?.12:-.12,0))
   S.une('arme',2.72,()=>{p.armed=S.arme;objets.mailloches?.forEach(cacher);tone(1320,1290,.6,'sine',.05)});S.n=temps.filter(k=>X>=k).length},
  vue:(p,S,X)=>{const n=S.n||0,k=n?choc(X,temps[n-1],.01,.3):0;return {phi:[-.62,-.5,-.66,-.42,-.56,-.34,-.4][n],D:5.4-.16*n-.16*k,y:.62+.06*n,vise:1.26,f:39}},
  fin(p){if(objets.tambour)cacher(objets.tambour);objets.mailloches?.forEach(m=>{cacher(m);world.add(m)})}}
 const appuis=[.5,1.06,1.62,2.18]
 L.geant={name:'Pas de géant',price:120,note:'Vu du sable, chaque pas fait trembler la lice.',T:3.1,bref:1.02,
  debut(p,S){S.la=0;S.allee=0;const n=appuis.filter(k=>S.t0<k-.2).length,[x,z]=devant(S,0,-.86*n);S.n=n;P.poser(p,x,z,S.h)},
  film:film([0,{a:[-.74,.02,-.12],b:[.76,.0,-.1],l:[-1.1,-.42],c:{rx:-.03}}],[2.2,{}],[2.62,{a:[-.86,.52,.06],b:[.88,.52,.04],l:[-.9,.6],c:{rx:.2,tx:.24,py:.03}}],[3.1,{}]),
  pas(p,S,X,d){const L4=appuis.slice(4-S.n),u=L4.reduce((s,k)=>s+etape(k-.34,k,X),0)*.86,g=min(u-S.allee,.86*S.n-S.allee);if(g>0){move(p,S.h,g);S.allee+=g}
   L4.forEach((k,i)=>S.une('pas'+i,k,()=>{boum(58-3*i,.5,.62);secousse(.9+.15*i);onde(p.x,p.z,1.7+.3*i,.7);poussiere(p.x,p.z,{n:12,v:2.4,taille:.42,force:.55,haut:.5,rayon:.3});foley(420,90,.35,.3)}))
   const k=L4.findIndex(q=>X<q),v=L4.reduce((s,q)=>max(s,abs(X-q)<.3?choc(X,q,.2,.28):0),0),me=p.mise9;if(me){me.py-=.06*v;me.rz=(k%2?1:-1)*.09*(X<2.2?1:0)*(1-v);me.bas=.05*v}S.une('cri',2.4,()=>{tone(120,74,.55,'sawtooth',.05);tone(92,60,.6,'triangle',.16);cheer(1.3);clameur(1.4)})},
  vue(p,S,X){const k=S.bleu?1:-1,[x,z]=devant(S,.72*k,2.75),y=level(x,z)+.2,dx=p.x-x,dz=p.z-z,haut=clamp((1.2-camera.aspect)/.75),c=-k*(1-haut)*.36*.577*min(camera.aspect,1.75);return {oeil:[x,y,z],but:[p.x-dz*c,p.floor+mix(1.05,1.62,etape(1,2.6,X)),p.z+dx*c],f:60}}}
 L.petales={name:'Pluie de pétales',price:130,note:'Un tourbillon de pétales, aux couleurs de ta cape.',T:3.1,bref:1,
  film:film([0,{w:0}],[.6,{a:[-.42,.5,-.62],b:[.66,-.08,-.06],l:[-1.0,-.75],c:{ry:.12,tx:-.12,ty:.2}}],[1.75,{}],[2.1,{v:1,a:[-.74,.98,-.18],b:[.68,1.02,-.2],l:[-.15,1.38],c:{ry:0,rx:.16,tx:.2,ty:0}}],[2.75,{}],[3.1,{w:0,c:{rx:0,tx:0}}]),
  debut(p,S){const c=capeDe(p);S.teintes=[c.main,c.second??c.main,0xfff4f2,0xf6b9c8,c.hem??0xffd98a]},
  pas(p,S,X,d){p.h=S.h+.5*sin(PI*clamp(X/2));S.reste=(S.reste||0)+d*64;const y=S.sol;if(X<1.95)while(S.reste>1){S.reste--;grains.jette(2,S.x,y+alea(.05,.5),S.z,alea(.5,1.0),alea(.65,1.35),alea(2.3,3.7),alea(.05,.088),1.75,S.teintes[floor(alea(5))],{angle:alea(tau),plus:alea(1.3,2.5)})}
   [784,988,1175,1568].forEach((f,i)=>S.une('note'+i,.2+.17*i,()=>tone(f,f*.998,.7,'sine',.045)));S.une('gerbe',2.0,()=>{for(let i=0;i<64;i++){const h=alea(tau),v=alea(1.6,4.6);grains.jette(5,S.x,y+alea(.6,2),S.z,sin(h)*v,alea(.4,3.2),cos(h)*v,alea(.05,.09),alea(1.1,2),S.teintes[i%5])}foley(2600,900,.5,.16);tone(1175,1760,.4,'sine',.06);cheer(1.1)});clameur(1.1)},
  vue:(p,S,X,u)=>({phi:mix(-.95,-.3,ease(u)),D:mix(5.2,4.5,ease(u)),y:mix(.9,1.25,u),f:39})}
 L.banniere={name:'Porte-bannière',price:150,note:'Tu plantes ta bannière dans le sable : tes couleurs, ton emblème.',T:3.3,bref:1.05,
  debut(p,S){S.cote=S.bleu?1:-1;p.armed=false;if(!objets.mat)return;peindre(objets.drapeau,p,{fanion:true});const [x,z]=devant(S,S.cote*1.02,.1);S.o=[x,z];objets.mat.visible=objets.drapeau.m.visible=true;objets.mat.rotation.y=S.h},
  film:film([0,{a:[-.54,.1,-.3],b:[.54,.1,-.3]}],[1.6,{}],[1.95,{v:1,a:[-.6,.1,-.3],b:[.24,.9,-.46],l:[.16,1.42],c:{rx:.12,tx:.14}}],[2.75,{}],[3.3,{w:0,c:{rx:0,tx:0}}]),
  pas(p,S,X,d){
   const k=S.cote,leve=.62*ease(X/.4)*(1-ease((X-.52)/.12)),me=p.mise9,m=objets.mat;if(me&&X<1.75){const y=.72+leve*.8,q=k>0?'b':'a';me[q]=[k*.86,y,-.26];if(X<.75)me[k>0?'a':'b']=[k*.62,y-.42,-.36];me.rx=-.1*choc(X,.62,.14,.3);me.bas=.12*choc(X,.62,.14,.3)*(X<1.2?1:0);me.ry=-k*.16}
   S.une('plante',.64,()=>{boum(80,.42,.5);secousse(.9);if(S.o){onde(S.o[0],S.o[1],1.9,.7);poussiere(S.o[0],S.o[1],{n:16,v:2.2,taille:.36,haut:.8})}cheer(1.1)});S.une('claque',.92,()=>{foley(900,240,.34,.3);foley(500,160,.5,.2)});S.une('arme',1.7,()=>{p.armed=S.arme;tone(1320,1290,.6,'sine',.05)});clameur(X>.6?1.3:.6)
   if(!m||!S.o)return;const y0=level(...S.o)+leve+(X<.64?.12:0);m.position.set(S.o[0],y0,S.o[1]);const chute=etape(.72,1.3,X),cx=cos(S.h),sx=sin(S.h);objets.drapeau.pose((u,v)=>{const x=(u-.5)*1.14,w=v*chute,o=((.045+.11*v)*(1+sin(X*5.2-v*3.6+u*2.2))+.08*v*(1+sin(X*3.1)))*chute,y=y0+3.04-1.72*w-.02*sin(u*PI*4)*(1-chute),f=-.075-o-.035*(1-chute)*(1+cos(v*40));return [S.o[0]+x*cx-f*-sx,y,S.o[1]-x*sx+f*cx]})},
  vue:(p,S,X,u)=>({phi:mix(-.5,-.24,ease(u)),D:mix(5.9,5.3,ease(u)),y:mix(.5,.9,u),vise:1.5,cote:(S.bleu?-1:1)*.66,f:43}),
  fin(){if(objets.mat){cacher(objets.mat);cacher(objets.drapeau.m)}}}
 const profil=v=>v<.07?.03+4.4*v:v<.2?.34+.5*(v-.07):v<.3?.405-.4*(v-.2):v<.46?.365+2.1*(v-.3)*(1-.35*(v-.3)/.16):.62+.4*(v-.46)
 L.cape={name:'Le manteau jeté',price:180,note:'Une silhouette sous un grand manteau. Puis le manteau s\u2019envole.',T:3,bref:.55,
  debut(p,S){if(!objets.manteau)return;peindre(objets.manteau,p,{taille:.62,haut:.66});objets.manteau.m.visible=true;S.cache=1},
  film:film([0,{a:[-.62,.08,-.14],b:[.6,.2,-.04],l:[0,1.62],c:{rx:-.1,tx:-.2}}],[1.02,{}],[1.32,{v:1,a:[-.78,.92,-.14],b:[.82,1.0,-.06],l:[-.5,1.2],c:{rx:.18,tx:.18}}],[1.95,{}],[2.35,{a:[-.6,.12,-.3],b:[.6,.2,-.4],l:[-.6,.3],c:{rx:0,tx:0}}],[3,{w:0}]),
  pas(p,S,X,d){
   S.une('leve',.72,()=>foley(700,1700,.24,.3));S.une('parait',.84,()=>{S.cache=0;p.cape.reset?.()});S.une('vole',.95,()=>{foley(1500,260,.5,.34);cheer(1.2);secousse(.4)});clameur(X>.8?1.35:.35);if(riche)p.root.visible=!S.cache||!objets.manteau;p.shadow.visible=true
   const o=objets.manteau;if(!o)return;o.m.visible=X<1.75;if(X>=1.75)return
   const k=ease((X-.72)/.2),m=clamp((X-.8)/.86),M2=m*m*(1.7-.7*m),cx=cos(S.h),sx=sin(S.h),px=1.95*M2,py=1.35+2.5*sin(PI*.62*M2)*M2,pz=-4.7*M2,souffle=1+.018*sin(X*7)
   o.pose((u,v)=>{const w=(u*2-1),h=w*PI,r=profil(v)*souffle*(1+.055*v*cos(h*8+v*3)),x0=sin(h)*r,y0=2.5-2.47*v,z0=-cos(h)*r*(v<.2?1.02:.95)-.02,n=sin(X*13+v*5+w*3),x1=px+w*1.5+.14*n*v,y1=py+(.5-v)*2.3+.16*sin(X*11+w*4),z1=pz-1.15+.22*sin(X*9-v*4+w*2.4)-.3*(1-w*w)*(1-m),x=mix(x0,x1,k),y=max(S.sol+.02-S.sol,mix(y0,y1,k)),z=mix(z0,z1,k);return [S.x+x*cx+z*sx,S.sol+y,S.z-x*sx+z*cx]})},
  vue:(p,S,X,u)=>({phi:mix(-.5,-.38,ease(u)),D:mix(5.2,4.7,ease((X-.7)/1.4)),y:mix(.7,1.05,u)}),
  fin(p){if(objets.manteau)cacher(objets.manteau.m);p.root.visible=true}}
 L.compagnon={name:'À deux',price:200,note:'Ton compagnon bondit par-dessus le sable et te rejoint.',T:3.4,bref:.5,
  debut(p,S){p.armed=false;const q=p===a?pals.get(a):null;S.q=q&&q.kind!=='seul'?q:null;if(S.q)S.q.joy=0},
  film:film([0,{w:0}],[.9,{w:0,c:{ty:0}}],[1.3,{a:[-.6,.05,-.2],b:[.5,-.1,-.42],c:{bas:.26,rx:-.24,ry:-.2,tx:-.02,ty:-.3},s:[-.04,-.26,.06,.3]}],[2.15,{}],[2.6,{a:[-.62,.14,-.3],b:[.46,1.0,-.28],l:[.02,1.36],c:{bas:0,rx:.1,ry:0,tx:.12,ty:0},s:[0,0,0,0]}],[3.4,{}]),
  pas(p,S,X,d){
   S.une('arme',2.3,()=>{p.armed=S.arme;tone(1320,1290,.6,'sine',.05)});clameur(X>1?1.3:.6);const me=p.mise9;if(me&&X>1.3&&X<2.2)me.b[1]+=.04*sin(X*15);const q=S.q;if(!q){S.une('siffle',.3,()=>tone(1400,2100,.22,'sine',.06));return}
   const vole=flyers.includes(q.kind),B=q.bete,cote=S.bleu?-1:1;if(me&&cote<0&&X<2.3){const k=me.a;me.a=[-me.b[0],me.b[1],me.b[2]];me.b=[-k[0],k[1],k[2]];for(const j of ['ry','ty','tz','rz','px'])me[j]*=-1;if(me.s)me.s=[me.s[2]*-1,me.s[3],me.s[0]*-1,me.s[1]]}let s,f,y=0;if(X<1.22){const u=clamp((X-.12)/.72),k=ease((X-.62)/.6);s=mix(-cote*3.3,-cote*1.15,u);f=mix(1.7,1.2,u);s=mix(s,cote*.98,k);f=mix(f,.62,k);y=k>0&&k<1?1.05*sin(PI*k):0}else{s=cote*.98;f=.62}
   if(vole){const w=1-ease((X-.2)/1.1);s=cote*mix(.98,2.6*cos(X*4),w);f=.62+2.0*sin(X*4)*w;y=1.7*w}
   const [x,z]=devant(S,s,f),x0=q.x,z0=q.z;q.x=x;q.z=z;q.y=level(x,z)+y;const v=hypot(x-x0,z-z0)/max(d,.001);q.h+=angleDiff(X<1.18?atan2(x0-x,z0-z):X<2.2?angle(q,p):S.h-cote*.2,q.h)*min(1,d*(X<1.18?14:6));S.une('saute',.64,()=>{foley(900,1500,.16,.12)});S.une('pose',1.22,()=>{poussiere(x,z,{n:9,v:1.5,taille:.24});q.joy=1.4;cheer(1.2);S.pattes=2})
   if(S.pattes&&B?.pieds){S.pattes--;B.vol=0;for(const f of B.pieds){f.x=null;f.u=null}}
   if(B){const w=B.veut;w.vol=y>.12?1:0;w.assis=X>1.9&&X<9?1:0;w.couche=w.dodo=0;w.joie=X>1.2&&X<2.4?1:0;B.calme=B.sage=false;B.vise=X>2.3?oeillade9(B,...camera.position):oeillade9(B,p.x,p.floor+1.5,p.z)}
   q.g.visible=true;q.g.position.set(q.x,q.y+(X>1.25&&X<2.1&&!vole?.12*abs(sin(X*11)):0),q.z);q.g.rotation.set(0,q.h,0);q.gait.uGait.value.set((q.step=(q.step||0)+v*d*5),min(.7,v*.2),.4,0)},
  vue:(p,S,X,u)=>({phi:mix(-.42,-.3,ease(u)),D:mix(5.2,4.5,ease(u)),y:mix(.5,.85,u),vise:1.16,cote:(S.bleu?-1:1)*.5,f:41}),fin(){}}
 L.flammes={name:'Lame de feu',price:240,note:'Ton arme s\u2019embrase, de la garde à la pointe.',T:3.4,bref:.75,
  film:film([0,{w:0}],[.42,{a:[-.64,-.02,-.16],b:[.5,.5,-.56],l:[.12,1.3],c:{ry:-.12,tx:.02,ty:-.3}}],[1.24,{c:{tx:.16}}],[1.55,{a:[-.62,.16,-.2],b:[.42,1.04,-.24],l:[.05,1.4],c:{ry:0,rx:.14,tx:.2,ty:-.1}}],[2.05,{}],[2.3,{v:1,b:[.3,.2,-.86],l:[.2,-.3],c:{rx:-.3,ry:.24,bas:.12,tx:.12,ty:0},s:[0,.2,0,-.32]}],[2.75,{}],[3.4,{b:[.6,.3,-.44],l:[-.34,.62],c:{rx:0,ry:0,bas:0,tx:.04},s:[0,0,0,0]}]),
  pas(p,S,X,d){
   const front=etape(.5,1.2,X);if(!p.armed)return;p.flash=front>.02?.13+.04*sin(X*31)+(X>2.2&&X<2.4?.2:0):0
   S.une('siffle',.5,()=>{foley(3400,900,.7,.2);tone(300,900,.6,'sawtooth',.018)});S.une('gerbe',1.5,()=>{foley(600,200,.6,.36);cheer(1.2);for(let i=0;i<34;i++){const q=bout(p,alea(.3,1));grains.jette(1,q.x,q.y,q.z,alea(-1.3,1.3),alea(.6,2.8),alea(-1.3,1.3),alea(.018,.036),alea(.8,1.7),0xff8a2a)}});S.une('fend',2.12,()=>{foley(2600,300,.3,.4);foley(500,160,.5,.3);secousse(.5)});clameur(X>1.4?1.4:.8)
   S.reste=(S.reste||0)+d*(X>2.05&&X<2.45?330:250)*front;while(S.reste>1){S.reste--;S.s=alea(0,front);const q=bout(p,S.s),k=S.reste%5<1;if(k)grains.jette(1,q.x,q.y,q.z,alea(-.35,.35),alea(.5,1.5),alea(-.35,.35),alea(.014,.028),alea(.5,1.1),0xff9a3a);else grains.jette(0,q.x,q.y+.03,q.z,alea(-.1,.1),alea(.35,.95),alea(-.1,.1),alea(.11,.21),alea(.26,.5),0xffffff,{s:S.s})}
   grains.suivre?.((s,u,x0,y0,z0,poser)=>{const q=bout(p,s),k=.45*u;poser(mix(q.x,x0,k),mix(q.y+.03,y0,k),mix(q.z,z0,k))})
   S.lueur=(S.lueur||0)-d;if(front>.1&&S.lueur<0){S.lueur=.07;const q=bout(p,.55);grains.jette(4,q.x,q.y,q.z,0,0,0,.8,.2,0x4a1804)}},
  vue:(p,S,X,u)=>({phi:mix(-.3,-.62,ease(u)),D:X>2.1?5.0-.3*etape(2.1,2.3,X):mix(5.1,4.8,u),y:mix(.95,.7,ease(u)),vise:1.34,f:38}),fin(p){p.flash=0}}
 const oiseau=new T.Object3D()
 L.corbeaux={name:'Vol de corbeaux',price:280,note:'Une nuée noire se pose, tournoie, et se défait sur toi.',T:3.2,bref:.45,
  debut(p,S){S.vols=[];S.nue=!!objets.corbeaux;for(let i=0;i<46;i++)S.vols.push({w:alea(tau),r:alea(.26,.74),y:alea(.1,2.45),v:alea(6.5,9.5)*(i%9?1:-1),d:alea(tau),e:alea(3.4,7.5),m:alea(1.4,5.4),k:alea(.0,.3)});if(objets.corbeaux){objets.corbeaux.visible=true;objets.corbeaux.count=46;objets.vol.value=0}},
  film:film([0,{a:[-.34,.3,-.5],b:[.34,.3,-.5],c:{bas:.24,rx:-.4,tx:-.3},s:[-.04,-.2,.06,.24]}],[1.0,{}],[1.55,{a:[-.86,.6,.1],b:[.86,.66,.06],l:[-.9,.9],c:{bas:0,rx:.16,tx:.12},s:[0,0,0,0]}],[2.3,{}],[3.2,{w:0,c:{rx:0,tx:0}}]),
  pas(p,S,X,d){
   if(riche&&S.nue)p.root.visible=X>.78;for(let i=0;i<7;i++)S.une('cri'+i,.1+i*.2+.05*(i%3),()=>{const f=alea(560,720);tone(f,f*.62,.15,'sawtooth',.035);foley(1700,700,.12,.1)});S.une('parait',.74,()=>{for(let i=0;i<16;i++)grains.jette(3,S.x+alea(-.5,.5),S.sol+alea(.3,2.3),S.z+alea(-.5,.5),alea(-.8,.8),alea(-.2,1),alea(-.8,.8),alea(.14,.24),alea(.5,.9),0x14151f);poussiere(S.x,S.z,{n:16,v:1.3,taille:.6,force:.75,haut:1.6,rayon:.5,vie:.8,teinte:[.05,.052,.075]})});S.une('defait',1.0,()=>{foley(2200,500,.6,.36);cheer(1.1);secousse(.5);for(let i=0;i<30;i++){const h=alea(tau),v=alea(.6,3);grains.jette(3,S.x,S.sol+alea(.6,2.2),S.z,sin(h)*v,alea(.2,2),cos(h)*v,alea(.07,.12),alea(1.6,2.8),0x20222f)}});clameur(X>1?1.2:.2);A.nuit=.32*(1-ease((X-.9)/.9))
   const m=objets.corbeaux;if(!m)return;objets.vol.value+=d;S.vols.forEach((o,i)=>{const e=1-ease((X-o.k)/.42),b=max(0,X-.98-o.k*.25);o.w+=o.v*d*(1-.75*clamp(b*2.2));const w=o.w,r=(o.r+.46*etape(.6,.8,X))*(1+3.4*e)+b*o.e*(1+b),x=S.x+sin(w)*r+sin(o.d)*b*o.e*.7,z=S.z+cos(w)*r+cos(o.d)*b*o.e*.7,y=S.sol+o.y+4.6*e*e+.12*sin(X*9+i)+b*o.m*(1+.5*b);const dx=x-(o.x??x),dy=y-(o.Y??y),dz=z-(o.z??z);o.x=x;o.Y=y;o.z=z
     oiseau.position.set(x,y,z);if(hypot(dx,dz)>1e-5)oiseau.rotation.set(clamp(atan2(dy,hypot(dx,dz)),-.9,.9),atan2(-dx,-dz),-.35*Math.sign(o.v)*(1-clamp(b)),'YXZ');oiseau.scale.setScalar(.72+.14*(i%5)/4);oiseau.updateMatrix();m.setMatrixAt(i,oiseau.matrix)});m.instanceMatrix.needsUpdate=true;m.visible=X<3.1},
  vue:(p,S,X,u)=>({phi:mix(-.7,-.38,ease(u)),D:mix(5.6,4.4,ease((X-.5)/2)),y:mix(.6,1,u),f:40}),
  fin(p){if(objets.corbeaux){objets.corbeaux.count=0;cacher(objets.corbeaux)}p.root.visible=true;A.nuit=0}}
 const IMPACT=.82
 L.ciel={name:'Tombé du ciel',price:320,note:'Un point dans le ciel. Puis toi, et le sable tremble.',T:3.2,bref:.2,dit:.98,
  debut(p,S){p.floor=S.sol+16},
  film:film([0,{a:[-.86,.98,.12],b:[.74,1.1,.1],l:[.3,1.2],c:{rx:.06,tx:-.3}}],[IMPACT,{v:1,a:[-.66,.5,.24],b:[.36,-.2,-.5],l:[-.2,-.62],c:{bas:.34,rx:-.5,tx:-.1},s:[-.06,-.26,.08,.3]}],[1.4,{}],[2.0,{a:[-.56,.12,-.3],b:[.6,.1,-.36],l:[-.4,.3],c:{bas:0,rx:.04,tx:.1},s:[0,0,0,0]}],[2.4,{b:[.44,1.02,-.26],l:[.04,1.38],c:{rx:.12,tx:.14}}],[3.2,{}]),
  pas(p,S,X,d){const q=clamp(X/IMPACT);p.floor=X<IMPACT?S.sol+16*(1-q*q):S.sol;S.une('chute',.12,()=>foley(300,2400,.62,.2))
   S.une('choc',IMPACT,()=>{boum(48,.62,.9);boum(96,.4,.4);foley(260,60,.8,.6);secousse(1.7);onde(S.x,S.z,3.6,.9);onde(S.x,S.z,1.7,.8);poussiere(S.x,S.z,{n:30,v:4.6,taille:.62,force:.7,haut:1,rayon:.5,vie:1.4});if(riche)fumees.eclats?.(S.x,S.sol+.1,S.z,0,{n:20,v:3.4,ouvert:tau,taille:.08,teinte:fumees.teintes?.pierre,sol:.1});cheer(1.7);clameur(1.5);const m=cracks[0];if(m){m.visible=true;m.position.set(S.x,S.sol+.036,S.z);m.rotation.set(0,alea(6),0);m.scale.setScalar(1.5);m.material.opacity=.85}});if(X<IMPACT)tribunes.chut=1;else tribunes.chut=0},
  vue(p,S,X,u){const h=X<IMPACT?p.floor-S.sol:0;return {phi:mix(-.66,-.4,ease(u)),D:mix(5.6,4.7,etape(.9,2.6,X)),y:mix(.34,.9,etape(1,2.6,X)),f:mix(46,40,etape(.5,1.2,X)),haut:h*.97}},
  fin(){if(cracks[0])cracks[0].visible=false}}
 const FOUDRE=1.16
 function tracer(x,y,z,X,Y,Z){
  const g=objets.eclair.geometry,Q=g.attributes.position.array,K9=g.attributes.color.array,r=camera.getWorldDirection(V()),dx=-r.z,dz=r.x,L9=hypot(dx,dz)||1,ux=dx/L9,uz=dz/L9;let n=0;Q.fill(0)
  const brin=(a9,b9,k,large,ecart)=>{let p0=a9;for(let i=1;i<=k;i++){const u=i/k,e=i<k?ecart*(1-u*.6):0,q=[mix(a9[0],b9[0],u)+ux*alea(-e,e),mix(a9[1],b9[1],u)+alea(-e,e)*.4,mix(a9[2],b9[2],u)+uz*alea(-e,e)];for(const [w9,c9] of [[large*3.2,[.035,.07,.22]],[large*1.5,[.16,.3,.8]],[large*.62,[1.2,1.25,1.4]]]){const w=w9*(1-.35*u);if(n+18>Q.length)return;for(let j=0;j<18;j++)K9[n+j]=c9[j%3];Q.set([p0[0]-ux*w,p0[1],p0[2]-uz*w,q[0]-ux*w,q[1],q[2]-uz*w,p0[0]+ux*w,p0[1],p0[2]+uz*w,p0[0]+ux*w,p0[1],p0[2]+uz*w,q[0]-ux*w,q[1],q[2]-uz*w,q[0]+ux*w,q[1],q[2]+uz*w],n);n+=18}if(large>.05&&i>2&&i<k-1&&Math.random()<.5)brin(q,[q[0]+ux*alea(-3,3),q[1]-alea(1.2,3.4),q[2]+uz*alea(-3,3)],4,.036,.4);p0=q}}
  brin([x,y,z],[X,Y,Z],14,.1,.72);g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true
 }
 L.foudre={name:'L\u2019orage',price:380,note:'Le ciel se ferme. L\u2019éclair choisit ton arme.',T:3.3,bref:.55,
  film:film([0,{w:0}],[.75,{a:[-.7,.3,.02],b:[.42,1.12,-.16],l:[.04,1.46],c:{rx:.18,tx:.3,bas:.04},s:[-.05,.1,.05,-.12]}],[1.75,{}],[2.05,{v:1,a:[-.74,.5,-.1],b:[.62,.3,-.5],l:[-.3,.34],c:{rx:-.14,tx:.06,bas:.12},s:[-.04,-.2,.04,.26]}],[2.8,{}],[3.3,{w:0,c:{rx:0,tx:0,bas:0},s:[0,0,0,0]}]),
  pas(p,S,X,d){
   const n=.86*etape(0,.7,X)*(1-etape(1.8,2.9,X)),e=max(X>FOUDRE&&X<FOUDRE+.09?1:0,X>FOUDRE+.16&&X<FOUDRE+.24?.7:0,X>FOUDRE+.34&&X<FOUDRE+.38?.45:0);A.nuit=n;A.jour=mix(1,.42,n)+1.5*e;S.une('gronde',.15,()=>{tone(58,44,1.1,'sawtooth',.05);foley(130,70,1.1,.34)})
   const q=p.armed?bout(p,1):V(S.x,S.sol+2.5,S.z),m=objets.eclair;if(m){m.visible=e>0;if(e>0){S.i=(S.i||0)-d;if(S.i<=0){S.i=.045;tracer(q.x+alea(-1.6,1.6),q.y+13,q.z+alea(-1.6,1.6),q.x,q.y,q.z)}m.material.opacity=.55+.45*e}}
   S.une('foudre',FOUDRE,()=>{foley(4200,300,.5,.7);boum(70,.6,1);foley(700,90,1.2,.5);secousse(1.4);cheer(1.6);clameur(1.5);if(riche)fumees.etincelles?.(q.x,q.y,q.z,0,{n:34,v:7,ouvert:tau,taille:.024});onde(S.x,S.z,2.6,.8);poussiere(S.x,S.z,{n:14,v:3,taille:.42})});if(X>FOUDRE&&X<2.7&&p.armed){S.reste=(S.reste||0)+d*58;while(S.reste>1){S.reste--;const o=bout(p,alea());grains.jette(alea()<.5?1:0,o.x,o.y,o.z,alea(-.7,.7),alea(-.3,.9),alea(-.7,.7),alea(.02,.06),alea(.1,.26),0x5aa0ff)}S.l=(S.l||0)-d;if(S.l<0){S.l=.08;const o=bout(p,.6);grains.jette(4,o.x,o.y,o.z,0,0,0,.9,.16,0x1c4a9a)}}},
  vue:(p,S,X,u)=>({phi:mix(-.46,-.3,ease(u)),D:mix(6.1,4.6,etape(1.3,2.7,X)),y:mix(.3,.85,etape(1.3,2.7,X)),vise:mix(2.3,1.36,etape(1.4,2.5,X)),f:mix(50,42,etape(1.3,2.7,X))}),
  fin(){if(objets.eclair)cacher(objets.eclair);A.nuit=0;A.jour=1}}
 const REVEIL=1.62,gris=[0xc6bca4,0xb0a68e,0xb9af97,0xc2b89f,0xbdb39b,0xaea48c];let marbre9=null
 L.statue={name:'La statue s\u2019éveille',price:450,note:'Tout le monde a cru à une statue. Elle ouvre les yeux.',T:3.9,bref:1,
  debut(p,S){const u=p.cloak.userData;S.pal=u.palette.map(v=>v.clone());S.motif=u.motif.value;S.haut=.43;S.pierre=1;const c=new T.Color();u.palette.forEach((v,i)=>{c.setHex(gris[i%6]);v.set(c.r,c.g,c.b,.02)});u.motif.value=1;if(riche){marbre9??=new T.MeshLambertMaterial({color:0xbab097,side:T.DoubleSide});S.cape=p.cape.children.map(m=>[m,m.material]);p.sword?.traverse(m=>{if(m.isMesh)S.cape.push([m,m.material])});for(const [m] of S.cape)m.material=marbre9}if(p.eyes)p.eyes.visible=false
   if(objets.socle){objets.socle.visible=true;objets.socle.position.set(S.x,S.sol,S.z);objets.eclats.count=0}p.floor=S.sol+S.haut},
  film:film([0,{a:[-.62,.02,-.16],b:[.2,.42,-.56],l:[.02,-1.2],c:{rx:-.04,tx:-.16}}],[REVEIL,{}],[1.95,{v:1,a:[-.86,.62,.1],b:[.84,.7,.06],l:[-.8,.9],c:{rx:.22,tx:.24}}],[2.45,{}],[2.75,{a:[-.62,.3,-.2],b:[.6,.3,-.3],l:[-.5,.3],c:{bas:.22,rx:-.26,tx:.1}}],[3.1,{b:[.42,1.02,-.26],l:[.04,1.38],c:{bas:0,rx:.12,tx:.12}}],[3.9,{}]),
  pas(p,S,X,d){
   const m=objets.eclats;p.fige9=S.pierre&&S.n>2;S.n=(S.n||0)+1;if(p.eyes&&X<REVEIL-.42)p.eyes.visible=false;clameur(X>REVEIL?1.4:.15)
   const jaillir=(n,v)=>{if(!m)return;m.visible=true;S.e??=[];for(let i=0;i<n;i++){const h=alea(tau),y=alea(.3,2.3),r=.34;if(S.e.length<64)S.e.push({x:S.x+sin(h)*r,y:S.sol+S.haut+y,z:S.z+cos(h)*r,u:sin(h)*alea(.4,1)*v,v:alea(-.2,1)*v*.8,w:cos(h)*alea(.4,1)*v,s:alea(.45,1.5),a:alea(6),b:alea(-9,9)})}}
   S.une('yeux',REVEIL-.42,()=>{if(p.eyes)p.eyes.visible=true;tone(196,392,.4,'sine',.08);tone(587,1175,.4,'sine',.03)});for(const [i,x] of [[0,.75],[1,1.12],[2,1.4]])S.une('fele'+i,x,()=>{foley(1500,300,.14,.3);foley(420,120,.2,.2);jaillir(3+i,1.1);poussiere(S.x,S.z,{n:4,v:.8,taille:.2,haut:.2,teinte:fumees.teintes?.pierre});secousse(.25)})
   S.une('eveil',REVEIL,()=>{S.pierre=0;p.fige9=null;L.statue.rendre(p,S);jaillir(50,4.6);boum(72,.5,.7);foley(900,120,.6,.6);foley(3000,600,.3,.3);secousse(1.2);cheer(1.6);if(riche)fumees.poussiere?.(S.x,S.sol+1.2,S.z,{n:26,v:3,taille:.5,force:.6,haut:.6,rayon:.4,teinte:fumees.teintes?.pierre,sol:1.2})})
   const u=clamp((X-2.42)/.34);p.floor=S.sol+S.haut*(1-ease(u))+.26*sin(PI*u);S.une('saute',2.76,()=>{boum(84,.34,.4);poussiere(p.x,p.z,{n:12,v:2,taille:.36});secousse(.6)});if(X>2.42&&!S.la){const k=clamp((X-2.42)/.34)-clamp((X-d-2.42)/.34);if(k>0)move(p,S.h,1.02*k);if(X>2.8)S.la=1}
   if(m&&S.e){S.e.forEach((o,i)=>{o.v-=11*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;const g=level(o.x,o.z)+.045*o.s;if(o.y<g){o.y=g;o.v*=-.3;o.u*=.6;o.w*=.6;o.b*=.5}o.a+=o.b*d;oiseau.position.set(o.x,o.y,o.z);oiseau.rotation.set(o.a,o.a*.7,o.a*.4,'XYZ');oiseau.scale.setScalar(o.s);oiseau.updateMatrix();m.setMatrixAt(i,oiseau.matrix)});m.count=S.e.length;m.instanceMatrix.needsUpdate=true}},
  rendre(p,S){if(!S.pal)return;const u=p.cloak.userData;u.palette.forEach((v,i)=>v.copy(S.pal[i]));u.motif.value=S.motif;S.pal=null;if(S.cape)for(const [m,q] of S.cape)m.material=q;S.cape=null},
  vue:(p,S,X,u)=>({phi:X<REVEIL?mix(-.8,-.62,X/REVEIL):mix(-.62,-.36,etape(REVEIL,3,X)),D:X<REVEIL?mix(5.6,4.9,ease(X/REVEIL)):mix(5.4,5.7,etape(REVEIL,3,X)),y:X<REVEIL?mix(1.1,.8,X/REVEIL):mix(.6,.95,etape(REVEIL,3,X)),vise:mix(1.66,1.36,etape(2.4,2.9,X)),f:39}),
  fin(p,S){p.fige9=null;L.statue.rendre(p,S);if(p.eyes)p.eyes.visible=true;if(objets.socle){cacher(objets.socle);cacher(objets.eclats)}}}
 A.objets=objets;A.pret=pret
}
//@@
