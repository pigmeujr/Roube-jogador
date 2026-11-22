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
Agustín Rossi;GOL;81;10
Andrew;GOL;70;5
Dyogo Alves;GOL;60;0.4
Léo Ortiz;ZAG;80;12
Léo Pereira;ZAG;80;12
Vitão;ZAG;77;10
Danilo;ZAG;76;1.5
João Souza;ZAG;58;0.8
Ayrton Lucas;LE;75;4
Alex Sandro;LE;77;1
Emerson Royal;LD;76;5
Guillermo Varela;LD;76;1
Evertton Araújo;VOL;74;14
Erick Pulgar;VOL;78;4.5
Jorginho;VOL;81;3.5
Nicolás de la Cruz;VOL;79;7
Saúl Ñíguez;VOL;76;1
Lucas Paquetá;MEI;83;27
Jorge Carrascal;MEI;79;15
Giorgian de Arrascaeta;MEI;85;14
Samuel Lino;PE;81;20
Gonzalo Plata;PD;79;9
Luiz Araújo;PD;77;7
Anthony Valencia;PD;68;1.8
Pedro;ATA;84;22
Joaquín Freitas;ATA;65;2
Bruno Henrique;ATA;75;0.75` },

  { id: 'PAL', name: 'Palmeiras', c1: '#006437', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/1023.png', elenco: `
Carlos Miguel;GOL;79;9
Marcelo Lomba;GOL;66;0.08
Bruno Bertinato;GOL;59;
Murilo;ZAG;78;5
Alexander Barboza;ZAG;77;4.5
Bruno Fuchs;ZAG;76;4
Luis Benedetti;ZAG;67;4
Gustavo Gómez;ZAG;80;3.5
Joaquín Piquerez;LE;79;12
Jefté;LE;71;4
Arthur Gabriel;LE;70;4
Agustín Giay;LD;77;11
Khellven;LD;75;6
Marlon Freitas;VOL;79;6
Emiliano Martínez;VOL;77;5
Luis Pacheco;VOL;63;1.5
Andreas Pereira;VOL;80;14
Lucas Evangelista;VOL;75;4
Larson;VOL;63;1
Mauricio;MEI;79;18
Erick Belé;MEI;59;1
Ramón Sosa;PE;78;10
Felipe Anderson;PE;76;1
Jhon Arias;PD;81;15
Paulinho;ATA;78;7
Vitor Roque;ATA;81;38
José Manuel López;ATA;82;30` },

  { id: 'BOT', name: 'Botafogo', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/537.png', elenco: `
Gabriel Batista;GOL;73;4
Warleson;GOL;68;2
Cristhian Loor;GOL;54;0.35
Arthur Chaves;ZAG;73;5
Nahuel Ferraresi;ZAG;77;5
Kaio;ZAG;70;1.8
Lucas Monzón;ZAG;68;1.5
Gabriel Justino;ZAG;66;1.5
Anthony;ZAG;56;0.3
Kawan;ZAG;54;
Alex Telles;LE;78;2.8
Paulinho;LE;63;0.4
Marçal;LE;71;0.2
Jhoan Hernández;LE;50;0.15
Vitinho;LD;78;9
Mateo Ponte;LD;73;3
Kadu Santos;LD;56;0.35
Huguinho;VOL;70;3
Domingos Andrade;VOL;66;1.5
Allan;VOL;74;1
Wallace Davi;VOL;60;1
Danilo;VOL;80;32
Cristian Medina;VOL;77;8
Edenilson;VOL;72;0.25
Jordan Barrera;MEI;68;2.5
Álvaro Montoro;PE;76;14
Matheus Martins;PE;75;6
Júnior Santos;PD;74;3
Hakim Ziyech;PD;78;2.2
Lucas Villalba;PD;68;1.5
Kauan Toledo;PD;63;1
Arthur Cabral;ATA;77;9
Kadir Barría;ATA;66;2
Tiquinho Soares;ATA;72;0.8` },

  { id: 'FLU', name: 'Fluminense', c1: '#7a0026', c2: '#00613c', crest: 'https://tmssl.akamaized.net/images/wappen/head/2462.png', elenco: `
Vitor Eudes;GOL;63;0.4
Marcelo Pitaluga;GOL;59;0.2
Fábio;GOL;77;0.08
Juan Pablo Freytes;ZAG;77;5
Julián Millán;ZAG;72;4
Ignácio;ZAG;74;3.5
Jemmes;ZAG;72;3
Igor Rabello;ZAG;71;1.4
Thiago Silva;ZAG;81;0.5
Guilherme Arana;LE;78;6
Renê;LE;72;0.4
Léo Jance;LE;52;
Guga;LD;73;2
Julio Fidelis;LD;56;0.5
Jhonny;LD;58;0.35
Samuel Xavier;LD;71;0.2
Martinelli;VOL;79;18
Otávio;VOL;71;1
Luis Fernando;VOL;52;
Hércules;VOL;78;15
Nonato;VOL;73;2
Alisson;VOL;70;0.8
Luciano Acosta;MEI;80;5
Ganso;MEI;75;0.3
Yago Ferreira;MEI;55;
Jefferson Savarino;PE;79;8
Yeferson Soteldo;PE;76;3
Wesley Natã;PE;60;1
Matheus Reis;PE;50;
Agustín Canobbio;PD;78;9
Riquelme;PD;69;6
Kevin Serna;PD;77;5
John Kennedy;ATA;76;12
Rodrigo Castillo;ATA;75;6
Hulk;ATA;80;1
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
Luis Osorio;ZAG;63;0.5
Robert Arboleda;ZAG;76;0.3
Isac;ZAG;50;
Iago;LE;72;3
Enzo Díaz;LE;74;3
Wendell;LE;74;1.2
Nicolas;LE;50;
Pedro Lima;LD;70;4
Aurélio Buta;LD;69;1.5
Lucas Ramon;LD;73;0.7
Cédric Soares;LD;70;0.5
Igor Felisberto;LD;50;
Pablo Maia;VOL;76;4
Newton;VOL;71;3
Marcos Antônio;VOL;78;14
Damián Bobadilla;VOL;77;8
Djhordney;VOL;64;2
Danielzinho;VOL;73;1
Cauly;MEI;74;2
Pedro Ferreira;MEI;51;
Ferreirinha;PE;73;3
Lucca;PE;66;3
Victor Sá;PE;73;2
Tetê;PE;60;1
Artur;PD;76;8
Lucas Moura;PD;79;2
Ryan Francisco;ATA;67;4
André Silva;ATA;72;2.5
Jonathan Calleri;ATA;78;1.5
Luciano;ATA;76;1
Gustavo Santana;ATA;62;1` },

  { id: 'COR', name: 'Corinthians', c1: '#111111', c2: '#f2f2f2', crest: 'https://tmssl.akamaized.net/images/wappen/head/199.png', elenco: `
Hugo Souza;GOL;80;12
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
Matheuzinho;LD;78;10
Pedro Milans;LD;70;1.5
Léo Mana;LD;58;0.5
Raniele;VOL;75;4
Allan;VOL;74;2
Charles;VOL;69;0.75
Breno Bidon;VOL;78;25
André;VOL;75;16
Matheus Pereira;VOL;71;1.5
Alex Santana;VOL;69;1
André Carrillo;VOL;75;0.8
Bahia;VOL;50;
Rodrigo Garro;MEI;80;12
Jesse Lingard;MEI;78;1.5
Zakaria Labyad;MEI;68;0.4
Kayke;PE;66;1.5
Vitinho;PE;73;0.7
Kaio César;PD;73;5
Dieguinho;PD;68;5
Yuri Alberto;ATA;81;23
Memphis Depay;ATA;81;6
Gui Negão;ATA;70;6
Pedro Raul;ATA;73;1.5` },

  { id: 'CAM', name: 'Atlético-MG', c1: '#1a1a1a', c2: '#d9d9d9', crest: 'https://tmssl.akamaized.net/images/wappen/head/330.png', elenco: `
Gabriel Delfim;GOL;70;3
Everson;GOL;78;0.9
Pedro Cobra;GOL;57;0.6
Robert;GOL;52;
Lyanco;ZAG;76;4.5
Ruan;ZAG;76;4
Léo Duarte;ZAG;73;2
Vitão;ZAG;63;1.5
Vitor Hugo;ZAG;73;0.5
Renan Lodi;LE;79;11
Kauã Pascini;LE;66;2.5
Natanael;LD;75;4.5
Angelo Preciado;LD;74;3.5
Alexsander;VOL;74;5
Kevin Castaño;VOL;75;5
Tomás Pérez;VOL;72;3
Victor Hugo;VOL;75;8
Fred;VOL;77;4.5
Alan Franco;VOL;76;4.5
Mamady Cissé;VOL;66;2.5
Maycon;VOL;75;2
Índio;VOL;50;
Gustavo Scarpa;MEI;79;4.5
Reinier;MEI;74;4
Igor Gomes;MEI;73;2.5
Tomás Cuello;PE;78;8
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
Fabrício Bruno;ZAG;79;10
João Marcelo;ZAG;72;3
Gabriel Rojas;LE;73;4
Matías Viña;LE;73;2.5
Lucas Villalba;LE;76;1.7
Kauã Moraes;LD;66;3
William;LD;75;2.5
Fagner;LD;74;0.2
Zé Lucas;VOL;72;8
Lucas Romero;VOL;78;2.5
Lucas Silva;VOL;70;0.45
Gerson;VOL;82;18
Matheus Henrique;VOL;77;6
Fabrizio Peralta;VOL;62;0.8
Matheus Pereira;MEI;84;14
Felipe Morais;MEI;64;2
Luis Sinisterra;PE;78;11
Wesley;PE;73;4
Kaique Kenji;PE;66;3
Wanderson;PE;74;3
Bruno Rodrigues;PE;73;1.2
Keny Arroyo;PD;76;12
Gabriel Pec;PD;74;7
Marquinhos;PD;69;2.5
João Costa;PD;67;2.5
Kaio Jorge;ATA;83;25
Luciano Rodríguez;ATA;75;9
Néiser Villarreal;ATA;71;4` },

  { id: 'INT', name: 'Internacional', c1: '#e30613', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/6600.png', elenco: `
Anthoni;GOL;70;3
Matheus Cunha;GOL;69;2.5
Sergio Rochet;GOL;78;1.8
Kauan;GOL;62;
Diego Esser;GOL;52;
Victor Gabriel;ZAG;72;4
Guillermo Maripán;ZAG;75;2
Félix Torres;ZAG;72;0.8
Juninho;ZAG;71;0.7
Gabriel Mercado;ZAG;74;0.1
Alexandro Bernabei;LE;78;8
Matheus Bahia;LE;73;2.5
Bruno Gomes;LD;74;7
Braian Aguirre;LD;72;2.5
Rodrigo Villagra;VOL;76;3.5
Ronaldo;VOL;72;2
Thiago Maia;VOL;74;2
Benjamin;VOL;50;
Paulinho Paula;VOL;68;1
Bruno Henrique;VOL;74;0.3
Niclas Eliasson;MEI;73;3
Alan Patrick;MEI;80;2
Calebe;MEI;69;1.5
Allex;MEI;60;1
Yago Noal;MEI;56;0.5
Johan Carbonero;PE;77;7
Vitinho;PE;76;4
Kayky;PD;71;4
Alerrandro;ATA;76;2.5
Antonio Sanabria;ATA;71;1.8
Raykkonen;ATA;59;1` },

  { id: 'GRE', name: 'Grêmio', c1: '#0d80bf', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/210.png', elenco: `
Gabriel Grando;GOL;67;1.5
Weverton;GOL;79;0.7
Thiago Beltrame;GOL;53;
Gabriel Menegon;GOL;50;
Gustavo Martins;ZAG;74;5
Wallace;ZAG;69;3
Wagner Leonardo;ZAG;73;2
Fabián Balbuena;ZAG;75;0.7
Luis Eduardo;ZAG;56;0.5
Walter Kannemann;ZAG;76;0.35
Athos Thawan;ZAG;52;
Marlon;LE;73;3.5
Pedro Gabriel;LE;66;2
Caio Paulista;LE;71;1.5
Diego Caito;LD;66;1.5
João Pedro;LD;71;1
Marcos Rocha;LD;68;0.15
Erick Noriega;VOL;76;6
Mathías Villasanti;VOL;76;4
Danilo Barbosa;VOL;72;2
Filip Krovinovic;VOL;72;1.5
Dodi;VOL;71;0.5
Juan Nardoni;VOL;75;7
Tiago Augusto;VOL;56;0.5
Riquelme;MEI;63;2
Francis Amuzu;PE;77;8
Jovane Cabral;PE;69;1.5
Tetê;PD;74;7
Cristian Pavón;PD;76;2.5
José Enamorado;PD;72;2.5
Roger;PD;55;0.4
Carlos Vinícius;ATA;77;6
Matheus Nascimento;ATA;65;2
Martin Braithwaite;ATA;74;0.75` },

  { id: 'BAH', name: 'Bahia', c1: '#0055a4', c2: '#e30613', crest: 'https://tmssl.akamaized.net/images/wappen/head/10010.png', elenco: `
Ronaldo;GOL;74;2
Guido Herrera;GOL;73;1.5
Léo Vieira;GOL;68;0.2
Victor;GOL;50;
Kanu;ZAG;73;2.5
David Duarte;ZAG;75;1.5
Marco Moreno;ZAG;66;0.9
Luiz Gustavo;ZAG;62;0.6
Marcos Victor;ZAG;66;0.45
Fredi Gomes;ZAG;50;
Luciano Juba;LE;80;16
Zé Guilherme;LE;61;0.4
Román Gómez;LD;70;1.5
Nicolás Acevedo;VOL;78;10
Caio Alexandre;VOL;77;7
Erick;VOL;75;5
Lautaro López;VOL;61;0.4
Jean Lucas;VOL;79;15
Rodrigo Nestor;VOL;77;9
Everton Ribeiro;MEI;78;1
David Martins;MEI;59;1
Roger Gabriel;MEI;50;
Erick Pulga;PE;78;13
Ruan Pablo;PE;70;8
Mateo Sanabria;PE;68;2
Cristian Olivera;PD;76;5
Michel Araújo;PD;73;2.5
Ademir;PD;72;1.2
Alejo Veliz;ATA;75;7
Dell;ATA;67;4
Willian José;ATA;74;1.2
Everaldo;ATA;71;0.35` },

  { id: 'VAS', name: 'Vasco da Gama', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/978.png', elenco: `
Léo Jardim;GOL;80;7
Daniel Fuzato;GOL;66;0.9
Pablo;GOL;50;0.05
Robert Renan;ZAG;77;12
Carlos Cuesta;ZAG;76;8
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
Santiago Sosa;VOL;76;8
Cauan Barros;VOL;71;7
Mateus Carvalho;VOL;64;1.2
Thiago Mendes;VOL;75;1
Jair;VOL;71;0.6
Euder;VOL;52;
Ramon Rique;VOL;69;5
Tchê Tchê;VOL;73;0.8
Alan Lescano;MEI;74;7.5
Johan Rojas;MEI;72;3.8
Guilherme Estrella;MEI;62;1
Andrés Gómez;PE;77;15
David;PE;73;1.5
Nuno Moreira;PD;75;7
Marino Hinestroza;PD;72;4
Adson;PD;72;2.5
Loide Augusto;PD;65;1.2
Facundo Colidio;ATA;76;6
Bruno Duarte;ATA;75;4
Brenner;ATA;72;4
Claudio Spinelli;ATA;72;3` },

  { id: 'SAN', name: 'Santos', c1: '#f5f5f5', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/221.png', elenco: `
Gabriel Brazão;GOL;78;12
João Paulo;GOL;71;2
Diógenes;GOL;65;0.2
João Fernandes;GOL;52;
Rodrigo Falcão;GOL;52;
João Ananias;ZAG;68;5
Lucas Veríssimo;ZAG;77;4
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
Gustavinho;VOL;71;2
Christian Oliva;VOL;74;1.4
João Schmidt;VOL;72;0.7
Gabriel Bontempo;VOL;75;12
Neymar;MEI;84;8
Miguelito;MEI;72;5
Philippe Coutinho;MEI;79;2.5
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
Gabriel Barbosa;ATA;80;4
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
Juninho Capixaba;LE;77;8
Vanderlan;LE;70;3
Cauê Nascimento;LE;56;0.5
Agustín Sant'Anna;LD;73;3.5
José Andrés Hurtado;LD;71;3
Ryan Augusto;LD;64;1
Fabinho;VOL;72;5
Patrick;VOL;67;1.5
Matheus Fernandes;VOL;71;1
Gabriel;VOL;73;0.9
Ignacio Sosa;VOL;71;5
Eric Ramires;VOL;74;3.5
Gustavo Neves;VOL;69;3.5
Rodriguinho;MEI;72;7
Bruninho;MEI;63;1
Marcelinho Braz;MEI;58;0.4
Henry Mosquera;PE;75;5
Vinicinho;PE;68;3.5
Davi Gomes;PE;57;0.4
Lucas Barbosa;PD;76;8
José Herrera;PD;71;2.5
Isidro Pitta;ATA;76;7.5
Wallace Yan;ATA;71;4
Fernando;ATA;70;1.5
Eduardo Sasha;ATA;74;0.5` },

  { id: 'MIR', name: 'Mirassol', c1: '#ffd200', c2: '#00873e', crest: 'https://tmssl.akamaized.net/images/wappen/head/3876.png', elenco: `
Walter;GOL;73;0.15
Alex Muralha;GOL;63;0.08
Georgemy;GOL;52;0.05
Thomazella;GOL;64;
Willian Machado;ZAG;73;2
João Victor;ZAG;73;1.5
Lucas Oliveira;ZAG;71;1
Gabriel;ZAG;66;0.7
Reinaldo;LE;75;0.35
Victor Luís;LE;66;0.3
Igor Formiga;LD;74;4
Elias;LD;65;0.55
Daniel Borges;LD;66;0.3
Neto Moura;VOL;74;1.8
Wallisson;VOL;68;0.9
Gustavo Cazonatti;VOL;65;0.45
Denilson;VOL;73;2
Aldo Filho;VOL;70;1.5
Japa;VOL;66;1
Shaylon;MEI;72;1
Eduardo;MEI;76;0.6
Chico Kim;MEI;69;0.15
Alesson;PE;74;2.5
Fernandinho;PE;69;0.6
Negueba;PD;72;2.5
Gustavo Silva;PD;68;1
Carlos Eduardo;PD;69;0.5
Luiz Filipe;PD;53;0.1
Edson Carioca;ATA;70;1.5
André Luis;ATA;70;1
Zé Roberto;ATA;66;0.3
Bruno Santos;ATA;67;0.2` },

  { id: 'VIT', name: 'Vitória', c1: '#e30613', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/2125.png', elenco: `
Lucas Arcanjo;GOL;76;4
Fintelman;GOL;53;0.1
Yuri Sena;GOL;59;
Riccieli;ZAG;68;1.8
Cacá;ZAG;73;1.5
Zé Marcos;ZAG;65;1
Edu Ribeiro;ZAG;63;0.8
Emanuel Brítez;ZAG;73;0.5
Edenilson;ZAG;64;0.5
Camutanga;ZAG;68;0.25
Darlan;ZAG;59;
Luan Cândido;LE;73;3
Ramon;LE;72;2
Jamerson;LE;70;0.8
Nathan Mendes;LD;68;1.5
Fabiano;LD;67;1.5
Mateus Silva;LD;67;0.8
Baralhas;VOL;74;2.5
Walace;VOL;72;2
Rúben Ismael;VOL;68;1.2
Dudu;VOL;66;0.6
Caíque Gonçalves;VOL;71;0.5
Zé Vitor;VOL;69;0.75
Matheuzinho;MEI;75;3
Tomás Pochettino;MEI;73;2.5
Emmanuel Martínez;MEI;73;1.2
Renê;PE;74;5
Diego Tarzia;PE;70;2.5
Anderson Pato;PE;57;0.25
Erick;PD;75;4
Ignacio Laquintana;PD;68;1
Lucas Silva;PD;65;0.7
Marinho;PD;71;0.2
Osvaldo;PD;66;0.08
Renato Kayzer;ATA;73;1
Fabri;ATA;66;0.9
Alex Bruno;ATA;60;0.3` },

  { id: 'CAP', name: 'Athletico-PR', c1: '#c8102e', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/679.png', elenco: `
Mycael;GOL;72;5
Santos;GOL;77;0.4
Matheus Soares;GOL;57;
Arthur Dias;ZAG;74;15
Carlos Terán;ZAG;74;4
Juan Felipe Aguirre;ZAG;74;2
Léo;ZAG;68;1.2
Dantas;ZAG;66;0.7
Lucas Esquivel;LE;76;8
Léo Derik;LE;70;3
Claudinho;LE;63;
Gastón Benavídez;LD;75;3.5
Gilberto Junior;LD;67;2.5
Gilberto;LD;74;2.2
Diogo Riquelme;VOL;62;1
Luiz Gustavo;VOL;74;0.2
João Cruz;VOL;72;8
Juan Portilla;VOL;73;5
Felipinho;VOL;68;1
Jádson;VOL;73;1
Alejandro García;VOL;67;0.7
Dudu;MEI;71;7
Bruno Zapelli;MEI;74;4.5
Chiqueti;MEI;68;3
Stiven Mendoza;PE;75;0.6
Kerwin Vargas;PD;74;3.5
Leozinho;PD;72;3
Kevin Viveros;ATA;80;20
Jorge Rivaldo;ATA;68;2
Renan Peixoto;ATA;68;1.5
Renan Viana;ATA;56;0.22` },

  { id: 'CHA', name: 'Chapecoense', c1: '#00843d', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/17776.png', elenco: `
Anderson;GOL;68;0.45
Matheus Aurélio;GOL;58;0.25
Rafael Santos;GOL;61;0.08
Gabriel Werner;GOL;59;
Doma;ZAG;70;1.2
João Paulo;ZAG;67;0.6
Victor Caetano;ZAG;67;0.6
Kauan Faria;ZAG;64;0.3
Rafael Thyere;ZAG;66;0.25
Vinicius Eduardo;ZAG;52;
Mancha;LE;64;0.5
Fernando;LE;66;0.4
Bruno Pacheco;LE;70;0.25
Da Silva;LE;56;
Dudu;LD;64;0.7
Heitor;LD;66;0.45
Everton;LD;68;0.3
Carvalheira;VOL;70;2.5
Camilo;VOL;71;2
Vinicius Balieiro;VOL;64;0.4
Rosivan;VOL;55;
Yago Felipe;VOL;70;1.2
Bruno Matias;VOL;67;0.5
David Antunes;VOL;62;0.2
Robert Santos;MEI;65;1
Max;MEI;63;0.6
Miguel Carvalho;MEI;57;0.32
Giovanni Augusto;MEI;72;0.15
Dylan Borrero;PE;66;1
Maurício Garcez;PE;68;0.8
Kevin Ramírez;PE;66;0.4
Marcinho;PD;71;0.65
Rubens;PD;60;0.5
Bruno Tubarão;PD;65;0.4
Tulio Eduardo;ATA;67;1.5
Franco Rossi;ATA;67;1.5
Yannick Bolasie;ATA;71;0.15` },

  { id: 'CFC', name: 'Coritiba', c1: '#00544e', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/776.png', elenco: `
Pedro Morisco;GOL;74;9
Pedro Rangel;GOL;70;1
Keiller;GOL;65;0.5
Benassi;GOL;50;0.05
Jacy;ZAG;74;3
Tiago Cóser;ZAG;72;1.5
Maicon;ZAG;71;0.1
Rodrigo Moledo;ZAG;69;0.1
Thiago Santos;ZAG;70;0.1
Felipe Jonatan;LE;70;2
Rodrigo Gelado;LE;57;0.3
Bruno Melo;LE;71;0.25
Fabricio Bustos;LD;72;1.8
Lucas Taverna;LD;56;0.5
Tinga;LD;72;0.45
Nicolás Fonseca;VOL;72;3
Tissi;VOL;58;0.6
Richard;VOL;66;0.5
Sebastián Gómez;VOL;74;1.8
Vini Paulista;VOL;67;0.4
Gustavo;MEI;59;0.5
Josué;MEI;75;0.35
Joaquín Lavega;PE;73;6
Breno Lopes;PE;74;3
Brian Ocampo;PE;69;1
Keno;PE;70;0.3
Lucas Ronier;PD;72;6
Fabinho;PD;67;1
Paulo Roberto;ATA;66;1.5
Pedro Rocha;ATA;74;1.5
Renato Marques;ATA;62;1
Rodrigo Rodrigues;ATA;65;0.5
Éberth;ATA;56;0.25` },

  { id: 'REM', name: 'Remo', c1: '#0b1f4b', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/10997.png', elenco: `
Ivan;GOL;64;0.7
Marcelo Rangel;GOL;72;0.05
Ygor Vinhas;GOL;59;0.05
Zé Ivaldo;ZAG;72;1.5
Tchamba;ZAG;71;1
Matheus Felipe;ZAG;63;0.65
Léo Andrade;ZAG;64;0.35
Marllon;ZAG;72;0.35
Cristian Tassano;ZAG;62;0.35
Mayk;LE;67;0.4
Marlon;LE;68;0.3
Edson Kauã;LE;52;
João Lucas;LD;68;1
Matheus Alexandre;LD;67;0.7
Marcelinho;LD;70;0.6
Leonel Picco;VOL;73;2.5
Zé Welison;VOL;71;1
David Braga;VOL;64;0.65
Zé Ricardo;VOL;69;0.5
Edson Fernando;VOL;62;0.4
Patrick;VOL;73;0.4
Franco Catarozzi;VOL;59;0.35
Vitor Bueno;MEI;72;1
Jajá;PE;73;1.5
Jáderson;PE;65;0.6
Antonio Galeano;PD;70;3
Yago Pikachu;PD;73;0.5
Tico;PD;50;
Gabriel Taliari;ATA;71;1.5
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
