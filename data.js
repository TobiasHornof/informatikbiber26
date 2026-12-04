// Nur die fünf Platzhalter hier oben ersetzen. Zahlen ohne Tausenderpunkte eingeben.
const zahlen = {
  deutschlandSchueler: 'XXX',
  deutschlandTeilnahmen: 'XXX',
  hessenSchueler: 'XXX',
  hessenTeilnahmen: 'XX',
  schulenMitHoherBeteiligung: 'XX'
};
const fmt = v => typeof v === 'number' ? v.toLocaleString('de-DE') : v;
window.WRAPPED = {
  year: 2026, duration: 8000, music: 'music/banjo-beaver.mp3',
  slides: [
    {type:'intro', title:'Informatik-Biber', value:'2026', text:'Das Johanneum. Ein Wettbewerb. Ein Rückblick.'},
    {title:'Deutschland im Biber-Fieber', value:zahlen.deutschlandTeilnahmen, unit:'Teilnehmende', text:`Von ${fmt(zahlen.deutschlandSchueler)} Schülerinnen und Schülern bundesweit.`},
    {title:'Und in Hessen?', value:zahlen.hessenTeilnahmen, unit:'Teilnehmende', text:`Von ${fmt(zahlen.hessenSchueler)} Schülerinnen und Schülern in Hessen.`},
    {title:'Große Schulen. Große Beteiligung.', value:'Über 400', unit:'Schulen', text:'Jeweils mindestens 350 Teilnehmende.'},
    {title:'Wer hat bundesweit die meisten Teilnahmen?', value:'Platz 1', text:'Trommelwirbel …', duration:5500},
    {type:'winner', title:'Ganz oben steht …', value:'Nur das JGH!', unit:'Bundesweit Platz 1', text:'Die meisten absolvierten Teilnahmen.', duration:9500},
    {title:'So viele haben mitgebibert', value:1462, unit:'von 1.620', text:'Schülerinnen und Schüler am Johanneum.'},
    {title:'Fast alle waren dabei!', value:90.25, decimals:2, suffix:' %', unit:'Beteiligung', text:'Eine beeindruckende Gemeinschaftsleistung.'},
    {title:'So eine Beteiligung ist selten', value:zahlen.schulenMitHoherBeteiligung, unit:'Schulen bundesweit', text:'Erreichten eine mindestens ebenso hohe Beteiligung.'},
    {title:'Doch nicht nur die Teilnahme zählt …', value:'Starke Leistungen!', text:'Auch unsere Preise und Ränge können sich sehen lassen.', duration:6500},
    {title:'3. Rang', value:267, unit:'am JGH', text:'Die besten 33 % aller Teilnehmenden bundesweit erreichen diesen Rang.'},
    {title:'2. Preis', value:34, unit:'am JGH', text:'Die besten 5,5 % ihrer Altersgruppe bundesweit.'},
    {title:'1. Preis', value:15, unit:'am JGH', text:'Die besten 2,5 % ihrer Altersgruppe bundesweit.'},
    {title:'Jetzt wird es spannend', value:'TOP 5', text:'Die fünf besten Klassen unserer Schule.', duration:5500},
    {title:'Unsere Klassen-Highscore', type:'ranking', items:['Platz 5 · 5B','Platz 4 · 6D','Platz 3 · Q1G','Platz 2 · 10C'], text:'Herzlichen Glückwunsch!', duration:10000},
    {title:'Eine Klasse fehlt noch …', value:100, suffix:' €', unit:'für die Klassenkasse', text:'Welche Klasse holt sich den ersten Platz?', duration:6500},
    {type:'winner', title:'Die beste Klasse 2026', value:'6G', unit:'Platz 1 · 100 €', text:'Herzlichen Glückwunsch!', duration:10000},
    {title:'Wer hat den 1. Preis gewonnen?', value:'Bald ist es so weit!', text:'Die Gewinnerinnen und Gewinner werden beim gemeinsamen Gruppenfoto bekannt gegeben.', duration:9000},
    {title:'Alle Biber aufs Bild!', value:'Gruppenfoto', unit:'Auf dem Schulhof', text:'Alle Teilnehmenden sind herzlich eingeladen: in der 1. Pause am Tag der Halbjahreszeugnisvergabe.', duration:12000},
    {type:'outro', title:'Danke fürs', value:'Mitbibern!', text:'Ihr habt den Informatik-Biber 2026 zu etwas Besonderem gemacht.', duration:10000}
  ]
};
