/* =========================================================================
   CLUBES DO MUNDIAL — México, Ásia, África e Europa (modo individual)
   -------------------------------------------------------------------------
   Mesmo formato de data.js: Nome;POSIÇÃO;OVERALL;VALOR (€ mi).
   Elencos do Transfermarkt (temporada 2026/27). Overall: clubes europeus com o overall oficial do EA FC 27;
   os demais calculados pelo valor de mercado e idade.
   Estes clubes só aparecem nas copas: não entram no draft nem no modo online.
   ========================================================================= */
const MUNDIAL_DATA = [
  { id: 'CRZ', name: 'Cruz Azul', country: 'MEX', style: 'posse', c1: '#0033a0', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/3711.png', elenco: `
Érik Lira;VOL;81;14
José Paradela;MEI;80;9
Willer Ditta;ZAG;79;7
Kevin Mier;GOL;78;7
Jeremy Márquez;VOL;78;7
Carlos Rodríguez;VOL;78;6
Agustín Palavecino;VOL;78;4.5
Gonzalo Piovi;ZAG;76;2
Nicolás Ibáñez;ATA;76;2
Jesús Orozco Chiquete;ZAG;75;6
Omar Campos;LE;74;5
Carlos Rotondi;PE;74;3
Gabriel Fernández;ATA;74;1.5
Alan Mozo;LD;73;2.5
Andrés Gudiño;GOL;72;2
Luka Romero;MEI;72;4.5
Alán Montes;ZAG;71;2
Christian Ebere;ATA;71;1.5
Ralph Orquin;LE;70;2
Andrés Montaño;MEI;70;2
Amaury García;VOL;68;1.5
Juan Calero;ATA;68;1
Ricardo Rodríguez;GOL;67;1
Jorge Rodarte;ZAG;67;1.5
Amaury Morales;PD;67;2.5
Emmanuel Ochoa;GOL;64;1
Mateo Levy;ATA;62;1
Raymundo Rubio;ZAG;58;0.18
Fernando Sámano;MEI;56;0.15
Bryan Gamboa;ATA;56;
Cristian Jiménez;VOL;54;0.1
Rogelio González;PD;52;0.1` },

  { id: 'HIL', name: 'Al-Hilal', country: 'SAU', style: 'posse', c1: '#0047ba', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/1114.png', elenco: `
Gabriel Martinelli;PE;84;45
Crysencio Summerville;PE;84;45
Ollie Watkins;ATA;84;25
Rúben Neves;VOL;83;25
Theo Hernández;LE;82;20
Sergej Milinković-Savić;VOL;82;12
Kalidou Koulibaly;ZAG;81;4.5
Yassine Bounou;GOL;80;3
Kader Meïté;ATA;77;18
Yusuf Akçiçek;ZAG;76;14
Saïmon Bouabré;MEI;76;15
Salem Al-Dawsari;PE;75;1.2
Hassan Tambakti;ZAG;71;1.8
Mohamed Kanno;VOL;71;0.8
Moteb Al-Harbi;LE;69;1.4
Murad Al-Hawsawi;VOL;69;1.4
Mohammed Al-Owais;GOL;68;0.28
Ali Lajami;ZAG;68;0.75
Nasser Al-Dawsari;VOL;68;0.9
Sabri Dahal;PD;67;2.5
Sultan Mandash;PD;66;0.35
Hamad Al-Yami;LD;65;0.5
Mohammed Al-Yami;GOL;63;0.35
Mohammed Mahzari;LD;63;0.6
Nawaf Al-Habashi;PE;62;0.28
Abdullah Al-Anazi;PE;56;0.15
Rayan Al-Dossary;GOL;55;
Suhayb Al-Zaid;VOL;55;0.15
Mohamed Al-Sarnukh;LD;52;0.13` },

  { id: 'AHL', name: 'Al Ahly', country: 'EGY', style: 'pressao', c1: '#c8102e', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/7.png', elenco: `
Emam Ashour;VOL;77;5
Marwan Ateya;VOL;76;4.5
Achraf Bencharki;PE;76;2.2
Zizo;PD;76;3.5
Mohamed El Shenawy;GOL;73;0.4
Mounsef Bakrar;ATA;73;3
Mohamed Hany;LD;72;1.5
Oufa Shobeir;GOL;71;2
Soufiane Benjdida;ATA;71;2.2
Youssef Belammari;LE;69;1.2
Achraf Dari;ZAG;68;1
Ahmed Kouka;VOL;68;1.2
Reda Slim;PD;68;0.9
Hady Reyad;ZAG;67;0.7
Akram Tawfik;VOL;67;0.8
Afsha;MEI;67;0.6
Hussein El Shahat;PE;67;0.25
Yassin Marei;ZAG;65;0.6
Amr El Gazar;ZAG;65;0.55
Yasser Ibrahim;ZAG;65;0.25
Tawfik Mohamed;LE;64;0.5
Ahmed Reda;VOL;64;0.5
Taher Mohamed;PD;64;0.45
Ali Mahmoud;VOL;63;0.55
Omar El Saaiy;VOL;62;0.5
Aqtay Abdallah;ATA;62;0.45
Karim Fouad;LE;60;0.2
Mahmoud Salah;PE;60;0.6
Cristo;PD;60;0.3
Kabaka;VOL;59;0.35
Karim El Debes;LE;58;0.2
Ahmed Eid;LD;58;0.15
Ibrahim El Asyuti;LD;55;
Mohamed Abdallah;PD;55;0.15
Mohamed Raafat;ATA;55;
Hamza Alaa;GOL;54;0.08
Omar Moawad;PD;53;` },

  { id: 'RMA', name: 'Real Madrid', country: 'ESP', style: 'contra', c1: '#ffffff', c2: '#febe10', crest: 'https://tmssl.akamaized.net/images/wappen/head/418.png', elenco: `
Kylian Mbappé;ATA;91;200
Vinicius Junior;PE;89;130
Federico Valverde;VOL;87;90
Jude Bellingham;MEI;90;160
Marc Cucurella;LE;86;60
Trent Alexander-Arnold;LD;84;60
Aurélien Tchouaméni;VOL;84;70
Thibaut Courtois;GOL;90;15
Ibrahima Konaté;ZAG;84;45
Arda Güler;MEI;83;100
Bernardo Silva;MEI;84;22
Álvaro Carreras;LE;81;50
Denzel Dumfries;LD;83;25
Eduardo Camavinga;VOL;81;50
Yan Diomande;PD;84;120
Rodrygo;PD;84;45
Brahim Díaz;PD;81;35
Dean Huijsen;ZAG;81;60
Éder Militão;ZAG;84;18
Carlos Espí;ATA;77;40
Andriy Lunin;GOL;80;12
Raúl Asencio;ZAG;78;18
Antonio Rüdiger;ZAG;83;6
Endrick;ATA;79;40
Thiago Pitarch;VOL;70;20
Ferland Mendy;LE;80;4
Jorge Cestero;VOL;64;7.5` },

  { id: 'PSG', name: 'Paris Saint-Germain', country: 'FRA', style: 'pressao', c1: '#004170', c2: '#da291c', crest: 'https://tmssl.akamaized.net/images/wappen/head/583.png', elenco: `
Vitinha;VOL;90;140
Khvicha Kvaratskhelia;PE;89;140
Achraf Hakimi;LD;88;80
Ousmane Dembélé;ATA;90;100
Willian Pacho;ZAG;89;80
Marquinhos;ZAG;87;28
João Neves;VOL;88;140
Désiré Doué;PD;86;120
Nuno Mendes;LE;89;80
Fabián Ruiz;VOL;86;30
Ferran Torres;ATA;84;55
Matvey Safonov;GOL;83;30
Maghnes Akliouche;PD;81;50
Ilya Zabarnyi;ZAG;80;40
Lucas Hernández;LE;81;18
Warren Zaïre-Emery;VOL;83;80
Lucas Chevalier;GOL;80;22
Mika Godts;PE;78;40
Lucas Digne;LE;80;6
Senny Mayulu;VOL;79;40
Lucas Beraldo;ZAG;79;22
Dro Fernández;MEI;73;15
Quentin Ndjantou;PE;70;6
Alessandro Longoni;GOL;65;0.3
David Boly;LD;56;0.3` },

  { id: 'BAY', name: 'Bayern de Munique', country: 'ALE', style: 'pressao', c1: '#dc052d', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/27.png', elenco: `
Michael Olise;PD;90;180
Harry Kane;ATA;90;60
Dayot Upamecano;ZAG;87;75
Luis Díaz;PE;88;70
Manuel Neuer;GOL;81;4
Aleksandar Pavlovic;VOL;83;90
Joshua Kimmich;VOL;88;35
Jamal Musiala;MEI;87;80
Ismael Saibari;MEI;83;55
Jonathan Tah;ZAG;87;28
Nathaniel Brown;LE;81;50
Alphonso Davies;LE;82;45
Josip Stanisic;LD;80;40
Konrad Laimer;LD;85;32
Min-jae Kim;ZAG;83;20
Tom Bischof;VOL;79;45
Serge Gnabry;ATA;83;18
Hiroki Ito;ZAG;78;18
Lennart Karl;MEI;77;60
Jonas Urbig;GOL;79;18
Sacha Boey;LD;75;7
Sven Ulreich;GOL;73;0.5
Bara Sapoko Ndiaye;VOL;64;8
David Santos Daiber;VOL;59;3` },

  { id: 'MCI', name: 'Manchester City', country: 'ING', style: 'posse', c1: '#6cabdd', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/281.png', elenco: `
Erling Haaland;ATA;91;220
Enzo Fernández;VOL;86;120
Marc Guéhi;ZAG;85;75
Elliot Anderson;VOL;84;120
Rayan Cherki;MEI;86;110
Antoine Semenyo;PD;85;80
Gianluigi Donnarumma;GOL;89;45
Rúben Dias;ZAG;87;50
Josko Gvardiol;LE;85;75
Matheus Nunes;LD;83;45
Phil Foden;MEI;84;65
Jérémy Doku;PE;84;75
Iliman Ndiaye;PE;82;65
Nico O'Reilly;LE;83;70
Rayan Aït-Nouri;LE;81;35
Abdukodir Khusanov;ZAG;82;50
Ayyoub Bouaddi;VOL;80;90
Gerónimo Rulli;GOL;80;5
Mateo Kovacic;VOL;81;10
Rico Lewis;LD;77;25
Allan;PD;81;30
Vitor Reis;ZAG;76;30
Ryan McAidoo;PD;73;8
Marcus Bettinelli;GOL;69;0.3` },

  { id: 'LIV', name: 'Liverpool', country: 'ING', style: 'pressao', c1: '#c8102e', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/31.png', elenco: `
Dominik Szoboszlai;MEI;86;100
Alexander Isak;ATA;86;90
Alexis Mac Allister;VOL;84;70
Bradley Barcola;PE;85;100
Cody Gakpo;PE;82;75
Alisson;GOL;87;15
Virgil van Dijk;ZAG;88;15
Ryan Gravenberch;VOL;85;75
Florian Wirtz;MEI;86;85
Hugo Ekitiké;ATA;85;80
Jérémy Jacquet;ZAG;77;65
Giorgi Mamardashvili;GOL;83;28
Ronald Araújo;ZAG;80;25
Milos Kerkez;LE;81;35
Jeremie Frimpong;LD;81;30
Víctor Muñoz;PE;79;40
Rio Ngumoha;PE;75;50
Joe Gomez;ZAG;79;11
Conor Bradley;LD;79;20
Federico Chiesa;PD;80;10
Giovanni Leoni;ZAG;71;25
Konstantinos Tsimikas;LE;76;4.5
Wataru Endo;VOL;78;3
Trey Nyoni;VOL;67;18
Vítězslav Jaroš;GOL;72;5
Lewis Koumas;ATA;69;8
Freddie Woodman;GOL;71;3
James McConnell;VOL;68;1.5
Luke Chambers;LE;66;1
Harvey Davies;GOL;61;0.5
Jayden Danns;ATA;61;0.8` },

  { id: 'BAR', name: 'Barcelona', country: 'ESP', style: 'posse', c1: '#a50044', c2: '#004d98', crest: 'https://tmssl.akamaized.net/images/wappen/head/131.png', elenco: `
Rodri;VOL;90;60
Pedri;VOL;90;150
Jules Koundé;LD;85;55
Fermín López;MEI;85;110
Dani Olmo;MEI;84;60
Anthony Gordon;PE;82;80
Lamine Yamal;PD;90;220
Raphinha;ATA;88;70
Joan García;GOL;86;45
Pau Cubarsí;ZAG;86;100
Eric García;ZAG;85;45
Gerard Martín;ZAG;79;40
Alejandro Balde;LE;82;40
Frenkie de Jong;VOL;86;25
Karim Adeyemi;PD;82;40
Gabriel Jesus;ATA;79;17
João Cancelo;LD;83;7
Marc Bernal;VOL;78;40
Gavi;VOL;83;25
Andreas Christensen;ZAG;79;8
Xavi Espart;LD;67;25
Dominik Livakovic;GOL;78;4
Wojciech Szczęsny;GOL;81;0.8
Roony Bardghji;PD;74;8
Jesse Bisiwu;PE;67;8
Hamza Abdelkarim;ATA;65;8
Brian Fariñas;VOL;71;5` },

  { id: 'CHE', name: 'Chelsea', country: 'ING', style: 'contra', c1: '#034694', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/631.png', elenco: `
Moisés Caicedo;VOL;86;100
João Pedro;ATA;83;100
Cole Palmer;MEI;85;110
Morgan Rogers;PE;84;120
Maxence Lacroix;ZAG;82;60
Reece James;LD;84;60
Pedro Neto;PD;81;60
Emiliano Martínez;GOL;85;10
Levi Colwill;ZAG;80;50
Wesley Fofana;ZAG;79;32
Marco Palestra;LD;78;45
Malo Gusto;LD;79;35
Estêvão;PD;80;80
Pep Chavarría;LE;79;18
Valentín Barco;VOL;79;40
Mike Penders;GOL;78;25
Jorrel Hato;LE;78;45
Roméo Lavia;VOL;78;25
Jamie Gittens;PE;77;25
Geovany Quenda;PD;76;42
Emmanuel Emegha;ATA;78;20
Josh Acheampong;ZAG;75;30
Danny Welbeck;ATA;80;3
Jordan Henderson;VOL;78;1.2
Aarón Anselmino;ZAG;72;10
Gabriel Slonina;GOL;68;3
Mahdi Nicoll-Jazuli;VOL;66;2
Teddy Sharman-Lowe;GOL;64;0.5` },
];
/* Fotos (Transfermarkt) */
const MUNDIAL_PHOTOS = {
  'CRZ:kevin-mier': 'https://img.a.transfermarkt.technology/portrait/big/491542-1693600544.JPG?lm=4711',
  'CRZ:andres-gudino': 'https://img.a.transfermarkt.technology/portrait/big/421920-1580829752.jpg?lm=4711',
  'CRZ:ricardo-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/820227-1670612731.jpg?lm=4711',
  'CRZ:emmanuel-ochoa': 'https://img.a.transfermarkt.technology/portrait/big/723386-1711615410.jpg?lm=4711',
  'CRZ:willer-ditta': 'https://img.a.transfermarkt.technology/portrait/big/609255-1612186900.jpg?lm=4711',
  'CRZ:jesus-orozco-chiquete': 'https://img.a.transfermarkt.technology/portrait/big/915155-1734275451.jpg?lm=4711',
  'CRZ:alan-montes': 'https://img.a.transfermarkt.technology/portrait/big/796063-1757774332.jpg?lm=4711',
  'CRZ:gonzalo-piovi': 'https://img.a.transfermarkt.technology/portrait/big/284120-1694003846.JPG?lm=4711',
  'CRZ:raymundo-rubio': 'https://img.a.transfermarkt.technology/portrait/big/905089-1785858454.jpg?lm=4711',
  'CRZ:omar-campos': 'https://img.a.transfermarkt.technology/portrait/big/854454-1709932126.jpg?lm=4711',
  'CRZ:ralph-orquin': 'https://img.a.transfermarkt.technology/portrait/big/1041475-1727136841.jpg?lm=4711',
  'CRZ:alan-mozo': 'https://img.a.transfermarkt.technology/portrait/big/397003-1589878901.jpg?lm=4711',
  'CRZ:erik-lira': 'https://img.a.transfermarkt.technology/portrait/big/602324-1751873784.jpg?lm=4711',
  'CRZ:amaury-garcia': 'https://img.a.transfermarkt.technology/portrait/big/690469-1672516415.jpg?lm=4711',
  'CRZ:cristian-jimenez': 'https://img.a.transfermarkt.technology/portrait/big/881350-1787086080.jpg?lm=4711',
  'CRZ:jeremy-marquez': 'https://img.a.transfermarkt.technology/portrait/big/737125-1634665873.jpg?lm=4711',
  'CRZ:carlos-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/534620-1668453921.jpg?lm=4711',
  'CRZ:agustin-palavecino': 'https://img.a.transfermarkt.technology/portrait/big/610590-1625772025.png?lm=4711',
  'CRZ:jose-paradela': 'https://img.a.transfermarkt.technology/portrait/big/639152-1625771604.png?lm=4711',
  'CRZ:luka-romero': 'https://img.a.transfermarkt.technology/portrait/big/769063-1695024330.jpg?lm=4711',
  'CRZ:andres-montano': 'https://img.a.transfermarkt.technology/portrait/big/993722-1670615757.jpg?lm=4711',
  'CRZ:carlos-rotondi': 'https://img.a.transfermarkt.technology/portrait/big/553422-1621170208.jpg?lm=4711',
  'CRZ:amaury-morales': 'https://img.a.transfermarkt.technology/portrait/big/1118326-1733785214.jpg?lm=4711',
  'CRZ:nicolas-ibanez': 'https://img.a.transfermarkt.technology/portrait/big/267753-1611773421.jpg?lm=4711',
  'CRZ:christian-ebere': 'https://img.a.transfermarkt.technology/portrait/big/401932-1719947765.png?lm=4711',
  'CRZ:gabriel-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/259930-1583507513.jpg?lm=4711',
  'CRZ:juan-calero': 'https://img.a.transfermarkt.technology/portrait/big/354330-1488121891.jpg?lm=4711',
  'CRZ:mateo-levy': 'https://img.a.transfermarkt.technology/portrait/big/1154123-1758536255.jpg?lm=4711',
  'HIL:yassine-bounou': 'https://img.a.transfermarkt.technology/portrait/big/207834-1668503728.jpg?lm=4711',
  'HIL:mohammed-al-yami': 'https://img.a.transfermarkt.technology/portrait/big/509914-1626956972.jpg?lm=4711',
  'HIL:mohammed-al-owais': 'https://img.a.transfermarkt.technology/portrait/big/262845-1697051570.png?lm=4711',
  'HIL:yusuf-akcicek': 'https://img.a.transfermarkt.technology/portrait/big/1100642-1728391534.JPG?lm=4711',
  'HIL:kalidou-koulibaly': 'https://img.a.transfermarkt.technology/portrait/big/93128-1697050549.png?lm=4711',
  'HIL:hassan-tambakti': 'https://img.a.transfermarkt.technology/portrait/big/509897-1697052892.png?lm=4711',
  'HIL:ali-lajami': 'https://img.a.transfermarkt.technology/portrait/big/264909-1685034200.PNG?lm=4711',
  'HIL:theo-hernandez': 'https://img.a.transfermarkt.technology/portrait/big/339808-1725532072.jpg?lm=4711',
  'HIL:moteb-al-harbi': 'https://img.a.transfermarkt.technology/portrait/big/869509-1685911461.jpg?lm=4711',
  'HIL:mohammed-mahzari': 'https://img.a.transfermarkt.technology/portrait/big/1169184-1791817087.jpg?lm=4711',
  'HIL:hamad-al-yami': 'https://img.a.transfermarkt.technology/portrait/big/267967-1681409341.jpg?lm=4711',
  'HIL:ruben-neves': 'https://img.a.transfermarkt.technology/portrait/big/225161-1749068833.jpg?lm=4711',
  'HIL:sergej-milinkovic-savic': 'https://img.a.transfermarkt.technology/portrait/big/266302-1697051652.png?lm=4711',
  'HIL:murad-al-hawsawi': 'https://img.a.transfermarkt.technology/portrait/big/1161121-1697980303.png?lm=4711',
  'HIL:nasser-al-dawsari': 'https://img.a.transfermarkt.technology/portrait/big/509911-1681408247.jpg?lm=4711',
  'HIL:mohamed-kanno': 'https://img.a.transfermarkt.technology/portrait/big/308120-1681408602.jpg?lm=4711',
  'HIL:saimon-bouabre': 'https://img.a.transfermarkt.technology/portrait/big/955356-1693947953.png?lm=4711',
  'HIL:gabriel-martinelli': 'https://img.a.transfermarkt.technology/portrait/big/655488-1682689091.jpg?lm=4711',
  'HIL:crysencio-summerville': 'https://img.a.transfermarkt.technology/portrait/big/474701-1781510697.jpg?lm=4711',
  'HIL:salem-al-dawsari': 'https://img.a.transfermarkt.technology/portrait/big/195332-1681408653.jpg?lm=4711',
  'HIL:nawaf-al-habashi': 'https://img.a.transfermarkt.technology/portrait/big/606816-1728572407.png?lm=4711',
  'HIL:abdullah-al-anazi': 'https://img.a.transfermarkt.technology/portrait/big/970663-1716739783.png?lm=4711',
  'HIL:sabri-dahal': 'https://img.a.transfermarkt.technology/portrait/big/1238031-1765233932.png?lm=4711',
  'HIL:sultan-mandash': 'https://img.a.transfermarkt.technology/portrait/big/210349-1697280616.png?lm=4711',
  'HIL:ollie-watkins': 'https://img.a.transfermarkt.technology/portrait/big/324358-1708341279.jpg?lm=4711',
  'HIL:kader-meite': 'https://img.a.transfermarkt.technology/portrait/big/1141560-1741011360.JPG?lm=4711',
  'AHL:oufa-shobeir': 'https://img.a.transfermarkt.technology/portrait/big/661455-1780929517.jpg?lm=4711',
  'AHL:mohamed-el-shenawy': 'https://img.a.transfermarkt.technology/portrait/big/134573-1561366941.jpg?lm=4711',
  'AHL:hamza-alaa': 'https://img.a.transfermarkt.technology/portrait/big/820393-1680444641.jpg?lm=4711',
  'AHL:achraf-dari': 'https://img.a.transfermarkt.technology/portrait/big/566823-1736168954.jpg?lm=4711',
  'AHL:hady-reyad': 'https://img.a.transfermarkt.technology/portrait/big/582527-1538850923.jpg?lm=4711',
  'AHL:yassin-marei': 'https://img.a.transfermarkt.technology/portrait/big/802892-1756443803.jpeg?lm=4711',
  'AHL:amr-el-gazar': 'https://img.a.transfermarkt.technology/portrait/big/1268954-1739711675.jpeg?lm=4711',
  'AHL:yasser-ibrahim': 'https://img.a.transfermarkt.technology/portrait/big/237425-1736170099.jpg?lm=4711',
  'AHL:youssef-belammari': 'https://img.a.transfermarkt.technology/portrait/big/518804-1755166034.jpeg?lm=4711',
  'AHL:karim-el-debes': 'https://img.a.transfermarkt.technology/portrait/big/801416-1736170046.jpg?lm=4711',
  'AHL:karim-fouad': 'https://img.a.transfermarkt.technology/portrait/big/654461-1626634617.jpeg?lm=4711',
  'AHL:mohamed-hany': 'https://img.a.transfermarkt.technology/portrait/big/343974-1704282414.jpg?lm=4711',
  'AHL:ahmed-eid': 'https://img.a.transfermarkt.technology/portrait/big/731667-1658515738.jpg?lm=4711',
  'AHL:marwan-ateya': 'https://img.a.transfermarkt.technology/portrait/big/734542-1675882177.jpeg?lm=4711',
  'AHL:ahmed-kouka': 'https://img.a.transfermarkt.technology/portrait/big/789005-1701464901.jpeg?lm=4711',
  'AHL:akram-tawfik': 'https://img.a.transfermarkt.technology/portrait/big/416148-1736168508.jpg?lm=4711',
  'AHL:emam-ashour': 'https://img.a.transfermarkt.technology/portrait/big/604008-1638630901.jpg?lm=4711',
  'AHL:ali-mahmoud': 'https://img.a.transfermarkt.technology/portrait/big/1339221-1777873236.JPG?lm=4711',
  'AHL:ahmed-reda': 'https://img.a.transfermarkt.technology/portrait/big/1029240-1741809932.jpeg?lm=4711',
  'AHL:omar-el-saaiy': 'https://img.a.transfermarkt.technology/portrait/big/1036414-1736167318.jpg?lm=4711',
  'AHL:kabaka': 'https://img.a.transfermarkt.technology/portrait/big/1158728-1757611072.png?lm=4711',
  'AHL:afsha': 'https://img.a.transfermarkt.technology/portrait/big/308472-1619018466.jpg?lm=4711',
  'AHL:achraf-bencharki': 'https://img.a.transfermarkt.technology/portrait/big/361925-1743947720.JPG?lm=4711',
  'AHL:mahmoud-salah': 'https://img.a.transfermarkt.technology/portrait/big/1438953-1778787381.JPG?lm=4711',
  'AHL:hussein-el-shahat': 'https://img.a.transfermarkt.technology/portrait/big/344737-1608389968.jpg?lm=4711',
  'AHL:zizo': 'https://img.a.transfermarkt.technology/portrait/big/320722-1780899553.jpg?lm=4711',
  'AHL:reda-slim': 'https://img.a.transfermarkt.technology/portrait/big/689431-1628363872.jpg?lm=4711',
  'AHL:taher-mohamed': 'https://img.a.transfermarkt.technology/portrait/big/310645-1619019411.jpg?lm=4711',
  'AHL:cristo': 'https://img.a.transfermarkt.technology/portrait/big/950684-1675882270.jpeg?lm=4711',
  'AHL:mohamed-abdallah': 'https://img.a.transfermarkt.technology/portrait/big/1158730-1745846269.jpeg?lm=4711',
  'AHL:mounsef-bakrar': 'https://img.a.transfermarkt.technology/portrait/big/854382-1740920416.jpg?lm=4711',
  'AHL:soufiane-benjdida': 'https://img.a.transfermarkt.technology/portrait/big/913361-1671652730.jpeg?lm=4711',
  'AHL:aqtay-abdallah': 'https://img.a.transfermarkt.technology/portrait/big/1420914-1777873390.JPG?lm=4711',
  'AHL:mohamed-raafat': 'https://img.a.transfermarkt.technology/portrait/big/1296346-1746556359.jpeg?lm=4711',
  'RMA:thibaut-courtois': 'https://img.a.transfermarkt.technology/portrait/big/108390-1717280733.jpg?lm=4711',
  'RMA:andriy-lunin': 'https://img.a.transfermarkt.technology/portrait/big/404839-1701294131.jpg?lm=4711',
  'RMA:dean-huijsen': 'https://img.a.transfermarkt.technology/portrait/big/890290-1750251451.jpg?lm=4711',
  'RMA:ibrahima-konate': 'https://img.a.transfermarkt.technology/portrait/big/357119-1669190550.jpg?lm=4711',
  'RMA:raul-asencio': 'https://img.a.transfermarkt.technology/portrait/big/935245-1731168094.jpg?lm=4711',
  'RMA:eder-militao': 'https://img.a.transfermarkt.technology/portrait/big/401530-1719653438.jpg?lm=4711',
  'RMA:antonio-rudiger': 'https://img.a.transfermarkt.technology/portrait/big/86202-1684484602.jpg?lm=4711',
  'RMA:marc-cucurella': 'https://img.a.transfermarkt.technology/portrait/big/284857-1794558977.jpg?lm=4711',
  'RMA:alvaro-carreras': 'https://img.a.transfermarkt.technology/portrait/big/811778-1737497415.jpg?lm=4711',
  'RMA:ferland-mendy': 'https://img.a.transfermarkt.technology/portrait/big/291417-1701294025.jpg?lm=4711',
  'RMA:trent-alexander-arnold': 'https://img.a.transfermarkt.technology/portrait/big/314353-1701680958.jpg?lm=4711',
  'RMA:denzel-dumfries': 'https://img.a.transfermarkt.technology/portrait/big/321528-1746042223.jpg?lm=4711',
  'RMA:aurelien-tchouameni': 'https://img.a.transfermarkt.technology/portrait/big/413112-1668500754.jpg?lm=4711',
  'RMA:federico-valverde': 'https://img.a.transfermarkt.technology/portrait/big/369081-1731018042.jpg?lm=4711',
  'RMA:eduardo-camavinga': 'https://img.a.transfermarkt.technology/portrait/big/640428-1668500874.jpg?lm=4711',
  'RMA:thiago-pitarch': 'https://img.a.transfermarkt.technology/portrait/big/1375227-1755633821.jpg?lm=4711',
  'RMA:jorge-cestero': 'https://img.a.transfermarkt.technology/portrait/big/1186235-1759738619.jpg?lm=4711',
  'RMA:jude-bellingham': 'https://img.a.transfermarkt.technology/portrait/big/581678-1748102891.jpg?lm=4711',
  'RMA:arda-guler': 'https://img.a.transfermarkt.technology/portrait/big/861410-1791212860.jpg?lm=4711',
  'RMA:bernardo-silva': 'https://img.a.transfermarkt.technology/portrait/big/241641-1684311533.jpg?lm=4711',
  'RMA:vinicius-junior': 'https://img.a.transfermarkt.technology/portrait/big/371998-1792009724.png?lm=4711',
  'RMA:yan-diomande': 'https://img.a.transfermarkt.technology/portrait/big/1390649-1759779499.jpg?lm=4711',
  'RMA:rodrygo': 'https://img.a.transfermarkt.technology/portrait/big/412363-1763041611.jpg?lm=4711',
  'RMA:brahim-diaz': 'https://img.a.transfermarkt.technology/portrait/big/314678-1744193327.jpg?lm=4711',
  'RMA:kylian-mbappe': 'https://img.a.transfermarkt.technology/portrait/big/342229-1789750273.jpg?lm=4711',
  'RMA:endrick': 'https://img.a.transfermarkt.technology/portrait/big/971570-1782847902.jpg?lm=4711',
  'RMA:carlos-espi': 'https://img.a.transfermarkt.technology/portrait/big/1063338-1759409131.jpg?lm=4711',
  'PSG:matvey-safonov': 'https://img.a.transfermarkt.technology/portrait/big/318470-1732658603.jpg?lm=4711',
  'PSG:lucas-chevalier': 'https://img.a.transfermarkt.technology/portrait/big/463600-1708342501.jpg?lm=4711',
  'PSG:alessandro-longoni': 'https://img.a.transfermarkt.technology/portrait/big/1074986-1762506045.jpg?lm=4711',
  'PSG:willian-pacho': 'https://img.a.transfermarkt.technology/portrait/big/661171-1696508666.jpg?lm=4711',
  'PSG:ilya-zabarnyi': 'https://img.a.transfermarkt.technology/portrait/big/659089-1760065378.jpg?lm=4711',
  'PSG:marquinhos': 'https://img.a.transfermarkt.technology/portrait/big/181767-1672303747.jpg?lm=4711',
  'PSG:lucas-beraldo': 'https://img.a.transfermarkt.technology/portrait/big/872171-1715107660.jpg?lm=4711',
  'PSG:nuno-mendes': 'https://img.a.transfermarkt.technology/portrait/big/616341-1749417164.jpg?lm=4711',
  'PSG:lucas-hernandez': 'https://img.a.transfermarkt.technology/portrait/big/281963-1667830435.jpg?lm=4711',
  'PSG:lucas-digne': 'https://img.a.transfermarkt.technology/portrait/big/126664-1736160616.jpg?lm=4711',
  'PSG:achraf-hakimi': 'https://img.a.transfermarkt.technology/portrait/big/398073-1672304327.jpg?lm=4711',
  'PSG:david-boly': 'https://img.a.transfermarkt.technology/portrait/big/1193405-1765213774.jpg?lm=4711',
  'PSG:vitinha': 'https://img.a.transfermarkt.technology/portrait/big/487469-1749415169.jpg?lm=4711',
  'PSG:joao-neves': 'https://img.a.transfermarkt.technology/portrait/big/670681-1701295511.jpg?lm=4711',
  'PSG:warren-zaire-emery': 'https://img.a.transfermarkt.technology/portrait/big/810092-1777411744.jpg?lm=4711',
  'PSG:senny-mayulu': 'https://img.a.transfermarkt.technology/portrait/big/903693-1794821976.jpg?lm=4711',
  'PSG:fabian-ruiz': 'https://img.a.transfermarkt.technology/portrait/big/350219-1718958379.jpg?lm=4711',
  'PSG:dro-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/1071596-1793742650.jpg?lm=4711',
  'PSG:khvicha-kvaratskhelia': 'https://img.a.transfermarkt.technology/portrait/big/502670-1777411223.jpg?lm=4711',
  'PSG:mika-godts': 'https://img.a.transfermarkt.technology/portrait/big/748804-1793744689.jpg?lm=4711',
  'PSG:quentin-ndjantou': 'https://img.a.transfermarkt.technology/portrait/big/1053208-1759747972.jpg?lm=4711',
  'PSG:desire-doue': 'https://img.a.transfermarkt.technology/portrait/big/914562-1793742713.jpg?lm=4711',
  'PSG:maghnes-akliouche': 'https://img.a.transfermarkt.technology/portrait/big/745200-1717406573.jpg?lm=4711',
  'PSG:ousmane-dembele': 'https://img.a.transfermarkt.technology/portrait/big/288230-1684148641.jpg?lm=4711',
  'PSG:ferran-torres': 'https://img.a.transfermarkt.technology/portrait/big/398184-1779789996.jpg?lm=4711',
  'BAY:jonas-urbig': 'https://img.a.transfermarkt.technology/portrait/big/607720-1737037032.jpg?lm=4711',
  'BAY:manuel-neuer': 'https://img.a.transfermarkt.technology/portrait/big/17259-1762943283.jpg?lm=4711',
  'BAY:sven-ulreich': 'https://img.a.transfermarkt.technology/portrait/big/40680-1700659982.jpg?lm=4711',
  'BAY:dayot-upamecano': 'https://img.a.transfermarkt.technology/portrait/big/344695-1701245272.jpg?lm=4711',
  'BAY:jonathan-tah': 'https://img.a.transfermarkt.technology/portrait/big/196357-1789742523.jpg?lm=4711',
  'BAY:min-jae-kim': 'https://img.a.transfermarkt.technology/portrait/big/503482-1700208062.jpg?lm=4711',
  'BAY:hiroki-ito': 'https://img.a.transfermarkt.technology/portrait/big/353892-1778846469.jpg?lm=4711',
  'BAY:nathaniel-brown': 'https://img.a.transfermarkt.technology/portrait/big/691892-1788794790.jpg?lm=4711',
  'BAY:alphonso-davies': 'https://img.a.transfermarkt.technology/portrait/big/424204-1711745534.jpg?lm=4711',
  'BAY:josip-stanisic': 'https://img.a.transfermarkt.technology/portrait/big/483046-1716966862.jpg?lm=4711',
  'BAY:konrad-laimer': 'https://img.a.transfermarkt.technology/portrait/big/223967-1700659266.jpg?lm=4711',
  'BAY:sacha-boey': 'https://img.a.transfermarkt.technology/portrait/big/475413-1706907003.jpg?lm=4711',
  'BAY:aleksandar-pavlovic': 'https://img.a.transfermarkt.technology/portrait/big/792380-1727098078.jpg?lm=4711',
  'BAY:joshua-kimmich': 'https://img.a.transfermarkt.technology/portrait/big/161056-1794904848.jpg?lm=4711',
  'BAY:david-santos-daiber': 'https://img.a.transfermarkt.technology/portrait/big/1118495-1790773477.jpg?lm=4711',
  'BAY:tom-bischof': 'https://img.a.transfermarkt.technology/portrait/big/822959-1758269709.jpg?lm=4711',
  'BAY:bara-sapoko-ndiaye': 'https://img.a.transfermarkt.technology/portrait/big/1497653-1778847569.jpg?lm=4711',
  'BAY:jamal-musiala': 'https://img.a.transfermarkt.technology/portrait/big/580195-1781163507.jpg?lm=4711',
  'BAY:lennart-karl': 'https://img.a.transfermarkt.technology/portrait/big/1075147-1759417800.jpg?lm=4711',
  'BAY:ismael-saibari': 'https://img.a.transfermarkt.technology/portrait/big/702869-1783322302.jpg?lm=4711',
  'BAY:luis-diaz': 'https://img.a.transfermarkt.technology/portrait/big/480692-1757938077.jpg?lm=4711',
  'BAY:michael-olise': 'https://img.a.transfermarkt.technology/portrait/big/566723-1762944477.jpg?lm=4711',
  'BAY:serge-gnabry': 'https://img.a.transfermarkt.technology/portrait/big/159471-1759909173.jpg?lm=4711',
  'BAY:harry-kane': 'https://img.a.transfermarkt.technology/portrait/big/132098-1700211169.jpg?lm=4711',
  'MCI:gianluigi-donnarumma': 'https://img.a.transfermarkt.technology/portrait/big/315858-1761076746.jpg?lm=4711',
  'MCI:geronimo-rulli': 'https://img.a.transfermarkt.technology/portrait/big/229604-1698670758.jpg?lm=4711',
  'MCI:marcus-bettinelli': 'https://img.a.transfermarkt.technology/portrait/big/116648-1700671752.jpg?lm=4711',
  'MCI:marc-guehi': 'https://img.a.transfermarkt.technology/portrait/big/392757-1683030598.jpg?lm=4711',
  'MCI:ruben-dias': 'https://img.a.transfermarkt.technology/portrait/big/258004-1684921271.jpg?lm=4711',
  'MCI:abdukodir-khusanov': 'https://img.a.transfermarkt.technology/portrait/big/763079-1791350691.jpg?lm=4711',
  'MCI:vitor-reis': 'https://img.a.transfermarkt.technology/portrait/big/1005575-1788354130.jpg?lm=4711',
  'MCI:josko-gvardiol': 'https://img.a.transfermarkt.technology/portrait/big/475959-1713391602.jpg?lm=4711',
  'MCI:nico-o-reilly': 'https://img.a.transfermarkt.technology/portrait/big/743413-1751367149.jpg?lm=4711',
  'MCI:rayan-ait-nouri': 'https://img.a.transfermarkt.technology/portrait/big/578391-1761076429.jpg?lm=4711',
  'MCI:matheus-nunes': 'https://img.a.transfermarkt.technology/portrait/big/601883-1761076097.jpg?lm=4711',
  'MCI:rico-lewis': 'https://img.a.transfermarkt.technology/portrait/big/701057-1788354425.jpg?lm=4711',
  'MCI:elliot-anderson': 'https://img.a.transfermarkt.technology/portrait/big/567576-1696453772.jpg?lm=4711',
  'MCI:ayyoub-bouaddi': 'https://img.a.transfermarkt.technology/portrait/big/1097139-1741119960.jpg?lm=4711',
  'MCI:enzo-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/648195-1669894717.jpg?lm=4711',
  'MCI:mateo-kovacic': 'https://img.a.transfermarkt.technology/portrait/big/51471-1682668192.jpg?lm=4711',
  'MCI:rayan-cherki': 'https://img.a.transfermarkt.technology/portrait/big/607223-1773302431.jpg?lm=4711',
  'MCI:phil-foden': 'https://img.a.transfermarkt.technology/portrait/big/406635-1668524492.jpg?lm=4711',
  'MCI:jeremy-doku': 'https://img.a.transfermarkt.technology/portrait/big/486049-1743670159.jpg?lm=4711',
  'MCI:iliman-ndiaye': 'https://img.a.transfermarkt.technology/portrait/big/623570-1765811829.jpg?lm=4711',
  'MCI:antoine-semenyo': 'https://img.a.transfermarkt.technology/portrait/big/583255-1737452028.jpg?lm=4711',
  'MCI:allan': 'https://img.a.transfermarkt.technology/portrait/big/1082631-1788354346.jpg?lm=4711',
  'MCI:ryan-mcaidoo': 'https://img.a.transfermarkt.technology/portrait/big/1187640-1788354267.jpg?lm=4711',
  'MCI:erling-haaland': 'https://img.a.transfermarkt.technology/portrait/big/418560-1788115885.jpg?lm=4711',
  'LIV:giorgi-mamardashvili': 'https://img.a.transfermarkt.technology/portrait/big/502676-1716542116.jpg?lm=4711',
  'LIV:alisson': 'https://img.a.transfermarkt.technology/portrait/big/105470-1780389358.jpg?lm=4711',
  'LIV:vitezslav-jaros': 'https://img.a.transfermarkt.technology/portrait/big/486604-1696603392.jpg?lm=4711',
  'LIV:freddie-woodman': 'https://img.a.transfermarkt.technology/portrait/big/226049-1737883837.jpg?lm=4711',
  'LIV:harvey-davies': 'https://img.a.transfermarkt.technology/portrait/big/706815-1755504936.jpg?lm=4711',
  'LIV:jeremy-jacquet': 'https://img.a.transfermarkt.technology/portrait/big/1004301-1714503850.jpg?lm=4711',
  'LIV:giovanni-leoni': 'https://img.a.transfermarkt.technology/portrait/big/1086619-1751532399.jpg?lm=4711',
  'LIV:ronald-araujo': 'https://img.a.transfermarkt.technology/portrait/big/480267-1788427734.jpg?lm=4711',
  'LIV:virgil-van-dijk': 'https://img.a.transfermarkt.technology/portrait/big/139208-1702049837.jpg?lm=4711',
  'LIV:joe-gomez': 'https://img.a.transfermarkt.technology/portrait/big/256178-1746645094.jpg?lm=4711',
  'LIV:milos-kerkez': 'https://img.a.transfermarkt.technology/portrait/big/730861-1773172293.jpg?lm=4711',
  'LIV:konstantinos-tsimikas': 'https://img.a.transfermarkt.technology/portrait/big/338070-1682088468.jpg?lm=4711',
  'LIV:luke-chambers': 'https://img.a.transfermarkt.technology/portrait/big/670861-1698353801.jpg?lm=4711',
  'LIV:jeremie-frimpong': 'https://img.a.transfermarkt.technology/portrait/big/484547-1788428543.jpg?lm=4711',
  'LIV:conor-bradley': 'https://img.a.transfermarkt.technology/portrait/big/624258-1762340233.jpg?lm=4711',
  'LIV:ryan-gravenberch': 'https://img.a.transfermarkt.technology/portrait/big/478573-1718097194.jpg?lm=4711',
  'LIV:wataru-endo': 'https://img.a.transfermarkt.technology/portrait/big/146310-1657181542.jpg?lm=4711',
  'LIV:alexis-mac-allister': 'https://img.a.transfermarkt.technology/portrait/big/534033-1669835342.jpg?lm=4711',
  'LIV:trey-nyoni': 'https://img.a.transfermarkt.technology/portrait/big/1045123-1708933240.jpg?lm=4711',
  'LIV:james-mcconnell': 'https://img.a.transfermarkt.technology/portrait/big/845289-1698353591.jpg?lm=4711',
  'LIV:dominik-szoboszlai': 'https://img.a.transfermarkt.technology/portrait/big/451276-1758715234.jpg?lm=4711',
  'LIV:florian-wirtz': 'https://img.a.transfermarkt.technology/portrait/big/598577-1781163178.jpg?lm=4711',
  'LIV:bradley-barcola': 'https://img.a.transfermarkt.technology/portrait/big/708265-1780989250.jpg?lm=4711',
  'LIV:cody-gakpo': 'https://img.a.transfermarkt.technology/portrait/big/434675-1682690965.jpg?lm=4711',
  'LIV:rio-ngumoha': 'https://img.a.transfermarkt.technology/portrait/big/1108466-1792007527.jpg?lm=4711',
  'LIV:victor-munoz': 'https://img.a.transfermarkt.technology/portrait/big/935231-1788428393.jpg?lm=4711',
  'LIV:federico-chiesa': 'https://img.a.transfermarkt.technology/portrait/big/341092-1663576975.jpg?lm=4711',
  'LIV:alexander-isak': 'https://img.a.transfermarkt.technology/portrait/big/349066-1680791339.jpg?lm=4711',
  'LIV:hugo-ekitike': 'https://img.a.transfermarkt.technology/portrait/big/709726-1758714741.jpg?lm=4711',
  'LIV:lewis-koumas': 'https://img.a.transfermarkt.technology/portrait/big/922462-1708346761.jpg?lm=4711',
  'LIV:jayden-danns': 'https://img.a.transfermarkt.technology/portrait/big/939290-1709192145.jpg?lm=4711',
  'BAR:joan-garcia': 'https://img.a.transfermarkt.technology/portrait/big/561613-1747386081.jpg?lm=4711',
  'BAR:dominik-livakovic': 'https://img.a.transfermarkt.technology/portrait/big/205927-1757500641.jpg?lm=4711',
  'BAR:wojciech-szczesny': 'https://img.a.transfermarkt.technology/portrait/big/44058-1744278078.jpg?lm=4711',
  'BAR:pau-cubarsi': 'https://img.a.transfermarkt.technology/portrait/big/962110-1712779232.jpg?lm=4711',
  'BAR:eric-garcia': 'https://img.a.transfermarkt.technology/portrait/big/466794-1788248040.jpg?lm=4711',
  'BAR:gerard-martin': 'https://img.a.transfermarkt.technology/portrait/big/705395-1730119053.jpg?lm=4711',
  'BAR:andreas-christensen': 'https://img.a.transfermarkt.technology/portrait/big/196948-1668183241.jpg?lm=4711',
  'BAR:alejandro-balde': 'https://img.a.transfermarkt.technology/portrait/big/636688-1662836200.jpg?lm=4711',
  'BAR:jules-kounde': 'https://img.a.transfermarkt.technology/portrait/big/411975-1702502639.jpg?lm=4711',
  'BAR:xavi-espart': 'https://img.a.transfermarkt.technology/portrait/big/1018912-1768246502.jpg?lm=4711',
  'BAR:joao-cancelo': 'https://img.a.transfermarkt.technology/portrait/big/182712-1793741432.jpg?lm=4711',
  'BAR:rodri': 'https://img.a.transfermarkt.technology/portrait/big/357565-1788247677.jpg?lm=4711',
  'BAR:marc-bernal': 'https://img.a.transfermarkt.technology/portrait/big/1018920-1724052540.jpg?lm=4711',
  'BAR:pedri': 'https://img.a.transfermarkt.technology/portrait/big/683840-1744278342.jpg?lm=4711',
  'BAR:gavi': 'https://img.a.transfermarkt.technology/portrait/big/646740-1682685701.jpg?lm=4711',
  'BAR:frenkie-de-jong': 'https://img.a.transfermarkt.technology/portrait/big/326330-1746041680.jpg?lm=4711',
  'BAR:brian-farinas': 'https://img.a.transfermarkt.technology/portrait/big/938154-1787555540.jpg?lm=4711',
  'BAR:fermin-lopez': 'https://img.a.transfermarkt.technology/portrait/big/636703-1794558826.jpg?lm=4711',
  'BAR:dani-olmo': 'https://img.a.transfermarkt.technology/portrait/big/293385-1780663091.jpg?lm=4711',
  'BAR:anthony-gordon': 'https://img.a.transfermarkt.technology/portrait/big/503733-1761080304.jpg?lm=4711',
  'BAR:jesse-bisiwu': 'https://img.a.transfermarkt.technology/portrait/big/1105549-1788247960.jpg?lm=4711',
  'BAR:lamine-yamal': 'https://img.a.transfermarkt.technology/portrait/big/937958-1773173768.jpg?lm=4711',
  'BAR:karim-adeyemi': 'https://img.a.transfermarkt.technology/portrait/big/496094-1788248133.jpg?lm=4711',
  'BAR:roony-bardghji': 'https://img.a.transfermarkt.technology/portrait/big/792331-1667420074.jpg?lm=4711',
  'BAR:raphinha': 'https://img.a.transfermarkt.technology/portrait/big/411295-1793741093.jpg?lm=4711',
  'BAR:gabriel-jesus': 'https://img.a.transfermarkt.technology/portrait/big/363205-1669711141.jpg?lm=4711',
  'BAR:hamza-abdelkarim': 'https://img.a.transfermarkt.technology/portrait/big/1259085-1780899447.jpg?lm=4711',
  'CHE:mike-penders': 'https://img.a.transfermarkt.technology/portrait/big/834397-1782074650.jpg?lm=4711',
  'CHE:emiliano-martinez': 'https://img.a.transfermarkt.technology/portrait/big/111873-1668180824.jpg?lm=4711',
  'CHE:gabriel-slonina': 'https://img.a.transfermarkt.technology/portrait/big/656316-1645958054.jpg?lm=4711',
  'CHE:teddy-sharman-lowe': 'https://img.a.transfermarkt.technology/portrait/big/731466-1656922515.jpg?lm=4711',
  'CHE:maxence-lacroix': 'https://img.a.transfermarkt.technology/portrait/big/434224-1657202248.jpg?lm=4711',
  'CHE:levi-colwill': 'https://img.a.transfermarkt.technology/portrait/big/614258-1694614507.jpg?lm=4711',
  'CHE:wesley-fofana': 'https://img.a.transfermarkt.technology/portrait/big/475411-1683899212.jpg?lm=4711',
  'CHE:josh-acheampong': 'https://img.a.transfermarkt.technology/portrait/big/1004708-1715156243.jpg?lm=4711',
  'CHE:aaron-anselmino': 'https://img.a.transfermarkt.technology/portrait/big/1145504-1766483410.jpg?lm=4711',
  'CHE:jorrel-hato': 'https://img.a.transfermarkt.technology/portrait/big/904802-1701361717.jpg?lm=4711',
  'CHE:pep-chavarria': 'https://img.a.transfermarkt.technology/portrait/big/596122-1744713547.jpg?lm=4711',
  'CHE:reece-james': 'https://img.a.transfermarkt.technology/portrait/big/472423-1683900849.jpg?lm=4711',
  'CHE:marco-palestra': 'https://img.a.transfermarkt.technology/portrait/big/895937-1704902310.jpg?lm=4711',
  'CHE:malo-gusto': 'https://img.a.transfermarkt.technology/portrait/big/620322-1752061866.jpg?lm=4711',
  'CHE:moises-caicedo': 'https://img.a.transfermarkt.technology/portrait/big/687626-1660729724.jpg?lm=4711',
  'CHE:romeo-lavia': 'https://img.a.transfermarkt.technology/portrait/big/628451-1683898478.jpg?lm=4711',
  'CHE:valentin-barco': 'https://img.a.transfermarkt.technology/portrait/big/849410-1791209357.jpg?lm=4711',
  'CHE:mahdi-nicoll-jazuli': 'https://img.a.transfermarkt.technology/portrait/big/1353008-1771107207.jpg?lm=4711',
  'CHE:jordan-henderson': 'https://img.a.transfermarkt.technology/portrait/big/61651-1662621084.jpg?lm=4711',
  'CHE:cole-palmer': 'https://img.a.transfermarkt.technology/portrait/big/568177-1712320986.jpg?lm=4711',
  'CHE:morgan-rogers': 'https://img.a.transfermarkt.technology/portrait/big/503743-1793960714.jpg?lm=4711',
  'CHE:jamie-gittens': 'https://img.a.transfermarkt.technology/portrait/big/670882-1736780080.jpg?lm=4711',
  'CHE:estevao': 'https://img.a.transfermarkt.technology/portrait/big/1056993-1766148652.jpg?lm=4711',
  'CHE:pedro-neto': 'https://img.a.transfermarkt.technology/portrait/big/487465-1763106447.jpg?lm=4711',
  'CHE:geovany-quenda': 'https://img.a.transfermarkt.technology/portrait/big/1138758-1761232238.jpg?lm=4711',
  'CHE:joao-pedro': 'https://img.a.transfermarkt.technology/portrait/big/626724-1724792744.jpg?lm=4711',
  'CHE:emmanuel-emegha': 'https://img.a.transfermarkt.technology/portrait/big/559328-1732575392.png?lm=4711',
  'CHE:danny-welbeck': 'https://img.a.transfermarkt.technology/portrait/big/67063-1746437656.jpg?lm=4711',
};
