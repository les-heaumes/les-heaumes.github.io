// Les Heaumes : 17 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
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
const carteVille={L:140,H:104.444,ouest:68,nord:107.222,image:'carte-ville.webp?v=20'}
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
//@@
