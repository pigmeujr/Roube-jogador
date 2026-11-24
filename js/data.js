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
     4. Régua sul-americana (nov/2026): Brasileirão e clubes da Libertadores/Sul-Americana
        na mesma escala (parte do excesso sobre o valor de mercado foi retirada) e a
        América do Sul comprimida abaixo da Europa: Flamengo ~79 de média, Real Madrid ~86.
   É uma estimativa do jogo, não uma nota oficial: ajuste à vontade.
   ========================================================================= */

const SEASON = '2026';

const CLUBS_DATA = [
  { id: 'FLA', name: 'Flamengo', c1: '#c8102e', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/614.png', elenco: `
Agustín Rossi;GOL;79;10
Andrew;GOL;68;5
Dyogo Alves;GOL;59;0.4
Léo Ortiz;ZAG;78;12
Léo Pereira;ZAG;78;12
Vitão;ZAG;76;10
Danilo;ZAG;72;1.5
João Souza;ZAG;58;0.8
Ayrton Lucas;LE;72;4
Alex Sandro;LE;73;1
Emerson Royal;LD;73;5
Guillermo Varela;LD;71;1
Evertton Araújo;VOL;72;14
Erick Pulgar;VOL;75;4.5
Jorginho;VOL;77;3.5
Nicolás de la Cruz;VOL;77;7
Saúl Ñíguez;VOL;71;1
Lucas Paquetá;MEI;82;27
Jorge Carrascal;MEI;78;15
Giorgian de Arrascaeta;MEI;82;14
Samuel Lino;PE;79;20
Gonzalo Plata;PD;77;9
Luiz Araújo;PD;75;7
Anthony Valencia;PD;66;1.8
Pedro;ATA;82;22
Joaquín Freitas;ATA;64;2
Bruno Henrique;ATA;70;0.75` },

  { id: 'PAL', name: 'Palmeiras', c1: '#006437', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/1023.png', elenco: `
Carlos Miguel;GOL;77;9
Marcelo Lomba;GOL;62;0.08
Bruno Bertinato;GOL;59;
Murilo;ZAG;75;5
Alexander Barboza;ZAG;75;4.5
Bruno Fuchs;ZAG;73;4
Luis Benedetti;ZAG;66;4
Gustavo Gómez;ZAG;77;3.5
Joaquín Piquerez;LE;78;12
Jefté;LE;69;4
Arthur Gabriel;LE;67;4
Agustín Giay;LD;76;11
Khellven;LD;73;6
Marlon Freitas;VOL;77;6
Emiliano Martínez;VOL;75;5
Luis Pacheco;VOL;62;1.5
Andreas Pereira;VOL;78;14
Lucas Evangelista;VOL;72;4
Larson;VOL;62;1
Mauricio;MEI;78;18
Erick Belé;MEI;59;1
Ramón Sosa;PE;76;10
Felipe Anderson;PE;71;1
Jhon Arias;PD;80;15
Paulinho;ATA;76;7
Vitor Roque;ATA;80;38
José Manuel López;ATA;82;30` },

  { id: 'BOT', name: 'Botafogo', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/537.png', elenco: `
Gabriel Batista;GOL;71;4
Warleson;GOL;66;2
Cristhian Loor;GOL;54;0.35
Arthur Chaves;ZAG;71;5
Nahuel Ferraresi;ZAG;74;5
Kaio;ZAG;68;1.8
Lucas Monzón;ZAG;66;1.5
Gabriel Justino;ZAG;64;1.5
Anthony;ZAG;56;0.3
Kawan;ZAG;54;
Alex Telles;LE;74;2.8
Paulinho;LE;62;0.4
Marçal;LE;66;0.2
Jhoan Hernández;LE;50;0.15
Vitinho;LD;76;9
Mateo Ponte;LD;71;3
Kadu Santos;LD;56;0.35
Huguinho;VOL;67;3
Domingos Andrade;VOL;65;1.5
Allan;VOL;70;1
Wallace Davi;VOL;59;1
Danilo;VOL;79;32
Cristian Medina;VOL;75;8
Edenilson;VOL;67;0.25
Jordan Barrera;MEI;66;2.5
Álvaro Montoro;PE;73;14
Matheus Martins;PE;73;6
Júnior Santos;PD;71;3
Hakim Ziyech;PD;74;2.2
Lucas Villalba;PD;66;1.5
Kauan Toledo;PD;60;1
Arthur Cabral;ATA;75;9
Kadir Barría;ATA;65;2
Tiquinho Soares;ATA;69;0.8` },

  { id: 'FLU', name: 'Fluminense', c1: '#7a0026', c2: '#00613c', crest: 'https://tmssl.akamaized.net/images/wappen/head/2462.png', elenco: `
Vitor Eudes;GOL;62;0.4
Marcelo Pitaluga;GOL;59;0.2
Fábio;GOL;72;0.08
Juan Pablo Freytes;ZAG;74;5
Julián Millán;ZAG;70;4
Ignácio;ZAG;72;3.5
Jemmes;ZAG;70;3
Igor Rabello;ZAG;69;1.4
Thiago Silva;ZAG;76;0.5
Guilherme Arana;LE;76;6
Renê;LE;68;0.4
Léo Jance;LE;52;
Guga;LD;70;2
Julio Fidelis;LD;56;0.5
Jhonny;LD;58;0.35
Samuel Xavier;LD;66;0.2
Martinelli;VOL;79;18
Otávio;VOL;68;1
Luis Fernando;VOL;52;
Hércules;VOL;76;15
Nonato;VOL;70;2
Alisson;VOL;67;0.8
Luciano Acosta;MEI;77;5
Ganso;MEI;69;0.3
Yago Ferreira;MEI;55;
Jefferson Savarino;PE;77;8
Yeferson Soteldo;PE;73;3
Wesley Natã;PE;59;1
Matheus Reis;PE;50;
Agustín Canobbio;PD;76;9
Riquelme;PD;67;6
Kevin Serna;PD;74;5
John Kennedy;ATA;73;12
Rodrigo Castillo;ATA;73;6
Hulk;ATA;75;1
Germán Cano;ATA;69;0.5` },

  { id: 'SAO', name: 'São Paulo', c1: '#e4002b', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/585.png', elenco: `
Carlos Coronel;GOL;67;1.5
Rafael;GOL;70;0.3
Young;GOL;51;0.1
João Pedro;GOL;50;
Felipe Preis;GOL;52;
Sabino;ZAG;70;1
Matheus Belém;ZAG;61;0.8
Rafael Tolói;ZAG;70;0.8
Domingos Duarte;ZAG;67;0.8
Luis Osorio;ZAG;60;0.5
Robert Arboleda;ZAG;70;0.3
Isac;ZAG;50;
Iago;LE;70;3
Enzo Díaz;LE;71;3
Wendell;LE;70;1.2
Nicolas;LE;50;
Pedro Lima;LD;67;4
Aurélio Buta;LD;67;1.5
Lucas Ramon;LD;69;0.7
Cédric Soares;LD;67;0.5
Igor Felisberto;LD;50;
Pablo Maia;VOL;73;4
Newton;VOL;68;3
Marcos Antônio;VOL;76;14
Damián Bobadilla;VOL;75;8
Djhordney;VOL;61;2
Danielzinho;VOL;69;1
Cauly;MEI;71;2
Pedro Ferreira;MEI;51;
Ferreirinha;PE;71;3
Lucca;PE;65;3
Victor Sá;PE;70;2
Tetê;PE;59;1
Artur;PD;73;8
Lucas Moura;PD;75;2
Ryan Francisco;ATA;66;4
André Silva;ATA;70;2.5
Jonathan Calleri;ATA;73;1.5
Luciano;ATA;71;1
Gustavo Santana;ATA;61;1` },

  { id: 'COR', name: 'Corinthians', c1: '#111111', c2: '#f2f2f2', crest: 'https://tmssl.akamaized.net/images/wappen/head/199.png', elenco: `
Hugo Souza;GOL;78;12
Kauê;GOL;60;1
Felipe Longo;GOL;60;0.5
João Pedro Tchoca;ZAG;70;4
André Ramalho;ZAG;69;0.6
Gustavo Henrique;ZAG;70;0.6
Gabriel Paulista;ZAG;70;0.5
Renato Santos;ZAG;52;
Matheus Bidu;LE;73;8
Hugo;LE;63;0.7
Fabrizio Angileri;LE;68;0.4
Matheuzinho;LD;76;10
Pedro Milans;LD;67;1.5
Léo Mana;LD;58;0.5
Raniele;VOL;72;4
Allan;VOL;71;2
Charles;VOL;67;0.75
Breno Bidon;VOL;77;25
André;VOL;73;16
Matheus Pereira;VOL;68;1.5
Alex Santana;VOL;67;1
André Carrillo;VOL;70;0.8
Bahia;VOL;50;
Rodrigo Garro;MEI;78;12
Jesse Lingard;MEI;73;1.5
Zakaria Labyad;MEI;65;0.4
Kayke;PE;65;1.5
Vitinho;PE;69;0.7
Kaio César;PD;71;5
Dieguinho;PD;66;5
Yuri Alberto;ATA;79;23
Memphis Depay;ATA;78;6
Gui Negão;ATA;68;6
Pedro Raul;ATA;70;1.5` },

  { id: 'CAM', name: 'Atlético-MG', c1: '#1a1a1a', c2: '#d9d9d9', crest: 'https://tmssl.akamaized.net/images/wappen/head/330.png', elenco: `
Gabriel Delfim;GOL;67;3
Everson;GOL;73;0.9
Pedro Cobra;GOL;57;0.6
Robert;GOL;52;
Lyanco;ZAG;73;4.5
Ruan;ZAG;73;4
Léo Duarte;ZAG;70;2
Vitão;ZAG;60;1.5
Vitor Hugo;ZAG;69;0.5
Renan Lodi;LE;77;11
Kauã Pascini;LE;64;2.5
Natanael;LD;72;4.5
Angelo Preciado;LD;72;3.5
Alexsander;VOL;72;5
Kevin Castaño;VOL;73;5
Tomás Pérez;VOL;70;3
Victor Hugo;VOL;73;8
Fred;VOL;74;4.5
Alan Franco;VOL;73;4.5
Mamady Cissé;VOL;64;2.5
Maycon;VOL;71;2
Índio;VOL;50;
Gustavo Scarpa;MEI;76;4.5
Reinier;MEI;72;4
Igor Gomes;MEI;71;2.5
Tomás Cuello;PE;75;8
Dudu;PE;70;0.8
Bernard;PE;71;0.6
Alan Minda;PD;72;6
Mateo Cassierra;ATA;73;8
Thiago Borbas;ATA;69;3.5
Cauã Soares;ATA;62;1.5` },

  { id: 'CRU', name: 'Cruzeiro', c1: '#003da5', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/609.png', elenco: `
Otávio;GOL;71;10
Léo Aragão;GOL;63;0.8
Cássio;GOL;70;0.25
Jonathan Jesus;ZAG;73;12
Fabrício Bruno;ZAG;77;10
João Marcelo;ZAG;70;3
Gabriel Rojas;LE;71;4
Matías Viña;LE;71;2.5
Lucas Villalba;LE;72;1.7
Kauã Moraes;LD;65;3
William;LD;72;2.5
Fagner;LD;68;0.2
Zé Lucas;VOL;70;8
Lucas Romero;VOL;75;2.5
Lucas Silva;VOL;66;0.45
Gerson;VOL;80;18
Matheus Henrique;VOL;75;6
Fabrizio Peralta;VOL;61;0.8
Matheus Pereira;MEI;81;14
Felipe Morais;MEI;63;2
Luis Sinisterra;PE;76;11
Wesley;PE;71;4
Kaique Kenji;PE;65;3
Wanderson;PE;71;3
Bruno Rodrigues;PE;70;1.2
Keny Arroyo;PD;73;12
Gabriel Pec;PD;72;7
Marquinhos;PD;67;2.5
João Costa;PD;66;2.5
Kaio Jorge;ATA;81;25
Luciano Rodríguez;ATA;73;9
Néiser Villarreal;ATA;68;4` },

  { id: 'INT', name: 'Internacional', c1: '#e30613', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/6600.png', elenco: `
Anthoni;GOL;67;3
Matheus Cunha;GOL;66;2.5
Sergio Rochet;GOL;74;1.8
Kauan;GOL;59;
Diego Esser;GOL;52;
Victor Gabriel;ZAG;70;4
Guillermo Maripán;ZAG;71;2
Félix Torres;ZAG;69;0.8
Juninho;ZAG;67;0.7
Gabriel Mercado;ZAG;68;0.1
Alexandro Bernabei;LE;75;8
Matheus Bahia;LE;71;2.5
Bruno Gomes;LD;72;7
Braian Aguirre;LD;70;2.5
Rodrigo Villagra;VOL;73;3.5
Ronaldo;VOL;70;2
Thiago Maia;VOL;71;2
Benjamin;VOL;50;
Paulinho Paula;VOL;66;1
Bruno Henrique;VOL;69;0.3
Niclas Eliasson;MEI;71;3
Alan Patrick;MEI;75;2
Calebe;MEI;67;1.5
Allex;MEI;59;1
Yago Noal;MEI;56;0.5
Johan Carbonero;PE;75;7
Vitinho;PE;73;4
Kayky;PD;69;4
Alerrandro;ATA;72;2.5
Antonio Sanabria;ATA;69;1.8
Raykkonen;ATA;59;1` },

  { id: 'GRE', name: 'Grêmio', c1: '#0d80bf', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/210.png', elenco: `
Gabriel Grando;GOL;66;1.5
Weverton;GOL;74;0.7
Thiago Beltrame;GOL;53;
Gabriel Menegon;GOL;50;
Gustavo Martins;ZAG;72;5
Wallace;ZAG;66;3
Wagner Leonardo;ZAG;70;2
Fabián Balbuena;ZAG;70;0.7
Luis Eduardo;ZAG;56;0.5
Walter Kannemann;ZAG;70;0.35
Athos Thawan;ZAG;52;
Marlon;LE;71;3.5
Pedro Gabriel;LE;64;2
Caio Paulista;LE;68;1.5
Diego Caito;LD;64;1.5
João Pedro;LD;68;1
Marcos Rocha;LD;64;0.15
Erick Noriega;VOL;73;6
Mathías Villasanti;VOL;73;4
Danilo Barbosa;VOL;70;2
Filip Krovinovic;VOL;69;1.5
Dodi;VOL;67;0.5
Juan Nardoni;VOL;73;7
Tiago Augusto;VOL;56;0.5
Riquelme;MEI;62;2
Francis Amuzu;PE;75;8
Jovane Cabral;PE;67;1.5
Tetê;PD;72;7
Cristian Pavón;PD;72;2.5
José Enamorado;PD;70;2.5
Roger;PD;55;0.4
Carlos Vinícius;ATA;75;6
Matheus Nascimento;ATA;64;2
Martin Braithwaite;ATA;70;0.75` },

  { id: 'BAH', name: 'Bahia', c1: '#0055a4', c2: '#e30613', crest: 'https://tmssl.akamaized.net/images/wappen/head/10010.png', elenco: `
Ronaldo;GOL;71;2
Guido Herrera;GOL;70;1.5
Léo Vieira;GOL;64;0.2
Victor;GOL;50;
Kanu;ZAG;71;2.5
David Duarte;ZAG;71;1.5
Marco Moreno;ZAG;65;0.9
Luiz Gustavo;ZAG;61;0.6
Marcos Victor;ZAG;64;0.45
Fredi Gomes;ZAG;50;
Luciano Juba;LE;78;16
Zé Guilherme;LE;60;0.4
Román Gómez;LD;67;1.5
Nicolás Acevedo;VOL;76;10
Caio Alexandre;VOL;75;7
Erick;VOL;73;5
Lautaro López;VOL;60;0.4
Jean Lucas;VOL;77;15
Rodrigo Nestor;VOL;75;9
Everton Ribeiro;MEI;73;1
David Martins;MEI;59;1
Roger Gabriel;MEI;50;
Erick Pulga;PE;76;13
Ruan Pablo;PE;68;8
Mateo Sanabria;PE;66;2
Cristian Olivera;PD;73;5
Michel Araújo;PD;71;2.5
Ademir;PD;69;1.2
Alejo Veliz;ATA;73;7
Dell;ATA;66;4
Willian José;ATA;70;1.2
Everaldo;ATA;66;0.35` },

  { id: 'VAS', name: 'Vasco da Gama', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/978.png', elenco: `
Léo Jardim;GOL;77;7
Daniel Fuzato;GOL;65;0.9
Pablo;GOL;50;0.05
Robert Renan;ZAG;75;12
Carlos Cuesta;ZAG;74;8
Gabriel Pereira;ZAG;70;6
Lucas Freitas;ZAG;70;4
Alan Saldivia;ZAG;69;1.2
Walace Falcão;ZAG;52;
Cuiabano;LE;73;12
Lucas Piton;LE;73;6
Riquelme;LE;61;0.7
Paulinho;LE;59;0.6
Paulo Henrique;LD;73;6
José Luis Rodríguez;LD;71;2
João Mutano;LD;58;0.5
Santiago Sosa;VOL;74;8
Cauan Barros;VOL;68;7
Mateus Carvalho;VOL;63;1.2
Thiago Mendes;VOL;71;1
Jair;VOL;67;0.6
Euder;VOL;52;
Ramon Rique;VOL;67;5
Tchê Tchê;VOL;69;0.8
Alan Lescano;MEI;76;7.5
Johan Rojas;MEI;70;3.8
Guilherme Estrella;MEI;61;1
Andrés Gómez;PE;76;15
David;PE;70;1.5
Nuno Moreira;PD;73;7
Marino Hinestroza;PD;70;4
Adson;PD;70;2.5
Loide Augusto;PD;64;1.2
Facundo Colidio;ATA;74;6
Bruno Duarte;ATA;72;4
Brenner;ATA;70;4
Claudio Spinelli;ATA;70;3` },

  { id: 'SAN', name: 'Santos', c1: '#f5f5f5', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/221.png', elenco: `
Gabriel Brazão;GOL;76;12
João Paulo;GOL;69;2
Diógenes;GOL;62;0.2
João Fernandes;GOL;52;
Rodrigo Falcão;GOL;52;
João Ananias;ZAG;66;5
Lucas Veríssimo;ZAG;74;4
Alexis Duarte;ZAG;66;1.8
Willian Arão;ZAG;70;0.8
Luan Peres;ZAG;69;0.7
João Alencar;ZAG;51;
Vinicius Lira;LE;66;4
Gonzalo Escobar;LE;69;0.8
Gabriel Menino;LD;73;7
Igor Vinícius;LD;70;2
Rodinei;LD;69;0.8
Arthur Melo;VOL;72;3.5
Gustavinho;VOL;68;2
Christian Oliva;VOL;70;1.4
João Schmidt;VOL;68;0.7
Gabriel Bontempo;VOL;73;12
Neymar;MEI;81;8
Miguelito;MEI;70;5
Philippe Coutinho;MEI;75;2.5
Lima;MEI;70;2
Thaciano;MEI;69;1
Nadson;MEI;59;1
Pepê Fermino;MEI;50;
Álvaro Barreal;PE;73;7
Everton;PE;73;6
Moisés;PE;69;2
Gustavo Caballero;PE;66;1
Mateus Xavier;PE;55;0.4
Benjamín Rollheiser;PD;73;11
Andrey Quintino;PD;54;
Enzo Boer;PD;52;
Gabriel Barbosa;ATA;76;4
Rony;ATA;72;3` },

  { id: 'RBB', name: 'Red Bull Bragantino', c1: '#ffffff', c2: '#d50032', crest: 'https://tmssl.akamaized.net/images/wappen/head/8793.png', elenco: `
Cleiton;GOL;72;3.5
Tiago Volpi;GOL;71;0.9
Fabrício;GOL;57;0.1
Gustavo Reis;GOL;52;
Gustavo Marques;ZAG;73;7
Alix;ZAG;72;4
Guzmán Rodríguez;ZAG;70;3.5
Eduardo;ZAG;64;0.75
Juninho Capixaba;LE;75;8
Vanderlan;LE;68;3
Cauê Nascimento;LE;56;0.5
Agustín Sant'Anna;LD;71;3.5
José Andrés Hurtado;LD;68;3
Ryan Augusto;LD;61;1
Fabinho;VOL;70;5
Patrick;VOL;66;1.5
Matheus Fernandes;VOL;68;1
Gabriel;VOL;69;0.9
Ignacio Sosa;VOL;68;5
Eric Ramires;VOL;72;3.5
Gustavo Neves;VOL;66;3.5
Rodriguinho;MEI;70;7
Bruninho;MEI;62;1
Marcelinho Braz;MEI;58;0.4
Henry Mosquera;PE;73;5
Vinicinho;PE;66;3.5
Davi Gomes;PE;57;0.4
Lucas Barbosa;PD;73;8
José Herrera;PD;68;2.5
Isidro Pitta;ATA;73;7.5
Wallace Yan;ATA;68;4
Fernando;ATA;67;1.5
Eduardo Sasha;ATA;69;0.5` },

  { id: 'MIR', name: 'Mirassol', c1: '#ffd200', c2: '#00873e', crest: 'https://tmssl.akamaized.net/images/wappen/head/3876.png', elenco: `
Walter;GOL;67;0.15
Alex Muralha;GOL;61;0.08
Georgemy;GOL;52;0.05
Thomazella;GOL;63;
Willian Machado;ZAG;70;2
João Victor;ZAG;70;1.5
Lucas Oliveira;ZAG;68;1
Gabriel;ZAG;64;0.7
Reinaldo;LE;69;0.35
Victor Luís;LE;64;0.3
Igor Formiga;LD;72;4
Elias;LD;64;0.55
Daniel Borges;LD;64;0.3
Neto Moura;VOL;71;1.8
Wallisson;VOL;66;0.9
Gustavo Cazonatti;VOL;64;0.45
Denilson;VOL;70;2
Aldo Filho;VOL;67;1.5
Japa;VOL;65;1
Shaylon;MEI;69;1
Eduardo;MEI;71;0.6
Chico Kim;MEI;64;0.15
Alesson;PE;71;2.5
Fernandinho;PE;66;0.6
Negueba;PD;70;2.5
Gustavo Silva;PD;66;1
Carlos Eduardo;PD;66;0.5
Luiz Filipe;PD;53;0.1
Edson Carioca;ATA;67;1.5
André Luis;ATA;67;1
Zé Roberto;ATA;64;0.3
Bruno Santos;ATA;63;0.2` },

  { id: 'VIT', name: 'Vitória', c1: '#e30613', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/2125.png', elenco: `
Lucas Arcanjo;GOL;73;4
Fintelman;GOL;53;0.1
Yuri Sena;GOL;59;
Riccieli;ZAG;66;1.8
Cacá;ZAG;70;1.5
Zé Marcos;ZAG;64;1
Edu Ribeiro;ZAG;62;0.8
Emanuel Brítez;ZAG;69;0.5
Edenilson;ZAG;61;0.5
Camutanga;ZAG;64;0.25
Darlan;ZAG;59;
Luan Cândido;LE;71;3
Ramon;LE;70;2
Jamerson;LE;67;0.8
Nathan Mendes;LD;66;1.5
Fabiano;LD;66;1.5
Mateus Silva;LD;65;0.8
Baralhas;VOL;71;2.5
Walace;VOL;70;2
Rúben Ismael;VOL;66;1.2
Dudu;VOL;65;0.6
Caíque Gonçalves;VOL;67;0.5
Zé Vitor;VOL;66;0.75
Matheuzinho;MEI;72;3
Tomás Pochettino;MEI;71;2.5
Emmanuel Martínez;MEI;70;1.2
Renê;PE;72;5
Diego Tarzia;PE;67;2.5
Anderson Pato;PE;57;0.25
Erick;PD;72;4
Ignacio Laquintana;PD;66;1
Lucas Silva;PD;64;0.7
Marinho;PD;66;0.2
Osvaldo;PD;62;0.08
Renato Kayzer;ATA;69;1
Fabri;ATA;65;0.9
Alex Bruno;ATA;59;0.3` },

  { id: 'CAP', name: 'Athletico-PR', c1: '#c8102e', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/679.png', elenco: `
Mycael;GOL;70;5
Santos;GOL;72;0.4
Matheus Soares;GOL;57;
Arthur Dias;ZAG;72;15
Carlos Terán;ZAG;72;4
Juan Felipe Aguirre;ZAG;71;2
Léo;ZAG;66;1.2
Dantas;ZAG;64;0.7
Lucas Esquivel;LE;74;8
Léo Derik;LE;67;3
Claudinho;LE;60;
Gastón Benavídez;LD;72;3.5
Gilberto Junior;LD;66;2.5
Gilberto;LD;71;2.2
Diogo Riquelme;VOL;61;1
Luiz Gustavo;VOL;68;0.2
João Cruz;VOL;70;8
Juan Portilla;VOL;71;5
Felipinho;VOL;66;1
Jádson;VOL;69;1
Alejandro García;VOL;66;0.7
Dudu;MEI;68;7
Bruno Zapelli;MEI;72;4.5
Chiqueti;MEI;66;3
Stiven Mendoza;PE;70;0.6
Kerwin Vargas;PD;72;3.5
Leozinho;PD;70;3
Kevin Viveros;ATA;79;20
Jorge Rivaldo;ATA;66;2
Renan Peixoto;ATA;66;1.5
Renan Viana;ATA;56;0.22` },

  { id: 'CHA', name: 'Chapecoense', c1: '#00843d', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/17776.png', elenco: `
Anderson;GOL;65;0.45
Matheus Aurélio;GOL;58;0.25
Rafael Santos;GOL;59;0.08
Gabriel Werner;GOL;59;
Doma;ZAG;67;1.2
João Paulo;ZAG;65;0.6
Victor Caetano;ZAG;65;0.6
Kauan Faria;ZAG;61;0.3
Rafael Thyere;ZAG;64;0.25
Vinicius Eduardo;ZAG;52;
Mancha;LE;63;0.5
Fernando;LE;64;0.4
Bruno Pacheco;LE;65;0.25
Da Silva;LE;56;
Dudu;LD;63;0.7
Heitor;LD;64;0.45
Everton;LD;65;0.3
Carvalheira;VOL;67;2.5
Camilo;VOL;68;2
Vinicius Balieiro;VOL;63;0.4
Rosivan;VOL;55;
Yago Felipe;VOL;67;1.2
Bruno Matias;VOL;65;0.5
David Antunes;VOL;59;0.2
Robert Santos;MEI;64;1
Max;MEI;62;0.6
Miguel Carvalho;MEI;57;0.32
Giovanni Augusto;MEI;67;0.15
Dylan Borrero;PE;65;1
Maurício Garcez;PE;66;0.8
Kevin Ramírez;PE;64;0.4
Marcinho;PD;67;0.65
Rubens;PD;59;0.5
Bruno Tubarão;PD;63;0.4
Tulio Eduardo;ATA;65;1.5
Franco Rossi;ATA;66;1.5
Yannick Bolasie;ATA;65;0.15` },

  { id: 'CFC', name: 'Coritiba', c1: '#00544e', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/776.png', elenco: `
Pedro Morisco;GOL;72;9
Pedro Rangel;GOL;67;1
Keiller;GOL;64;0.5
Benassi;GOL;50;0.05
Jacy;ZAG;71;3
Tiago Cóser;ZAG;69;1.5
Maicon;ZAG;65;0.1
Rodrigo Moledo;ZAG;64;0.1
Thiago Santos;ZAG;64;0.1
Felipe Jonatan;LE;67;2
Rodrigo Gelado;LE;57;0.3
Bruno Melo;LE;66;0.25
Fabricio Bustos;LD;70;1.8
Lucas Taverna;LD;56;0.5
Tinga;LD;68;0.45
Nicolás Fonseca;VOL;70;3
Tissi;VOL;58;0.6
Richard;VOL;65;0.5
Sebastián Gómez;VOL;71;1.8
Vini Paulista;VOL;64;0.4
Gustavo;MEI;59;0.5
Josué;MEI;69;0.35
Joaquín Lavega;PE;71;6
Breno Lopes;PE;71;3
Brian Ocampo;PE;67;1
Keno;PE;66;0.3
Lucas Ronier;PD;70;6
Fabinho;PD;66;1
Paulo Roberto;ATA;64;1.5
Pedro Rocha;ATA;71;1.5
Renato Marques;ATA;61;1
Rodrigo Rodrigues;ATA;64;0.5
Éberth;ATA;56;0.25` },

  { id: 'REM', name: 'Remo', c1: '#0b1f4b', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/10997.png', elenco: `
Ivan;GOL;63;0.7
Marcelo Rangel;GOL;66;0.05
Ygor Vinhas;GOL;58;0.05
Zé Ivaldo;ZAG;69;1.5
Tchamba;ZAG;68;1
Matheus Felipe;ZAG;62;0.65
Léo Andrade;ZAG;63;0.35
Marllon;ZAG;68;0.35
Cristian Tassano;ZAG;61;0.35
Mayk;LE;64;0.4
Marlon;LE;65;0.3
Edson Kauã;LE;52;
João Lucas;LD;66;1
Matheus Alexandre;LD;66;0.7
Marcelinho;LD;67;0.6
Leonel Picco;VOL;71;2.5
Zé Welison;VOL;68;1
David Braga;VOL;61;0.65
Zé Ricardo;VOL;66;0.5
Edson Fernando;VOL;61;0.4
Patrick;VOL;68;0.4
Franco Catarozzi;VOL;59;0.35
Vitor Bueno;MEI;69;1
Jajá;PE;70;1.5
Jáderson;PE;64;0.6
Antonio Galeano;PD;67;3
Yago Pikachu;PD;69;0.5
Tico;PD;50;
Gabriel Taliari;ATA;68;1.5
Gabriel Poveda;ATA;64;0.4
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
