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
        América do Sul um pouco abaixo da Europa (escala 0,96): Flamengo ~82 de média, Real Madrid ~86.
   É uma estimativa do jogo, não uma nota oficial: ajuste à vontade.
   ========================================================================= */

const SEASON = '2026';

const CLUBS_DATA = [
  { id: 'FLA', name: 'Flamengo', c1: '#c8102e', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/614.png', elenco: `
Agustín Rossi;GOL;81;10
Andrew;GOL;69;5
Dyogo Alves;GOL;60;0.4
Léo Ortiz;ZAG;80;12
Léo Pereira;ZAG;80;12
Vitão;ZAG;78;10
Danilo;ZAG;74;1.5
João Souza;ZAG;58;0.8
Ayrton Lucas;LE;74;4
Alex Sandro;LE;76;1
Emerson Royal;LD;75;5
Guillermo Varela;LD;74;1
Evertton Araújo;VOL;73;14
Erick Pulgar;VOL;78;4.5
Jorginho;VOL;81;3.5
Nicolás de la Cruz;VOL;80;7
Saúl Ñíguez;VOL;74;1
Lucas Paquetá;MEI;85;27
Jorge Carrascal;MEI;80;15
Giorgian de Arrascaeta;MEI;86;14
Samuel Lino;PE;81;20
Gonzalo Plata;PD;79;9
Luiz Araújo;PD;77;7
Anthony Valencia;PD;67;1.8
Pedro;ATA;85;22
Joaquín Freitas;ATA;64;2
Bruno Henrique;ATA;73;0.75` },

  { id: 'PAL', name: 'Palmeiras', c1: '#006437', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/1023.png', elenco: `
Carlos Miguel;GOL;80;9
Marcelo Lomba;GOL;64;0.08
Bruno Bertinato;GOL;59;
Murilo;ZAG;78;5
Alexander Barboza;ZAG;77;4.5
Bruno Fuchs;ZAG;75;4
Luis Benedetti;ZAG;66;4
Gustavo Gómez;ZAG;80;3.5
Joaquín Piquerez;LE;80;12
Jefté;LE;70;4
Arthur Gabriel;LE;68;4
Agustín Giay;LD;78;11
Khellven;LD;74;6
Marlon Freitas;VOL;80;6
Emiliano Martínez;VOL;77;5
Luis Pacheco;VOL;62;1.5
Andreas Pereira;VOL;81;14
Lucas Evangelista;VOL;74;4
Larson;VOL;62;1
Mauricio;MEI;80;18
Erick Belé;MEI;59;1
Ramón Sosa;PE;78;10
Felipe Anderson;PE;74;1
Jhon Arias;PD;83;15
Paulinho;ATA;78;7
Vitor Roque;ATA;82;38
José Manuel López;ATA;85;30` },

  { id: 'BOT', name: 'Botafogo', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/537.png', elenco: `
Gabriel Batista;GOL;72;4
Warleson;GOL;67;2
Cristhian Loor;GOL;54;0.35
Arthur Chaves;ZAG;72;5
Nahuel Ferraresi;ZAG;76;5
Kaio;ZAG;69;1.8
Lucas Monzón;ZAG;66;1.5
Gabriel Justino;ZAG;64;1.5
Anthony;ZAG;56;0.3
Kawan;ZAG;54;
Alex Telles;LE;77;2.8
Paulinho;LE;62;0.4
Marçal;LE;68;0.2
Jhoan Hernández;LE;50;0.15
Vitinho;LD;78;9
Mateo Ponte;LD;72;3
Kadu Santos;LD;56;0.35
Huguinho;VOL;68;3
Domingos Andrade;VOL;65;1.5
Allan;VOL;72;1
Wallace Davi;VOL;60;1
Danilo;VOL;81;32
Cristian Medina;VOL;77;8
Edenilson;VOL;69;0.25
Jordan Barrera;MEI;67;2.5
Álvaro Montoro;PE;75;14
Matheus Martins;PE;74;6
Júnior Santos;PD;73;3
Hakim Ziyech;PD;77;2.2
Lucas Villalba;PD;66;1.5
Kauan Toledo;PD;61;1
Arthur Cabral;ATA;77;9
Kadir Barría;ATA;65;2
Tiquinho Soares;ATA;70;0.8` },

  { id: 'FLU', name: 'Fluminense', c1: '#7a0026', c2: '#00613c', crest: 'https://tmssl.akamaized.net/images/wappen/head/2462.png', elenco: `
Vitor Eudes;GOL;62;0.4
Marcelo Pitaluga;GOL;59;0.2
Fábio;GOL;75;0.08
Juan Pablo Freytes;ZAG;76;5
Julián Millán;ZAG;71;4
Ignácio;ZAG;73;3.5
Jemmes;ZAG;71;3
Igor Rabello;ZAG;70;1.4
Thiago Silva;ZAG;80;0.5
Guilherme Arana;LE;78;6
Renê;LE;70;0.4
Léo Jance;LE;52;
Guga;LD;72;2
Julio Fidelis;LD;56;0.5
Jhonny;LD;58;0.35
Samuel Xavier;LD;68;0.2
Martinelli;VOL;81;18
Otávio;VOL;70;1
Luis Fernando;VOL;52;
Hércules;VOL;78;15
Nonato;VOL;72;2
Alisson;VOL;69;0.8
Luciano Acosta;MEI;79;5
Ganso;MEI;72;0.3
Yago Ferreira;MEI;55;
Jefferson Savarino;PE;79;8
Yeferson Soteldo;PE;74;3
Wesley Natã;PE;60;1
Matheus Reis;PE;50;
Agustín Canobbio;PD;78;9
Riquelme;PD;68;6
Kevin Serna;PD;76;5
John Kennedy;ATA;75;12
Rodrigo Castillo;ATA;74;6
Hulk;ATA;79;1
Germán Cano;ATA;71;0.5` },

  { id: 'SAO', name: 'São Paulo', c1: '#e4002b', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/585.png', elenco: `
Carlos Coronel;GOL;68;1.5
Rafael;GOL;73;0.3
Young;GOL;51;0.1
João Pedro;GOL;50;
Felipe Preis;GOL;52;
Sabino;ZAG;72;1
Matheus Belém;ZAG;62;0.8
Rafael Tolói;ZAG;73;0.8
Domingos Duarte;ZAG;68;0.8
Luis Osorio;ZAG;61;0.5
Robert Arboleda;ZAG;73;0.3
Isac;ZAG;50;
Iago;LE;71;3
Enzo Díaz;LE;73;3
Wendell;LE;72;1.2
Nicolas;LE;50;
Pedro Lima;LD;68;4
Aurélio Buta;LD;68;1.5
Lucas Ramon;LD;71;0.7
Cédric Soares;LD;68;0.5
Igor Felisberto;LD;50;
Pablo Maia;VOL;75;4
Newton;VOL;69;3
Marcos Antônio;VOL;78;14
Damián Bobadilla;VOL;77;8
Djhordney;VOL;62;2
Danielzinho;VOL;71;1
Cauly;MEI;73;2
Pedro Ferreira;MEI;51;
Ferreirinha;PE;72;3
Lucca;PE;65;3
Victor Sá;PE;72;2
Tetê;PE;60;1
Artur;PD;75;8
Lucas Moura;PD;78;2
Ryan Francisco;ATA;66;4
André Silva;ATA;71;2.5
Jonathan Calleri;ATA;76;1.5
Luciano;ATA;74;1
Gustavo Santana;ATA;62;1` },

  { id: 'COR', name: 'Corinthians', c1: '#111111', c2: '#f2f2f2', crest: 'https://tmssl.akamaized.net/images/wappen/head/199.png', elenco: `
Hugo Souza;GOL;80;12
Kauê;GOL;61;1
Felipe Longo;GOL;61;0.5
João Pedro Tchoca;ZAG;71;4
André Ramalho;ZAG;72;0.6
Gustavo Henrique;ZAG;72;0.6
Gabriel Paulista;ZAG;73;0.5
Renato Santos;ZAG;52;
Matheus Bidu;LE;75;8
Hugo;LE;63;0.7
Fabrizio Angileri;LE;71;0.4
Matheuzinho;LD;78;10
Pedro Milans;LD;68;1.5
Léo Mana;LD;58;0.5
Raniele;VOL;74;4
Allan;VOL;73;2
Charles;VOL;68;0.75
Breno Bidon;VOL;79;25
André;VOL;74;16
Matheus Pereira;VOL;69;1.5
Alex Santana;VOL;68;1
André Carrillo;VOL;73;0.8
Bahia;VOL;50;
Rodrigo Garro;MEI;81;12
Jesse Lingard;MEI;76;1.5
Zakaria Labyad;MEI;67;0.4
Kayke;PE;65;1.5
Vitinho;PE;71;0.7
Kaio César;PD;72;5
Dieguinho;PD;66;5
Yuri Alberto;ATA;81;23
Memphis Depay;ATA;81;6
Gui Negão;ATA;69;6
Pedro Raul;ATA;72;1.5` },

  { id: 'CAM', name: 'Atlético-MG', c1: '#1a1a1a', c2: '#d9d9d9', crest: 'https://tmssl.akamaized.net/images/wappen/head/330.png', elenco: `
Gabriel Delfim;GOL;68;3
Everson;GOL;76;0.9
Pedro Cobra;GOL;57;0.6
Robert;GOL;52;
Lyanco;ZAG;75;4.5
Ruan;ZAG;75;4
Léo Duarte;ZAG;72;2
Vitão;ZAG;61;1.5
Vitor Hugo;ZAG;71;0.5
Renan Lodi;LE;79;11
Kauã Pascini;LE;64;2.5
Natanael;LD;74;4.5
Angelo Preciado;LD;73;3.5
Alexsander;VOL;73;5
Kevin Castaño;VOL;74;5
Tomás Pérez;VOL;71;3
Victor Hugo;VOL;74;8
Fred;VOL;76;4.5
Alan Franco;VOL;75;4.5
Mamady Cissé;VOL;64;2.5
Maycon;VOL;73;2
Índio;VOL;50;
Gustavo Scarpa;MEI;79;4.5
Reinier;MEI;73;4
Igor Gomes;MEI;72;2.5
Tomás Cuello;PE;77;8
Dudu;PE;72;0.8
Bernard;PE;73;0.6
Alan Minda;PD;73;6
Mateo Cassierra;ATA;75;8
Thiago Borbas;ATA;70;3.5
Cauã Soares;ATA;62;1.5` },

  { id: 'CRU', name: 'Cruzeiro', c1: '#003da5', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/609.png', elenco: `
Otávio;GOL;72;10
Léo Aragão;GOL;63;0.8
Cássio;GOL;73;0.25
Jonathan Jesus;ZAG;75;12
Fabrício Bruno;ZAG;80;10
João Marcelo;ZAG;71;3
Gabriel Rojas;LE;72;4
Matías Viña;LE;72;2.5
Lucas Villalba;LE;74;1.7
Kauã Moraes;LD;65;3
William;LD;73;2.5
Fagner;LD;71;0.2
Zé Lucas;VOL;71;8
Lucas Romero;VOL;77;2.5
Lucas Silva;VOL;68;0.45
Gerson;VOL;83;18
Matheus Henrique;VOL;77;6
Fabrizio Peralta;VOL;62;0.8
Matheus Pereira;MEI;85;14
Felipe Morais;MEI;63;2
Luis Sinisterra;PE;78;11
Wesley;PE;72;4
Kaique Kenji;PE;65;3
Wanderson;PE;73;3
Bruno Rodrigues;PE;71;1.2
Keny Arroyo;PD;75;12
Gabriel Pec;PD;73;7
Marquinhos;PD;68;2.5
João Costa;PD;66;2.5
Kaio Jorge;ATA;84;25
Luciano Rodríguez;ATA;74;9
Néiser Villarreal;ATA;69;4` },

  { id: 'INT', name: 'Internacional', c1: '#e30613', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/6600.png', elenco: `
Anthoni;GOL;68;3
Matheus Cunha;GOL;67;2.5
Sergio Rochet;GOL;77;1.8
Kauan;GOL;60;
Diego Esser;GOL;52;
Victor Gabriel;ZAG;71;4
Guillermo Maripán;ZAG;73;2
Félix Torres;ZAG;70;0.8
Juninho;ZAG;69;0.7
Gabriel Mercado;ZAG;71;0.1
Alexandro Bernabei;LE;77;8
Matheus Bahia;LE;72;2.5
Bruno Gomes;LD;73;7
Braian Aguirre;LD;71;2.5
Rodrigo Villagra;VOL;74;3.5
Ronaldo;VOL;71;2
Thiago Maia;VOL;73;2
Benjamin;VOL;50;
Paulinho Paula;VOL;66;1
Bruno Henrique;VOL;71;0.3
Niclas Eliasson;MEI;72;3
Alan Patrick;MEI;79;2
Calebe;MEI;68;1.5
Allex;MEI;60;1
Yago Noal;MEI;56;0.5
Johan Carbonero;PE;77;7
Vitinho;PE;75;4
Kayky;PD;70;4
Alerrandro;ATA;74;2.5
Antonio Sanabria;ATA;70;1.8
Raykkonen;ATA;59;1` },

  { id: 'GRE', name: 'Grêmio', c1: '#0d80bf', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/210.png', elenco: `
Gabriel Grando;GOL;66;1.5
Weverton;GOL;78;0.7
Thiago Beltrame;GOL;53;
Gabriel Menegon;GOL;50;
Gustavo Martins;ZAG;73;5
Wallace;ZAG;67;3
Wagner Leonardo;ZAG;72;2
Fabián Balbuena;ZAG;72;0.7
Luis Eduardo;ZAG;56;0.5
Walter Kannemann;ZAG;73;0.35
Athos Thawan;ZAG;52;
Marlon;LE;72;3.5
Pedro Gabriel;LE;64;2
Caio Paulista;LE;69;1.5
Diego Caito;LD;64;1.5
João Pedro;LD;69;1
Marcos Rocha;LD;66;0.15
Erick Noriega;VOL;75;6
Mathías Villasanti;VOL;75;4
Danilo Barbosa;VOL;71;2
Filip Krovinovic;VOL;71;1.5
Dodi;VOL;68;0.5
Juan Nardoni;VOL;74;7
Tiago Augusto;VOL;56;0.5
Riquelme;MEI;62;2
Francis Amuzu;PE;77;8
Jovane Cabral;PE;68;1.5
Tetê;PD;73;7
Cristian Pavón;PD;74;2.5
José Enamorado;PD;71;2.5
Roger;PD;55;0.4
Carlos Vinícius;ATA;76;6
Matheus Nascimento;ATA;64;2
Martin Braithwaite;ATA;72;0.75` },

  { id: 'BAH', name: 'Bahia', c1: '#0055a4', c2: '#e30613', crest: 'https://tmssl.akamaized.net/images/wappen/head/10010.png', elenco: `
Ronaldo;GOL;73;2
Guido Herrera;GOL;72;1.5
Léo Vieira;GOL;65;0.2
Victor;GOL;50;
Kanu;ZAG;72;2.5
David Duarte;ZAG;73;1.5
Marco Moreno;ZAG;65;0.9
Luiz Gustavo;ZAG;62;0.6
Marcos Victor;ZAG;64;0.45
Fredi Gomes;ZAG;50;
Luciano Juba;LE;80;16
Zé Guilherme;LE;61;0.4
Román Gómez;LD;68;1.5
Nicolás Acevedo;VOL;78;10
Caio Alexandre;VOL;77;7
Erick;VOL;74;5
Lautaro López;VOL;61;0.4
Jean Lucas;VOL;79;15
Rodrigo Nestor;VOL;77;9
Everton Ribeiro;MEI;77;1
David Martins;MEI;59;1
Roger Gabriel;MEI;50;
Erick Pulga;PE;78;13
Ruan Pablo;PE;69;8
Mateo Sanabria;PE;67;2
Cristian Olivera;PD;75;5
Michel Araújo;PD;72;2.5
Ademir;PD;71;1.2
Alejo Veliz;ATA;74;7
Dell;ATA;66;4
Willian José;ATA;72;1.2
Everaldo;ATA;68;0.35` },

  { id: 'VAS', name: 'Vasco da Gama', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/978.png', elenco: `
Léo Jardim;GOL;80;7
Daniel Fuzato;GOL;65;0.9
Pablo;GOL;50;0.05
Robert Renan;ZAG;77;12
Carlos Cuesta;ZAG;76;8
Gabriel Pereira;ZAG;71;6
Lucas Freitas;ZAG;71;4
Alan Saldivia;ZAG;71;1.2
Walace Falcão;ZAG;52;
Cuiabano;LE;75;12
Lucas Piton;LE;74;6
Riquelme;LE;62;0.7
Paulinho;LE;59;0.6
Paulo Henrique;LD;74;6
José Luis Rodríguez;LD;73;2
João Mutano;LD;58;0.5
Santiago Sosa;VOL;76;8
Cauan Barros;VOL;69;7
Mateus Carvalho;VOL;63;1.2
Thiago Mendes;VOL;73;1
Jair;VOL;69;0.6
Euder;VOL;52;
Ramon Rique;VOL;68;5
Tchê Tchê;VOL;71;0.8
Alan Lescano;MEI;78;7.5
Johan Rojas;MEI;71;3.8
Guilherme Estrella;MEI;62;1
Andrés Gómez;PE;78;15
David;PE;72;1.5
Nuno Moreira;PD;74;7
Marino Hinestroza;PD;71;4
Adson;PD;71;2.5
Loide Augusto;PD;64;1.2
Facundo Colidio;ATA;76;6
Bruno Duarte;ATA;74;4
Brenner;ATA;71;4
Claudio Spinelli;ATA;71;3` },

  { id: 'SAN', name: 'Santos', c1: '#f5f5f5', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/221.png', elenco: `
Gabriel Brazão;GOL;78;12
João Paulo;GOL;70;2
Diógenes;GOL;63;0.2
João Fernandes;GOL;52;
Rodrigo Falcão;GOL;52;
João Ananias;ZAG;67;5
Lucas Veríssimo;ZAG;76;4
Alexis Duarte;ZAG;66;1.8
Willian Arão;ZAG;73;0.8
Luan Peres;ZAG;71;0.7
João Alencar;ZAG;51;
Vinicius Lira;LE;67;4
Gonzalo Escobar;LE;71;0.8
Gabriel Menino;LD;74;7
Igor Vinícius;LD;71;2
Rodinei;LD;70;0.8
Arthur Melo;VOL;73;3.5
Gustavinho;VOL;69;2
Christian Oliva;VOL;72;1.4
João Schmidt;VOL;70;0.7
Gabriel Bontempo;VOL;74;12
Neymar;MEI;85;8
Miguelito;MEI;71;5
Philippe Coutinho;MEI;78;2.5
Lima;MEI;71;2
Thaciano;MEI;70;1
Nadson;MEI;59;1
Pepê Fermino;MEI;50;
Álvaro Barreal;PE;75;7
Everton;PE;75;6
Moisés;PE;70;2
Gustavo Caballero;PE;67;1
Mateus Xavier;PE;55;0.4
Benjamín Rollheiser;PD;75;11
Andrey Quintino;PD;54;
Enzo Boer;PD;52;
Gabriel Barbosa;ATA;79;4
Rony;ATA;74;3` },

  { id: 'RBB', name: 'Red Bull Bragantino', c1: '#ffffff', c2: '#d50032', crest: 'https://tmssl.akamaized.net/images/wappen/head/8793.png', elenco: `
Cleiton;GOL;74;3.5
Tiago Volpi;GOL;73;0.9
Fabrício;GOL;57;0.1
Gustavo Reis;GOL;52;
Gustavo Marques;ZAG;75;7
Alix;ZAG;74;4
Guzmán Rodríguez;ZAG;71;3.5
Eduardo;ZAG;64;0.75
Juninho Capixaba;LE;77;8
Vanderlan;LE;69;3
Cauê Nascimento;LE;56;0.5
Agustín Sant'Anna;LD;72;3.5
José Andrés Hurtado;LD;69;3
Ryan Augusto;LD;62;1
Fabinho;VOL;71;5
Patrick;VOL;66;1.5
Matheus Fernandes;VOL;69;1
Gabriel;VOL;71;0.9
Ignacio Sosa;VOL;69;5
Eric Ramires;VOL;73;3.5
Gustavo Neves;VOL;67;3.5
Rodriguinho;MEI;71;7
Bruninho;MEI;62;1
Marcelinho Braz;MEI;58;0.4
Henry Mosquera;PE;74;5
Vinicinho;PE;66;3.5
Davi Gomes;PE;57;0.4
Lucas Barbosa;PD;75;8
José Herrera;PD;69;2.5
Isidro Pitta;ATA;75;7.5
Wallace Yan;ATA;69;4
Fernando;ATA;68;1.5
Eduardo Sasha;ATA;71;0.5` },

  { id: 'MIR', name: 'Mirassol', c1: '#ffd200', c2: '#00873e', crest: 'https://tmssl.akamaized.net/images/wappen/head/3876.png', elenco: `
Walter;GOL;70;0.15
Alex Muralha;GOL;62;0.08
Georgemy;GOL;52;0.05
Thomazella;GOL;63;
Willian Machado;ZAG;72;2
João Victor;ZAG;72;1.5
Lucas Oliveira;ZAG;69;1
Gabriel;ZAG;64;0.7
Reinaldo;LE;72;0.35
Victor Luís;LE;65;0.3
Igor Formiga;LD;73;4
Elias;LD;64;0.55
Daniel Borges;LD;65;0.3
Neto Moura;VOL;72;1.8
Wallisson;VOL;66;0.9
Gustavo Cazonatti;VOL;64;0.45
Denilson;VOL;72;2
Aldo Filho;VOL;68;1.5
Japa;VOL;65;1
Shaylon;MEI;70;1
Eduardo;MEI;73;0.6
Chico Kim;MEI;66;0.15
Alesson;PE;73;2.5
Fernandinho;PE;67;0.6
Negueba;PD;71;2.5
Gustavo Silva;PD;67;1
Carlos Eduardo;PD;67;0.5
Luiz Filipe;PD;53;0.1
Edson Carioca;ATA;68;1.5
André Luis;ATA;68;1
Zé Roberto;ATA;65;0.3
Bruno Santos;ATA;65;0.2` },

  { id: 'VIT', name: 'Vitória', c1: '#e30613', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/2125.png', elenco: `
Lucas Arcanjo;GOL;75;4
Fintelman;GOL;53;0.1
Yuri Sena;GOL;59;
Riccieli;ZAG;67;1.8
Cacá;ZAG;72;1.5
Zé Marcos;ZAG;64;1
Edu Ribeiro;ZAG;62;0.8
Emanuel Brítez;ZAG;71;0.5
Edenilson;ZAG;62;0.5
Camutanga;ZAG;66;0.25
Darlan;ZAG;59;
Luan Cândido;LE;72;3
Ramon;LE;71;2
Jamerson;LE;68;0.8
Nathan Mendes;LD;66;1.5
Fabiano;LD;66;1.5
Mateus Silva;LD;65;0.8
Baralhas;VOL;73;2.5
Walace;VOL;71;2
Rúben Ismael;VOL;67;1.2
Dudu;VOL;65;0.6
Caíque Gonçalves;VOL;68;0.5
Zé Vitor;VOL;67;0.75
Matheuzinho;MEI;74;3
Tomás Pochettino;MEI;72;2.5
Emmanuel Martínez;MEI;71;1.2
Renê;PE;73;5
Diego Tarzia;PE;68;2.5
Anderson Pato;PE;57;0.25
Erick;PD;74;4
Ignacio Laquintana;PD;67;1
Lucas Silva;PD;64;0.7
Marinho;PD;68;0.2
Osvaldo;PD;64;0.08
Renato Kayzer;ATA;71;1
Fabri;ATA;65;0.9
Alex Bruno;ATA;60;0.3` },

  { id: 'CAP', name: 'Athletico-PR', c1: '#c8102e', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/679.png', elenco: `
Mycael;GOL;71;5
Santos;GOL;75;0.4
Matheus Soares;GOL;57;
Arthur Dias;ZAG;73;15
Carlos Terán;ZAG;73;4
Juan Felipe Aguirre;ZAG;73;2
Léo;ZAG;67;1.2
Dantas;ZAG;64;0.7
Lucas Esquivel;LE;76;8
Léo Derik;LE;68;3
Claudinho;LE;61;
Gastón Benavídez;LD;74;3.5
Gilberto Junior;LD;66;2.5
Gilberto;LD;73;2.2
Diogo Riquelme;VOL;62;1
Luiz Gustavo;VOL;71;0.2
João Cruz;VOL;71;8
Juan Portilla;VOL;72;5
Felipinho;VOL;66;1
Jádson;VOL;71;1
Alejandro García;VOL;66;0.7
Dudu;MEI;69;7
Bruno Zapelli;MEI;73;4.5
Chiqueti;MEI;67;3
Stiven Mendoza;PE;72;0.6
Kerwin Vargas;PD;73;3.5
Leozinho;PD;71;3
Kevin Viveros;ATA;81;20
Jorge Rivaldo;ATA;67;2
Renan Peixoto;ATA;67;1.5
Renan Viana;ATA;56;0.22` },

  { id: 'CHA', name: 'Chapecoense', c1: '#00843d', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/17776.png', elenco: `
Anderson;GOL;66;0.45
Matheus Aurélio;GOL;58;0.25
Rafael Santos;GOL;60;0.08
Gabriel Werner;GOL;59;
Doma;ZAG;68;1.2
João Paulo;ZAG;65;0.6
Victor Caetano;ZAG;65;0.6
Kauan Faria;ZAG;62;0.3
Rafael Thyere;ZAG;65;0.25
Vinicius Eduardo;ZAG;52;
Mancha;LE;63;0.5
Fernando;LE;64;0.4
Bruno Pacheco;LE;67;0.25
Da Silva;LE;56;
Dudu;LD;63;0.7
Heitor;LD;64;0.45
Everton;LD;66;0.3
Carvalheira;VOL;68;2.5
Camilo;VOL;69;2
Vinicius Balieiro;VOL;63;0.4
Rosivan;VOL;55;
Yago Felipe;VOL;68;1.2
Bruno Matias;VOL;65;0.5
David Antunes;VOL;60;0.2
Robert Santos;MEI;64;1
Max;MEI;62;0.6
Miguel Carvalho;MEI;57;0.32
Giovanni Augusto;MEI;69;0.15
Dylan Borrero;PE;65;1
Maurício Garcez;PE;66;0.8
Kevin Ramírez;PE;65;0.4
Marcinho;PD;69;0.65
Rubens;PD;60;0.5
Bruno Tubarão;PD;63;0.4
Tulio Eduardo;ATA;65;1.5
Franco Rossi;ATA;66;1.5
Yannick Bolasie;ATA;67;0.15` },

  { id: 'CFC', name: 'Coritiba', c1: '#00544e', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/776.png', elenco: `
Pedro Morisco;GOL;73;9
Pedro Rangel;GOL;68;1
Keiller;GOL;64;0.5
Benassi;GOL;50;0.05
Jacy;ZAG;73;3
Tiago Cóser;ZAG;71;1.5
Maicon;ZAG;67;0.1
Rodrigo Moledo;ZAG;66;0.1
Thiago Santos;ZAG;66;0.1
Felipe Jonatan;LE;68;2
Rodrigo Gelado;LE;57;0.3
Bruno Melo;LE;68;0.25
Fabricio Bustos;LD;71;1.8
Lucas Taverna;LD;56;0.5
Tinga;LD;70;0.45
Nicolás Fonseca;VOL;71;3
Tissi;VOL;58;0.6
Richard;VOL;65;0.5
Sebastián Gómez;VOL;72;1.8
Vini Paulista;VOL;65;0.4
Gustavo;MEI;59;0.5
Josué;MEI;72;0.35
Joaquín Lavega;PE;72;6
Breno Lopes;PE;73;3
Brian Ocampo;PE;68;1
Keno;PE;68;0.3
Lucas Ronier;PD;71;6
Fabinho;PD;66;1
Paulo Roberto;ATA;64;1.5
Pedro Rocha;ATA;72;1.5
Renato Marques;ATA;62;1
Rodrigo Rodrigues;ATA;64;0.5
Éberth;ATA;56;0.25` },

  { id: 'REM', name: 'Remo', c1: '#0b1f4b', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/10997.png', elenco: `
Ivan;GOL;63;0.7
Marcelo Rangel;GOL;69;0.05
Ygor Vinhas;GOL;58;0.05
Zé Ivaldo;ZAG;71;1.5
Tchamba;ZAG;69;1
Matheus Felipe;ZAG;62;0.65
Léo Andrade;ZAG;63;0.35
Marllon;ZAG;70;0.35
Cristian Tassano;ZAG;62;0.35
Mayk;LE;65;0.4
Marlon;LE;66;0.3
Edson Kauã;LE;52;
João Lucas;LD;66;1
Matheus Alexandre;LD;66;0.7
Marcelinho;LD;68;0.6
Leonel Picco;VOL;72;2.5
Zé Welison;VOL;69;1
David Braga;VOL;62;0.65
Zé Ricardo;VOL;67;0.5
Edson Fernando;VOL;62;0.4
Patrick;VOL;71;0.4
Franco Catarozzi;VOL;59;0.35
Vitor Bueno;MEI;70;1
Jajá;PE;72;1.5
Jáderson;PE;64;0.6
Antonio Galeano;PD;68;3
Yago Pikachu;PD;71;0.5
Tico;PD;50;
Gabriel Taliari;ATA;69;1.5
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
