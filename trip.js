// Reisinhoud Albanië: dagen, stops en varianten. Bronnen: data/stops.json, data/practical.json.
const T = {
  names:{tia:'Luchthaven Tirana',rozafa:'Kasteel Rozafa',pas:'Bergpas Qafa e Thorës',theth:'Theth',grunas:'Grunas-waterval',koman:'Koman-meer',shala:'Shala-rivier',kruje:'Kasteel van Krujë',kasteelberat:'Kasteel van Berat',mangalem:'Mangalem, Berat',osum:'Osum-kloof',bogove:'Waterval van Bogovë',apollonia:'Apollonia',kasteelgj:'Kasteel van Gjirokastër',bazaargj:'Oude bazaar',blueeye:'Blue Eye',butrint:'Butrint',porto:'Kasteel van Porto Palermo',llogara:'Llogara-pas',skanderbeg:'Skanderbegplein'},
  stops:{/*STOPS*/
    apollonia:{"a":"Bij Fier","fee":"600 lek","m":75,"q":"Apollonia Archaeological Park","t":"Griekse stad uit de zesde eeuw voor Christus. De Romeinse keizer Augustus studeerde er."},
    bazaargj:{"a":"Oude stad van Gjirokastër","fee":"Gratis","m":75,"q":"Gjirokastër Old Bazaar","t":"Steile straatjes met stenen daken en kleine winkels."},
    blueeye:{"a":"Tussen Gjirokastër en de kust","fee":"50 lek","m":75,"q":"Blue Eye Albania Syri i Kaltër","t":"Bron waar helderblauw water uit de diepte komt. Twintig minuten lopen vanaf de parkeerplaats."},
    bogove:{"a":"Tussen Berat en Çorovodë","fee":"Gratis","m":75,"q":"Bogovë Waterfall","t":"Waterval met een blauwe poel, half uur lopen langs de rivier."},
    butrint:{"a":"Bij de Griekse grens","fee":"1.200 lek","m":120,"q":"Butrint National Park","t":"Griekse, Romeinse en Venetiaanse stad in het bos aan het water. UNESCO."},
    grunas:{"a":"Bij Theth","fee":null,"m":120,"q":"Grunas Waterfall Theth","t":"Waterval van zo'n 25 meter, drie kwartier lopen vanaf het dorp."},
    kasteelberat:{"a":"Boven Berat","fee":"300 lek","m":90,"q":"Berat Castle","t":"Binnen de muren wonen nog mensen, tussen oude kerkjes."},
    kasteelgj:{"a":"Boven Gjirokastër","fee":"400 lek","m":90,"q":"Gjirokastër Castle","t":"Een van de grootste kastelen van de Balkan, met een Amerikaans straalvliegtuig uit de Koude Oorlog."},
    koman:{"a":"Steiger bij de dam","fee":null,"m":60,"q":"Koman Ferry Terminal","t":"Stuwmeer als een fjord, met rotsen recht uit het water."},
    kruje:{"a":"Bergstad bij Tirana","fee":"200 lek","m":90,"q":"Krujë Castle","t":"Hier hield Skanderbeg jarenlang stand tegen de Ottomanen. Met een oude bazaar ernaast."},
    llogara:{"a":"SH8, zo'n 1.000 m","fee":"Gratis","m":30,"q":"Llogara Pass","t":"Van zeeniveau naar duizend meter, met de Ionische Zee onder je."},
    mangalem:{"a":"Oude stad van Berat","fee":"Gratis","m":60,"q":"Mangalem Berat","t":"Witte Ottomaanse huizen tegen de berg. Daarom heet Berat de stad van duizend ramen."},
    osum:{"a":"Bij Çorovodë","fee":null,"m":150,"q":"Osum Canyon Çorovodë","t":"Diepe kloof langs de rivier. In april staat het water hoog genoeg om te raften."},
    pas:{"a":"Weg naar Theth, 1.690 m","fee":"Gratis","m":30,"q":"Qafa e Thorës viewpoint","t":"Haarspeldbochten met zicht op de Albanese Alpen."},
    porto:{"a":"Tussen Himarë en Sarandë","fee":"300 lek","m":45,"q":"Porto Palermo Castle","t":"Kasteel in een baai, met een oude tunnel voor onderzeeërs ernaast."},
    rozafa:{"a":"Heuvel bij Shkodër","fee":"400 lek","m":60,"q":"Rozafa Castle Shkodër","t":"Burcht tussen drie rivieren, met uitzicht op het grootste meer van de Balkan."},
    shala:{"a":"Alleen per boot","fee":null,"m":120,"q":"Shala River Albania","t":"Turquoise rivier in een smalle kloof. In april ijskoud."},
    skanderbeg:{"a":"Centrum van Tirana","fee":"Gratis","m":60,"q":"Skanderbeg Square Tirana","t":"Het grote plein van Tirana, met moskee, klokkentoren en ruiterstandbeeld."},
    theth:{"a":"Dorp in de Alpen","fee":"Gratis","m":90,"q":"Theth Church","t":"Bergdorp met een kerkje uit 1892 en een verdedigingstoren voor families met een bloedvete."}
  },
  days:{
    a:{t:'Naar Shkodër',r:'ra',stops:['rozafa'],bed:'shkoder',start:'13:00',h:2},
    b:{t:'De bergpas naar Theth',r:'rb',stops:['pas','theth','grunas'],bed:'shkoder',start:'08:30',h:4.75},
    c:{t:'Met de boot door de kloof',r:'rc',stops:['koman','shala'],bed:'shkoder',start:'08:30',h:3.75},
    d:{t:'Via Krujë naar Berat',r:'rd',stops:['kruje','kasteelberat','mangalem'],bed:'berat',start:'08:30',h:4},
    x:{t:'Raften in de Osum-kloof',r:'rx',stops:['osum','bogove'],bed:'berat',start:'09:00',h:3.75},
    e:{t:'Naar de stenen stad',r:'re',stops:['kasteelgj','bazaargj'],bed:'gjirokaster',start:'08:30',h:3},
    f:{t:'Naar de Rivièra',r:'rf',stops:['blueeye','butrint'],bed:'himare',start:'08:30',h:4},
    g:{t:'Over de Llogara-pas naar Tirana',r:'rg',stops:['porto','llogara','apollonia','skanderbeg'],bed:'tirana',start:'08:30',h:5.25},
    y:{t:'Naar de stenen stad',r:'ry',stops:['apollonia','bazaargj'],bed:'gjirokaster',start:'09:00',h:3},
    w:{t:'Naar de Rivièra',r:'rf',stops:['kasteelgj','blueeye','butrint'],bed:'himare',start:'09:00',h:4},
    z:{t:'Over de Llogara-pas naar Tirana',r:'rz',stops:['porto','llogara','skanderbeg'],bed:'tirana',start:'08:30',h:4.5}
  },
  variants:{5:['a','b','d','e','f','g'],6:['a','b','c','d','e','f','g'],7:['a','b','c','d','x','y','w','z']},
  terug:{5:15,6:15,7:15}, // laatste rit naar de luchthaven, km
  bedName:{shkoder:'Shkodër',berat:'Berat',gjirokaster:'Gjirokastër',himare:'Himarë',tirana:'Tirana'},
  gids:[/*GIDS*/
    ['Met chauffeur','Albanian Eagle Tours, met auto en brandstof',539,'https://albanianeagletours.com/pages/albania-travel-costs-2026-honest-q-a-about-prices-value-and-what-you-really-pay'],
    ['Verzorgde rondreis','Around Albania, 7 dagen met gids en eigen kamer',1440,'https://around-albania.com/trip/unesco-albanian-riviera-tour/']
  ],
  airports:{/*LUCHTHAVENS*/CRL:['Charleroi',20],BRU:['Brussel',20],DUS:['Düsseldorf',45],AMS:['Amsterdam',25]},
  checked:{/*CHECKED*/
    'CRL|2027-04-14|2027-04-21|d':{fare:130,google:149,by:'Ryanair, rechtstreeks met trolley',out:'09:10 – 11:40',back:'18:25 – 21:05'},
    'BRU|2027-04-14|2027-04-21|n':{fare:154,by:'Brussels Airlines en Austrian, overstap in Wenen',out:'06:50 – 11:20',back:'15:00 – 19:10'},
    'DUS|2027-04-14|2027-04-21|d':{fare:188,by:'Austrian, overstap in Wenen',out:'09:40 – 14:10',back:'15:00 – 19:10'},
    'AMS|2027-04-14|2027-04-21|d':{fare:221,by:'Austrian, overstap in Wenen',out:'07:00 – 11:20',back:'15:00 – 19:15'}
  }
};
