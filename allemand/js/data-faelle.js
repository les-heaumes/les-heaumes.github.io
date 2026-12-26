/* Cas, articles, négation, prépositions. [phrase à trou, indice, bonne réponse, autres choix, règle courte, traduction] */
window.FAELLE = {
 akk:[
  ["Ich suche ___ Bahnhof.","der","den",["der","dem"],"suchen + accusatif. Masculin : den.","Je cherche la gare."],
  ["Wir brauchen ___ Computer.","ein","einen",["ein","einem"],"brauchen + accusatif. Masculin : einen.","Nous avons besoin d'un ordinateur."],
  ["Hast du ___ Bruder?","ein","einen",["ein","eine"],"haben + accusatif. Masculin : einen.","As-tu un frère ?"],
  ["Ich trinke ___ Wasser.","ein","ein",["einen","eine"],"das Wasser est neutre : il ne change pas à l'accusatif.","Je bois une eau."],
  ["Er kauft ___ Zeitung.","ein","eine",["ein","einen"],"die Zeitung est féminin : il ne change pas à l'accusatif.","Il achète un journal."],
  ["Es gibt hier ___ Supermarkt.","kein","keinen",["kein","keine"],"es gibt + accusatif. Masculin : keinen.","Il n'y a pas de supermarché ici."],
  ["Das Geschenk ist für ___ Vater.","mein","meinen",["mein","meinem"],"für + accusatif. Masculin : meinen.","Le cadeau est pour mon père."],
  ["Wir gehen durch ___ Park.","der","den",["der","dem"],"durch + accusatif. Masculin : den.","Nous traversons le parc."],
  ["Er kommt ohne ___ Schwester.","sein","seine",["seiner","seinen"],"ohne + accusatif. Féminin : seine.","Il vient sans sa sœur."],
  ["Kennst du ___ Frau?","die","die",["der","den"],"Féminin : die reste die à l'accusatif.","Connais-tu cette femme ?"],
  ["Ich besuche ___ am Samstag.","er","ihn",["er","ihm"],"besuchen + accusatif : er devient ihn.","Je lui rends visite samedi."],
  ["Rufst du ___ heute Abend an?","ich","mich",["mir","ich"],"anrufen + accusatif : ich devient mich.","Tu m'appelles ce soir ?"],
  ["Ich hätte gern ___ Salat.","ein","einen",["ein","eine"],"der Salat est masculin : einen Salat.","Je voudrais une salade."],
  ["Sie liest ___ Brief.","ein","einen",["ein","einem"],"der Brief, complément direct : einen.","Elle lit une lettre."]
 ],
 dat:[
  ["Ich fahre mit ___ Bus.","der","dem",["den","der"],"mit + datif. Masculin : dem.","J'y vais en bus."],
  ["Lena wohnt bei ___ Tante.","ihr","ihrer",["ihre","ihrem"],"bei + datif. Féminin : ihrer.","Lena habite chez sa tante."],
  ["Nach ___ Kurs gehe ich nach Hause.","der","dem",["den","der"],"nach + datif. Masculin : dem.","Après le cours, je rentre."],
  ["Ich helfe ___ Mutter.","mein","meiner",["meine","meinem"],"helfen + datif. Féminin : meiner.","J'aide ma mère."],
  ["Das Buch gehört ___ Kind.","das","dem",["das","den"],"gehören + datif. Neutre : dem.","Le livre appartient à l'enfant."],
  ["Er kommt aus ___ Schweiz.","die","der",["die","dem"],"aus + datif. Féminin : der Schweiz.","Il vient de Suisse."],
  ["Wir fahren mit ___ Straßenbahn.","die","der",["die","dem"],"mit + datif. Féminin : der.","Nous prenons le tram."],
  ["Seit ___ Monat lerne ich Deutsch.","ein","einem",["einen","einer"],"seit + datif. Masculin : einem.","J'apprends l'allemand depuis un mois."],
  ["Ich danke ___.","du","dir",["dich","du"],"danken + datif : du devient dir.","Je te remercie."],
  ["Die Wohnung gefällt ___.","wir","uns",["wir","unser"],"gefallen + datif : wir devient uns.","L'appartement nous plaît."],
  ["Ich spreche mit ___ Kollegen.","mein, pluriel","meinen",["meine","meinem"],"mit + datif pluriel : meinen Kollegen.","Je parle avec mes collègues."],
  ["Er schenkt ___ Freundin Blumen.","sein","seiner",["seine","seinem"],"À qui ? → datif féminin : seiner.","Il offre des fleurs à son amie."],
  ["Wie komme ich ___ Bahnhof?","zu + der","zum",["zur","zu den"],"zu + dem = zum.","Comment aller à la gare ?"],
  ["Ich gehe ___ Post.","zu + die","zur",["zum","zu die"],"zu + der = zur.","Je vais à la poste."],
  ["Sie kommt aus ___ Kongo.","der","dem",["der","den"],"der Kongo, après aus : dem Kongo.","Elle vient du Congo."],
  ["Das ist die Nummer von ___ Arzt.","mein","meinem",["meinen","meiner"],"von + datif. Masculin : meinem.","C'est le numéro de mon médecin."]
 ],
 ort:[
  ["Ich bin ___ Kino.","où ?","im",["ins","in die"],"Où ? → datif : in + dem = im.","Je suis au cinéma."],
  ["Ich gehe ___ Kino.","vers où ?","ins",["im","in der"],"Vers où ? → accusatif : in + das = ins.","Je vais au cinéma."],
  ["Wir sind ___ Stadt.","où ?","in der",["in die","im"],"Où ? → datif féminin : in der.","Nous sommes en ville."],
  ["Wir gehen ___ Stadt.","vers où ?","in die",["in der","ins"],"Vers où ? → accusatif féminin : in die.","Nous allons en ville."],
  ["Das Buch liegt auf ___ Tisch.","où ?","dem",["den","der"],"Où ? → datif : auf dem Tisch.","Le livre est sur la table."],
  ["Ich lege das Buch auf ___ Tisch.","vers où ?","den",["dem","der"],"Vers où ? → accusatif : auf den Tisch.","Je pose le livre sur la table."],
  ["Sie arbeitet ___ Büro.","où ?","im",["ins","in der"],"das Büro, où ? → im.","Elle travaille au bureau."],
  ["Im Sommer fahren wir ___ Schweiz.","vers où ?","in die",["nach","in der"],"Pays avec article, vers où ? → in die Schweiz.","Cet été, nous allons en Suisse."],
  ["Er wohnt ___ Schweiz.","où ?","in der",["in die","nach"],"Pays avec article, où ? → in der Schweiz.","Il habite en Suisse."],
  ["Morgen fahre ich ___ Berlin.","vers où ?","nach",["in","zu"],"Ville ou pays sans article : nach.","Demain, je vais à Berlin."],
  ["Ich bin heute ___ Hause.","où ?","zu",["nach","in"],"Être à la maison : zu Hause.","Je suis à la maison aujourd'hui."],
  ["Ich gehe jetzt ___ Hause.","vers où ?","nach",["zu","in"],"Rentrer à la maison : nach Hause.","Je rentre à la maison maintenant."]
 ],
 pos:[
  ["Das ist Paul und das ist ___ Frau.","sa","seine",["ihre","sein"],"Paul, c'est er : sein-. die Frau : seine.","Voici Paul et voici sa femme."],
  ["Das ist Anna und das ist ___ Mann.","son","ihr",["sein","ihre"],"Anna, c'est sie : ihr-. der Mann, sujet : ihr.","Voici Anna et voici son mari."],
  ["Wir lieben ___ Stadt.","notre","unsere",["unser","unseren"],"wir : unser-. Féminin : unsere.","Nous aimons notre ville."],
  ["Habt ihr ___ Bücher?","vos","eure",["euer","ihre"],"ihr : euer. Au pluriel : eure.","Avez-vous vos livres ?"],
  ["Herr Klein, ist das ___ Auto?","votre","Ihr",["ihr","Ihre"],"Politesse : Ihr, avec une majuscule. Neutre : pas de terminaison.","Monsieur Klein, est-ce votre voiture ?"],
  ["Die Kinder spielen mit ___ Hund.","leur","ihrem",["ihren","seinem"],"Les enfants : ihr-. mit + datif masculin : ihrem.","Les enfants jouent avec leur chien."],
  ["Ich sehe ___ Bruder.","ton","deinen",["dein","deinem"],"sehen + accusatif masculin : deinen.","Je vois ton frère."],
  ["___ Eltern wohnen in Namur.","mes","Meine",["Mein","Meinen"],"Sujet au pluriel : meine Eltern.","Mes parents habitent à Namur."]
 ],
 neg:[
  ["Ich habe ___ Zeit.","","keine",["nicht","kein"],"Nom sans article : kein. die Zeit : keine.","Je n'ai pas le temps."],
  ["Er ist ___ müde.","","nicht",["kein","keine"],"Devant un adjectif : nicht.","Il n'est pas fatigué."],
  ["Wir haben ___ Auto.","","kein",["nicht","keine"],"das Auto est neutre : kein.","Nous n'avons pas de voiture."],
  ["Ich esse ___ Fisch.","","keinen",["kein","nicht"],"der Fisch à l'accusatif : keinen.","Je ne mange pas de poisson."],
  ["Sie kommt heute ___.","","nicht",["kein","keine"],"On nie le verbe : nicht en fin de phrase.","Elle ne vient pas aujourd'hui."],
  ["Das ist ___ mein Buch.","","nicht",["kein","keine"],"Devant mein, dein, sein : nicht.","Ce n'est pas mon livre."],
  ["Hast du keinen Hunger? — ___, ich habe Hunger!","","Doch",["Ja","Nein"],"Pour contredire une question négative : doch.","Tu n'as pas faim ? — Si, j'ai faim !"]
 ],
 zeit:[
  ["___ Montag habe ich Deutsch.","jour","Am",["Um","Im"],"am + jour.","Lundi, j'ai allemand."],
  ["Der Kurs beginnt ___ 9 Uhr.","heure","um",["am","im"],"um + heure.","Le cours commence à 9 heures."],
  ["___ Sommer fahren wir nach Berlin.","saison","Im",["Am","Um"],"im + saison.","Cet été, nous allons à Berlin."],
  ["___ Januar habe ich Prüfungen.","mois","Im",["Am","Um"],"im + mois.","En janvier, j'ai des examens."],
  ["___ Abend sehe ich fern.","moment du jour","Am",["Im","Um"],"am + moment de la journée.","Le soir, je regarde la télévision."],
  ["___ der Nacht schlafe ich.","la nuit","In",["Am","Um"],"Seule exception : in der Nacht.","La nuit, je dors."],
  ["Ich arbeite ___ 9 bis 17 Uhr.","durée","von",["um","am"],"von … bis …","Je travaille de 9 h à 17 h."],
  ["___ Wochenende schlafe ich lange.","","Am",["Im","Um"],"am Wochenende.","Le week-end, je dors longtemps."],
  ["Der Film beginnt ___ halb neun.","heure","um",["am","im"],"um + heure, même avec halb.","Le film commence à huit heures et demie."],
  ["___ Winter ist es kalt.","saison","Im",["Am","In"],"im + saison.","En hiver, il fait froid."],
  ["___ Freitag gehe ich ins Kino.","jour","Am",["Im","Um"],"am + jour.","Vendredi, je vais au cinéma."],
  ["Mein Geburtstag ist ___ Mai.","mois","im",["am","um"],"im + mois.","Mon anniversaire est en mai."],
  ["Ich frühstücke ___ Viertel vor acht.","heure","um",["am","im"],"um + heure.","Je prends mon petit-déjeuner à huit heures moins le quart."],
  ["Wir lernen von 14 ___ 16 Uhr.","durée","bis",["um","nach"],"von … bis …","Nous étudions de 14 h à 16 h."]
 ]
};
window.FALL_KAT = {akk:"Accusatif",dat:"Datif",ort:"Où ? Vers où ?",pos:"Possessifs",neg:"nicht ou kein",zeit:"am, um, im"};
/* Prépositions : a = accusatif, d = datif, w = les deux (où ? datif ; vers où ? accusatif) */
window.PRAEP = [
 ["für","a","für meinen Vater"],["ohne","a","ohne den Hund"],["durch","a","durch den Park"],["gegen","a","gegen den Baum"],["um","a","um den Tisch"],
 ["mit","d","mit dem Zug"],["bei","d","bei meiner Tante"],["zu","d","zum Bahnhof"],["aus","d","aus der Schweiz"],["von","d","vom Chef"],["nach","d","nach dem Kurs"],["seit","d","seit einem Jahr"],
 ["in","w","im Kino / ins Kino"],["an","w","am Tisch / an den Tisch"],["auf","w","auf dem Tisch / auf den Tisch"]
];
/* Tableau à remplir : lignes N, A, D ; colonnes masculin, féminin, neutre, pluriel */
window.TABELLEN = {
 der:{n:"der, die, das",f:[["der","die","das","die"],["den","die","das","die"],["dem","der","dem","den"]],b:["der","die","das","den","dem"]},
 ein:{n:"ein, eine",f:[["ein","eine","ein",""],["einen","eine","ein",""],["einem","einer","einem",""]],b:["ein","eine","einen","einem","einer"]},
 mein:{n:"mein, meine",f:[["mein","meine","mein","meine"],["meinen","meine","mein","meine"],["meinem","meiner","meinem","meinen"]],b:["mein","meine","meinen","meinem","meiner"]}
};
/* Genres : noms du cours */
window.NOMEN = ("der Bahnhof|la gare;der Beruf|le métier;der Bruder|le frère;der Bus|le bus;der Chef|le chef;der Computer|l'ordinateur;der Fisch|le poisson;der Flughafen|l'aéroport;"+
"der Kaffee|le café;der Käse|le fromage;der Koffer|la valise;der Kurs|le cours;der Park|le parc;der Platz|la place;der Salat|la salade;der Supermarkt|le supermarché;der Tag|le jour;der Tee|le thé;der Test|le test;der Tisch|la table;der Unterricht|le cours, l'enseignement;der Urlaub|les congés;der Wein|le vin;der Zug|le train;"+
"die Apotheke|la pharmacie;die Bank|la banque;die Bibliothek|la bibliothèque;die Fahrkarte|le billet;die Familie|la famille;die Firma|l'entreprise;die Frage|la question;die Mensa|la cantine;die Nacht|la nuit;die Post|la poste;die Prüfung|l'examen;die Rechnung|l'addition, la facture;die Reise|le voyage;die Schwester|la sœur;die Speisekarte|la carte, le menu;die Stadt|la ville;die Straße|la rue;die Straßenbahn|le tram;die Tochter|la fille;die Uhr|l'heure, la montre;die Woche|la semaine;die Zeitung|le journal;"+
"das Auto|la voiture;das Bier|la bière;das Brot|le pain;das Buch|le livre;das Büro|le bureau;das Fahrrad|le vélo;das Fleisch|la viande;das Flugzeug|l'avion;das Frühstück|le petit-déjeuner;das Gemüse|les légumes;das Handy|le téléphone;das Hotel|l'hôtel;das Jahr|l'année;das Kind|l'enfant;das Kino|le cinéma;das Mädchen|la fille;das Museum|le musée;das Obst|les fruits;das Praktikum|le stage;das Restaurant|le restaurant;das Wasser|l'eau;das Wetter|le temps (météo);das Wochenende|le week-end;das Zimmer|la chambre").split(";").map(x=>{const [a,b]=x.split("|");const [g,n]=a.split(" ");return [g,n,b]});
