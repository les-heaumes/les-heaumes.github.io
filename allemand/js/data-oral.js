/* Oral : étiquettes par thème. p : ce que dit le partenaire, a : réponses possibles, f : traduction de la question. r : rôle du partenaire. */
window.ORAL = [
 {id:"vor",n:"Vorstellung",f:"Se présenter",r:"un camarade de classe",q:[
  {p:"Hallo! Wie heißt du?",f:"Comment t'appelles-tu ?",a:["Hallo! Ich heiße Paul. Und du?"]},
  {p:"Wie alt bist du?",f:"Quel âge as-tu ?",a:["Ich bin zwanzig Jahre alt."],w:"On « est » un âge : ich bin."},
  {p:"Woher kommst du?",f:"D'où viens-tu ?",a:["Ich komme aus Belgien.","Ich komme aus Französisch-Guayana, aber ich wohne in Brüssel."]},
  {p:"Wo wohnst du?",f:"Où habites-tu ?",a:["Ich wohne in Brüssel."]},
  {p:"Welche Sprachen sprichst du?",f:"Quelles langues parles-tu ?",a:["Ich spreche Französisch, Englisch und ein bisschen Deutsch."]},
  {p:"Was studierst du?",f:"Qu'étudies-tu ?",a:["Ich studiere Betriebswirtschaft in Brüssel."]},
  {p:"Warum lernst du Deutsch?",f:"Pourquoi apprends-tu l'allemand ?",a:["Ich lerne Deutsch, denn ich möchte in Deutschland arbeiten."],w:"denn + sujet + verbe."}]},
 {id:"fam",n:"Familie",f:"La famille",r:"un camarade de classe",q:[
  {p:"Hast du Geschwister?",f:"As-tu des frères et sœurs ?",a:["Ja, ich habe einen Bruder und eine Schwester.","Nein, ich habe keine Geschwister."],w:"haben + accusatif : einen Bruder."},
  {p:"Wo wohnen deine Eltern?",f:"Où habitent tes parents ?",a:["Meine Eltern wohnen in Namur."]},
  {p:"Was ist dein Vater von Beruf?",f:"Quel est le métier de ton père ?",a:["Mein Vater ist Ingenieur. Er arbeitet bei einer Firma in Lüttich."],w:"Métier sans article : Er ist Ingenieur."},
  {p:"Und deine Mutter? Was macht sie?",f:"Et ta mère, que fait-elle ?",a:["Meine Mutter ist Lehrerin. Sie arbeitet in einer Schule."]},
  {p:"Wie alt ist dein Vater?",f:"Quel âge a ton père ?",a:["Mein Vater ist fünfzig Jahre alt."]},
  {p:"Besuchst du oft deine Familie?",f:"Rends-tu souvent visite à ta famille ?",a:["Ja, am Wochenende besuche ich oft meine Familie."],w:"am Wochenende en tête : besuche ich."},
  {p:"Bist du verheiratet?",f:"Es-tu marié ?",a:["Nein, ich bin ledig."]}]},
 {id:"ber",n:"Beruf",f:"Le métier, les projets",r:"un camarade de classe",q:[
  {p:"Arbeitest du neben dem Studium?",f:"Travailles-tu à côté de tes études ?",a:["Ja, am Samstag arbeite ich in einem Supermarkt.","Nein, ich habe keine Zeit."]},
  {p:"Was willst du später werden?",f:"Que veux-tu devenir plus tard ?",a:["Später will ich Manager werden."],w:"will en voie 2, werden au terminus."},
  {p:"Wo möchtest du arbeiten?",f:"Où aimerais-tu travailler ?",a:["Ich möchte bei einer Bank in Brüssel arbeiten."]},
  {p:"Hast du schon ein Praktikum gemacht?",f:"As-tu déjà fait un stage ?",a:["Ja, ich habe letztes Jahr ein Praktikum gemacht.","Nein, noch nicht."]},
  {p:"Musst du am Wochenende lernen?",f:"Dois-tu étudier le week-end ?",a:["Ja, im Januar habe ich Prüfungen. Ich muss jedes Wochenende lernen."]},
  {p:"Kannst du gut Englisch sprechen?",f:"Sais-tu bien parler anglais ?",a:["Ja, ich kann gut Englisch sprechen, aber mein Deutsch ist noch nicht so gut."]}]},
 {id:"fre",n:"Freizeit",f:"Les loisirs",r:"un camarade de classe",q:[
  {p:"Was machst du gern?",f:"Qu'aimes-tu faire ?",a:["Ich spiele gern Fußball und ich höre gern Musik."],w:"Verbe + gern."},
  {p:"Was machst du nicht gern?",f:"Que n'aimes-tu pas faire ?",a:["Ich koche nicht gern."],w:"nicht gern, dans cet ordre."},
  {p:"Was machst du lieber: Sport oder Musik?",f:"Que préfères-tu : le sport ou la musique ?",a:["Ich mache lieber Sport."]},
  {p:"Was machst du am Wochenende?",f:"Que fais-tu le week-end ?",a:["Am Samstag treffe ich meine Freunde und am Sonntag lerne ich."]},
  {p:"Gehst du oft ins Kino?",f:"Vas-tu souvent au cinéma ?",a:["Nein, ich gehe nicht oft ins Kino. Ich sehe lieber Filme zu Hause."]},
  {p:"Was möchtest du im Sommer machen?",f:"Que voudrais-tu faire cet été ?",a:["Im Sommer möchte ich nach Österreich fahren."]}]},
 {id:"tag",n:"Mein Tag",f:"Ma journée",r:"un camarade de classe",q:[
  {p:"Wann stehst du auf?",f:"Quand te lèves-tu ?",a:["Ich stehe um Viertel vor sieben auf."]},
  {p:"Und was machst du dann?",f:"Et que fais-tu ensuite ?",a:["Dann frühstücke ich und ich trinke einen Kaffee."],w:"Dann en tête : frühstücke ich."},
  {p:"Wie fährst du zur Uni?",f:"Comment vas-tu à l'université ?",a:["Ich fahre mit der Straßenbahn."]},
  {p:"Wann fängt der Unterricht an?",f:"Quand commence le cours ?",a:["Der Unterricht fängt um halb neun an."]},
  {p:"Wo isst du zu Mittag?",f:"Où déjeunes-tu ?",a:["Ich esse in der Mensa."]},
  {p:"Was machst du am Abend?",f:"Que fais-tu le soir ?",a:["Am Abend lerne ich und danach sehe ich fern."]},
  {p:"Wann gehst du ins Bett?",f:"Quand vas-tu au lit ?",a:["Ich gehe um elf Uhr ins Bett."]}]},
 {id:"ges",n:"Gestern",f:"Hier, le week-end dernier",r:"un camarade de classe",q:[
  {p:"Was hast du gestern gemacht?",f:"Qu'as-tu fait hier ?",a:["Gestern habe ich für die Prüfung gelernt."]},
  {p:"Wann bist du aufgestanden?",f:"Quand t'es-tu levé ?",a:["Ich bin um acht Uhr aufgestanden."],w:"aufstehen prend sein."},
  {p:"Was hast du gegessen?",f:"Qu'as-tu mangé ?",a:["Ich habe Nudeln mit Gemüse gegessen."]},
  {p:"Wohin bist du am Samstag gegangen?",f:"Où es-tu allé samedi ?",a:["Am Samstag bin ich ins Kino gegangen."],w:"Vers où ? → ins Kino."},
  {p:"Hast du deine Freunde getroffen?",f:"As-tu vu tes amis ?",a:["Ja, ich habe meine Freunde getroffen und wir haben zusammen gegessen."]},
  {p:"Wie war dein Wochenende?",f:"Comment était ton week-end ?",a:["Mein Wochenende war sehr schön, aber ich hatte nicht viel Zeit."],w:"war et hatte : les deux prétérits à connaître."}]},
 {id:"sta",n:"In der Stadt",f:"En ville",r:"une passante ; vous connaissez le quartier",q:[
  {p:"Entschuldigung, wie komme ich zum Bahnhof?",f:"Pardon, comment aller à la gare ?",a:["Gehen Sie geradeaus und dann links."],w:"À une inconnue : Sie."},
  {p:"Gibt es hier eine Apotheke?",f:"Y a-t-il une pharmacie ici ?",a:["Ja, es gibt eine Apotheke in der Nähe."]},
  {p:"Ist das weit?",f:"Est-ce loin ?",a:["Nein, das ist nicht weit. Sie können zu Fuß gehen."]},
  {p:"Wo ist das Museum?",f:"Où est le musée ?",a:["Das Museum ist neben dem Park."],w:"Où ? → datif : neben dem Park."},
  {p:"Fährt ein Bus zum Flughafen?",f:"Y a-t-il un bus pour l'aéroport ?",a:["Ja, nehmen Sie den Bus Nummer zwölf."]},
  {p:"Vielen Dank! Auf Wiedersehen!",f:"Merci beaucoup ! Au revoir !",a:["Bitte schön! Auf Wiedersehen!"]}]},
 {id:"res",n:"Im Restaurant",f:"Au restaurant",r:"la serveuse ; vous êtes le client",q:[
  {p:"Guten Abend! Was möchten Sie trinken?",f:"Bonsoir ! Que désirez-vous boire ?",a:["Guten Abend! Ich möchte ein Mineralwasser, bitte."]},
  {p:"Und was möchten Sie essen?",f:"Et que désirez-vous manger ?",a:["Ich hätte gern den Fisch mit Kartoffeln."]},
  {p:"Möchten Sie auch einen Salat?",f:"Désirez-vous aussi une salade ?",a:["Ja, gern. Ich nehme auch einen Salat.","Nein, danke. Ich esse keinen Salat."]},
  {p:"Schmeckt es Ihnen?",f:"C'est bon ?",a:["Ja, danke, es schmeckt sehr gut."]},
  {p:"Möchten Sie noch etwas?",f:"Désirez-vous encore quelque chose ?",a:["Nein, danke. Die Rechnung, bitte!"]},
  {p:"Zusammen oder getrennt?",f:"Ensemble ou séparément ?",a:["Zusammen, bitte. Kann ich mit Karte bezahlen?"]}]},
 {id:"rei",n:"Unterwegs",f:"En voyage",r:"l'employée du guichet, puis un camarade",q:[
  {p:"Guten Tag! Wohin möchten Sie fahren?",f:"Bonjour ! Où désirez-vous aller ?",a:["Guten Tag! Ich möchte nach Köln fahren."]},
  {p:"Wann möchten Sie fahren?",f:"Quand voulez-vous partir ?",a:["Am Freitag um zehn Uhr."]},
  {p:"Einfach oder hin und zurück?",f:"Aller simple ou aller-retour ?",a:["Hin und zurück, bitte. Muss ich umsteigen?"]},
  {p:"Wohin bist du letztes Jahr gefahren?",f:"Où es-tu allé l'an dernier ?",a:["Letztes Jahr bin ich mit meiner Familie nach Spanien geflogen."]},
  {p:"Wie lange bist du geblieben?",f:"Combien de temps es-tu resté ?",a:["Ich bin eine Woche geblieben."],w:"bleiben prend sein."},
  {p:"Wie war das Wetter?",f:"Quel temps faisait-il ?",a:["Das Wetter war schön und die Sonne hat geschienen."]}]}
];
/* Phrases de secours */
window.SOS = [
 ["Wie bitte?","Pardon ?"],["Kannst du das bitte wiederholen?","Peux-tu répéter ?"],["Langsamer, bitte.","Plus lentement, s'il te plaît."],["Einen Moment, bitte.","Un instant, s'il te plaît."],
 ["Wie sagt man das auf Deutsch?","Comment dit-on cela en allemand ?"],["Und du?","Et toi ?"],["Wirklich? Das ist interessant!","Vraiment ? C'est intéressant !"],["Ich auch.","Moi aussi."],["Ich nicht.","Pas moi."]
];
/* Présentation à composer */
window.VORST = {
 land:[["aus Belgien","Belgique"],["aus Frankreich","France"],["aus Französisch-Guayana","Guyane"],["aus Martinique","Martinique"],["aus Guadeloupe","Guadeloupe"],["aus Marokko","Maroc"],["aus Italien","Italie"],["aus Spanien","Espagne"],["aus Portugal","Portugal"],["aus Rumänien","Roumanie"],["aus Polen","Pologne"],["aus der Türkei","Turquie"],["aus der Schweiz","Suisse"],["aus dem Kongo","Congo"],["aus Kamerun","Cameroun"]],
 stadt:["Brüssel","Lüttich","Namur","Gent","Antwerpen","Löwen"],
 hobby:[["spiele ich gern Fußball","le football"],["spiele ich gern Basketball","le basket"],["spiele ich gern Schach","les échecs"],["mache ich gern Sport","le sport"],["höre ich gern Musik","la musique"],["lese ich gern Bücher","la lecture"],["koche ich gern","la cuisine"],["schwimme ich gern","la natation"],["reise ich gern","les voyages"],["treffe ich gern Freunde","voir des amis"],["gehe ich gern ins Kino","le cinéma"]],
 plan:[["möchte ich in Deutschland arbeiten","travailler en Allemagne"],["möchte ich eine Firma gründen","créer une entreprise"],["will ich Manager werden","devenir manager"],["möchte ich bei einer Bank arbeiten","travailler dans une banque"],["möchte ich ein Praktikum in Berlin machen","faire un stage à Berlin"]]
};
