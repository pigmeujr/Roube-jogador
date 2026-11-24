// ARQUIVO GERADO por tools/build-core.mjs — não edite à mão.
/* =========================================================================
   DADOS DOS ELENCOS — Brasileirão Série A 2026
   -------------------------------------------------------------------------
   Para atualizar os elencos, edite apenas este arquivo.
   Cada linha do campo "elenco" segue o formato:
       Nome do jogador;POSIÇÃO;OVERALL;VALOR DE MERCADO (€ milhões)
   Posições válidas: GOL, LD, LE, ZAG, VOL, MEI, PD, PE, ATA
   Overall: 1 a 100. Linhas iniciadas com # são ignoradas.
   O valor de mercado é opcional (sem ele, o jogo estima pelo overall).
   Cores: c1 = cor principal, c2 = cor secundária. crest = URL do escudo.

   Fonte dos elencos, posições, valores, fotos, escudos e estatísticas:
   Transfermarkt (temporada 2026).
   Como o overall foi calculado:
     1. Qualidade: valor de mercado com correção por idade (jovens valem mais
        pelo potencial; veteranos valem pouco no mercado mas ainda jogam bem).
     2. Desempenho na Série A 2026: minutos como titular, gols + assistências
        por 90 minutos (meias, pontas e atacantes) e pontos do time com o
        jogador em campo.
     3. Avaliação individual (reputação/nível atual) para os mais conhecidos,
        com ajustes manuais em casos como Thiago Silva, Hulk e Neymar.
   É uma estimativa do jogo, não uma nota oficial: ajuste à vontade.
   ========================================================================= */

const SEASON = '2026';

const CLUBS_DATA = [
  { id: 'FLA', name: 'Flamengo', c1: '#c8102e', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/614.png', elenco: `
Agustín Rossi;GOL;84;10
Andrew;GOL;70;5
Dyogo Alves;GOL;60;0.4
Léo Ortiz;ZAG;82;12
Léo Pereira;ZAG;82;12
Vitão;ZAG;79;10
Danilo;ZAG;76;1.5
João Souza;ZAG;58;0.8
Ayrton Lucas;LE;75;4
Alex Sandro;LE;79;1
Emerson Royal;LD;76;5
Guillermo Varela;LD;76;1
Evertton Araújo;VOL;74;14
Erick Pulgar;VOL;80;4.5
Jorginho;VOL;84;3.5
Nicolás de la Cruz;VOL;82;7
Saúl Ñíguez;VOL;76;1
Lucas Paquetá;MEI;87;27
Jorge Carrascal;MEI;82;15
Giorgian de Arrascaeta;MEI;89;14
Samuel Lino;PE;83;20
Gonzalo Plata;PD;81;9
Luiz Araújo;PD;79;7
Anthony Valencia;PD;68;1.8
Pedro;ATA;88;22
Joaquín Freitas;ATA;65;2
Bruno Henrique;ATA;75;0.75` },

  { id: 'PAL', name: 'Palmeiras', c1: '#006437', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/1023.png', elenco: `
Carlos Miguel;GOL;82;9
Marcelo Lomba;GOL;66;0.08
Bruno Bertinato;GOL;59;
Murilo;ZAG;80;5
Alexander Barboza;ZAG;79;4.5
Bruno Fuchs;ZAG;76;4
Luis Benedetti;ZAG;67;4
Gustavo Gómez;ZAG;83;3.5
Joaquín Piquerez;LE;82;12
Jefté;LE;71;4
Arthur Gabriel;LE;69;4
Agustín Giay;LD;79;11
Khellven;LD;75;6
Marlon Freitas;VOL;82;6
Emiliano Martínez;VOL;79;5
Luis Pacheco;VOL;63;1.5
Andreas Pereira;VOL;83;14
Lucas Evangelista;VOL;75;4
Larson;VOL;63;1
Mauricio;MEI;82;18
Erick Belé;MEI;59;1
Ramón Sosa;PE;80;10
Felipe Anderson;PE;76;1
Jhon Arias;PD;85;15
Paulinho;ATA;80;7
Vitor Roque;ATA;84;38
José Manuel López;ATA;87;30` },

  { id: 'BOT', name: 'Botafogo', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/537.png', elenco: `
Gabriel Batista;GOL;73;4
Warleson;GOL;68;2
Cristhian Loor;GOL;54;0.35
Arthur Chaves;ZAG;73;5
Nahuel Ferraresi;ZAG;78;5
Kaio;ZAG;70;1.8
Lucas Monzón;ZAG;67;1.5
Gabriel Justino;ZAG;65;1.5
Anthony;ZAG;56;0.3
Kawan;ZAG;54;
Alex Telles;LE;79;2.8
Paulinho;LE;63;0.4
Marçal;LE;70;0.2
Jhoan Hernández;LE;50;0.15
Vitinho;LD;79;9
Mateo Ponte;LD;73;3
Kadu Santos;LD;56;0.35
Huguinho;VOL;69;3
Domingos Andrade;VOL;66;1.5
Allan;VOL;74;1
Wallace Davi;VOL;60;1
Danilo;VOL;82;32
Cristian Medina;VOL;78;8
Edenilson;VOL;72;0.25
Jordan Barrera;MEI;68;2.5
Álvaro Montoro;PE;76;14
Matheus Martins;PE;75;6
Júnior Santos;PD;74;3
Hakim Ziyech;PD;80;2.2
Lucas Villalba;PD;67;1.5
Kauan Toledo;PD;61;1
Arthur Cabral;ATA;78;9
Kadir Barría;ATA;66;2
Tiquinho Soares;ATA;72;0.8` },

  { id: 'FLU', name: 'Fluminense', c1: '#7a0026', c2: '#00613c', crest: 'https://tmssl.akamaized.net/images/wappen/head/2462.png', elenco: `
Vitor Eudes;GOL;63;0.4
Marcelo Pitaluga;GOL;59;0.2
Fábio;GOL;78;0.08
Juan Pablo Freytes;ZAG;78;5
Julián Millán;ZAG;72;4
Ignácio;ZAG;74;3.5
Jemmes;ZAG;72;3
Igor Rabello;ZAG;71;1.4
Thiago Silva;ZAG;83;0.5
Guilherme Arana;LE;80;6
Renê;LE;72;0.4
Léo Jance;LE;52;
Guga;LD;73;2
Julio Fidelis;LD;56;0.5
Jhonny;LD;58;0.35
Samuel Xavier;LD;70;0.2
Martinelli;VOL;83;18
Otávio;VOL;71;1
Luis Fernando;VOL;52;
Hércules;VOL;79;15
Nonato;VOL;73;2
Alisson;VOL;70;0.8
Luciano Acosta;MEI;82;5
Ganso;MEI;75;0.3
Yago Ferreira;MEI;55;
Jefferson Savarino;PE;81;8
Yeferson Soteldo;PE;76;3
Wesley Natã;PE;60;1
Matheus Reis;PE;50;
Agustín Canobbio;PD;79;9
Riquelme;PD;69;6
Kevin Serna;PD;78;5
John Kennedy;ATA;76;12
Rodrigo Castillo;ATA;75;6
Hulk;ATA;82;1
Germán Cano;ATA;74;0.5` },

  { id: 'SAO', name: 'São Paulo', c1: '#e4002b', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/585.png', elenco: `
Carlos Coronel;GOL;69;1.5
Rafael;GOL;76;0.3
Young;GOL;51;0.1
João Pedro;GOL;50;
Felipe Preis;GOL;52;
Sabino;ZAG;74;1
Matheus Belém;ZAG;62;0.8
Rafael Tolói;ZAG;75;0.8
Domingos Duarte;ZAG;69;0.8
Luis Osorio;ZAG;61;0.5
Robert Arboleda;ZAG;76;0.3
Isac;ZAG;50;
Iago;LE;72;3
Enzo Díaz;LE;74;3
Wendell;LE;74;1.2
Nicolas;LE;50;
Pedro Lima;LD;69;4
Aurélio Buta;LD;69;1.5
Lucas Ramon;LD;73;0.7
Cédric Soares;LD;70;0.5
Igor Felisberto;LD;50;
Pablo Maia;VOL;76;4
Newton;VOL;70;3
Marcos Antônio;VOL;79;14
Damián Bobadilla;VOL;78;8
Djhordney;VOL;62;2
Danielzinho;VOL;73;1
Cauly;MEI;74;2
Pedro Ferreira;MEI;51;
Ferreirinha;PE;73;3
Lucca;PE;66;3
Victor Sá;PE;73;2
Tetê;PE;60;1
Artur;PD;76;8
Lucas Moura;PD;81;2
Ryan Francisco;ATA;67;4
André Silva;ATA;72;2.5
Jonathan Calleri;ATA;79;1.5
Luciano;ATA;76;1
Gustavo Santana;ATA;62;1` },

  { id: 'COR', name: 'Corinthians', c1: '#111111', c2: '#f2f2f2', crest: 'https://tmssl.akamaized.net/images/wappen/head/199.png', elenco: `
Hugo Souza;GOL;82;12
Kauê;GOL;61;1
Felipe Longo;GOL;61;0.5
João Pedro Tchoca;ZAG;72;4
André Ramalho;ZAG;74;0.6
Gustavo Henrique;ZAG;75;0.6
Gabriel Paulista;ZAG;76;0.5
Renato Santos;ZAG;52;
Matheus Bidu;LE;76;8
Hugo;LE;64;0.7
Fabrizio Angileri;LE;73;0.4
Matheuzinho;LD;79;10
Pedro Milans;LD;69;1.5
Léo Mana;LD;58;0.5
Raniele;VOL;75;4
Allan;VOL;74;2
Charles;VOL;69;0.75
Breno Bidon;VOL;80;25
André;VOL;75;16
Matheus Pereira;VOL;70;1.5
Alex Santana;VOL;69;1
André Carrillo;VOL;75;0.8
Bahia;VOL;50;
Rodrigo Garro;MEI;83;12
Jesse Lingard;MEI;79;1.5
Zakaria Labyad;MEI;68;0.4
Kayke;PE;66;1.5
Vitinho;PE;73;0.7
Kaio César;PD;73;5
Dieguinho;PD;67;5
Yuri Alberto;ATA;83;23
Memphis Depay;ATA;84;6
Gui Negão;ATA;70;6
Pedro Raul;ATA;73;1.5` },

  { id: 'CAM', name: 'Atlético-MG', c1: '#1a1a1a', c2: '#d9d9d9', crest: 'https://tmssl.akamaized.net/images/wappen/head/330.png', elenco: `
Gabriel Delfim;GOL;69;3
Everson;GOL;79;0.9
Pedro Cobra;GOL;57;0.6
Robert;GOL;52;
Lyanco;ZAG;76;4.5
Ruan;ZAG;76;4
Léo Duarte;ZAG;73;2
Vitão;ZAG;61;1.5
Vitor Hugo;ZAG;73;0.5
Renan Lodi;LE;81;11
Kauã Pascini;LE;65;2.5
Natanael;LD;75;4.5
Angelo Preciado;LD;74;3.5
Alexsander;VOL;74;5
Kevin Castaño;VOL;75;5
Tomás Pérez;VOL;72;3
Victor Hugo;VOL;75;8
Fred;VOL;78;4.5
Alan Franco;VOL;76;4.5
Mamady Cissé;VOL;65;2.5
Maycon;VOL;75;2
Índio;VOL;50;
Gustavo Scarpa;MEI;81;4.5
Reinier;MEI;74;4
Igor Gomes;MEI;73;2.5
Tomás Cuello;PE;79;8
Dudu;PE;74;0.8
Bernard;PE;76;0.6
Alan Minda;PD;74;6
Mateo Cassierra;ATA;76;8
Thiago Borbas;ATA;71;3.5
Cauã Soares;ATA;63;1.5` },

  { id: 'CRU', name: 'Cruzeiro', c1: '#003da5', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/609.png', elenco: `
Otávio;GOL;73;10
Léo Aragão;GOL;64;0.8
Cássio;GOL;76;0.25
Jonathan Jesus;ZAG;76;12
Fabrício Bruno;ZAG;82;10
João Marcelo;ZAG;72;3
Gabriel Rojas;LE;73;4
Matías Viña;LE;73;2.5
Lucas Villalba;LE;76;1.7
Kauã Moraes;LD;66;3
William;LD;75;2.5
Fagner;LD;74;0.2
Zé Lucas;VOL;72;8
Lucas Romero;VOL;80;2.5
Lucas Silva;VOL;69;0.45
Gerson;VOL;86;18
Matheus Henrique;VOL;79;6
Fabrizio Peralta;VOL;62;0.8
Matheus Pereira;MEI;88;14
Felipe Morais;MEI;64;2
Luis Sinisterra;PE;80;11
Wesley;PE;73;4
Kaique Kenji;PE;66;3
Wanderson;PE;74;3
Bruno Rodrigues;PE;73;1.2
Keny Arroyo;PD;76;12
Gabriel Pec;PD;74;7
Marquinhos;PD;69;2.5
João Costa;PD;67;2.5
Kaio Jorge;ATA;87;25
Luciano Rodríguez;ATA;75;9
Néiser Villarreal;ATA;70;4` },

  { id: 'INT', name: 'Internacional', c1: '#e30613', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/6600.png', elenco: `
Anthoni;GOL;69;3
Matheus Cunha;GOL;68;2.5
Sergio Rochet;GOL;80;1.8
Kauan;GOL;60;
Diego Esser;GOL;52;
Victor Gabriel;ZAG;72;4
Guillermo Maripán;ZAG;75;2
Félix Torres;ZAG;72;0.8
Juninho;ZAG;70;0.7
Gabriel Mercado;ZAG;74;0.1
Alexandro Bernabei;LE;79;8
Matheus Bahia;LE;73;2.5
Bruno Gomes;LD;74;7
Braian Aguirre;LD;72;2.5
Rodrigo Villagra;VOL;76;3.5
Ronaldo;VOL;72;2
Thiago Maia;VOL;74;2
Benjamin;VOL;50;
Paulinho Paula;VOL;67;1
Bruno Henrique;VOL;74;0.3
Niclas Eliasson;MEI;73;3
Alan Patrick;MEI;82;2
Calebe;MEI;69;1.5
Allex;MEI;60;1
Yago Noal;MEI;56;0.5
Johan Carbonero;PE;78;7
Vitinho;PE;76;4
Kayky;PD;71;4
Alerrandro;ATA;76;2.5
Antonio Sanabria;ATA;71;1.8
Raykkonen;ATA;59;1` },

  { id: 'GRE', name: 'Grêmio', c1: '#0d80bf', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/210.png', elenco: `
Gabriel Grando;GOL;67;1.5
Weverton;GOL;81;0.7
Thiago Beltrame;GOL;53;
Gabriel Menegon;GOL;50;
Gustavo Martins;ZAG;74;5
Wallace;ZAG;68;3
Wagner Leonardo;ZAG;73;2
Fabián Balbuena;ZAG;75;0.7
Luis Eduardo;ZAG;56;0.5
Walter Kannemann;ZAG;76;0.35
Athos Thawan;ZAG;52;
Marlon;LE;73;3.5
Pedro Gabriel;LE;65;2
Caio Paulista;LE;70;1.5
Diego Caito;LD;65;1.5
João Pedro;LD;70;1
Marcos Rocha;LD;68;0.15
Erick Noriega;VOL;76;6
Mathías Villasanti;VOL;76;4
Danilo Barbosa;VOL;72;2
Filip Krovinovic;VOL;72;1.5
Dodi;VOL;70;0.5
Juan Nardoni;VOL;75;7
Tiago Augusto;VOL;56;0.5
Riquelme;MEI;63;2
Francis Amuzu;PE;78;8
Jovane Cabral;PE;69;1.5
Tetê;PD;74;7
Cristian Pavón;PD;76;2.5
José Enamorado;PD;72;2.5
Roger;PD;55;0.4
Carlos Vinícius;ATA;78;6
Matheus Nascimento;ATA;65;2
Martin Braithwaite;ATA;74;0.75` },

  { id: 'BAH', name: 'Bahia', c1: '#0055a4', c2: '#e30613', crest: 'https://tmssl.akamaized.net/images/wappen/head/10010.png', elenco: `
Ronaldo;GOL;74;2
Guido Herrera;GOL;73;1.5
Léo Vieira;GOL;67;0.2
Victor;GOL;50;
Kanu;ZAG;73;2.5
David Duarte;ZAG;75;1.5
Marco Moreno;ZAG;66;0.9
Luiz Gustavo;ZAG;62;0.6
Marcos Victor;ZAG;65;0.45
Fredi Gomes;ZAG;50;
Luciano Juba;LE;82;16
Zé Guilherme;LE;61;0.4
Román Gómez;LD;69;1.5
Nicolás Acevedo;VOL;79;10
Caio Alexandre;VOL;79;7
Erick;VOL;75;5
Lautaro López;VOL;61;0.4
Jean Lucas;VOL;81;15
Rodrigo Nestor;VOL;78;9
Everton Ribeiro;MEI;80;1
David Martins;MEI;59;1
Roger Gabriel;MEI;50;
Erick Pulga;PE;79;13
Ruan Pablo;PE;70;8
Mateo Sanabria;PE;68;2
Cristian Olivera;PD;76;5
Michel Araújo;PD;73;2.5
Ademir;PD;72;1.2
Alejo Veliz;ATA;75;7
Dell;ATA;67;4
Willian José;ATA;74;1.2
Everaldo;ATA;70;0.35` },

  { id: 'VAS', name: 'Vasco da Gama', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/978.png', elenco: `
Léo Jardim;GOL;82;7
Daniel Fuzato;GOL;66;0.9
Pablo;GOL;50;0.05
Robert Renan;ZAG;78;12
Carlos Cuesta;ZAG;77;8
Gabriel Pereira;ZAG;72;6
Lucas Freitas;ZAG;72;4
Alan Saldivia;ZAG;72;1.2
Walace Falcão;ZAG;52;
Cuiabano;LE;76;12
Lucas Piton;LE;75;6
Riquelme;LE;62;0.7
Paulinho;LE;59;0.6
Paulo Henrique;LD;75;6
José Luis Rodríguez;LD;74;2
João Mutano;LD;58;0.5
Santiago Sosa;VOL;77;8
Cauan Barros;VOL;70;7
Mateus Carvalho;VOL;64;1.2
Thiago Mendes;VOL;75;1
Jair;VOL;70;0.6
Euder;VOL;52;
Ramon Rique;VOL;69;5
Tchê Tchê;VOL;73;0.8
Alan Lescano;MEI;80;7.5
Johan Rojas;MEI;72;3.8
Guilherme Estrella;MEI;62;1
Andrés Gómez;PE;79;15
David;PE;73;1.5
Nuno Moreira;PD;75;7
Marino Hinestroza;PD;72;4
Adson;PD;72;2.5
Loide Augusto;PD;65;1.2
Facundo Colidio;ATA;77;6
Bruno Duarte;ATA;75;4
Brenner;ATA;72;4
Claudio Spinelli;ATA;72;3` },

  { id: 'SAN', name: 'Santos', c1: '#f5f5f5', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/221.png', elenco: `
Gabriel Brazão;GOL;79;12
João Paulo;GOL;71;2
Diógenes;GOL;64;0.2
João Fernandes;GOL;52;
Rodrigo Falcão;GOL;52;
João Ananias;ZAG;68;5
Lucas Veríssimo;ZAG;78;4
Alexis Duarte;ZAG;67;1.8
Willian Arão;ZAG;75;0.8
Luan Peres;ZAG;73;0.7
João Alencar;ZAG;51;
Vinicius Lira;LE;68;4
Gonzalo Escobar;LE;73;0.8
Gabriel Menino;LD;75;7
Igor Vinícius;LD;72;2
Rodinei;LD;72;0.8
Arthur Melo;VOL;74;3.5
Gustavinho;VOL;70;2
Christian Oliva;VOL;74;1.4
João Schmidt;VOL;72;0.7
Gabriel Bontempo;VOL;75;12
Neymar;MEI;88;8
Miguelito;MEI;72;5
Philippe Coutinho;MEI;81;2.5
Lima;MEI;72;2
Thaciano;MEI;72;1
Nadson;MEI;59;1
Pepê Fermino;MEI;50;
Álvaro Barreal;PE;76;7
Everton;PE;76;6
Moisés;PE;71;2
Gustavo Caballero;PE;68;1
Mateus Xavier;PE;55;0.4
Benjamín Rollheiser;PD;76;11
Andrey Quintino;PD;54;
Enzo Boer;PD;52;
Gabriel Barbosa;ATA;82;4
Rony;ATA;75;3` },

  { id: 'RBB', name: 'Red Bull Bragantino', c1: '#ffffff', c2: '#d50032', crest: 'https://tmssl.akamaized.net/images/wappen/head/8793.png', elenco: `
Cleiton;GOL;75;3.5
Tiago Volpi;GOL;76;0.9
Fabrício;GOL;57;0.1
Gustavo Reis;GOL;52;
Gustavo Marques;ZAG;76;7
Alix;ZAG;75;4
Guzmán Rodríguez;ZAG;72;3.5
Eduardo;ZAG;65;0.75
Juninho Capixaba;LE;78;8
Vanderlan;LE;70;3
Cauê Nascimento;LE;56;0.5
Agustín Sant'Anna;LD;73;3.5
José Andrés Hurtado;LD;70;3
Ryan Augusto;LD;62;1
Fabinho;VOL;72;5
Patrick;VOL;67;1.5
Matheus Fernandes;VOL;70;1
Gabriel;VOL;73;0.9
Ignacio Sosa;VOL;70;5
Eric Ramires;VOL;74;3.5
Gustavo Neves;VOL;68;3.5
Rodriguinho;MEI;72;7
Bruninho;MEI;63;1
Marcelinho Braz;MEI;58;0.4
Henry Mosquera;PE;75;5
Vinicinho;PE;67;3.5
Davi Gomes;PE;57;0.4
Lucas Barbosa;PD;76;8
José Herrera;PD;70;2.5
Isidro Pitta;ATA;76;7.5
Wallace Yan;ATA;70;4
Fernando;ATA;69;1.5
Eduardo Sasha;ATA;74;0.5` },

  { id: 'MIR', name: 'Mirassol', c1: '#ffd200', c2: '#00873e', crest: 'https://tmssl.akamaized.net/images/wappen/head/3876.png', elenco: `
Walter;GOL;73;0.15
Alex Muralha;GOL;63;0.08
Georgemy;GOL;52;0.05
Thomazella;GOL;64;
Willian Machado;ZAG;73;2
João Victor;ZAG;73;1.5
Lucas Oliveira;ZAG;70;1
Gabriel;ZAG;65;0.7
Reinaldo;LE;75;0.35
Victor Luís;LE;66;0.3
Igor Formiga;LD;74;4
Elias;LD;65;0.55
Daniel Borges;LD;66;0.3
Neto Moura;VOL;74;1.8
Wallisson;VOL;67;0.9
Gustavo Cazonatti;VOL;65;0.45
Denilson;VOL;73;2
Aldo Filho;VOL;69;1.5
Japa;VOL;66;1
Shaylon;MEI;72;1
Eduardo;MEI;76;0.6
Chico Kim;MEI;68;0.15
Alesson;PE;74;2.5
Fernandinho;PE;68;0.6
Negueba;PD;72;2.5
Gustavo Silva;PD;68;1
Carlos Eduardo;PD;68;0.5
Luiz Filipe;PD;53;0.1
Edson Carioca;ATA;69;1.5
André Luis;ATA;69;1
Zé Roberto;ATA;66;0.3
Bruno Santos;ATA;66;0.2` },

  { id: 'VIT', name: 'Vitória', c1: '#e30613', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/2125.png', elenco: `
Lucas Arcanjo;GOL;76;4
Fintelman;GOL;53;0.1
Yuri Sena;GOL;59;
Riccieli;ZAG;68;1.8
Cacá;ZAG;73;1.5
Zé Marcos;ZAG;65;1
Edu Ribeiro;ZAG;63;0.8
Emanuel Brítez;ZAG;73;0.5
Edenilson;ZAG;62;0.5
Camutanga;ZAG;67;0.25
Darlan;ZAG;59;
Luan Cândido;LE;73;3
Ramon;LE;72;2
Jamerson;LE;69;0.8
Nathan Mendes;LD;67;1.5
Fabiano;LD;67;1.5
Mateus Silva;LD;66;0.8
Baralhas;VOL;74;2.5
Walace;VOL;72;2
Rúben Ismael;VOL;68;1.2
Dudu;VOL;66;0.6
Caíque Gonçalves;VOL;70;0.5
Zé Vitor;VOL;68;0.75
Matheuzinho;MEI;75;3
Tomás Pochettino;MEI;73;2.5
Emmanuel Martínez;MEI;73;1.2
Renê;PE;74;5
Diego Tarzia;PE;69;2.5
Anderson Pato;PE;57;0.25
Erick;PD;75;4
Ignacio Laquintana;PD;68;1
Lucas Silva;PD;65;0.7
Marinho;PD;70;0.2
Osvaldo;PD;66;0.08
Renato Kayzer;ATA;73;1
Fabri;ATA;66;0.9
Alex Bruno;ATA;60;0.3` },

  { id: 'CAP', name: 'Athletico-PR', c1: '#c8102e', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/679.png', elenco: `
Mycael;GOL;72;5
Santos;GOL;78;0.4
Matheus Soares;GOL;57;
Arthur Dias;ZAG;74;15
Carlos Terán;ZAG;74;4
Juan Felipe Aguirre;ZAG;74;2
Léo;ZAG;68;1.2
Dantas;ZAG;65;0.7
Lucas Esquivel;LE;77;8
Léo Derik;LE;69;3
Claudinho;LE;61;
Gastón Benavídez;LD;75;3.5
Gilberto Junior;LD;67;2.5
Gilberto;LD;74;2.2
Diogo Riquelme;VOL;62;1
Luiz Gustavo;VOL;74;0.2
João Cruz;VOL;72;8
Juan Portilla;VOL;73;5
Felipinho;VOL;67;1
Jádson;VOL;73;1
Alejandro García;VOL;67;0.7
Dudu;MEI;70;7
Bruno Zapelli;MEI;74;4.5
Chiqueti;MEI;68;3
Stiven Mendoza;PE;75;0.6
Kerwin Vargas;PD;74;3.5
Leozinho;PD;72;3
Kevin Viveros;ATA;83;20
Jorge Rivaldo;ATA;68;2
Renan Peixoto;ATA;68;1.5
Renan Viana;ATA;56;0.22` },

  { id: 'CHA', name: 'Chapecoense', c1: '#00843d', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/17776.png', elenco: `
Anderson;GOL;67;0.45
Matheus Aurélio;GOL;58;0.25
Rafael Santos;GOL;61;0.08
Gabriel Werner;GOL;59;
Doma;ZAG;69;1.2
João Paulo;ZAG;66;0.6
Victor Caetano;ZAG;66;0.6
Kauan Faria;ZAG;62;0.3
Rafael Thyere;ZAG;66;0.25
Vinicius Eduardo;ZAG;52;
Mancha;LE;64;0.5
Fernando;LE;65;0.4
Bruno Pacheco;LE;69;0.25
Da Silva;LE;56;
Dudu;LD;64;0.7
Heitor;LD;65;0.45
Everton;LD;67;0.3
Carvalheira;VOL;69;2.5
Camilo;VOL;70;2
Vinicius Balieiro;VOL;64;0.4
Rosivan;VOL;55;
Yago Felipe;VOL;69;1.2
Bruno Matias;VOL;66;0.5
David Antunes;VOL;60;0.2
Robert Santos;MEI;65;1
Max;MEI;63;0.6
Miguel Carvalho;MEI;57;0.32
Giovanni Augusto;MEI;72;0.15
Dylan Borrero;PE;66;1
Maurício Garcez;PE;67;0.8
Kevin Ramírez;PE;66;0.4
Marcinho;PD;70;0.65
Rubens;PD;60;0.5
Bruno Tubarão;PD;64;0.4
Tulio Eduardo;ATA;66;1.5
Franco Rossi;ATA;67;1.5
Yannick Bolasie;ATA;70;0.15` },

  { id: 'CFC', name: 'Coritiba', c1: '#00544e', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/776.png', elenco: `
Pedro Morisco;GOL;74;9
Pedro Rangel;GOL;69;1
Keiller;GOL;65;0.5
Benassi;GOL;50;0.05
Jacy;ZAG;74;3
Tiago Cóser;ZAG;72;1.5
Maicon;ZAG;70;0.1
Rodrigo Moledo;ZAG;68;0.1
Thiago Santos;ZAG;69;0.1
Felipe Jonatan;LE;69;2
Rodrigo Gelado;LE;57;0.3
Bruno Melo;LE;70;0.25
Fabricio Bustos;LD;72;1.8
Lucas Taverna;LD;56;0.5
Tinga;LD;72;0.45
Nicolás Fonseca;VOL;72;3
Tissi;VOL;58;0.6
Richard;VOL;66;0.5
Sebastián Gómez;VOL;74;1.8
Vini Paulista;VOL;66;0.4
Gustavo;MEI;59;0.5
Josué;MEI;75;0.35
Joaquín Lavega;PE;73;6
Breno Lopes;PE;74;3
Brian Ocampo;PE;69;1
Keno;PE;70;0.3
Lucas Ronier;PD;72;6
Fabinho;PD;67;1
Paulo Roberto;ATA;65;1.5
Pedro Rocha;ATA;74;1.5
Renato Marques;ATA;62;1
Rodrigo Rodrigues;ATA;65;0.5
Éberth;ATA;56;0.25` },

  { id: 'REM', name: 'Remo', c1: '#0b1f4b', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/10997.png', elenco: `
Ivan;GOL;64;0.7
Marcelo Rangel;GOL;72;0.05
Ygor Vinhas;GOL;59;0.05
Zé Ivaldo;ZAG;72;1.5
Tchamba;ZAG;70;1
Matheus Felipe;ZAG;63;0.65
Léo Andrade;ZAG;64;0.35
Marllon;ZAG;72;0.35
Cristian Tassano;ZAG;62;0.35
Mayk;LE;66;0.4
Marlon;LE;67;0.3
Edson Kauã;LE;52;
João Lucas;LD;67;1
Matheus Alexandre;LD;67;0.7
Marcelinho;LD;69;0.6
Leonel Picco;VOL;73;2.5
Zé Welison;VOL;70;1
David Braga;VOL;62;0.65
Zé Ricardo;VOL;68;0.5
Edson Fernando;VOL;62;0.4
Patrick;VOL;73;0.4
Franco Catarozzi;VOL;59;0.35
Vitor Bueno;MEI;72;1
Jajá;PE;73;1.5
Jáderson;PE;65;0.6
Antonio Galeano;PD;69;3
Yago Pikachu;PD;73;0.5
Tico;PD;50;
Gabriel Taliari;ATA;70;1.5
Gabriel Poveda;ATA;65;0.4
Eduardo Melo;ATA;58;0.08` },
];

/* Nome usado na camisa / no card (quando diferente do nome cadastrado acima).
   Jogadores fora desta lista usam o próprio nome do elenco. */
const SHIRT_NAMES = {
  'Agustín Rossi': 'Rossi', 'Guillermo Varela': 'Varela', 'Erick Pulgar': 'Pulgar', 'Saúl Ñíguez': 'Saúl',
  'Giorgian de Arrascaeta': 'Arrascaeta', 'Lucas Paquetá': 'Paquetá', 'Nicolás de la Cruz': 'De la Cruz',
  'Jorge Carrascal': 'Carrascal', 'Gonzalo Plata': 'Plata', 'Anthony Valencia': 'Valencia', 'Joaquín Freitas': 'J. Freitas',
  'Agustín Giay': 'Giay', 'Joaquín Piquerez': 'Piquerez', 'Gustavo Gómez': 'Gustavo Gómez', 'Alexander Barboza': 'Barboza',
  'Emiliano Martínez': 'Emi Martínez', 'Lucas Evangelista': 'Evangelista', 'Andreas Pereira': 'Andreas',
  'Jhon Arias': 'Arias', 'José Manuel López': 'Flaco López', 'Ramón Sosa': 'Sosa',
  'Nahuel Ferraresi': 'Ferraresi', 'Cristian Medina': 'Medina', 'Álvaro Montoro': 'Montoro', 'Jordan Barrera': 'Barrera',
  'Hakim Ziyech': 'Ziyech', 'Tiquinho Soares': 'Tiquinho', 'Kadir Barría': 'Barría', 'Lucas Monzón': 'Monzón',
  'Juan Pablo Freytes': 'Freytes', 'Matheus Martinelli': 'Martinelli', 'Jefferson Savarino': 'Savarino',
  'Agustín Canobbio': 'Canobbio', 'Yeferson Soteldo': 'Soteldo', 'Germán Cano': 'Cano', 'Kevin Serna': 'Serna',
  'Rodrigo Castillo': 'Castillo', 'Guilherme Arana': 'Arana', 'Marcelo Pitaluga': 'Pitaluga',
  'Carlos Coronel': 'Coronel', 'Cédric Soares': 'Cédric', 'Robert Arboleda': 'Arboleda', 'Rafael Tolói': 'Tolói',
  'Damián Bobadilla': 'Bobadilla', 'Jonathan Calleri': 'Calleri', 'Iago Borduchi': 'Borduchi',
  'Fabrizio Angileri': 'Angileri', 'Rodrigo Garro': 'Garro', 'Jesse Lingard': 'Lingard', 'André Carrillo': 'Carrillo',
  'Zakaria Labyad': 'Labyad', 'Memphis Depay': 'Memphis', 'Pedro Milans': 'Milans',
  'Renan Lodi': 'Lodi', 'Ángelo Preciado': 'Preciado', 'Kevin Castaño': 'Castaño', 'Tomás Pérez': 'Tomás Pérez',
  'Gustavo Scarpa': 'Scarpa', 'Mateo Cassierra': 'Cassierra', 'Tomás Cuello': 'Cuello', 'Alan Minda': 'Minda', 'Thiago Borbas': 'Borbas',
  'Matías Viña': 'Viña', 'Lucas Villalba': 'Villalba', 'Luis Sinisterra': 'Sinisterra', 'Keny Arroyo': 'Arroyo',
  'Luciano Rodríguez': 'Lucho Rodríguez', 'Néiser Villarreal': 'Villarreal', 'Gabriel Pec': 'Pec',
  'Sergio Rochet': 'Rochet', 'Alexandro Bernabei': 'Bernabei', 'Braian Aguirre': 'Aguirre', 'Guillermo Maripán': 'Maripán',
  'Gabriel Mercado': 'Mercado', 'Rodrigo Villagra': 'Villagra', 'Johan Carbonero': 'Carbonero', 'Niclas Eliasson': 'Eliasson',
  'Fabián Balbuena': 'Balbuena', 'Walter Kannemann': 'Kannemann', 'Mathías Villasanti': 'Villasanti', 'Juan Nardoni': 'Nardoni',
  'Erick Noriega': 'Noriega', 'Filip Krovinović': 'Krovinović', 'Cristian Pavon': 'Pavón', 'Martin Braithwaite': 'Braithwaite',
  'Francis Amuzu': 'Amuzu', 'José Enamorado': 'Enamorado', 'Jovane Cabral': 'Jovane',
  'Guido Herrera': 'G. Herrera', 'Luciano Juba': 'Juba', 'Román Gómez': 'Román Gómez', 'Nicolás Acevedo': 'Acevedo',
  'Rodrigo Nestor': 'Nestor', 'Lautaro López': 'L. López', 'Alejo Véliz': 'Véliz', 'Mateo Sanabria': 'Sanabria', 'Kike Olivera': 'Kike Olivera',
  'Carlos Cuesta': 'Cuesta', 'Alan Saldivia': 'Saldivia', 'Santiago Sosa': 'Santi Sosa', 'Johan Rojas': 'Rojas',
  'Alan Lescano': 'Lescano', 'Facundo Colidio': 'Colidio', 'Marino Hinestroza': 'Hinestroza', 'Claudio Spinelli': 'Spinelli',
  'Gabriel Brazão': 'Brazão', 'Gonzalo Escobar': 'Escobar', 'Lucas Veríssimo': 'Veríssimo', 'Christian Oliva': 'Oliva',
  'Philippe Coutinho': 'Coutinho', 'Benjamín Rollheiser': 'Rollheiser', 'Miguel Terceros': 'Terceros',
  'Everton Cebolinha': 'Cebolinha', 'Gabriel Barbosa': 'Gabigol', 'Álvaro Barreal': 'Barreal', 'Gustavo Caballero': 'Caballero',
  'Andrés Hurtado': 'Hurtado', "Agustín Sant'Anna": "Sant'Anna", 'Guzmán Rodríguez': 'Guzmán', 'Nacho Sosa': 'Nacho Sosa',
  'Eduardo Sasha': 'Sasha', 'Isidro Pitta': 'Pitta', 'Henry Mosquera': 'Mosquera', 'José María Herrera': 'J. M. Herrera',
  'Gustavo Cazonatti': 'Cazonatti',
  'Emanuel Brítez': 'Brítez', 'Emmanuel Martínez': 'E. Martínez', 'Rúben Ismael': 'Rúben Ismael', 'Tomás Pochettino': 'Pochettino',
  'Ignacio Laquintana': 'Laquintana', 'Diego Tarzia': 'Tarzia', 'Gabriel Baralhas': 'Baralhas',
  'Carlos Terán': 'Terán', 'Gastón Benavídez': 'Benavídez', 'Juan Felipe Aguirre': 'J. F. Aguirre', 'Juan Portilla': 'Portilla',
  'Bruno Zapelli': 'Zapelli', 'Alejandro García': 'García', 'Kevin Viveros': 'Viveros', 'Kerwin Vargas': 'Kerwin Vargas',
  'Stiven Mendoza': 'Mendoza', 'Lucas Esquivel': 'Esquivel', 'Gilberto Moraes': 'Gilberto', 'Gilberto dos Santos': 'Gilberto Santos',
  'Dylan Borrero': 'Borrero', 'Kevin Ramírez': 'K. Ramírez', 'Maurício Garcez': 'Garcez', 'Vinicius Balieiro': 'Balieiro',
  'Fabricio Bustos': 'Bustos', 'Nicolás Fonseca': 'Fonseca', 'Sebastián Gómez': 'Seba Gómez', 'Josué Pesqueira': 'Josué',
  'Alejandro Ararat': 'Ararat', 'Joaquín Lavega': 'Lavega', 'Brian Ocampo': 'Ocampo',
  'Leonel Picco': 'Picco', 'Duplexe Tchamba': 'Tchamba', 'Gabriel Poveda': 'Poveda', 'Gabriel Taliari': 'Taliari',
  'Antonio Galeano': 'Galeano', 'Yago Pikachu': 'Pikachu',
};

/* =========================================================================
   MOTOR DO JOGO — dados, formações, força dos times e simulação
   ========================================================================= */

const BENCH_MAX = 5; // máximo de reservas por elenco (11 titulares + 5 reservas), vale no individual e no online
const DRAFT_BENCH = 3; // reservas escolhidas no draft online (3 rodadas extras, qualquer posição)
const POS_LIST = ['GOL', 'LD', 'ZAG', 'LE', 'VOL', 'MEI', 'PD', 'ATA', 'PE'];
const POS_NAME = { GOL: 'Goleiro', LD: 'Lateral-direito', LE: 'Lateral-esquerdo', ZAG: 'Zagueiro', VOL: 'Volante', MEI: 'Meia', PD: 'Ponta-direita', PE: 'Ponta-esquerda', ATA: 'Centroavante' };

const CLUBS = {};
const PLAYERS = {};
const CLUB_LIST = [];

function slug(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const FOREIGN_LIST = []; // clubes sul-americanos: só jogam as copas (não entram no draft nem no online)

(function buildDatabase() {
  const foreign = [...(typeof SULA_DATA !== 'undefined' ? SULA_DATA : []), ...(typeof MUNDIAL_DATA !== 'undefined' ? MUNDIAL_DATA : [])];
  if (typeof PLAYER_PHOTOS !== 'undefined') {
    if (typeof SULA_PHOTOS !== 'undefined') Object.assign(PLAYER_PHOTOS, SULA_PHOTOS);
    if (typeof MUNDIAL_PHOTOS !== 'undefined') Object.assign(PLAYER_PHOTOS, MUNDIAL_PHOTOS);
  }
  for (const c of [...CLUBS_DATA, ...foreign]) {
    const isForeign = foreign.includes(c);
    const club = { id: c.id, name: c.name, c1: c.c1, c2: c.c2, crest: c.crest || '', players: [] };
    if (isForeign) Object.assign(club, { foreign: true, country: c.country, style: c.style });
    for (const line of c.elenco.split('\n')) {
      const t = line.trim();
      if (!t || t.startsWith('#')) continue;
      const [name, pos, ovr, mv] = t.split(';').map(s => s.trim());
      if (!POS_NAME[pos]) { console.warn('Posição inválida:', c.id, t); continue; }
      let id = c.id + ':' + slug(name);
      while (PLAYERS[id]) id += '_';
      const o = Math.max(1, Math.min(100, +ovr || 50));
      const photo = (typeof PLAYER_PHOTOS !== 'undefined' && PLAYER_PHOTOS[id]) || '';
      // mv = valor de mercado real (Transfermarkt, só informativo)
      // value = preço no jogo: depende SOMENTE do overall (maior overall = sempre mais caro)
      const realMv = +mv > 0 ? +mv : 0;
      PLAYERS[id] = { id, name, shirt: (SHIRT_NAMES && SHIRT_NAMES[name]) || name, pos, ovr: o, club: c.id, photo, value: gamePrice(o), mv: realMv };
      if (isForeign) PLAYERS[id].foreign = true;
      club.players.push(id);
    }
    CLUBS[c.id] = club;
    (isForeign ? FOREIGN_LIST : CLUB_LIST).push(club);
  }
})();

/* ---------- Formações (x/y em % do campo, ataque para cima) ---------- */
const F = (role, label, x, y) => ({ role, label, x, y });
const GK = F('GOL', 'GOL', 50, 90);
const BACK4 = [F('LE', 'LE', 13, 70), F('ZAG', 'ZAG', 37, 76), F('ZAG', 'ZAG', 63, 76), F('LD', 'LD', 87, 70)];
const BACK3 = [F('ZAG', 'ZAG', 24, 75), F('ZAG', 'ZAG', 50, 78), F('ZAG', 'ZAG', 76, 75)];

const FORMATIONS = {
  '4-3-3': [GK, ...BACK4, F('VOL', 'VOL', 50, 57), F('MEI', 'MEI', 27, 44), F('MEI', 'MEI', 73, 44), F('PE', 'PE', 16, 22), F('ATA', 'CA', 50, 14), F('PD', 'PD', 84, 22)],
  '4-4-2': [GK, ...BACK4, F('MEI', 'ME', 12, 42), F('VOL', 'VOL', 37, 53), F('VOL', 'VOL', 63, 53), F('MEI', 'MD', 88, 42), F('ATA', 'ATA', 36, 17), F('ATA', 'ATA', 64, 17)],
  '4-2-3-1': [GK, ...BACK4, F('VOL', 'VOL', 36, 57), F('VOL', 'VOL', 64, 57), F('PE', 'PE', 15, 35), F('MEI', 'MEI', 50, 38), F('PD', 'PD', 85, 35), F('ATA', 'CA', 50, 14)],
  '4-1-2-1-2': [GK, ...BACK4, F('VOL', 'VOL', 50, 59), F('MEI', 'MEI', 26, 46), F('MEI', 'MEI', 74, 46), F('MEI', 'MEI', 50, 33), F('ATA', 'ATA', 35, 15), F('ATA', 'ATA', 65, 15)],
  '3-5-2': [GK, ...BACK3, F('LE', 'ALE', 10, 48), F('VOL', 'VOL', 36, 57), F('VOL', 'VOL', 64, 57), F('LD', 'ALD', 90, 48), F('MEI', 'MEI', 50, 37), F('ATA', 'ATA', 35, 16), F('ATA', 'ATA', 65, 16)],
  '3-4-3': [GK, ...BACK3, F('LE', 'ALE', 11, 50), F('VOL', 'VOL', 36, 54), F('VOL', 'VOL', 64, 54), F('LD', 'ALD', 89, 50), F('PE', 'PE', 16, 22), F('ATA', 'CA', 50, 14), F('PD', 'PD', 84, 22)],
  '5-3-2': [GK, F('LE', 'ALE', 9, 62), F('ZAG', 'ZAG', 29, 76), F('ZAG', 'ZAG', 50, 79), F('ZAG', 'ZAG', 71, 76), F('LD', 'ALD', 91, 62), F('VOL', 'VOL', 50, 56), F('MEI', 'MEI', 27, 43), F('MEI', 'MEI', 73, 43), F('ATA', 'ATA', 35, 16), F('ATA', 'ATA', 65, 16)],
};
/* Ordem das posições no draft online por turnos, para qualquer formação:
   goleiro, zagueiros, laterais, volantes, meias, pontas e atacantes (11 rodadas). */
const DRAFT_ROLE_ORDER = ["GOL", "ZAG", "LD", "LE", "VOL", "MEI", "PD", "PE", "ATA"];
function draftSeq(formation) {
  const f = FORMATIONS[formation] || FORMATIONS["4-3-3"];
  return f.map((s, i) => i).sort((a, b) => DRAFT_ROLE_ORDER.indexOf(f[a].role) - DRAFT_ROLE_ORDER.indexOf(f[b].role) || a - b);
}

/* ---------- Adaptação de posição ----------
   Base por grupo (lateral, ponta...) e um ajuste de lado: lateral do lado trocado
   rende um pouco menos; ponta invertido (destro na esquerda) quase não perde. */
const POS_GROUP = { GOL: 'GOL', LD: 'LAT', LE: 'LAT', ZAG: 'ZAG', VOL: 'VOL', MEI: 'MEI', PD: 'PON', PE: 'PON', ATA: 'ATA' };
const POS_SIDE = { LD: 'D', PD: 'D', LE: 'E', PE: 'E' };
/* Quanto da qualidade do jogador "vai junto" para a outra posição (0 a 1).
   Fora de posição o overall vira: 50 + (overall − 50) × aproveitamento.
   Assim, posições parecidas (meia na ponta, volante na zaga) perdem pouco e
   posições sem relação perdem muito — e o craque NÃO leva o talento dele junto:
   um atacante 88 na zaga rende ~63, quase o mesmo que um atacante 75 (~59).
   Goleiro na linha (ou jogador de linha no gol) continua inviável. */
const POS_BASE = 50;
const GROUP_TRANSFER = {
  LAT: { LAT: 1, ZAG: .82, VOL: .75, MEI: .65, PON: .78, ATA: .45 },
  ZAG: { LAT: .75, ZAG: 1, VOL: .8, MEI: .5, PON: .35, ATA: .4 },
  VOL: { LAT: .72, ZAG: .8, VOL: 1, MEI: .86, PON: .55, ATA: .5 },
  MEI: { LAT: .55, ZAG: .4, VOL: .8, MEI: 1, PON: .88, ATA: .8 },
  PON: { LAT: .68, ZAG: .3, VOL: .5, MEI: .85, PON: 1, ATA: .85 },
  ATA: { LAT: .4, ZAG: .35, VOL: .45, MEI: .75, PON: .85, ATA: 1 },
};
function posTransfer(pos, role) {
  const g = POS_GROUP[pos], r = POS_GROUP[role];
  if (g === 'GOL' || r === 'GOL') return g === r ? 1 : 0;
  let k = GROUP_TRANSFER[g][r];
  const a = POS_SIDE[pos], b = POS_SIDE[role];
  if (a && b && a !== b) k *= g === 'PON' && r === 'PON' ? 0.95 : 0.9; // lado trocado
  return k;
}
function effOvr(p, role) {
  if (!role || p.pos === role) return p.ovr;
  const k = posTransfer(p.pos, role);
  if (k === 0) return Math.round(p.ovr * 0.35);
  if (p.ovr <= POS_BASE) return p.ovr;
  return Math.round(POS_BASE + (p.ovr - POS_BASE) * k);
}

/* Preço no draft em € milhões INTEIROS: cresce com o overall (nunca diminui quando o overall
   sobe). Mínimo de €1 mi. Craques são bem mais caros e jogadores medianos completam o time.
   Ex.: até 71 → €1–2 mi · 75 → €5 mi · 80 → €14 mi · 85 → €37 mi · 87 → €54 mi */
function gamePrice(ovr) {
  return Math.max(1, Math.round(3 * Math.pow(2, (ovr - 72) / 3.6)));
}
/* Estimativa de valor de mercado pelo overall (usada só quando faltar o dado do Transfermarkt) */
function marketValue(ovr, pos) {
  const POS_VALUE = { GOL: .8, LD: .95, LE: .95, ZAG: .95, VOL: 1, MEI: 1.08, PD: 1.1, PE: 1.1, ATA: 1.12 };
  const v = 2 * Math.pow(2, (ovr - 72) / 3.6) * POS_VALUE[pos];
  return Math.max(0.1, Math.round(v * 10) / 10);
}
function playerCost(p) { return p.value; }

/* Contribuição de cada função para ataque/meio/defesa/goleiro */
const ROLE_W = {
  GOL: { gk: 1 },
  LD: { def: .8, att: .25, mid: .2 },
  LE: { def: .8, att: .25, mid: .2 },
  ZAG: { def: 1 },
  VOL: { mid: 1, def: .5 },
  MEI: { mid: 1, att: .6 },
  PD: { att: .9, mid: .35 },
  PE: { att: .9, mid: .35 },
  ATA: { att: 1, mid: .15 },
};

/* Força de um time: média de overall efetivo + química (força coletiva) */
function teamProfile(ids, formation, boost = 0) {
  const f = FORMATIONS[formation];
  const acc = { att: [0, 0], mid: [0, 0], def: [0, 0], gk: [0, 0] };
  let sum = 0;
  const clubCount = {};
  ids.forEach(id => { const p = PLAYERS[id]; if (p) clubCount[p.club] = (clubCount[p.club] || 0) + 1; });
  let links = 0;
  ids.forEach((id, i) => {
    const p = PLAYERS[id]; if (!p) return;
    const role = f[i].role;
    const e = effOvr(p, role);
    sum += e;
    for (const k in ROLE_W[role]) { acc[k][0] += e * ROLE_W[role][k]; acc[k][1] += ROLE_W[role][k]; }
    links += Math.min(3, clubCount[p.club] - 1);
  });
  const chem = Math.round(links / 33 * 100);
  const bonus = chem / 100 * 2 + boost;
  const g = k => (acc[k][1] ? acc[k][0] / acc[k][1] : 35) + bonus;
  return { base: sum / 11, ovr: sum / 11 + bonus, att: g('att'), mid: g('mid'), def: g('def'), gk: g('gk'), chem };
}

/* Distribui jogadores nas vagas: primeiro posições exatas, depois a melhor adaptação */
function assignLineup(pool, formation) {
  const f = FORMATIONS[formation];
  const res = new Array(f.length).fill(null);
  const used = new Set();
  const sorted = [...pool].filter(id => PLAYERS[id]).sort((a, b) => PLAYERS[b].ovr - PLAYERS[a].ovr);
  f.forEach((s, i) => {
    const id = sorted.find(id => !used.has(id) && PLAYERS[id].pos === s.role);
    if (id) { res[i] = id; used.add(id); }
  });
  f.forEach((s, i) => {
    if (res[i]) return;
    let best = null, be = -1;
    for (const id of sorted) {
      if (used.has(id)) continue;
      const e = effOvr(PLAYERS[id], s.role);
      if (e > be) { be = e; best = id; }
    }
    if (best) { res[i] = best; used.add(best); }
  });
  return res;
}

/* Melhor escalação possível de um elenco (usado pela IA) */
/* Melhor formação para um grupo de jogadores. O resultado só depende de quem está no grupo
   e do bônus, então fica guardado (cache) e é devolvido como cópia: as telas e as rodadas da IA
   chamam isto muitas vezes com os mesmos elencos. */
const BEST_CACHE = new Map();
function bestLineup(pool, boost = 0) {
  const key = boost + '|' + pool.join(','); // mesma ordem = mesmo resultado (desempates idênticos aos de antes)
  let best = BEST_CACHE.get(key);
  if (!best) {
    for (const fm of Object.keys(FORMATIONS)) {
      const lineup = assignLineup(pool, fm);
      const prof = teamProfile(lineup, fm, boost);
      if (!best || prof.ovr > best.profile.ovr) best = { formation: fm, lineup, profile: prof };
    }
    if (BEST_CACHE.size > 3000) BEST_CACHE.clear();
    BEST_CACHE.set(key, best);
  }
  return { formation: best.formation, lineup: [...best.lineup], profile: { ...best.profile } };
}

/* ---------- Aleatoriedade ---------- */
function rint(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function gauss() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function poisson(l) { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
function weightedPick(items, wfn) {
  const ws = items.map(wfn); const tot = ws.reduce((a, b) => a + b, 0);
  if (tot <= 0) return items[Math.floor(Math.random() * items.length)];
  let r = Math.random() * tot;
  for (let i = 0; i < items.length; i++) { r -= ws[i]; if (r <= 0) return items[i]; }
  return items[items.length - 1];
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* =========================================================================
   TÁTICA
   Estilos em ciclo (cada um vence um, perde para um e empata com dois):
   Pressão alta > Posse de bola > Jogo direto > Contra-ataque > Pressão alta
   ========================================================================= */
const STYLES = {
  posse: { name: 'Posse de bola', icon: '🎯', sector: 'mid', poss: 9, desc: 'Troca passes, controla o ritmo e cansa o rival. Precisa de um meio-campo forte.' },
  pressao: { name: 'Pressão alta', icon: '🔥', sector: 'press', poss: 3, desc: 'Marca no campo de ataque e rouba a bola na saída. Exige meio e ataque intensos.' },
  contra: { name: 'Contra-ataque', icon: '⚡', sector: 'counter', poss: -9, desc: 'Defende em bloco e acelera nas costas do rival. Precisa de defesa sólida e ataque rápido.' },
  direto: { name: 'Jogo direto', icon: '🚀', sector: 'att', poss: -4, desc: 'Bolas longas e cruzamentos para os atacantes. Depende de um ataque forte.' },
};
const STYLE_BEATS = { pressao: 'posse', posse: 'direto', direto: 'contra', contra: 'pressao' };
const STYLE_WHY = {
  pressao: 'a pressão alta sufocou a saída de bola de quem gosta de trocar passes',
  posse: 'a posse de bola deixou o jogo direto do rival sem a bola',
  direto: 'as bolas longas e cruzamentos furaram o bloco baixo do contra-ataque',
  contra: 'o contra-ataque achou espaço nas costas da linha alta da pressão',
};
const MENTALITIES = {
  defensiva: { name: 'Defensiva', icon: '🛡️', own: 0.82, opp: 0.78, desc: 'Menos gols contra e menos chances criadas. Boa para segurar times mais fortes.' },
  equilibrada: { name: 'Equilibrada', icon: '⚖️', own: 1, opp: 1, desc: 'Sem riscos extras.' },
  ofensiva: { name: 'Ofensiva', icon: '⚔️', own: 1.18, opp: 1.14, desc: 'Mais chances para os dois lados. Boa contra times mais fracos.' },
};
function styleEdge(a, b) { return STYLE_BEATS[a] === b ? 1 : STYLE_BEATS[b] === a ? -1 : 0; }
/* Quanto o elenco combina com o estilo: compara o setor exigido com a média do time */
function styleFit(style, prof) {
  const s = { mid: prof.mid, att: prof.att, press: (prof.mid + prof.att) / 2, counter: (prof.att + prof.def) / 2 }[STYLES[style].sector];
  const base = (prof.att + prof.mid + prof.def) / 3;
  return clamp((s - base) / 2.5, -1, 1); // -1 (não combina) a +1 (combina muito)
}
/* Multiplicadores de gols esperados para A e B a partir das táticas */
function tacticMods(tA, tB, pa, pb) {
  if (!tA || !tB) return { a: 1, b: 1, edge: 0, fitA: 0, fitB: 0, poss: 0 };
  const edge = styleEdge(tA.style, tB.style);
  const fitA = styleFit(tA.style, pa), fitB = styleFit(tB.style, pb);
  const mA = MENTALITIES[tA.mentality], mB = MENTALITIES[tB.mentality];
  let a = mA.own * mB.opp, b = mB.own * mA.opp;
  a *= 1 + 0.16 * edge + 0.05 * fitA; b *= 1 - 0.14 * edge + 0.05 * fitB;
  return { a, b, edge, fitA, fitB, poss: (STYLES[tA.style].poss - STYLES[tB.style].poss) / 2 };
}
/* Tática da IA: estilo habitual do clube (com chance de surpreender) e mentalidade pela força relativa */
function aiTactic(baseStyle, ovrDiff, home, surprise = 0.3) {
  let style = baseStyle || 'posse';
  if (Math.random() < surprise) { const others = Object.keys(STYLES).filter(s => s !== style); style = others[Math.floor(Math.random() * others.length)]; }
  const d = ovrDiff + (home ? 1.5 : -1.5);
  const mentality = d > 3 ? 'ofensiva' : d < -3 ? 'defensiva' : 'equilibrada';
  return { style, mentality };
}

/* Gols esperados de P contra Q */
function expectedGoals(p, q, fp = 1, fq = 1) {
  const x = (p.att * fp - q.def * fq) * 0.052 + (p.mid * fp - q.mid * fq) * 0.024 - (q.gk * fq - 74) * 0.012;
  return clamp(1.3 * Math.exp(x), 0.12, 5);
}

function poissonPmf(l, k) { let r = Math.exp(-l); for (let i = 1; i <= k; i++) r *= l / i; return r; }
function winProbs(pa, pb, tA, tB) {
  const tm = tacticMods(tA, tB, pa, pb);
  const xa = expectedGoals(pa, pb) * tm.a, xb = expectedGoals(pb, pa) * tm.b;
  let w = 0, d = 0, l = 0;
  for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) {
    const pr = poissonPmf(xa, i) * poissonPmf(xb, j);
    if (i > j) w += pr; else if (i === j) d += pr; else l += pr;
  }
  const t = w + d + l;
  return { w: w / t, d: d / t, l: l / t, xa, xb };
}

const SCORE_W = { ATA: 5, PD: 3.6, PE: 3.6, MEI: 2.6, VOL: 1, LD: .7, LE: .7, ZAG: .6, GOL: 0 };
const ASSIST_W = { MEI: 4, PD: 3.2, PE: 3.2, ATA: 2.2, LD: 2, LE: 2, VOL: 1.5, ZAG: .5, GOL: .05 };
const FOUL_W = { ZAG: 3, VOL: 3.5, LD: 2.5, LE: 2.5, MEI: 1.5, PD: 1.2, PE: 1.2, ATA: 1.2, GOL: .3 };

/* Simulação completa de uma partida.
   side: {lineup, formation, boost}. Retorna placar, eventos e estatísticas. */
function simulateMatch(A, B) {
  const pa = teamProfile(A.lineup, A.formation, A.boost || 0);
  const pb = teamProfile(B.lineup, B.formation, B.boost || 0);
  const fa = 1 + gauss() * 0.025, fb = 1 + gauss() * 0.025; // fase do dia (imprevisibilidade)
  const tm = tacticMods(A.tactic, B.tactic, pa, pb);
  const xa = clamp(expectedGoals(pa, pb, fa, fb) * tm.a, 0.1, 5.5), xb = clamp(expectedGoals(pb, pa, fb, fa) * tm.b, 0.1, 5.5);
  const ga = poisson(xa), gb = poisson(xb);
  const added = rint(2, 6);
  const events = [];

  const roster = side => side.lineup.map((id, i) => ({ id, role: FORMATIONS[side.formation][i].role })).filter(x => PLAYERS[x.id]);
  const ra = roster(A), rb = roster(B);
  const randMin = () => Math.random() < 0.5 ? rint(1, 45) : rint(46, 90 + added);

  function goals(side, r, n) {
    for (let k = 0; k < n; k++) {
      const sc = weightedPick(r, x => SCORE_W[x.role] * Math.pow(effOvr(PLAYERS[x.id], x.role) / 70, 3));
      let as = null;
      if (Math.random() < 0.72) {
        const others = r.filter(x => x.id !== sc.id);
        as = weightedPick(others, x => ASSIST_W[x.role] * effOvr(PLAYERS[x.id], x.role) / 70).id;
      }
      events.push({ min: randMin(), type: 'goal', side, player: sc.id, assist: as });
    }
  }
  goals('A', ra, ga); goals('B', rb, gb);

  const shotsA = Math.max(ga + 1, Math.round(xa * 5.5 + 3 + Math.random() * 4));
  const shotsB = Math.max(gb + 1, Math.round(xb * 5.5 + 3 + Math.random() * 4));
  const onA = Math.min(shotsA, ga + Math.round((shotsA - ga) * (0.25 + Math.random() * 0.2)));
  const onB = Math.min(shotsB, gb + Math.round((shotsB - gb) * (0.25 + Math.random() * 0.2)));

  function chances(side, r, oppR, n) {
    for (let k = 0; k < n; k++) {
      const pl = weightedPick(r, x => SCORE_W[x.role] + 0.2);
      const gkOpp = oppR.find(x => x.role === 'GOL');
      const kind = weightedPick(['save', 'post', 'wide'], k2 => ({ save: 3, post: 1, wide: 2 })[k2]);
      events.push({ min: randMin(), type: 'chance', kind, side, player: pl.id, keeper: gkOpp ? gkOpp.id : null });
    }
  }
  chances('A', ra, rb, Math.min(4, Math.max(0, shotsA - ga - rint(2, 5))));
  chances('B', rb, ra, Math.min(4, Math.max(0, shotsB - gb - rint(2, 5))));

  const yA = poisson(1.8), yB = poisson(1.9);
  const cardsFor = (side, r, n) => {
    for (let k = 0; k < n; k++) events.push({ min: randMin(), type: 'yellow', side, player: weightedPick(r, x => FOUL_W[x.role]).id });
  };
  cardsFor('A', ra, yA); cardsFor('B', rb, yB);
  let rA = 0, rB = 0;
  if (Math.random() < 0.05) { rA = 1; events.push({ min: rint(30, 88), type: 'red', side: 'A', player: weightedPick(ra, x => x.role === 'GOL' ? .2 : 1).id }); }
  if (Math.random() < 0.06) { rB = 1; events.push({ min: rint(30, 88), type: 'red', side: 'B', player: weightedPick(rb, x => x.role === 'GOL' ? .2 : 1).id }); }

  // narração tática: como os estilos se encaixaram
  if (A.tactic && B.tactic) {
    const winner = tm.edge === 1 ? 'A' : tm.edge === -1 ? 'B' : null;
    if (winner) {
      const t = winner === 'A' ? A.tactic : B.tactic;
      events.push({ min: rint(14, 28), type: 'tactic', side: winner, style: t.style, good: true });
      events.push({ min: rint(55, 70), type: 'tactic', side: winner, style: t.style, good: true, late: true });
    } else {
      events.push({ min: rint(15, 30), type: 'tactic', side: 'N', styleA: A.tactic.style, styleB: B.tactic.style });
    }
  }
  events.sort((a, b) => a.min - b.min);

  const possA = Math.round(clamp(50 + (pa.mid - pb.mid) * 1.4 + tm.poss + gauss() * 3, 25, 75));
  const passA = Math.round(clamp(78 + (pa.mid - 70) * 0.4 + Math.random() * 5, 65, 93));
  const passB = Math.round(clamp(78 + (pb.mid - 70) * 0.4 + Math.random() * 5, 65, 93));
  const stats = {
    poss: [possA, 100 - possA],
    shots: [shotsA, shotsB],
    onTarget: [onA, onB],
    corners: [Math.round(shotsA * 0.35 + Math.random() * 3), Math.round(shotsB * 0.35 + Math.random() * 3)],
    fouls: [rint(8, 17) + (A.tactic && A.tactic.style === 'pressao' ? 4 : 0), rint(8, 17) + (B.tactic && B.tactic.style === 'pressao' ? 4 : 0)],
    yellows: [yA, yB],
    reds: [rA, rB],
    passAcc: [passA, passB],
    xg: [+xa.toFixed(2), +xb.toFixed(2)],
  };
  return { ga, gb, added, events, stats, profA: pa, profB: pb, tactic: { edge: tm.edge, fitA: tm.fitA, fitB: tm.fitB } };
}

export { SEASON, CLUBS, CLUB_LIST, PLAYERS, POS_LIST, POS_NAME, FORMATIONS, STYLES, MENTALITIES,
  teamProfile, assignLineup, bestLineup, simulateMatch, effOvr, gamePrice, BENCH_MAX, DRAFT_BENCH, draftSeq };
