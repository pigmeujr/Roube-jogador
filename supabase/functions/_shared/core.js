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

/* =========================================================================
   CLUBES SUL-AMERICANOS — Libertadores e Sul-Americana (modo individual)
   -------------------------------------------------------------------------
   Mesmo formato de data.js: Nome;POSIÇÃO;OVERALL;VALOR (€ mi).
   Elencos do Transfermarkt (temporada 2026). Overall calculado pelo valor de mercado e idade.
   Estes clubes só aparecem nas copas: não entram no draft nem no modo online.
   ========================================================================= */
const SULA_DATA = [
  { id: 'RIV', name: 'River Plate', country: 'ARG', style: 'posse', c1: '#ffffff', c2: '#e30613', crest: 'https://tmssl.akamaized.net/images/wappen/head/209.png', elenco: `
Thiago Almada;MEI;82;20
Ángel Correa;ATA;80;8
Nicolás Otamendi;ZAG;78;1
Francisco Ortega;LE;78;7
Aníbal Moreno;VOL;78;7
Mauro Arambarri;VOL;78;6
Lucas Beltrán;ATA;77;8
Sebastián Driussi;ATA;77;4.5
Santiago Beltrán;GOL;76;11
Lucas Martínez Quarta;ZAG;76;3.8
Gonzalo Montiel;LD;75;4.5
Giovanni González;LD;75;2
Rafael Santos Borré;ATA;75;3.5
Lautaro Rivero;ZAG;74;6
Fausto Vera;VOL;74;4.5
Tomás Galván;MEI;74;4
Marcos Acuña;LE;73;1
Tobías Andrada;VOL;73;10
Juan Carlos Portillo;ZAG;72;3.2
Ezequiel Centurión;GOL;68;1.2
Tobías Ramírez;ZAG;68;3.5
Juan Cruz Meza;MEI;64;1.8
Agustín Ruberto;ATA;64;1.7
Lautaro Pereyra;VOL;61;0.7
Facundo González;ZAG;56;0.3
Lucas Silva;VOL;56;0.3` },

  { id: 'BOC', name: 'Boca Juniors', country: 'ARG', style: 'pressao', c1: '#00338d', c2: '#fcd116', crest: 'https://tmssl.akamaized.net/images/wappen/head/189.png', elenco: `
Leandro Paredes;VOL;79;5
Sebastián Villa;PE;78;6
Miguel Merentiel;ATA;77;4.5
Ayrton Costa;ZAG;76;5
Santiago Ascacíbar;VOL;76;5.5
Enner Valencia;ATA;76;1
Agustín Marchesín;GOL;75;0.5
Lautaro Blanco;LE;75;4
Leandro Lozano;LD;75;4
Milton Delgado;VOL;75;10
Adam Bareiro;ATA;75;3.5
Álvaro Montero;GOL;74;2.5
Lautaro Di Lollo;ZAG;74;7
Tomás Aranda;MEI;74;12
Tomás Belmonte;VOL;73;3
Milton Giménez;ATA;73;2
Malcom Braida;LE;72;2.5
Williams Alarcón;VOL;72;2.8
Carlos Palacios;MEI;72;3
Leonel Flores;PD;72;8
Marco Pellegrino;ZAG;71;3.5
Facundo Herrera;ZAG;70;5
Rodrigo Battaglia;VOL;70;0.5
Alan Velasco;PE;70;2.8
Dylan Gorosito;LD;68;3.5
Leandro Brey;GOL;67;1.5
Ángel Romero;PD;67;0.3
Nicolás Figal;ZAG;64;0.25
Camilo Rey Domenech;VOL;62;1.2
Matías Satas;ZAG;62;1
Juan Ramírez;VOL;62;0.15
Javier García;GOL;60;0.03` },

  { id: 'RAC', name: 'Racing', country: 'ARG', style: 'pressao', c1: '#5fb4e5', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/1444.png', elenco: `
Adrián Martínez;ATA;77;2
Facundo Cambeses;GOL;76;5
Gastón Lodico;VOL;74;3.8
Valentín Carboni;MEI;74;7
Matko Miljevic;MEI;74;4
Matías Zaracho;MEI;74;3.5
Marco Di Césare;ZAG;73;5
Nazareno Colombo;ZAG;73;2.8
Matías Pérez;ZAG;73;2.7
Juan Barinaga;LD;72;2.8
Leonel Pérez;VOL;72;5.5
Tomás Conechny;PE;72;2.5
Duván Vergara;PE;72;1.8
Alfonso Espino;LE;71;0.6
Ezequiel Cannavo;LD;71;3
Ulises Ortegoza;VOL;70;1.8
Lautaro Díaz;ATA;70;1.5
Matías Tagliamonte;GOL;68;1.2
Matías Kranevitter;VOL;68;0.6
Ignacio Rodríguez;LE;66;1.2
Elías Torres;ATA;66;0.85
Adrián Fernández;MEI;65;0.7
Alan Forneris;VOL;62;0.6
Mateo Martínez;ZAG;61;0.8
Alejandro Tello;MEI;58;0.4
Leandro Córdoba;PD;58;0.3
Gonzalo Escudero;ZAG;50;0.05` },

  { id: 'EST', name: 'Estudiantes', country: 'ARG', style: 'contra', c1: '#e30613', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/288.png', elenco: `
Fernando Muslera;GOL;79;0.7
Tomás Palacios;ZAG;76;8
Tiago Palacios;PD;74;4.5
Eros Mancuso;LD;73;2.8
Edwuin Cetré;PE;73;3
Joaquín Correa;ATA;73;1.5
Santiago Arzamendia;LE;72;2.3
Eric Meza;LD;72;2.5
Jalil Elías;VOL;72;1.8
Ezequiel Piovi;VOL;72;0.8
Alexis Castro;VOL;72;1.2
Baltasar Rodríguez;MEI;72;4
Brian Aguirre;PE;71;3
Santiago Núñez;ZAG;70;2
Gastón Benedetti;LE;70;2
Miguel Monsalve;MEI;70;3.5
Gabriel Neves;VOL;69;1.3
Joaquín Tobio Burgos;PE;69;3.2
Leandro González Pírez;ZAG;68;0.35
Fabricio Pérez;PD;68;3.5
Adolfo Gaich;ATA;67;1
Guido Carrillo;ATA;67;0.3
Marcos Rojo;ZAG;66;0.13
Lucas Alario;ATA;66;0.25
José Sosa;MEI;65;0.05
Fabricio Iacovich;GOL;62;0.5
Bautista Kociubinski;VOL;62;0.35
Rodrigo Borzone;GOL;55;
Ramiro Funes Mori;ZAG;55;0.03
Valente Pierani;ZAG;54;0.2
Joaquín Pereyra;LE;50;0.03` },

  { id: 'VEL', name: 'Vélez Sarsfield', country: 'ARG', style: 'posse', c1: '#ffffff', c2: '#0047ab', crest: 'https://tmssl.akamaized.net/images/wappen/head/1029.png', elenco: `
Diego Valdés;MEI;76;2.8
Ronaldo Martínez;ATA;76;4
Emanuel Mammana;ZAG;74;2.5
Tomás Marchiori;GOL;73;2
Elías Gómez;LE;72;1.2
Joaquín García;LD;72;3
Claudio Baeza;VOL;72;1.2
Facundo Sanguinetti;GOL;71;2.5
Lisandro Magallán;ZAG;71;1
Lucas Robertone;VOL;71;2
Thiago Silvero;ZAG;70;5
Manuel Lanzini;MEI;70;0.9
Leo Cristaldo;ZAG;69;4
Matías Pellegrini;PD;69;1.7
Rodrigo Aliendro;VOL;68;0.33
Álex Verón;PD;64;1.5
Jano Gordon;LD;63;1
Thiago Aguirre;ATA;62;1
Luca Feler;MEI;61;0.7
Dilan Godoy;ATA;61;0.7
Franco Villalba;GOL;53;
Agustín Cortez;GOL;53;
Simón Prima;PD;53;
Álvaro Busso;GOL;50;0.1
Joaquín Vaquero;LE;50;0.03
Matías Arias;MEI;50;0.05` },

  { id: 'IND', name: 'Independiente', country: 'ARG', style: 'direto', c1: '#d00000', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/1234.png', elenco: `
Santiago Arias;LD;74;1.2
Santiago Montiel;PD;74;4
Rodrigo Rey;GOL;73;1
Iván Marcone;VOL;72;0.4
Matías Abaldo;PE;72;5
Santiago Mele;GOL;71;2
Sebastián Valdez;ZAG;71;1.5
Chimy Ávila;ATA;71;1
Facundo Zabala;LE;70;1.8
Iván Morales;ATA;70;1.5
Leonardo Godoy;LD;69;1
Maximiliano Meza;PD;69;0.7
Franco Calderón;ZAG;68;1.2
Lautaro Millán;MEI;68;2.5
Nahuel Banegas;LE;67;0.75
Luciano Cabral;MEI;67;0.75
Mateo Pérez Curci;MEI;66;2.5
Juan Miguel Arrayago;ZAG;65;2
Juan Fedorco;ZAG;65;0.7
David Martínez;VOL;64;1.2
Joaquín Blázquez;GOL;58;0.15
Imanol Machuca;PD;58;
Josias Palais;MEI;56;0.3
Jonathan De Irastorza;LE;54;0.13
Rodrigo Márquez;PE;54;0.1
Joel Medina;VOL;50;0.05
Felipe Tempone;ATA;50;0.1` },

  { id: 'TAL', name: 'Talleres', country: 'ARG', style: 'contra', c1: '#002b5c', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/3938.png', elenco: `
Franco Cristaldo;MEI;75;3.5
Matías Galarza;VOL;74;5.5
Ezequiel Unsain;GOL;73;2
Rick;PE;72;2.5
Santiago Fernández;ZAG;71;4.5
Federico Fattori;VOL;71;0.6
Matías Catalán;ZAG;70;0.5
Diego Valoyes;PD;70;1.2
Agustín Álvarez;ATA;70;2
Román Riquelme;ZAG;68;1.7
Alexandro Maidana;LE;68;2.5
Augusto Schott;LD;67;1.2
Valentín Fascendini;ZAG;66;1.3
Gabriel Báez;LE;66;0.6
Juan Sforza;VOL;66;1.3
Valentín Dávila;ATA;64;1.5
Valentín Depietri;PE;63;0.5
Mateo Cáceres;VOL;62;0.5
Timoteo Chamorro;LD;58;0.4
Santino Barbi;GOL;56;0.2
Tomás Olmos;LD;55;0.15
Thiago Baroni;ZAG;53;
Gonzalo Nuccio;ZAG;53;
Bruno Trey;VOL;50;0.03
Matías Gómez;VOL;50;0.08
Lautaro Ortiz;MEI;50;0.1
Ignacio Alastra;PD;50;0.05
Emiliano Chiavassa;PD;50;0.03` },

  { id: 'PEN', name: 'Peñarol', country: 'URU', style: 'direto', c1: '#111111', c2: '#fcd116', crest: 'https://tmssl.akamaized.net/images/wappen/head/861.png', elenco: `
Leonardo Fernández;MEI;75;4
Matías Arezo;ATA;72;4
Nicolás Fernández;VOL;71;2
Nahuel Herrera;ZAG;69;3
Lucas Ferreira;ZAG;69;1.5
Germán Pezzella;ZAG;69;0.4
Eric Remedi;VOL;69;1
Diego Laxalt;LE;67;0.5
Eduardo Darias;VOL;67;1
Leonel Jaime;PE;67;3
Jonathan Rodríguez;ATA;67;0.5
Washington Aguerre;GOL;66;0.4
Thiago Espinosa;LE;66;1.5
Jesús Trindade;VOL;66;0.4
Luis Angulo;PE;66;1.5
Mauricio Lemos;ZAG;65;0.5
Javier Cabrera;PD;65;0.2
Facundo Batista;ATA;65;0.6
Abel Hernández;ATA;64;0.1
Sebastián Britos;GOL;63;0.05
Franco Romero;ZAG;63;0.3
Leandro Umpiérrez;MEI;63;1
Maximiliano Olivera;LE;62;0.1
Lucas Hernández;LE;62;0.1
Franco González;MEI;57;0.25
Stiven Muhlethaler;MEI;56;0.3
Brian Barboza;LD;55;0.25
Gonzalo Gelini;PD;55;0.25
Brandon Álvarez;PE;53;
Facundo Álvez;ZAG;50;0.1
Ignacio Alegre;LD;50;0.05
Tomás Olase;VOL;50;0.05
Luciano González;ATA;50;0.05` },

  { id: 'NAC', name: 'Nacional', country: 'URU', style: 'pressao', c1: '#ffffff', c2: '#0038a8', crest: 'https://tmssl.akamaized.net/images/wappen/head/866.png', elenco: `
Gastón Martirena;LD;74;4
Maxi Gómez;ATA;73;2
Maximiliano Silvera;ATA;70;1.7
Francisco Calvo;ZAG;69;0.4
Sebastián Coates;ZAG;69;0.25
Luciano Boggio;VOL;68;1.2
Emiliano Ancheta;LD;67;1
Tomás Verón Lupi;PD;66;0.9
Luis Mejía;GOL;64;0.15
Alexis Martín Arias;GOL;64;0.15
Nicolás Rodríguez;LD;64;0.15
Bruno Zuculini;VOL;64;0.25
Lucas Rodríguez;VOL;64;0.25
Rubén Botta;MEI;64;0.1
Alejandro Martínez;PE;64;0.5
Camilo Cándido;LE;63;0.3
Santiago Silva;VOL;62;0.8
Agustín Rogel;ZAG;62;0.3
Benjamín Núñez;LE;61;0.38
Tiziano Correa;ATA;60;0.45
Ignacio Suárez;GOL;59;0.25
Agustín Dos Santos;VOL;58;0.45
Tomás Viera;ZAG;57;0.35
Rodrigo Martínez;PE;56;0.3
Pavel Núñez;ATA;56;0.3
Nahuel Gelos;PD;55;0.15
Luciano Rodríguez;ZAG;53;
Juan Ignacio García;VOL;53;0.15
Luciano Gonzalez;VOL;50;0.05` },

  { id: 'OLI', name: 'Olimpia', country: 'PAR', style: 'direto', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/629.png', elenco: `
Gabriel Ávalos;ATA;75;0.75
Richard Sánchez;VOL;73;2
Mateo Gamarra;ZAG;70;2
Rubén Lezcano;MEI;70;3.5
Gustavo Vargas;ZAG;69;1.5
Braian Romero;ATA;68;0.35
Gastón Olveira;GOL;67;0.5
Richard Ortiz;VOL;67;0.15
Iván Leguizamón;PE;67;1.5
Rodney Redes;PD;67;1.2
Alan Rodríguez;LE;66;1
Juan Fernando Alfaro;VOL;66;1
Sebastián Ferreira;ATA;66;0.8
Juan Vera;ZAG;65;0.6
Esteban Matus;LE;65;1
Tim Payne;LD;65;0.35
César Miño;PD;65;2
Derlis González;ATA;65;0.35
Sebastián Lentinelly;GOL;64;0.5
César Olmedo;LD;64;0.8
Raúl Cáceres;LD;64;0.15
Alex Franco;VOL;64;0.6
Bryan Bentaberry;ZAG;63;0.45
Fernando Cardozo;PD;63;0.5
Javier Dominguez;VOL;62;0.45
Eduardo Delmas;MEI;62;1.2
Tiago Caballero;ATA;62;0.8
Pedro Zarza;PE;62;1
Romeo Benítez;PE;62;0.5
Manuel Romero;PD;62;0.35
Sebastián Quintana;VOL;61;0.38
Hugo Sandoval;ATA;60;0.25
Lucas Verza;GOL;59;0.2
Franco Alfonso;PD;59;0.28` },

  { id: 'CCP', name: 'Cerro Porteño', country: 'PAR', style: 'pressao', c1: '#00205b', c2: '#c8102e', crest: 'https://tmssl.akamaized.net/images/wappen/head/1214.png', elenco: `
Pablo Vegetti;ATA;72;0.3
Manuel Roffo;GOL;71;2.5
Lucas Quintana;ZAG;71;4
Agustín Almendra;VOL;70;2
Lucas Merolla;ZAG;69;1
Gustavo Velázquez;ZAG;69;0.4
Mateo Klimowicz;MEI;69;1.6
Ignacio Aliseda;PE;69;1.8
Cecilio Domínguez;PD;69;0.7
Piris da Motta;VOL;68;0.6
Blas Riveros;LE;67;1
Fabricio Domínguez;LD;67;1
Iván Ramírez;LD;67;0.65
Jorge Morel;VOL;67;1
Gastón Giménez;VOL;67;0.3
Cristhian Paredes;VOL;67;1
Roberto Fernández;GOL;66;0.1
Derlis Rodríguez;PE;66;0.75
Gabriel Aguayo;PD;66;1.8
Juan Iturbe;ATA;66;0.4
Jonatan Torres;ATA;66;0.8
Ariel Gamarra;VOL;64;0.9
Abel Luciatti;ZAG;63;0.2
Guillermo Benítez;LE;63;0.23
Santiago Mosquera;PE;63;0.35
Alexis Cañete;ZAG;62;0.6
Marcelo Chaparro;LE;62;0.9
Sergio Araujo;ATA;62;0.1
Ángel Martínez;GOL;60;0.35
César Bobadilla;VOL;60;0.6
Carlos Franco;MEI;59;0.5
Amín Cristaldo;VOL;54;0.2
Carlos Chena;VOL;53;
Freddy Noguera;ATA;52;0.1` },

  { id: 'LIB', name: 'Libertad', country: 'PAR', style: 'contra', c1: '#111111', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/9875.png', elenco: `
Robert Rojas;ZAG;70;1.2
Agustín Manzur;VOL;70;2
Lorenzo Melgarejo;ATA;70;0.28
Rodrigo Morínigo;GOL;67;0.9
Néstor Giménez;LE;67;1
Matías Espinoza;LE;67;0.9
Gilberto Flores;ZAG;66;1.2
Álvaro Campuzano;VOL;66;0.6
Lucas Sanabria;VOL;66;0.8
Federico Carrizo;MEI;66;0.23
Hugo Fernández;PE;66;0.7
Iván Franco;PD;66;1
Luciano Nequecaur;ATA;66;0.23
Nicolás Freire;ZAG;65;0.3
Alan Benítez;LD;65;0.3
Hernesto Caballero;VOL;65;0.2
Elvio Vera;PE;65;0.75
Iván Ramírez;ATA;65;1.4
Rodrigo Villalba;PD;64;1.8
Gustavo Aguilar;ATA;63;0.5
Alexis Fretes;LE;62;0.8
Marcelo Fernández;PD;62;0.4
Amín Molinas;VOL;62;0.6
Estiven Villalba;LD;61;0.8
Joaquín Bogarín;MEI;61;0.8
Thiago Fernández;ZAG;59;0.5
Rodrigo Acuña;ATA;59;0.5
Ángel González;GOL;58;0.2
Pedro Villalba;PE;58;0.4
Victor Rojas;GOL;52;0.1
Christian Martínez;VOL;52;0.1` },

  { id: 'COL', name: 'Colo-Colo', country: 'CHI', style: 'posse', c1: '#ffffff', c2: '#111111', crest: 'https://tmssl.akamaized.net/images/wappen/head/2433.png', elenco: `
Vozinha;GOL;77;0.5
Maximiliano Romero;ATA;72;2.5
Javier Correa;ATA;72;0.75
Víctor Méndez;VOL;70;1.5
Claudio Aquino;MEI;70;0.5
Arturo Vidal;VOL;69;0.18
Fernando de Paul;GOL;66;0.25
Jonathan Villagra;ZAG;66;1
Tomás Alarcón;VOL;66;0.7
Álvaro Madrid;VOL;66;0.6
Erick Wiemberg;LE;65;0.35
Iván Román;ZAG;64;1.5
Joaquín Sosa;ZAG;64;0.9
Leandro Hernández;MEI;64;1.2
Javier Méndez;ZAG;63;0.35
Diego Ulloa;LE;63;0.75
Matías Fernández;LD;63;0.3
Lautaro Pastrán;MEI;62;0.6
Marcos Bolados;PD;62;0.28
Jeyson Rojas;LD;62;0.5
Francisco Marchant;PD;61;0.7
Gabriel Maureira;GOL;59;0.5
Yastin Cuevas;ATA;58;0.4
Miguel Toledo;ZAG;55;
Bastián Silva;VOL;55;0.15
Eduardo Villanueva;GOL;50;0.05` },

  { id: 'UCH', name: 'Universidad de Chile', country: 'CHI', style: 'pressao', c1: '#003399', c2: '#d52b1e', crest: 'https://tmssl.akamaized.net/images/wappen/head/1037.png', elenco: `
Fabián Hormazábal;LD;72;1.8
Javier Altamirano;MEI;71;2
Igor Lichnovsky;ZAG;70;0.8
Charles Aránguiz;VOL;70;0.3
Juan Martín Lucero;ATA;70;0.5
Matías Zaldivia;ZAG;68;0.35
Octavio Rivero;ATA;68;0.35
Gabriel Castellón;GOL;67;0.5
Marcelo Morales;LE;67;1.5
Israel Poblete;VOL;67;0.75
Eduardo Vargas;ATA;67;0.18
Nicolás Ramírez;ZAG;66;0.8
Maximiliano Guerrero;PD;66;1
Tobías Reinhart;VOL;65;0.7
Cristopher Toselli;GOL;63;0.05
Nicolás Fernández;LD;63;0.4
Agustín Arce;MEI;63;1
Ignacio Vásquez;PE;61;0.7
Marcelo Díaz;VOL;60;0.03
Bianneider Tamayo;ZAG;59;0.38
Lucas Barrera;VOL;58;0.4
Diego Vargas;LE;54;0.2
Gonzalo Reyna;PD;50;0.1` },

  { id: 'ANA', name: 'Atlético Nacional', country: 'COL', style: 'posse', c1: '#00843d', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/8172.png', elenco: `
James Rodríguez;MEI;76;1.5
Franco Armani;GOL;72;0.2
Juan Manuel Rengifo;MEI;72;5
Cristian Arango;ATA;72;1.8
Jorman Campuzano;VOL;71;1.5
Alfredo Morelos;ATA;71;1.5
Matheus Uribe;VOL;69;0.4
William Tesillo;ZAG;68;0.2
Andrés Felipe Román;LD;68;0.8
Elías Cabrera;MEI;68;1.8
Edwin Cardona;MEI;67;0.45
Marlos Moreno;PE;67;0.7
Ian Poveda;PD;67;1.2
Andrés Reyes;ZAG;66;0.8
Juan Zapata;VOL;66;0.9
Andrés Sarmiento;PE;66;0.8
Milton Casco;LE;65;0.08
Kevin Parra;PE;64;0.8
César Haydar;ZAG;63;0.55
Samuel Velásquez;LE;63;0.65
Nicolás Rodríguez;PD;63;0.9
Néider Parra;ZAG;62;0.8
Luis Marquinez;GOL;60;0.3
Yeicar Perlaza;LD;60;0.3
Elkin Rivero;VOL;55;0.25
Felipe Marín;VOL;54;0.2
Xavi Ríos;LD;53;
Emmanuel Benítez;PD;53;` },

  { id: 'JUN', name: 'Junior', country: 'COL', style: 'direto', c1: '#d50032', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/11854.png', elenco: `
Luis Muriel;ATA;71;0.6
Cristian Barrios;PD;68;1.2
Jean Carlos Pestaña;ZAG;67;0.9
Jermein Peña;ZAG;67;0.9
Juan David Ríos;VOL;67;0.3
Jesús Rivas;VOL;67;0.9
Francisco Fydriszewski;ATA;67;0.45
Mauro Silveira;GOL;66;1
Yeison Suárez;LE;66;0.8
Edwin Herrera;LD;66;0.7
Jannenson Sarmiento;MEI;66;0.7
Joel Canchimbo;PD;66;1.8
Guillermo Celis;VOL;65;0.3
Deiber Caicedo;PE;65;0.7
Bryan Castrillón;PE;65;0.6
Yimmi Chará;PD;65;0.2
Guillermo Paiva;ATA;65;0.6
Teófilo Gutiérrez;ATA;65;0.05
Jefersson Martínez;GOL;64;0.25
Daniel Rivera;ZAG;64;0.55
Kevin Pérez;PD;63;0.45
Fabián Ángel;VOL;62;0.35
Pablo Ortiz;ZAG;60;0.25
Harold Rivera;VOL;60;0.1
Daniel Socarrás;LD;53;
Andrés Shmalbach;VOL;53;
Jaime Acosta;GOL;50;0.05` },

  { id: 'LDU', name: 'LDU Quito', country: 'EQU', style: 'contra', c1: '#ffffff', c2: '#d50032', crest: 'https://tmssl.akamaized.net/images/wappen/head/9855.png', elenco: `
Gonzalo Valle;GOL;73;2
Lucas Rodríguez;MEI;71;2
Marcelo Weigandt;LD;69;1.7
Fernando Cornejo;VOL;69;1
Ricardo Adé;ZAG;68;0.2
José Quintero;LD;68;0.2
Janner Corozo;PD;68;0.8
Michael Estrada;ATA;68;0.9
Deyverson;ATA;68;0.35
Luis Segovia;ZAG;67;1
José Carabalí;LE;67;0.85
Leonel Quiñónez;LE;67;0.45
Iván Zambrano;VOL;67;0.9
Gabriel Villamíl;VOL;67;1.2
Cristian Tobar;VOL;67;1.2
Alexander Alvarado;PE;67;1
Alexander Domínguez;GOL;66;0.1
Richard Mina;ZAG;66;0.8
Yerlin Quiñónez;PE;66;1
Jesús Pretell;VOL;64;0.5
Gian Franco Allala;ZAG;63;0.4
Josué Cuero;LD;62;0.35
Juanse Rodríguez;VOL;62;1
Kevin Velasco;PE;62;0.3
Sebastián González;VOL;59;0.25
Alexis Villa;GOL;58;0.15
Ederson Castillo;VOL;56;0.3
Ruddy Mina;ATA;53;
Paúl Durán;PD;52;0.1
Patrick Ortíz;ZAG;50;0.03` },

  { id: 'IDV', name: 'Independiente del Valle', country: 'EQU', style: 'posse', c1: '#111111', c2: '#0057b8', crest: 'https://tmssl.akamaized.net/images/wappen/head/19309.png', elenco: `
Patrik Mercado;MEI;73;5
Aldair Quintana;GOL;71;1
Jordy Alcívar;VOL;71;2
Hugo Quintana;VOL;71;2.5
Matías Perelló;PD;71;2.5
Júnior Sornoza;MEI;70;0.9
Carlos González;ATA;70;0.9
Layan Loor;LE;69;1.5
Daykol Romero;LD;69;1.5
Emerson Pata;PE;69;3
Ronald Briones;PE;69;1.5
Djorkaeff Reasco;ATA;68;1.2
Guido Villar;GOL;67;1
Mateo Carabajal;ZAG;67;0.9
Gustavo Cortez;LE;67;0.9
Jhegson Méndez;VOL;67;0.9
Aron Rodríguez;PE;67;1
Richard Schunke;ZAG;66;0.25
Jhon Espinoza;LD;65;0.6
Juan Viacava;ZAG;64;0.5
Andy Velasco;ZAG;64;0.5
Juan Cazares;MEI;64;0.15
Jean Arroyo;MEI;62;0.5
Youri Ochoa;VOL;61;0.5
Luis Zárate;ZAG;60;0.25
Steven Góngora;PE;58;0.2
Yandri Vásquez;ATA;55;0.25
Miguel Peralta;GOL;53;
Aníbal Gómez;ZAG;52;0.13` },

  { id: 'UNI', name: 'Universitario', country: 'PER', style: 'contra', c1: '#f5f0e1', c2: '#8b0000', crest: 'https://tmssl.akamaized.net/images/wappen/head/6593.png', elenco: `
Gianluca Lapadula;ATA;71;0.38
Anderson Santamaría;ZAG;69;0.4
Jairo Concha;VOL;69;1.4
Andy Polo;MEI;69;0.65
Álex Valera;ATA;69;1
Williams Riveros;ZAG;68;0.33
Piero Quispe;MEI;67;1.2
Lisandro Alzugaray;PD;67;0.15
Edison Flores;ATA;67;0.5
Diego Romero;GOL;66;1
Matías Di Benedetto;ZAG;66;0.23
César Inga;LE;66;1.2
Jorge Gutiérrez;LE;66;0.7
Horacio Calcaterra;VOL;66;0.13
José Rivera;ATA;66;0.7
Miguel Vargas;GOL;65;0.45
Caín Fara;ZAG;64;0.25
Aldo Corzo;ZAG;64;0.1
Adrián Quiroz;VOL;64;0.5
Jorge Murrugarra;VOL;63;0.45
Juan Manuel Requena;VOL;63;0.4
Jordan Guivin;VOL;63;0.4
Bryan Reyna;PE;63;0.4
Héctor Fértoli;PE;63;0.33
Sebastian Flores;VOL;55;
Fabián Cabanillas;MEI;55;
Diogo Vásquez;VOL;53;
Christopher Loayza;PE;53;
Jhon Guzmán;ATA;53;
Jhefferson Rodríguez;GOL;50;0.08
Nicolás Rengifo;ATA;50;0.03` },

  { id: 'BOL', name: 'Bolívar', country: 'BOL', style: 'direto', c1: '#5bc2e7', c2: '#ffffff', crest: 'https://tmssl.akamaized.net/images/wappen/head/6878.png', elenco: `
Xavier Arreaga;ZAG;68;0.55
Bruno Miranda;ATA;67;1
Leonel Justiniano;VOL;66;0.23
Carlos Melgar;MEI;66;0.38
José Sagredo;ZAG;65;0.35
Dairon Asprilla;PD;65;0.2
Dorny Romero;ATA;65;0.65
Martín Cauteruccio;ATA;65;0.08
Jesús Sagredo;LD;64;0.25
John García;MEI;64;0.6
Pato Rodríguez;PE;64;0.1
Carlos Lampe;GOL;63;0.05
Santiago Echeverría;ZAG;63;0.08
Robson Matheus;VOL;63;0.75
Billy Arce;PE;63;0.4
Erwin Saavedra;MEI;62;0.28
Jhon Velásquez;MEI;62;0.6
Damián Batallini;PD;62;0.25
Diego Méndez;GOL;62;0.05
Luis Paz;LD;62;0.65
Ervin Vaca;VOL;62;0.65
Leonardo Zabala;ZAG;61;0.4
Escleizon Freita;LD;60;0.65
Carlos Sejas;VOL;60;0.4
Lucas Chávez;MEI;60;0.3
Fernando Mena;ZAG;55;0.25
Matías Galindo;VOL;55;0.25
Juan José López;GOL;53;0.18
Heiden Butrón;LE;50;0.03
Anderson Ayhuana;VOL;50;0.08` },
];
/* Fotos (Transfermarkt) */
const SULA_PHOTOS = {
  'RIV:santiago-beltran': 'https://img.a.transfermarkt.technology/portrait/big/1138089-1762437740.png?lm=4711',
  'RIV:ezequiel-centurion': 'https://img.a.transfermarkt.technology/portrait/big/626917-1724872105.JPEG?lm=4711',
  'RIV:lautaro-rivero': 'https://img.a.transfermarkt.technology/portrait/big/1261395-1762437856.png?lm=4711',
  'RIV:lucas-martinez-quarta': 'https://img.a.transfermarkt.technology/portrait/big/373373-1762437997.png?lm=4711',
  'RIV:tobias-ramirez': 'https://img.a.transfermarkt.technology/portrait/big/1000684-1720122098.png?lm=4711',
  'RIV:juan-carlos-portillo': 'https://img.a.transfermarkt.technology/portrait/big/830842-1762438107.png?lm=4711',
  'RIV:nicolas-otamendi': 'https://img.a.transfermarkt.technology/portrait/big/54781-1669835534.jpg?lm=4711',
  'RIV:francisco-ortega': 'https://img.a.transfermarkt.technology/portrait/big/553663-1784897892.png?lm=4711',
  'RIV:marcos-acuna': 'https://img.a.transfermarkt.technology/portrait/big/60410-1762438025.png?lm=4711',
  'RIV:gonzalo-montiel': 'https://img.a.transfermarkt.technology/portrait/big/402733-1668181612.jpg?lm=4711',
  'RIV:giovanni-gonzalez': 'https://img.a.transfermarkt.technology/portrait/big/339699-1753530559.png?lm=4711',
  'RIV:anibal-moreno': 'https://img.a.transfermarkt.technology/portrait/big/642758-1746577695.jpg?lm=4711',
  'RIV:fausto-vera': 'https://img.a.transfermarkt.technology/portrait/big/491701-1558510727.png?lm=4711',
  'RIV:lucas-silva': 'https://img.a.transfermarkt.technology/portrait/big/1418875-1793709790.jpg?lm=4711',
  'RIV:tobias-andrada': 'https://img.a.transfermarkt.technology/portrait/big/1384266-1758286510.jpg?lm=4711',
  'RIV:mauro-arambarri': 'https://img.a.transfermarkt.technology/portrait/big/290249-1669365106.jpg?lm=4711',
  'RIV:lautaro-pereyra': 'https://img.a.transfermarkt.technology/portrait/big/1264645-1785158021.jpg?lm=4711',
  'RIV:thiago-almada': 'https://img.a.transfermarkt.technology/portrait/big/576028-1773174386.jpg?lm=4711',
  'RIV:tomas-galvan': 'https://img.a.transfermarkt.technology/portrait/big/893850-1727449987.jpg?lm=4711',
  'RIV:juan-cruz-meza': 'https://img.a.transfermarkt.technology/portrait/big/1231221-1762438375.png?lm=4711',
  'RIV:angel-correa': 'https://img.a.transfermarkt.technology/portrait/big/266807-1701212448.jpg?lm=4711',
  'RIV:lucas-beltran': 'https://img.a.transfermarkt.technology/portrait/big/628366-1692881138.jpg?lm=4711',
  'RIV:sebastian-driussi': 'https://img.a.transfermarkt.technology/portrait/big/294853-1709367014.jpg?lm=4711',
  'RIV:rafael-santos-borre': 'https://img.a.transfermarkt.technology/portrait/big/323831-1663064975.jpg?lm=4711',
  'RIV:agustin-ruberto': 'https://img.a.transfermarkt.technology/portrait/big/1000688-1721920782.png?lm=4711',
  'BOC:alvaro-montero': 'https://img.a.transfermarkt.technology/portrait/big/292985-1785758895.png?lm=4711',
  'BOC:leandro-brey': 'https://img.a.transfermarkt.technology/portrait/big/982633-1739888426.jpg?lm=4711',
  'BOC:agustin-marchesin': 'https://img.a.transfermarkt.technology/portrait/big/54534-1739888548.jpg?lm=4711',
  'BOC:javier-garcia': 'https://img.a.transfermarkt.technology/portrait/big/7966-1739888779.jpg?lm=4711',
  'BOC:lautaro-di-lollo': 'https://img.a.transfermarkt.technology/portrait/big/1019744-1739889666.jpg?lm=4711',
  'BOC:ayrton-costa': 'https://img.a.transfermarkt.technology/portrait/big/842910-1739889633.jpg?lm=4711',
  'BOC:facundo-herrera': 'https://img.a.transfermarkt.technology/portrait/big/1291698-1787730598.jpg?lm=4711',
  'BOC:marco-pellegrino': 'https://img.a.transfermarkt.technology/portrait/big/776303-1695024223.jpg?lm=4711',
  'BOC:matias-satas': 'https://img.a.transfermarkt.technology/portrait/big/1243852-1762504967.jpg?lm=4711',
  'BOC:nicolas-figal': 'https://img.a.transfermarkt.technology/portrait/big/334055-1739889062.jpg?lm=4711',
  'BOC:lautaro-blanco': 'https://img.a.transfermarkt.technology/portrait/big/831161-1739896785.jpg?lm=4711',
  'BOC:malcom-braida': 'https://img.a.transfermarkt.technology/portrait/big/552185-1749583747.jpg?lm=4711',
  'BOC:leandro-lozano': 'https://img.a.transfermarkt.technology/portrait/big/665101-1719942158.png?lm=4711',
  'BOC:dylan-gorosito': 'https://img.a.transfermarkt.technology/portrait/big/1000669-1739900037.jpg?lm=4711',
  'BOC:milton-delgado': 'https://img.a.transfermarkt.technology/portrait/big/1236677-1739899248.jpg?lm=4711',
  'BOC:santiago-ascacibar': 'https://img.a.transfermarkt.technology/portrait/big/423436-1739827128.jpg?lm=4711',
  'BOC:leandro-paredes': 'https://img.a.transfermarkt.technology/portrait/big/166237-1692881087.jpg?lm=4711',
  'BOC:tomas-belmonte': 'https://img.a.transfermarkt.technology/portrait/big/483446-1739897240.jpg?lm=4711',
  'BOC:camilo-rey-domenech': 'https://img.a.transfermarkt.technology/portrait/big/1000671-1739899221.jpg?lm=4711',
  'BOC:rodrigo-battaglia': 'https://img.a.transfermarkt.technology/portrait/big/89297-1739889334.jpg?lm=4711',
  'BOC:williams-alarcon': 'https://img.a.transfermarkt.technology/portrait/big/599552-1739898603.jpg?lm=4711',
  'BOC:juan-ramirez': 'https://img.a.transfermarkt.technology/portrait/big/190756-1633537974.JPG?lm=4711',
  'BOC:tomas-aranda': 'https://img.a.transfermarkt.technology/portrait/big/1322355-1770725367.jpg?lm=4711',
  'BOC:carlos-palacios': 'https://img.a.transfermarkt.technology/portrait/big/571219-1739898808.jpg?lm=4711',
  'BOC:sebastian-villa': 'https://img.a.transfermarkt.technology/portrait/big/493000-1781278600.jpg?lm=4711',
  'BOC:alan-velasco': 'https://img.a.transfermarkt.technology/portrait/big/661154-1739898867.jpg?lm=4711',
  'BOC:leonel-flores': 'https://img.a.transfermarkt.technology/portrait/big/1291699-1789658026.jpg?lm=4711',
  'BOC:angel-romero': 'https://img.a.transfermarkt.technology/portrait/big/262262-1718340912.jpg?lm=4711',
  'BOC:miguel-merentiel': 'https://img.a.transfermarkt.technology/portrait/big/481367-1739899560.jpg?lm=4711',
  'BOC:adam-bareiro': 'https://img.a.transfermarkt.technology/portrait/big/514120-1740664400.png?lm=4711',
  'BOC:milton-gimenez': 'https://img.a.transfermarkt.technology/portrait/big/730779-1739899590.jpg?lm=4711',
  'BOC:enner-valencia': 'https://img.a.transfermarkt.technology/portrait/big/139503-1781508325.jpg?lm=4711',
  'RAC:facundo-cambeses': 'https://img.a.transfermarkt.technology/portrait/big/435001-1724350941.png?lm=4711',
  'RAC:matias-tagliamonte': 'https://img.a.transfermarkt.technology/portrait/big/552638-1790685739.png?lm=4711',
  'RAC:marco-di-cesare': 'https://img.a.transfermarkt.technology/portrait/big/839029-1724348267.png?lm=4711',
  'RAC:nazareno-colombo': 'https://img.a.transfermarkt.technology/portrait/big/688207-1724348316.png?lm=4711',
  'RAC:matias-perez': 'https://img.a.transfermarkt.technology/portrait/big/744416-1772566334.PNG?lm=4711',
  'RAC:mateo-martinez': 'https://img.a.transfermarkt.technology/portrait/big/1231193-1762504543.jpg?lm=4711',
  'RAC:gonzalo-escudero': 'https://img.a.transfermarkt.technology/portrait/big/1119049-1724351559.png?lm=4711',
  'RAC:ignacio-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/881014-1752787989.jpg?lm=4711',
  'RAC:alfonso-espino': 'https://img.a.transfermarkt.technology/portrait/big/311044-1635328827.jpg?lm=4711',
  'RAC:ezequiel-cannavo': 'https://img.a.transfermarkt.technology/portrait/big/844791-1770650962.jpg?lm=4711',
  'RAC:juan-barinaga': 'https://img.a.transfermarkt.technology/portrait/big/701491-1739896884.jpg?lm=4711',
  'RAC:leonel-perez': 'https://img.a.transfermarkt.technology/portrait/big/839031-1755536662.jpg?lm=4711',
  'RAC:ulises-ortegoza': 'https://img.a.transfermarkt.technology/portrait/big/654814-1771860458.jpg?lm=4711',
  'RAC:matias-kranevitter': 'https://img.a.transfermarkt.technology/portrait/big/240900-1693315007.png?lm=4711',
  'RAC:alan-forneris': 'https://img.a.transfermarkt.technology/portrait/big/1240382-1752788096.jpg?lm=4711',
  'RAC:gaston-lodico': 'https://img.a.transfermarkt.technology/portrait/big/563878-1771007046.png?lm=4711',
  'RAC:valentin-carboni': 'https://img.a.transfermarkt.technology/portrait/big/787618-1753072933.jpg?lm=4711',
  'RAC:matko-miljevic': 'https://img.a.transfermarkt.technology/portrait/big/632797-1755536194.jpg?lm=4711',
  'RAC:matias-zaracho': 'https://img.a.transfermarkt.technology/portrait/big/480774-1752788171.jpg?lm=4711',
  'RAC:adrian-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/877208-1752788304.jpg?lm=4711',
  'RAC:alejandro-tello': 'https://img.a.transfermarkt.technology/portrait/big/1231222-1762504846.jpg?lm=4711',
  'RAC:tomas-conechny': 'https://img.a.transfermarkt.technology/portrait/big/401571-1752788547.jpg?lm=4711',
  'RAC:duvan-vergara': 'https://img.a.transfermarkt.technology/portrait/big/413658-1752788468.jpg?lm=4711',
  'RAC:leandro-cordoba': 'https://img.a.transfermarkt.technology/portrait/big/1515981-1790685866.jpg?lm=4711',
  'RAC:adrian-martinez': 'https://img.a.transfermarkt.technology/portrait/big/598769-1724351256.png?lm=4711',
  'RAC:lautaro-diaz': 'https://img.a.transfermarkt.technology/portrait/big/720294-1774482394.jpg?lm=4711',
  'RAC:elias-torres': 'https://img.a.transfermarkt.technology/portrait/big/1014363-1752788658.jpg?lm=4711',
  'EST:fernando-muslera': 'https://img.a.transfermarkt.technology/portrait/big/58088-1671035581.png?lm=4711',
  'EST:fabricio-iacovich': 'https://img.a.transfermarkt.technology/portrait/big/1050051-1739826397.jpg?lm=4711',
  'EST:rodrigo-borzone': 'https://img.a.transfermarkt.technology/portrait/big/1181926-1739829385.jpg?lm=4711',
  'EST:tomas-palacios': 'https://img.a.transfermarkt.technology/portrait/big/993645-1739282030.jpg?lm=4711',
  'EST:santiago-nunez': 'https://img.a.transfermarkt.technology/portrait/big/959208-1739827145.jpg?lm=4711',
  'EST:leandro-gonzalez-pirez': 'https://img.a.transfermarkt.technology/portrait/big/113130-1644878036.png?lm=4711',
  'EST:valente-pierani': 'https://img.a.transfermarkt.technology/portrait/big/1000685-1739829521.jpg?lm=4711',
  'EST:marcos-rojo': 'https://img.a.transfermarkt.technology/portrait/big/93176-1739889892.jpg?lm=4711',
  'EST:ramiro-funes-mori': 'https://img.a.transfermarkt.technology/portrait/big/11111-1693314815.png?lm=4711',
  'EST:santiago-arzamendia': 'https://img.a.transfermarkt.technology/portrait/big/520947-1739826714.jpg?lm=4711',
  'EST:gaston-benedetti': 'https://img.a.transfermarkt.technology/portrait/big/843156-1739826660.jpg?lm=4711',
  'EST:joaquin-pereyra': 'https://img.a.transfermarkt.technology/portrait/big/1243110-1739829574.jpg?lm=4711',
  'EST:eros-mancuso': 'https://img.a.transfermarkt.technology/portrait/big/888545-1706529917.JPG?lm=4711',
  'EST:eric-meza': 'https://img.a.transfermarkt.technology/portrait/big/830857-1739826759.jpg?lm=4711',
  'EST:jalil-elias': 'https://img.a.transfermarkt.technology/portrait/big/376859-1650231253.JPG?lm=4711',
  'EST:gabriel-neves': 'https://img.a.transfermarkt.technology/portrait/big/454181-1720465312.png?lm=4711',
  'EST:ezequiel-piovi': 'https://img.a.transfermarkt.technology/portrait/big/487346-1718721777.jpg?lm=4711',
  'EST:alexis-castro': 'https://img.a.transfermarkt.technology/portrait/big/364602-1739827158.jpg?lm=4711',
  'EST:bautista-kociubinski': 'https://img.a.transfermarkt.technology/portrait/big/830318-1677497010.JPG?lm=4711',
  'EST:baltasar-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/1015246-1754589720.jpg?lm=4711',
  'EST:miguel-monsalve': 'https://img.a.transfermarkt.technology/portrait/big/828045-1660018898.jpg?lm=4711',
  'EST:jose-sosa': 'https://img.a.transfermarkt.technology/portrait/big/20137-1739827277.jpg?lm=4711',
  'EST:joaquin-tobio-burgos': 'https://img.a.transfermarkt.technology/portrait/big/1298369-1739827596.jpg?lm=4711',
  'EST:edwuin-cetre': 'https://img.a.transfermarkt.technology/portrait/big/470390-1739827349.jpg?lm=4711',
  'EST:brian-aguirre': 'https://img.a.transfermarkt.technology/portrait/big/668549-1739899443.jpg?lm=4711',
  'EST:tiago-palacios': 'https://img.a.transfermarkt.technology/portrait/big/755457-1739827666.jpg?lm=4711',
  'EST:fabricio-perez': 'https://img.a.transfermarkt.technology/portrait/big/1298374-1739829143.jpg?lm=4711',
  'EST:joaquin-correa': 'https://img.a.transfermarkt.technology/portrait/big/227081-1724826843.jpg?lm=4711',
  'EST:adolfo-gaich': 'https://img.a.transfermarkt.technology/portrait/big/608469-1726736444.jpg?lm=4711',
  'EST:guido-carrillo': 'https://img.a.transfermarkt.technology/portrait/big/184672-1739829310.jpg?lm=4711',
  'EST:lucas-alario': 'https://img.a.transfermarkt.technology/portrait/big/193782-1739829234.jpg?lm=4711',
  'VEL:facundo-sanguinetti': 'https://img.a.transfermarkt.technology/portrait/big/870032-1755785095.jpg?lm=4711',
  'VEL:tomas-marchiori': 'https://img.a.transfermarkt.technology/portrait/big/596909-1720644730.jpg?lm=4711',
  'VEL:alvaro-busso': 'https://img.a.transfermarkt.technology/portrait/big/1291030-1758286284.jpg?lm=4711',
  'VEL:franco-villalba': 'https://img.a.transfermarkt.technology/portrait/big/1197895-1720644838.jpg?lm=4711',
  'VEL:thiago-silvero': 'https://img.a.transfermarkt.technology/portrait/big/1285238-1771509951.jpg?lm=4711',
  'VEL:emanuel-mammana': 'https://img.a.transfermarkt.technology/portrait/big/275512-1720645007.jpg?lm=4711',
  'VEL:lisandro-magallan': 'https://img.a.transfermarkt.technology/portrait/big/66736-1583506940.jpg?lm=4711',
  'VEL:leo-cristaldo': 'https://img.a.transfermarkt.technology/portrait/big/1307323-1762855473.jpg?lm=4711',
  'VEL:elias-gomez': 'https://img.a.transfermarkt.technology/portrait/big/302139-1720645277.jpg?lm=4711',
  'VEL:joaquin-vaquero': 'https://img.a.transfermarkt.technology/portrait/big/1290990-1747752814.JPG?lm=4711',
  'VEL:joaquin-garcia': 'https://img.a.transfermarkt.technology/portrait/big/829433-1720645206.jpg?lm=4711',
  'VEL:jano-gordon': 'https://img.a.transfermarkt.technology/portrait/big/1285237-1771509929.jpg?lm=4711',
  'VEL:claudio-baeza': 'https://img.a.transfermarkt.technology/portrait/big/248346-1579704061.png?lm=4711',
  'VEL:lucas-robertone': 'https://img.a.transfermarkt.technology/portrait/big/457221-1732735211.jpg?lm=4711',
  'VEL:rodrigo-aliendro': 'https://img.a.transfermarkt.technology/portrait/big/424045-1693315106.png?lm=4711',
  'VEL:diego-valdes': 'https://img.a.transfermarkt.technology/portrait/big/249776-1691602983.jpg?lm=4711',
  'VEL:manuel-lanzini': 'https://img.a.transfermarkt.technology/portrait/big/135853-1694001401.png?lm=4711',
  'VEL:luca-feler': 'https://img.a.transfermarkt.technology/portrait/big/1516245-1771510655.jpg?lm=4711',
  'VEL:matias-arias': 'https://img.a.transfermarkt.technology/portrait/big/1379347-1771510098.jpg?lm=4711',
  'VEL:matias-pellegrini': 'https://img.a.transfermarkt.technology/portrait/big/606267-1720647401.jpg?lm=4711',
  'VEL:alex-veron': 'https://img.a.transfermarkt.technology/portrait/big/1231224-1771510235.jpg?lm=4711',
  'VEL:ronaldo-martinez': 'https://img.a.transfermarkt.technology/portrait/big/567736-1724876503.jpg?lm=4711',
  'VEL:dilan-godoy': 'https://img.a.transfermarkt.technology/portrait/big/1379348-1771510210.jpg?lm=4711',
  'IND:santiago-mele': 'https://img.a.transfermarkt.technology/portrait/big/320739-1766446350.jpg?lm=4711',
  'IND:rodrigo-rey': 'https://img.a.transfermarkt.technology/portrait/big/166591-1720466412.png?lm=4711',
  'IND:joaquin-blazquez': 'https://img.a.transfermarkt.technology/portrait/big/668996-1558510564.png?lm=4711',
  'IND:juan-miguel-arrayago': 'https://img.a.transfermarkt.technology/portrait/big/1533085-1789387851.jpg?lm=4711',
  'IND:sebastian-valdez': 'https://img.a.transfermarkt.technology/portrait/big/538374-1708009770.JPG?lm=4711',
  'IND:franco-calderon': 'https://img.a.transfermarkt.technology/portrait/big/667616-1637935626.JPG?lm=4711',
  'IND:juan-fedorco': 'https://img.a.transfermarkt.technology/portrait/big/997070-1707925618.JPG?lm=4711',
  'IND:facundo-zabala': 'https://img.a.transfermarkt.technology/portrait/big/660140-1744671858.JPG?lm=4711',
  'IND:nahuel-banegas': 'https://img.a.transfermarkt.technology/portrait/big/697041-1727448913.jpg?lm=4711',
  'IND:jonathan-de-irastorza': 'https://img.a.transfermarkt.technology/portrait/big/1240380-1720466715.png?lm=4711',
  'IND:santiago-arias': 'https://img.a.transfermarkt.technology/portrait/big/120443-1678121461.jpg?lm=4711',
  'IND:leonardo-godoy': 'https://img.a.transfermarkt.technology/portrait/big/369556-1636584822.JPG?lm=4711',
  'IND:david-martinez': 'https://img.a.transfermarkt.technology/portrait/big/1123368-1720465829.png?lm=4711',
  'IND:ivan-marcone': 'https://img.a.transfermarkt.technology/portrait/big/90451-1720466002.png?lm=4711',
  'IND:joel-medina': 'https://img.a.transfermarkt.technology/portrait/big/1298534-1768230150.jpg?lm=4711',
  'IND:lautaro-millan': 'https://img.a.transfermarkt.technology/portrait/big/1240381-1720466864.png?lm=4711',
  'IND:mateo-perez-curci': 'https://img.a.transfermarkt.technology/portrait/big/1298516-1771514503.png?lm=4711',
  'IND:luciano-cabral': 'https://img.a.transfermarkt.technology/portrait/big/322610-1731336665.jpg?lm=4711',
  'IND:matias-abaldo': 'https://img.a.transfermarkt.technology/portrait/big/928647-1743016476.jpg?lm=4711',
  'IND:rodrigo-marquez': 'https://img.a.transfermarkt.technology/portrait/big/909735-1771937730.jpg?lm=4711',
  'IND:santiago-montiel': 'https://img.a.transfermarkt.technology/portrait/big/974336-1720122452.png?lm=4711',
  'IND:maximiliano-meza': 'https://img.a.transfermarkt.technology/portrait/big/282476-1762438125.png?lm=4711',
  'IND:imanol-machuca': 'https://img.a.transfermarkt.technology/portrait/big/829968-1637936125.JPG?lm=4711',
  'IND:ivan-morales': 'https://img.a.transfermarkt.technology/portrait/big/461608-1742329306.jpg?lm=4711',
  'IND:chimy-avila': 'https://img.a.transfermarkt.technology/portrait/big/167721-1773344627.jpg?lm=4711',
  'TAL:ezequiel-unsain': 'https://img.a.transfermarkt.technology/portrait/big/337600-1636413366.JPG?lm=4711',
  'TAL:santino-barbi': 'https://img.a.transfermarkt.technology/portrait/big/1197308-1758546950.jpg?lm=4711',
  'TAL:santiago-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/1106217-1758546891.jpg?lm=4711',
  'TAL:roman-riquelme': 'https://img.a.transfermarkt.technology/portrait/big/909736-1684336489.jpeg?lm=4711',
  'TAL:valentin-fascendini': 'https://img.a.transfermarkt.technology/portrait/big/1149559-1721140195.png?lm=4711',
  'TAL:matias-catalan': 'https://img.a.transfermarkt.technology/portrait/big/237051-1719388533.jpg?lm=4711',
  'TAL:alexandro-maidana': 'https://img.a.transfermarkt.technology/portrait/big/1371519-1755109849.png?lm=4711',
  'TAL:gabriel-baez': 'https://img.a.transfermarkt.technology/portrait/big/376858-1771860305.jpg?lm=4711',
  'TAL:augusto-schott': 'https://img.a.transfermarkt.technology/portrait/big/670566-1771860337.jpg?lm=4711',
  'TAL:timoteo-chamorro': 'https://img.a.transfermarkt.technology/portrait/big/1296330-1771862836.jpg?lm=4711',
  'TAL:tomas-olmos': 'https://img.a.transfermarkt.technology/portrait/big/1126741-1690762110.JPG?lm=4711',
  'TAL:matias-galarza': 'https://img.a.transfermarkt.technology/portrait/big/909737-1771860398.jpg?lm=4711',
  'TAL:juan-sforza': 'https://img.a.transfermarkt.technology/portrait/big/659264-1574073945.jpg?lm=4711',
  'TAL:federico-fattori': 'https://img.a.transfermarkt.technology/portrait/big/357956-1646656039.JPG?lm=4711',
  'TAL:bruno-trey': 'https://img.a.transfermarkt.technology/portrait/big/1296310-1790807647.png?lm=4711',
  'TAL:mateo-caceres': 'https://img.a.transfermarkt.technology/portrait/big/907835-1771862402.jpg?lm=4711',
  'TAL:matias-gomez': 'https://img.a.transfermarkt.technology/portrait/big/1150517-1771862421.jpg?lm=4711',
  'TAL:franco-cristaldo': 'https://img.a.transfermarkt.technology/portrait/big/332259-1684807927.jpg?lm=4711',
  'TAL:lautaro-ortiz': 'https://img.a.transfermarkt.technology/portrait/big/1241455-1771862847.jpg?lm=4711',
  'TAL:rick': 'https://img.a.transfermarkt.technology/portrait/big/645955-1771862496.jpg?lm=4711',
  'TAL:valentin-depietri': 'https://img.a.transfermarkt.technology/portrait/big/697056-1771862528.jpg?lm=4711',
  'TAL:diego-valoyes': 'https://img.a.transfermarkt.technology/portrait/big/413983-1789047366.png?lm=4711',
  'TAL:ignacio-alastra': 'https://img.a.transfermarkt.technology/portrait/big/1378149-1771862651.jpg?lm=4711',
  'TAL:emiliano-chiavassa': 'https://img.a.transfermarkt.technology/portrait/big/1296331-1771862893.jpg?lm=4711',
  'TAL:agustin-alvarez': 'https://img.a.transfermarkt.technology/portrait/big/812625-1704205457.jpg?lm=4711',
  'TAL:valentin-davila': 'https://img.a.transfermarkt.technology/portrait/big/1280274-1771862678.jpg?lm=4711',
  'PEN:washington-aguerre': 'https://img.a.transfermarkt.technology/portrait/big/273203-1746485446.jpg?lm=4711',
  'PEN:sebastian-britos': 'https://img.a.transfermarkt.technology/portrait/big/159772-1738284846.png?lm=4711',
  'PEN:nahuel-herrera': 'https://img.a.transfermarkt.technology/portrait/big/1116154-1721247968.jpg?lm=4711',
  'PEN:lucas-ferreira': 'https://img.a.transfermarkt.technology/portrait/big/750733-1720712923.jpg?lm=4711',
  'PEN:mauricio-lemos': 'https://img.a.transfermarkt.technology/portrait/big/303140-1744073265.jpg?lm=4711',
  'PEN:german-pezzella': 'https://img.a.transfermarkt.technology/portrait/big/113133-1762437810.png?lm=4711',
  'PEN:franco-romero': 'https://img.a.transfermarkt.technology/portrait/big/325454-1721946738.jpeg?lm=4711',
  'PEN:thiago-espinosa': 'https://img.a.transfermarkt.technology/portrait/big/1049404-1749505170.jpg?lm=4711',
  'PEN:diego-laxalt': 'https://img.a.transfermarkt.technology/portrait/big/230552-1721727675.png?lm=4711',
  'PEN:maximiliano-olivera': 'https://img.a.transfermarkt.technology/portrait/big/179757-1721246820.jpg?lm=4711',
  'PEN:lucas-hernandez': 'https://img.a.transfermarkt.technology/portrait/big/250144-1721247617.jpg?lm=4711',
  'PEN:brian-barboza': 'https://img.a.transfermarkt.technology/portrait/big/1339498-1787059334.png?lm=4711',
  'PEN:ignacio-alegre': 'https://img.a.transfermarkt.technology/portrait/big/997823-1773429023.jpeg?lm=4711',
  'PEN:eric-remedi': 'https://img.a.transfermarkt.technology/portrait/big/362364-1742486888.jpg?lm=4711',
  'PEN:jesus-trindade': 'https://img.a.transfermarkt.technology/portrait/big/251773-1717332907.jpg?lm=4711',
  'PEN:nicolas-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/400677-1739373699.JPG?lm=4711',
  'PEN:eduardo-darias': 'https://img.a.transfermarkt.technology/portrait/big/541253-1721246651.jpg?lm=4711',
  'PEN:stiven-muhlethaler': 'https://img.a.transfermarkt.technology/portrait/big/997820-1773429035.jpeg?lm=4711',
  'PEN:leonardo-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/375610-1742487597.jpg?lm=4711',
  'PEN:leandro-umpierrez': 'https://img.a.transfermarkt.technology/portrait/big/1149380-1742487396.jpg?lm=4711',
  'PEN:franco-gonzalez': 'https://img.a.transfermarkt.technology/portrait/big/928621-1738846301.jpg?lm=4711',
  'PEN:leonel-jaime': 'https://img.a.transfermarkt.technology/portrait/big/1291054-1785249343.jpeg?lm=4711',
  'PEN:luis-angulo': 'https://img.a.transfermarkt.technology/portrait/big/885301-1771863049.jpg?lm=4711',
  'PEN:gonzalo-gelini': 'https://img.a.transfermarkt.technology/portrait/big/1342677-1770725323.jpg?lm=4711',
  'PEN:javier-cabrera': 'https://img.a.transfermarkt.technology/portrait/big/147131-1742487136.jpg?lm=4711',
  'PEN:matias-arezo': 'https://img.a.transfermarkt.technology/portrait/big/611426-1758911319.jpg?lm=4711',
  'PEN:facundo-batista': 'https://img.a.transfermarkt.technology/portrait/big/577260-1737357228.png?lm=4711',
  'PEN:jonathan-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/280795-1740822087.jpg?lm=4711',
  'PEN:abel-hernandez': 'https://img.a.transfermarkt.technology/portrait/big/76608-1623764106.jpg?lm=4711',
  'PEN:luciano-gonzalez': 'https://img.a.transfermarkt.technology/portrait/big/1062319-1721246935.jpg?lm=4711',
  'NAC:ignacio-suarez': 'https://img.a.transfermarkt.technology/portrait/big/657760-1719941506.png?lm=4711',
  'NAC:luis-mejia': 'https://img.a.transfermarkt.technology/portrait/big/76715-1719941459.png?lm=4711',
  'NAC:alexis-martin-arias': 'https://img.a.transfermarkt.technology/portrait/big/360521-1772563993.PNG?lm=4711',
  'NAC:francisco-calvo': 'https://img.a.transfermarkt.technology/portrait/big/188470-1792611870.jpg?lm=4711',
  'NAC:agustin-rogel': 'https://img.a.transfermarkt.technology/portrait/big/456535-1792610094.jpg?lm=4711',
  'NAC:sebastian-coates': 'https://img.a.transfermarkt.technology/portrait/big/102427-1792613419.jpg?lm=4711',
  'NAC:benjamin-nunez': 'https://img.a.transfermarkt.technology/portrait/big/1149317-1792611312.jpg?lm=4711',
  'NAC:camilo-candido': 'https://img.a.transfermarkt.technology/portrait/big/382473-1792611547.jpg?lm=4711',
  'NAC:gaston-martirena': 'https://img.a.transfermarkt.technology/portrait/big/744324-1792612647.jpg?lm=4711',
  'NAC:emiliano-ancheta': 'https://img.a.transfermarkt.technology/portrait/big/577406-1792611612.jpg?lm=4711',
  'NAC:nicolas-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/196187-1792612975.jpg?lm=4711',
  'NAC:bruno-zuculini': 'https://img.a.transfermarkt.technology/portrait/big/115507-1792611481.jpg?lm=4711',
  'NAC:juan-ignacio-garcia': 'https://img.a.transfermarkt.technology/portrait/big/1021366-1792612208.jpg?lm=4711',
  'NAC:luciano-boggio': 'https://img.a.transfermarkt.technology/portrait/big/577259-1792612357.jpg?lm=4711',
  'NAC:santiago-silva': 'https://img.a.transfermarkt.technology/portrait/big/898318-1792613485.jpg?lm=4711',
  'NAC:agustin-dos-santos': 'https://img.a.transfermarkt.technology/portrait/big/1339507-1792610015.jpg?lm=4711',
  'NAC:lucas-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/338641-1792612297.jpg?lm=4711',
  'NAC:luciano-gonzalez': 'https://img.a.transfermarkt.technology/portrait/big/1339505-1792612506.jpg?lm=4711',
  'NAC:ruben-botta': 'https://img.a.transfermarkt.technology/portrait/big/88542-1792611420.jpg?lm=4711',
  'NAC:alejandro-martinez': 'https://img.a.transfermarkt.technology/portrait/big/729356-1769438819.png?lm=4711',
  'NAC:rodrigo-martinez': 'https://img.a.transfermarkt.technology/portrait/big/1379671-1792613344.jpg?lm=4711',
  'NAC:tomas-veron-lupi': 'https://img.a.transfermarkt.technology/portrait/big/624096-1792613674.jpg?lm=4711',
  'NAC:nahuel-gelos': 'https://img.a.transfermarkt.technology/portrait/big/1452523-1781552475.jpg?lm=4711',
  'NAC:maxi-gomez': 'https://img.a.transfermarkt.technology/portrait/big/396894-1792612782.jpg?lm=4711',
  'NAC:maximiliano-silvera': 'https://img.a.transfermarkt.technology/portrait/big/365827-1792612836.jpg?lm=4711',
  'NAC:tiziano-correa': 'https://img.a.transfermarkt.technology/portrait/big/1037724-1792614247.jpg?lm=4711',
  'NAC:pavel-nunez': 'https://img.a.transfermarkt.technology/portrait/big/1372201-1792613166.jpg?lm=4711',
  'OLI:gaston-olveira': 'https://img.a.transfermarkt.technology/portrait/big/301722-1715628312.JPG?lm=4711',
  'OLI:sebastian-lentinelly': 'https://img.a.transfermarkt.technology/portrait/big/428367-1794508368.jpg?lm=4711',
  'OLI:lucas-verza': 'https://img.a.transfermarkt.technology/portrait/big/1187636-1744670554.JPG?lm=4711',
  'OLI:mateo-gamarra': 'https://img.a.transfermarkt.technology/portrait/big/661245-1719453556.jpg?lm=4711',
  'OLI:gustavo-vargas': 'https://img.a.transfermarkt.technology/portrait/big/895685-1751557319.jpeg?lm=4711',
  'OLI:juan-vera': 'https://img.a.transfermarkt.technology/portrait/big/634813-1721835072.jpg?lm=4711',
  'OLI:bryan-bentaberry': 'https://img.a.transfermarkt.technology/portrait/big/468906-1520967444.JPG?lm=4711',
  'OLI:esteban-matus': 'https://img.a.transfermarkt.technology/portrait/big/982626-1773086932.jpg?lm=4711',
  'OLI:alan-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/491592-1675696929.JPG?lm=4711',
  'OLI:cesar-olmedo': 'https://img.a.transfermarkt.technology/portrait/big/1094493-1715619678.jpg?lm=4711',
  'OLI:tim-payne': 'https://img.a.transfermarkt.technology/portrait/big/149901-1780066554.jpg?lm=4711',
  'OLI:raul-caceres': 'https://img.a.transfermarkt.technology/portrait/big/147410-1606988800.jpg?lm=4711',
  'OLI:richard-ortiz': 'https://img.a.transfermarkt.technology/portrait/big/125757-1715629747.JPG?lm=4711',
  'OLI:richard-sanchez': 'https://img.a.transfermarkt.technology/portrait/big/542344-1752789143.jpg?lm=4711',
  'OLI:juan-fernando-alfaro': 'https://img.a.transfermarkt.technology/portrait/big/728870-1710426449.jpg?lm=4711',
  'OLI:alex-franco': 'https://img.a.transfermarkt.technology/portrait/big/988910-1715627539.jpg?lm=4711',
  'OLI:javier-dominguez': 'https://img.a.transfermarkt.technology/portrait/big/819183-1744670770.JPG?lm=4711',
  'OLI:sebastian-quintana': 'https://img.a.transfermarkt.technology/portrait/big/1018447-1715629930.JPG?lm=4711',
  'OLI:ruben-lezcano': 'https://img.a.transfermarkt.technology/portrait/big/1039533-1732239770.png?lm=4711',
  'OLI:eduardo-delmas': 'https://img.a.transfermarkt.technology/portrait/big/1239960-1791299730.jpg?lm=4711',
  'OLI:ivan-leguizamon': 'https://img.a.transfermarkt.technology/portrait/big/959248-1744671719.JPG?lm=4711',
  'OLI:pedro-zarza': 'https://img.a.transfermarkt.technology/portrait/big/1284465-1770916445.jpg?lm=4711',
  'OLI:romeo-benitez': 'https://img.a.transfermarkt.technology/portrait/big/978951-1727450593.jpg?lm=4711',
  'OLI:cesar-mino': 'https://img.a.transfermarkt.technology/portrait/big/1035019-1773347586.jpg?lm=4711',
  'OLI:rodney-redes': 'https://img.a.transfermarkt.technology/portrait/big/664546-1715629798.jpg?lm=4711',
  'OLI:fernando-cardozo': 'https://img.a.transfermarkt.technology/portrait/big/491598-1715628018.jpg?lm=4711',
  'OLI:manuel-romero': 'https://img.a.transfermarkt.technology/portrait/big/835677-1721835372.jpg?lm=4711',
  'OLI:franco-alfonso': 'https://img.a.transfermarkt.technology/portrait/big/988412-1693831849.JPG?lm=4711',
  'OLI:derlis-gonzalez': 'https://img.a.transfermarkt.technology/portrait/big/182577-1715627795.JPG?lm=4711',
  'OLI:sebastian-ferreira': 'https://img.a.transfermarkt.technology/portrait/big/401727-1742571261.png?lm=4711',
  'OLI:tiago-caballero': 'https://img.a.transfermarkt.technology/portrait/big/1140964-1712762194.jpg?lm=4711',
  'OLI:gabriel-avalos': 'https://img.a.transfermarkt.technology/portrait/big/358418-1720465400.png?lm=4711',
  'OLI:braian-romero': 'https://img.a.transfermarkt.technology/portrait/big/357937-1720648116.jpg?lm=4711',
  'CCP:manuel-roffo': 'https://img.a.transfermarkt.technology/portrait/big/491687-1771008496.png?lm=4711',
  'CCP:angel-martinez': 'https://img.a.transfermarkt.technology/portrait/big/1146805-1772030919.png?lm=4711',
  'CCP:roberto-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/107318-1772568912.PNG?lm=4711',
  'CCP:lucas-quintana': 'https://img.a.transfermarkt.technology/portrait/big/1103677-1772565965.PNG?lm=4711',
  'CCP:lucas-merolla': 'https://img.a.transfermarkt.technology/portrait/big/424984-1633620457.JPG?lm=4711',
  'CCP:alexis-canete': 'https://img.a.transfermarkt.technology/portrait/big/1159145-1755206934.png?lm=4711',
  'CCP:gustavo-velazquez': 'https://img.a.transfermarkt.technology/portrait/big/389399-1772565540.PNG?lm=4711',
  'CCP:abel-luciatti': 'https://img.a.transfermarkt.technology/portrait/big/220751-1772563799.PNG?lm=4711',
  'CCP:blas-riveros': 'https://img.a.transfermarkt.technology/portrait/big/401732-1772564336.PNG?lm=4711',
  'CCP:marcelo-chaparro': 'https://img.a.transfermarkt.technology/portrait/big/1515764-1772566146.PNG?lm=4711',
  'CCP:guillermo-benitez': 'https://img.a.transfermarkt.technology/portrait/big/421997-1772565453.PNG?lm=4711',
  'CCP:fabricio-dominguez': 'https://img.a.transfermarkt.technology/portrait/big/621793-1772565083.PNG?lm=4711',
  'CCP:ivan-ramirez': 'https://img.a.transfermarkt.technology/portrait/big/273034-1772042936.jpg?lm=4711',
  'CCP:jorge-morel': 'https://img.a.transfermarkt.technology/portrait/big/401729-1772565801.PNG?lm=4711',
  'CCP:piris-da-motta': 'https://img.a.transfermarkt.technology/portrait/big/273033-1772566636.PNG?lm=4711',
  'CCP:gaston-gimenez': 'https://img.a.transfermarkt.technology/portrait/big/216758-1772565347.PNG?lm=4711',
  'CCP:agustin-almendra': 'https://img.a.transfermarkt.technology/portrait/big/491698-1724351212.png?lm=4711',
  'CCP:cristhian-paredes': 'https://img.a.transfermarkt.technology/portrait/big/401728-1772564725.PNG?lm=4711',
  'CCP:ariel-gamarra': 'https://img.a.transfermarkt.technology/portrait/big/1065383-1720122933.png?lm=4711',
  'CCP:amin-cristaldo': 'https://img.a.transfermarkt.technology/portrait/big/1432640-1772564129.PNG?lm=4711',
  'CCP:mateo-klimowicz': 'https://img.a.transfermarkt.technology/portrait/big/540302-1772566238.PNG?lm=4711',
  'CCP:carlos-franco': 'https://img.a.transfermarkt.technology/portrait/big/1339237-1772564422.PNG?lm=4711',
  'CCP:ignacio-aliseda': 'https://img.a.transfermarkt.technology/portrait/big/604616-1772565625.PNG?lm=4711',
  'CCP:derlis-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/436378-1773348073.jpg?lm=4711',
  'CCP:santiago-mosquera': 'https://img.a.transfermarkt.technology/portrait/big/490621-1772567212.PNG?lm=4711',
  'CCP:gabriel-aguayo': 'https://img.a.transfermarkt.technology/portrait/big/1086991-1772565260.PNG?lm=4711',
  'CCP:cecilio-dominguez': 'https://img.a.transfermarkt.technology/portrait/big/273012-1772564542.PNG?lm=4711',
  'CCP:juan-iturbe': 'https://img.a.transfermarkt.technology/portrait/big/81455-1772565875.PNG?lm=4711',
  'CCP:jonatan-torres': 'https://img.a.transfermarkt.technology/portrait/big/386610-1772565705.PNG?lm=4711',
  'CCP:pablo-vegetti': 'https://img.a.transfermarkt.technology/portrait/big/334229-1772566527.PNG?lm=4711',
  'CCP:sergio-araujo': 'https://img.a.transfermarkt.technology/portrait/big/110366-1628956856.png?lm=4711',
  'CCP:freddy-noguera': 'https://img.a.transfermarkt.technology/portrait/big/1084936-1742141518.png?lm=4711',
  'LIB:rodrigo-morinigo': 'https://img.a.transfermarkt.technology/portrait/big/585479-1772053032.jpg?lm=4711',
  'LIB:angel-gonzalez': 'https://img.a.transfermarkt.technology/portrait/big/704477-1772053771.jpg?lm=4711',
  'LIB:victor-rojas': 'https://img.a.transfermarkt.technology/portrait/big/1253326-1758655279.jpg?lm=4711',
  'LIB:robert-rojas': 'https://img.a.transfermarkt.technology/portrait/big/527494-1772049626.jpg?lm=4711',
  'LIB:gilberto-flores': 'https://img.a.transfermarkt.technology/portrait/big/1001531-1771597450.jpg?lm=4711',
  'LIB:thiago-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/1423494-1772054005.jpg?lm=4711',
  'LIB:nicolas-freire': 'https://img.a.transfermarkt.technology/portrait/big/266809-1710079855.jpg?lm=4711',
  'LIB:nestor-gimenez': 'https://img.a.transfermarkt.technology/portrait/big/504083-1772049393.jpg?lm=4711',
  'LIB:matias-espinoza': 'https://img.a.transfermarkt.technology/portrait/big/569086-1772053341.jpg?lm=4711',
  'LIB:alexis-fretes': 'https://img.a.transfermarkt.technology/portrait/big/1094514-1772053186.jpg?lm=4711',
  'LIB:estiven-villalba': 'https://img.a.transfermarkt.technology/portrait/big/1339238-1772054870.jpg?lm=4711',
  'LIB:alan-benitez': 'https://img.a.transfermarkt.technology/portrait/big/344676-1678624261.jpg?lm=4711',
  'LIB:alvaro-campuzano': 'https://img.a.transfermarkt.technology/portrait/big/750770-1772052779.jpg?lm=4711',
  'LIB:hernesto-caballero': 'https://img.a.transfermarkt.technology/portrait/big/542345-1772053794.jpg?lm=4711',
  'LIB:agustin-manzur': 'https://img.a.transfermarkt.technology/portrait/big/563717-1773346794.jpg?lm=4711',
  'LIB:lucas-sanabria': 'https://img.a.transfermarkt.technology/portrait/big/643254-1772053495.jpg?lm=4711',
  'LIB:amin-molinas': 'https://img.a.transfermarkt.technology/portrait/big/1202811-1772053825.jpg?lm=4711',
  'LIB:christian-martinez': 'https://img.a.transfermarkt.technology/portrait/big/963014-1772053216.jpg?lm=4711',
  'LIB:joaquin-bogarin': 'https://img.a.transfermarkt.technology/portrait/big/1423483-1772053154.jpg?lm=4711',
  'LIB:federico-carrizo': 'https://img.a.transfermarkt.technology/portrait/big/148710-1772052864.jpg?lm=4711',
  'LIB:elvio-vera': 'https://img.a.transfermarkt.technology/portrait/big/970498-1775486840.jpeg?lm=4711',
  'LIB:hugo-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/660853-1772053454.jpg?lm=4711',
  'LIB:pedro-villalba': 'https://img.a.transfermarkt.technology/portrait/big/1255911-1772053572.jpg?lm=4711',
  'LIB:rodrigo-villalba': 'https://img.a.transfermarkt.technology/portrait/big/1034801-1772053603.jpg?lm=4711',
  'LIB:ivan-franco': 'https://img.a.transfermarkt.technology/portrait/big/573409-1772053382.jpg?lm=4711',
  'LIB:marcelo-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/909925-1772053926.jpg?lm=4711',
  'LIB:ivan-ramirez': 'https://img.a.transfermarkt.technology/portrait/big/1398558-1773349342.jpg?lm=4711',
  'LIB:gustavo-aguilar': 'https://img.a.transfermarkt.technology/portrait/big/836272-1772052934.jpg?lm=4711',
  'LIB:rodrigo-acuna': 'https://img.a.transfermarkt.technology/portrait/big/1145113-1772053973.jpg?lm=4711',
  'LIB:lorenzo-melgarejo': 'https://img.a.transfermarkt.technology/portrait/big/127822-1772052878.jpg?lm=4711',
  'LIB:luciano-nequecaur': 'https://img.a.transfermarkt.technology/portrait/big/284728-1771423021.jpg?lm=4711',
  'COL:gabriel-maureira': 'https://img.a.transfermarkt.technology/portrait/big/1240268-1758806550.png?lm=4711',
  'COL:vozinha': 'https://img.a.transfermarkt.technology/portrait/big/242277-1781537413.jpg?lm=4711',
  'COL:fernando-de-paul': 'https://img.a.transfermarkt.technology/portrait/big/157766-1651649678.jpg?lm=4711',
  'COL:eduardo-villanueva': 'https://img.a.transfermarkt.technology/portrait/big/964447-1774871619.JPG?lm=4711',
  'COL:ivan-roman': 'https://img.a.transfermarkt.technology/portrait/big/1101447-1715820525.jpg?lm=4711',
  'COL:jonathan-villagra': 'https://img.a.transfermarkt.technology/portrait/big/747716-1705514807.jpg?lm=4711',
  'COL:joaquin-sosa': 'https://img.a.transfermarkt.technology/portrait/big/657742-1710100383.jpg?lm=4711',
  'COL:javier-mendez': 'https://img.a.transfermarkt.technology/portrait/big/285772-1721247392.jpg?lm=4711',
  'COL:diego-ulloa': 'https://img.a.transfermarkt.technology/portrait/big/981821-1712842917.jpg?lm=4711',
  'COL:erick-wiemberg': 'https://img.a.transfermarkt.technology/portrait/big/531286-1656492716.jpg?lm=4711',
  'COL:jeyson-rojas': 'https://img.a.transfermarkt.technology/portrait/big/749052-1678994852.jpg?lm=4711',
  'COL:matias-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/402519-1739215266.png?lm=4711',
  'COL:victor-mendez': 'https://img.a.transfermarkt.technology/portrait/big/538281-1726166092.png?lm=4711',
  'COL:tomas-alarcon': 'https://img.a.transfermarkt.technology/portrait/big/454238-1623406444.jpg?lm=4711',
  'COL:alvaro-madrid': 'https://img.a.transfermarkt.technology/portrait/big/271880-1646918352.JPG?lm=4711',
  'COL:arturo-vidal': 'https://img.a.transfermarkt.technology/portrait/big/37666-1686843752.jpg?lm=4711',
  'COL:leandro-hernandez': 'https://img.a.transfermarkt.technology/portrait/big/1172013-1710428254.jpg?lm=4711',
  'COL:lautaro-pastran': 'https://img.a.transfermarkt.technology/portrait/big/1005969-1755013662.png?lm=4711',
  'COL:claudio-aquino': 'https://img.a.transfermarkt.technology/portrait/big/141813-1720647478.jpg?lm=4711',
  'COL:francisco-marchant': 'https://img.a.transfermarkt.technology/portrait/big/1119923-1758806733.JPG?lm=4711',
  'COL:marcos-bolados': 'https://img.a.transfermarkt.technology/portrait/big/265765-1653054845.jpg?lm=4711',
  'COL:maximiliano-romero': 'https://img.a.transfermarkt.technology/portrait/big/365758-1720123798.png?lm=4711',
  'COL:javier-correa': 'https://img.a.transfermarkt.technology/portrait/big/130413-1637605535.JPG?lm=4711',
  'COL:yastin-cuevas': 'https://img.a.transfermarkt.technology/portrait/big/1177408-1762854588.jpg?lm=4711',
  'UCH:gabriel-castellon': 'https://img.a.transfermarkt.technology/portrait/big/189785-1792088153.jpg?lm=4711',
  'UCH:cristopher-toselli': 'https://img.a.transfermarkt.technology/portrait/big/72903-1792087406.jpg?lm=4711',
  'UCH:igor-lichnovsky': 'https://img.a.transfermarkt.technology/portrait/big/209513-1792088602.jpg?lm=4711',
  'UCH:nicolas-ramirez': 'https://img.a.transfermarkt.technology/portrait/big/418464-1792087550.jpg?lm=4711',
  'UCH:bianneider-tamayo': 'https://img.a.transfermarkt.technology/portrait/big/980152-1792088463.jpg?lm=4711',
  'UCH:matias-zaldivia': 'https://img.a.transfermarkt.technology/portrait/big/168259-1792088093.jpg?lm=4711',
  'UCH:marcelo-morales': 'https://img.a.transfermarkt.technology/portrait/big/841340-1792087829.jpg?lm=4711',
  'UCH:diego-vargas': 'https://img.a.transfermarkt.technology/portrait/big/1119920-1792087514.jpg?lm=4711',
  'UCH:fabian-hormazabal': 'https://img.a.transfermarkt.technology/portrait/big/371988-1792087901.jpg?lm=4711',
  'UCH:nicolas-fernandez': 'https://img.a.transfermarkt.technology/portrait/big/549597-1792087589.jpg?lm=4711',
  'UCH:lucas-barrera': 'https://img.a.transfermarkt.technology/portrait/big/1531997-1792088405.jpg?lm=4711',
  'UCH:marcelo-diaz': 'https://img.a.transfermarkt.technology/portrait/big/83895-1792088073.jpg?lm=4711',
  'UCH:israel-poblete': 'https://img.a.transfermarkt.technology/portrait/big/336346-1792087686.jpg?lm=4711',
  'UCH:tobias-reinhart': 'https://img.a.transfermarkt.technology/portrait/big/613085-1792087463.jpg?lm=4711',
  'UCH:charles-aranguiz': 'https://img.a.transfermarkt.technology/portrait/big/89701-1792088039.jpg?lm=4711',
  'UCH:javier-altamirano': 'https://img.a.transfermarkt.technology/portrait/big/567630-1792088007.jpg?lm=4711',
  'UCH:agustin-arce': 'https://img.a.transfermarkt.technology/portrait/big/1023668-1792088184.jpg?lm=4711',
  'UCH:ignacio-vasquez': 'https://img.a.transfermarkt.technology/portrait/big/1119924-1792088110.jpg?lm=4711',
  'UCH:maximiliano-guerrero': 'https://img.a.transfermarkt.technology/portrait/big/540968-1792087621.jpg?lm=4711',
  'UCH:gonzalo-reyna': 'https://img.a.transfermarkt.technology/portrait/big/1292317-1792088558.jpg?lm=4711',
  'UCH:juan-martin-lucero': 'https://img.a.transfermarkt.technology/portrait/big/162807-1792087918.jpg?lm=4711',
  'UCH:octavio-rivero': 'https://img.a.transfermarkt.technology/portrait/big/249211-1792087721.jpg?lm=4711',
  'UCH:eduardo-vargas': 'https://img.a.transfermarkt.technology/portrait/big/89718-1792087756.jpg?lm=4711',
  'ANA:luis-marquinez': 'https://img.a.transfermarkt.technology/portrait/big/910331-1738526034.jpg?lm=4711',
  'ANA:franco-armani': 'https://img.a.transfermarkt.technology/portrait/big/119634-1727267615.jpg?lm=4711',
  'ANA:neider-parra': 'https://img.a.transfermarkt.technology/portrait/big/1411391-1784679220.jpg?lm=4711',
  'ANA:andres-reyes': 'https://img.a.transfermarkt.technology/portrait/big/582995-1771754806.jpg?lm=4711',
  'ANA:cesar-haydar': 'https://img.a.transfermarkt.technology/portrait/big/651477-1697133343.JPG?lm=4711',
  'ANA:william-tesillo': 'https://img.a.transfermarkt.technology/portrait/big/137840-1745260429.jpg?lm=4711',
  'ANA:samuel-velasquez': 'https://img.a.transfermarkt.technology/portrait/big/638216-1753976629.JPG?lm=4711',
  'ANA:milton-casco': 'https://img.a.transfermarkt.technology/portrait/big/115183-1625770873.png?lm=4711',
  'ANA:andres-felipe-roman': 'https://img.a.transfermarkt.technology/portrait/big/552474-1793296625.jpg?lm=4711',
  'ANA:yeicar-perlaza': 'https://img.a.transfermarkt.technology/portrait/big/992869-1735957053.JPG?lm=4711',
  'ANA:jorman-campuzano': 'https://img.a.transfermarkt.technology/portrait/big/459467-1737406382.JPG?lm=4711',
  'ANA:matheus-uribe': 'https://img.a.transfermarkt.technology/portrait/big/214538-1742088921.jpg?lm=4711',
  'ANA:elkin-rivero': 'https://img.a.transfermarkt.technology/portrait/big/1320139-1744657559.JPG?lm=4711',
  'ANA:juan-zapata': 'https://img.a.transfermarkt.technology/portrait/big/659693-1698770294.jpg?lm=4711',
  'ANA:felipe-marin': 'https://img.a.transfermarkt.technology/portrait/big/1425437-1784679183.jpg?lm=4711',
  'ANA:juan-manuel-rengifo': 'https://img.a.transfermarkt.technology/portrait/big/1439518-1773281900.jpg?lm=4711',
  'ANA:elias-cabrera': 'https://img.a.transfermarkt.technology/portrait/big/668513-1720647740.jpg?lm=4711',
  'ANA:james-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/88103-1720681352.jpg?lm=4711',
  'ANA:edwin-cardona': 'https://img.a.transfermarkt.technology/portrait/big/119342-1695666967.JPG?lm=4711',
  'ANA:andres-sarmiento': 'https://img.a.transfermarkt.technology/portrait/big/474590-1715391985.JPG?lm=4711',
  'ANA:kevin-parra': 'https://img.a.transfermarkt.technology/portrait/big/989926-1735956832.jpg?lm=4711',
  'ANA:marlos-moreno': 'https://img.a.transfermarkt.technology/portrait/big/345654-1788920522.jpg?lm=4711',
  'ANA:ian-poveda': 'https://img.a.transfermarkt.technology/portrait/big/392763-1724771925.jpg?lm=4711',
  'ANA:nicolas-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/938123-1740780781.jpg?lm=4711',
  'ANA:emmanuel-benitez': 'https://img.a.transfermarkt.technology/portrait/big/1608165-1792276473.jpg?lm=4711',
  'ANA:cristian-arango': 'https://img.a.transfermarkt.technology/portrait/big/262999-1773281955.JPG?lm=4711',
  'ANA:alfredo-morelos': 'https://img.a.transfermarkt.technology/portrait/big/338962-1737411718.JPG?lm=4711',
  'JUN:mauro-silveira': 'https://img.a.transfermarkt.technology/portrait/big/465682-1752505115.JPG?lm=4711',
  'JUN:jefersson-martinez': 'https://img.a.transfermarkt.technology/portrait/big/254122-1728830842.jpg?lm=4711',
  'JUN:jaime-acosta': 'https://img.a.transfermarkt.technology/portrait/big/716275-1689099702.JPG?lm=4711',
  'JUN:jean-carlos-pestana': 'https://img.a.transfermarkt.technology/portrait/big/572076-1703792152.jpg?lm=4711',
  'JUN:jermein-pena': 'https://img.a.transfermarkt.technology/portrait/big/783526-1702399656.jpg?lm=4711',
  'JUN:daniel-rivera': 'https://img.a.transfermarkt.technology/portrait/big/650832-1691772583.jpg?lm=4711',
  'JUN:pablo-ortiz': 'https://img.a.transfermarkt.technology/portrait/big/814306-1748119510.jpg?lm=4711',
  'JUN:yeison-suarez': 'https://img.a.transfermarkt.technology/portrait/big/388287-1670173252.jpg?lm=4711',
  'JUN:edwin-herrera': 'https://img.a.transfermarkt.technology/portrait/big/602036-1709057431.JPG?lm=4711',
  'JUN:daniel-socarras': 'https://img.a.transfermarkt.technology/portrait/big/1408636-1775603606.jpg?lm=4711',
  'JUN:juan-david-rios': 'https://img.a.transfermarkt.technology/portrait/big/417780-1703202933.JPG?lm=4711',
  'JUN:guillermo-celis': 'https://img.a.transfermarkt.technology/portrait/big/255944-1751823327.JPG?lm=4711',
  'JUN:andres-shmalbach': 'https://img.a.transfermarkt.technology/portrait/big/1398548-1775603901.jpg?lm=4711',
  'JUN:jesus-rivas': 'https://img.a.transfermarkt.technology/portrait/big/610651-1737648088.JPG?lm=4711',
  'JUN:fabian-angel': 'https://img.a.transfermarkt.technology/portrait/big/491546-1750963781.JPG?lm=4711',
  'JUN:harold-rivera': 'https://img.a.transfermarkt.technology/portrait/big/211391-1714436071.JPG?lm=4711',
  'JUN:jannenson-sarmiento': 'https://img.a.transfermarkt.technology/portrait/big/1026053-1758642214.jpg?lm=4711',
  'JUN:deiber-caicedo': 'https://img.a.transfermarkt.technology/portrait/big/543467-1678214745.jpg?lm=4711',
  'JUN:bryan-castrillon': 'https://img.a.transfermarkt.technology/portrait/big/585420-1714873811.jpg?lm=4711',
  'JUN:joel-canchimbo': 'https://img.a.transfermarkt.technology/portrait/big/1166097-1698869614.jpg?lm=4711',
  'JUN:cristian-barrios': 'https://img.a.transfermarkt.technology/portrait/big/587296-1705074348.JPG?lm=4711',
  'JUN:kevin-perez': 'https://img.a.transfermarkt.technology/portrait/big/746582-1672331818.JPG?lm=4711',
  'JUN:yimmi-chara': 'https://img.a.transfermarkt.technology/portrait/big/165361-1678462068.jpg?lm=4711',
  'JUN:guillermo-paiva': 'https://img.a.transfermarkt.technology/portrait/big/480422-1748210580.jpg?lm=4711',
  'JUN:luis-muriel': 'https://img.a.transfermarkt.technology/portrait/big/119228-1740780590.jpg?lm=4711',
  'JUN:francisco-fydriszewski': 'https://img.a.transfermarkt.technology/portrait/big/337921-1749548969.jpg?lm=4711',
  'JUN:teofilo-gutierrez': 'https://img.a.transfermarkt.technology/portrait/big/77066-1739283136.JPG?lm=4711',
  'LDU:gonzalo-valle': 'https://img.a.transfermarkt.technology/portrait/big/351941-1755013846.png?lm=4711',
  'LDU:alexis-villa': 'https://img.a.transfermarkt.technology/portrait/big/491612-1755013067.png?lm=4711',
  'LDU:alexander-dominguez': 'https://img.a.transfermarkt.technology/portrait/big/84310-1755013100.png?lm=4711',
  'LDU:luis-segovia': 'https://img.a.transfermarkt.technology/portrait/big/385639-1704364344.jpg?lm=4711',
  'LDU:richard-mina': 'https://img.a.transfermarkt.technology/portrait/big/592734-1755014150.png?lm=4711',
  'LDU:gian-franco-allala': 'https://img.a.transfermarkt.technology/portrait/big/407582-1755013233.png?lm=4711',
  'LDU:ricardo-ade': 'https://img.a.transfermarkt.technology/portrait/big/278145-1755014221.png?lm=4711',
  'LDU:jose-carabali': 'https://img.a.transfermarkt.technology/portrait/big/729032-1770729545.jpg?lm=4711',
  'LDU:leonel-quinonez': 'https://img.a.transfermarkt.technology/portrait/big/486120-1755014103.png?lm=4711',
  'LDU:marcelo-weigandt': 'https://img.a.transfermarkt.technology/portrait/big/491690-1740775551.jpg?lm=4711',
  'LDU:josue-cuero': 'https://img.a.transfermarkt.technology/portrait/big/738573-1678998994.jpeg?lm=4711',
  'LDU:jose-quintero': 'https://img.a.transfermarkt.technology/portrait/big/354724-1718722179.jpg?lm=4711',
  'LDU:juanse-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/1074496-1760631153.jpg?lm=4711',
  'LDU:ivan-zambrano': 'https://img.a.transfermarkt.technology/portrait/big/556727-1741021881.png?lm=4711',
  'LDU:jesus-pretell': 'https://img.a.transfermarkt.technology/portrait/big/582303-1619968467.png?lm=4711',
  'LDU:gabriel-villamil': 'https://img.a.transfermarkt.technology/portrait/big/844176-1718721869.jpg?lm=4711',
  'LDU:cristian-tobar': 'https://img.a.transfermarkt.technology/portrait/big/491627-1740587808.png?lm=4711',
  'LDU:fernando-cornejo': 'https://img.a.transfermarkt.technology/portrait/big/367700-1755013523.png?lm=4711',
  'LDU:sebastian-gonzalez': 'https://img.a.transfermarkt.technology/portrait/big/903610-1718722890.jpg?lm=4711',
  'LDU:lucas-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/380996-1551294997.jpg?lm=4711',
  'LDU:alexander-alvarado': 'https://img.a.transfermarkt.technology/portrait/big/379838-1718721413.jpg?lm=4711',
  'LDU:yerlin-quinonez': 'https://img.a.transfermarkt.technology/portrait/big/670764-1741023353.png?lm=4711',
  'LDU:kevin-velasco': 'https://img.a.transfermarkt.technology/portrait/big/992784-1742508061.png?lm=4711',
  'LDU:janner-corozo': 'https://img.a.transfermarkt.technology/portrait/big/421698-1717332534.jpg?lm=4711',
  'LDU:michael-estrada': 'https://img.a.transfermarkt.technology/portrait/big/265481-1718722697.jpg?lm=4711',
  'LDU:deyverson': 'https://img.a.transfermarkt.technology/portrait/big/243541-1708654324.jpg?lm=4711',
  'IDV:aldair-quintana': 'https://img.a.transfermarkt.technology/portrait/big/407168-1712080008.JPG?lm=4711',
  'IDV:guido-villar': 'https://img.a.transfermarkt.technology/portrait/big/567796-1739213010.jpg?lm=4711',
  'IDV:mateo-carabajal': 'https://img.a.transfermarkt.technology/portrait/big/578757-1739213760.png?lm=4711',
  'IDV:juan-viacava': 'https://img.a.transfermarkt.technology/portrait/big/424289-1743016834.jpg?lm=4711',
  'IDV:andy-velasco': 'https://img.a.transfermarkt.technology/portrait/big/1066795-1739212629.jpg?lm=4711',
  'IDV:luis-zarate': 'https://img.a.transfermarkt.technology/portrait/big/491585-1739213028.jpg?lm=4711',
  'IDV:richard-schunke': 'https://img.a.transfermarkt.technology/portrait/big/440015-1739212388.jpg?lm=4711',
  'IDV:anibal-gomez': 'https://img.a.transfermarkt.technology/portrait/big/1185496-1733940326.jpg?lm=4711',
  'IDV:layan-loor': 'https://img.a.transfermarkt.technology/portrait/big/914327-1739216206.png?lm=4711',
  'IDV:gustavo-cortez': 'https://img.a.transfermarkt.technology/portrait/big/370174-1739214886.png?lm=4711',
  'IDV:daykol-romero': 'https://img.a.transfermarkt.technology/portrait/big/842520-1741627856.png?lm=4711',
  'IDV:jhon-espinoza': 'https://img.a.transfermarkt.technology/portrait/big/514380-1759930073.jpg?lm=4711',
  'IDV:jordy-alcivar': 'https://img.a.transfermarkt.technology/portrait/big/598145-1739214899.png?lm=4711',
  'IDV:jhegson-mendez': 'https://img.a.transfermarkt.technology/portrait/big/330682-1739213550.jpg?lm=4711',
  'IDV:youri-ochoa': 'https://img.a.transfermarkt.technology/portrait/big/981675-1744040726.JPG?lm=4711',
  'IDV:hugo-quintana': 'https://img.a.transfermarkt.technology/portrait/big/643255-1715628495.JPG?lm=4711',
  'IDV:patrik-mercado': 'https://img.a.transfermarkt.technology/portrait/big/981674-1739215138.png?lm=4711',
  'IDV:junior-sornoza': 'https://img.a.transfermarkt.technology/portrait/big/189488-1739212508.jpg?lm=4711',
  'IDV:jean-arroyo': 'https://img.a.transfermarkt.technology/portrait/big/910005-1739212637.jpg?lm=4711',
  'IDV:juan-cazares': 'https://img.a.transfermarkt.technology/portrait/big/146367-1644485116.png?lm=4711',
  'IDV:emerson-pata': 'https://img.a.transfermarkt.technology/portrait/big/981673-1739214086.png?lm=4711',
  'IDV:ronald-briones': 'https://img.a.transfermarkt.technology/portrait/big/881816-1739819424.jpg?lm=4711',
  'IDV:aron-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/722748-1739212304.jpg?lm=4711',
  'IDV:steven-gongora': 'https://img.a.transfermarkt.technology/portrait/big/1088057-1732132687.png?lm=4711',
  'IDV:matias-perello': 'https://img.a.transfermarkt.technology/portrait/big/1070369-1794270619.jpeg?lm=4711',
  'IDV:djorkaeff-reasco': 'https://img.a.transfermarkt.technology/portrait/big/473346-1717331520.jpg?lm=4711',
  'IDV:carlos-gonzalez': 'https://img.a.transfermarkt.technology/portrait/big/366620-1780341599.jpg?lm=4711',
  'IDV:yandri-vasquez': 'https://img.a.transfermarkt.technology/portrait/big/1185506-1739212787.jpg?lm=4711',
  'UNI:diego-romero': 'https://img.a.transfermarkt.technology/portrait/big/643063-1770731016.jpg?lm=4711',
  'UNI:miguel-vargas': 'https://img.a.transfermarkt.technology/portrait/big/352338-1770731230.jpg?lm=4711',
  'UNI:jhefferson-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/1076585-1770730958.jpg?lm=4711',
  'UNI:anderson-santamaria': 'https://img.a.transfermarkt.technology/portrait/big/142745-1770731082.jpg?lm=4711',
  'UNI:williams-riveros': 'https://img.a.transfermarkt.technology/portrait/big/457058-1770730870.jpg?lm=4711',
  'UNI:cain-fara': 'https://img.a.transfermarkt.technology/portrait/big/619072-1770729910.jpg?lm=4711',
  'UNI:matias-di-benedetto': 'https://img.a.transfermarkt.technology/portrait/big/441344-1770729855.jpg?lm=4711',
  'UNI:aldo-corzo': 'https://img.a.transfermarkt.technology/portrait/big/94437-1770729793.jpg?lm=4711',
  'UNI:cesar-inga': 'https://img.a.transfermarkt.technology/portrait/big/965846-1770730431.jpg?lm=4711',
  'UNI:jorge-gutierrez': 'https://img.a.transfermarkt.technology/portrait/big/443379-1739806241.jpg?lm=4711',
  'UNI:jorge-murrugarra': 'https://img.a.transfermarkt.technology/portrait/big/486265-1770730559.jpg?lm=4711',
  'UNI:juan-manuel-requena': 'https://img.a.transfermarkt.technology/portrait/big/637902-1773088523.JPG?lm=4711',
  'UNI:sebastian-flores': 'https://img.a.transfermarkt.technology/portrait/big/1369248-1770730144.jpg?lm=4711',
  'UNI:jairo-concha': 'https://img.a.transfermarkt.technology/portrait/big/490717-1770729731.jpg?lm=4711',
  'UNI:adrian-quiroz': 'https://img.a.transfermarkt.technology/portrait/big/744083-1779373103.png?lm=4711',
  'UNI:jordan-guivin': 'https://img.a.transfermarkt.technology/portrait/big/486641-1778267750.png?lm=4711',
  'UNI:horacio-calcaterra': 'https://img.a.transfermarkt.technology/portrait/big/77125-1770729488.jpg?lm=4711',
  'UNI:andy-polo': 'https://img.a.transfermarkt.technology/portrait/big/189236-1770730700.jpg?lm=4711',
  'UNI:piero-quispe': 'https://img.a.transfermarkt.technology/portrait/big/871655-1749663508.jpg?lm=4711',
  'UNI:fabian-cabanillas': 'https://img.a.transfermarkt.technology/portrait/big/1271264-1770729426.jpg?lm=4711',
  'UNI:bryan-reyna': 'https://img.a.transfermarkt.technology/portrait/big/440312-1758831102.png?lm=4711',
  'UNI:hector-fertoli': 'https://img.a.transfermarkt.technology/portrait/big/424024-1770729969.jpg?lm=4711',
  'UNI:christopher-loayza': 'https://img.a.transfermarkt.technology/portrait/big/1379867-1754428537.jpeg?lm=4711',
  'UNI:lisandro-alzugaray': 'https://img.a.transfermarkt.technology/portrait/big/396920-1770729288.jpg?lm=4711',
  'UNI:alex-valera': 'https://img.a.transfermarkt.technology/portrait/big/738716-1770731155.jpg?lm=4711',
  'UNI:jose-rivera': 'https://img.a.transfermarkt.technology/portrait/big/458461-1770730808.jpg?lm=4711',
  'UNI:edison-flores': 'https://img.a.transfermarkt.technology/portrait/big/194998-1738285490.png?lm=4711',
  'UNI:gianluca-lapadula': 'https://img.a.transfermarkt.technology/portrait/big/130394-1718677760.jpg?lm=4711',
  'UNI:nicolas-rengifo': 'https://img.a.transfermarkt.technology/portrait/big/1369249-1738285826.png?lm=4711',
  'UNI:jhon-guzman': 'https://img.a.transfermarkt.technology/portrait/big/1435901-1770730266.jpg?lm=4711',
  'BOL:juan-jose-lopez': 'https://img.a.transfermarkt.technology/portrait/big/1083304-1727846491.jpeg?lm=4711',
  'BOL:carlos-lampe': 'https://img.a.transfermarkt.technology/portrait/big/102569-1772545385.jpg?lm=4711',
  'BOL:diego-mendez': 'https://img.a.transfermarkt.technology/portrait/big/573695-1757625898.jpg?lm=4711',
  'BOL:xavier-arreaga': 'https://img.a.transfermarkt.technology/portrait/big/323854-1772544926.jpg?lm=4711',
  'BOL:leonardo-zabala': 'https://img.a.transfermarkt.technology/portrait/big/661852-1756755815.jpg?lm=4711',
  'BOL:jose-sagredo': 'https://img.a.transfermarkt.technology/portrait/big/453082-1757625509.jpg?lm=4711',
  'BOL:fernando-mena': 'https://img.a.transfermarkt.technology/portrait/big/1339307-1772544757.jpg?lm=4711',
  'BOL:santiago-echeverria': 'https://img.a.transfermarkt.technology/portrait/big/249794-1757625836.jpg?lm=4711',
  'BOL:heiden-butron': 'https://img.a.transfermarkt.technology/portrait/big/1415656-1757625223.jpg?lm=4711',
  'BOL:luis-paz': 'https://img.a.transfermarkt.technology/portrait/big/1042393-1757625214.jpg?lm=4711',
  'BOL:escleizon-freita': 'https://img.a.transfermarkt.technology/portrait/big/1236465-1757624980.jpg?lm=4711',
  'BOL:jesus-sagredo': 'https://img.a.transfermarkt.technology/portrait/big/742609-1757625845.jpg?lm=4711',
  'BOL:ervin-vaca': 'https://img.a.transfermarkt.technology/portrait/big/1098096-1757624847.jpg?lm=4711',
  'BOL:carlos-sejas': 'https://img.a.transfermarkt.technology/portrait/big/954795-1772544829.jpg?lm=4711',
  'BOL:matias-galindo': 'https://img.a.transfermarkt.technology/portrait/big/1072320-1772544869.jpg?lm=4711',
  'BOL:anderson-ayhuana': 'https://img.a.transfermarkt.technology/portrait/big/1124516-1757624445.jpeg?lm=4711',
  'BOL:robson-matheus': 'https://img.a.transfermarkt.technology/portrait/big/661856-1757624517.jpeg?lm=4711',
  'BOL:leonel-justiniano': 'https://img.a.transfermarkt.technology/portrait/big/213475-1757624836.jpg?lm=4711',
  'BOL:erwin-saavedra': 'https://img.a.transfermarkt.technology/portrait/big/321118-1757624939.jpg?lm=4711',
  'BOL:jhon-velasquez': 'https://img.a.transfermarkt.technology/portrait/big/960514-1757623026.jpeg?lm=4711',
  'BOL:john-garcia': 'https://img.a.transfermarkt.technology/portrait/big/491670-1772545045.jpg?lm=4711',
  'BOL:carlos-melgar': 'https://img.a.transfermarkt.technology/portrait/big/454652-1757624091.jpg?lm=4711',
  'BOL:lucas-chavez': 'https://img.a.transfermarkt.technology/portrait/big/889403-1772545315.jpg?lm=4711',
  'BOL:billy-arce': 'https://img.a.transfermarkt.technology/portrait/big/450237-1750354392.jpg?lm=4711',
  'BOL:pato-rodriguez': 'https://img.a.transfermarkt.technology/portrait/big/66587-1757624003.jpeg?lm=4711',
  'BOL:damian-batallini': 'https://img.a.transfermarkt.technology/portrait/big/421998-1757623571.jpeg?lm=4711',
  'BOL:dairon-asprilla': 'https://img.a.transfermarkt.technology/portrait/big/260381-1711301550.jpg?lm=4711',
  'BOL:bruno-miranda': 'https://img.a.transfermarkt.technology/portrait/big/431065-1521049537.jpg?lm=4711',
  'BOL:dorny-romero': 'https://img.a.transfermarkt.technology/portrait/big/651026-1757622871.jpg?lm=4711',
  'BOL:martin-cauteruccio': 'https://img.a.transfermarkt.technology/portrait/big/76599-1757623234.jpeg?lm=4711',
};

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

/* Nacionalidades dos jogadores (Transfermarkt, primeira nacionalidade) — usadas na química.
   Sem dado aqui: brasileiro se joga no Brasileirão; em clube estrangeiro fica sem nacionalidade. NATIONS também dá nome e bandeira aos países das ligas. */
const NATIONS = {"BRA":{"n":"Brasil","f":"🇧🇷"},
  "HOL":{"n":"Holanda","f":"🇳🇱"},
  "CIV":{"n":"Costa do Marfim","f":"🇨🇮"},
  "COR":{"n":"Coreia do Sul","f":"🇰🇷"},
  "ARG":{"n":"Argentina","f":"🇦🇷"},
  "URU":{"n":"Uruguai","f":"🇺🇾"},
  "COL":{"n":"Colômbia","f":"🇨🇴"},
  "EQU":{"n":"Equador","f":"🇪🇨"},
  "PAR":{"n":"Paraguai","f":"🇵🇾"},
  "CHI":{"n":"Chile","f":"🇨🇱"},
  "PER":{"n":"Peru","f":"🇵🇪"},
  "BOL":{"n":"Bolívia","f":"🇧🇴"},
  "VEN":{"n":"Venezuela","f":"🇻🇪"},
  "MEX":{"n":"México","f":"🇲🇽"},
  "EUA":{"n":"Estados Unidos","f":"🇺🇸"},
  "CAN":{"n":"Canadá","f":"🇨🇦"},
  "CRC":{"n":"Costa Rica","f":"🇨🇷"},
  "PAN":{"n":"Panamá","f":"🇵🇦"},
  "HAI":{"n":"Haiti","f":"🇭🇹"},
  "DOM":{"n":"Rep. Dominicana","f":"🇩🇴"},
  "ESP":{"n":"Espanha","f":"🇪🇸"},
  "POR":{"n":"Portugal","f":"🇵🇹"},
  "FRA":{"n":"França","f":"🇫🇷"},
  "ITA":{"n":"Itália","f":"🇮🇹"},
  "ALE":{"n":"Alemanha","f":"🇩🇪"},
  "ING":{"n":"Inglaterra","f":"🏴󠁧󠁢󠁥󠁮󠁧󠁿"},
  "GAL":{"n":"País de Gales","f":"🏴󠁧󠁢󠁷󠁬󠁳󠁿"},
  "IRN":{"n":"Irlanda do Norte","f":"🇬🇧"},
  "BEL":{"n":"Bélgica","f":"🇧🇪"},
  "AUT":{"n":"Áustria","f":"🇦🇹"},
  "DIN":{"n":"Dinamarca","f":"🇩🇰"},
  "SUE":{"n":"Suécia","f":"🇸🇪"},
  "NOR":{"n":"Noruega","f":"🇳🇴"},
  "POL":{"n":"Polônia","f":"🇵🇱"},
  "TCH":{"n":"Tchéquia","f":"🇨🇿"},
  "HUN":{"n":"Hungria","f":"🇭🇺"},
  "CRO":{"n":"Croácia","f":"🇭🇷"},
  "SER":{"n":"Sérvia","f":"🇷🇸"},
  "GRE":{"n":"Grécia","f":"🇬🇷"},
  "TUR":{"n":"Turquia","f":"🇹🇷"},
  "UCR":{"n":"Ucrânia","f":"🇺🇦"},
  "RUS":{"n":"Rússia","f":"🇷🇺"},
  "GEO":{"n":"Geórgia","f":"🇬🇪"},
  "MAR":{"n":"Marrocos","f":"🇲🇦"},
  "ALG":{"n":"Argélia","f":"🇩🇿"},
  "TUN":{"n":"Tunísia","f":"🇹🇳"},
  "EGY":{"n":"Egito","f":"🇪🇬"},
  "SEN":{"n":"Senegal","f":"🇸🇳"},
  "GAN":{"n":"Gana","f":"🇬🇭"},
  "NGA":{"n":"Nigéria","f":"🇳🇬"},
  "CMR":{"n":"Camarões","f":"🇨🇲"},
  "GUI":{"n":"Guiné","f":"🇬🇳"},
  "CPV":{"n":"Cabo Verde","f":"🇨🇻"},
  "ANG":{"n":"Angola","f":"🇦🇴"},
  "COD":{"n":"RD Congo","f":"🇨🇩"},
  "SAU":{"n":"Arábia Saudita","f":"🇸🇦"},
  "SIR":{"n":"Síria","f":"🇸🇾"},
  "PLE":{"n":"Palestina","f":"🇵🇸"},
  "JAP":{"n":"Japão","f":"🇯🇵"},
  "NZL":{"n":"Nova Zelândia","f":"🇳🇿"},
  "MAS":{"n":"Malásia","f":"🇲🇾"},
  "UZB":{"n":"Uzbequistão","f":"🇺🇿"}};
const PLAYER_NATIONS = {
  "FLA:agustin-rossi": 'ARG',
  "FLA:andrew": 'BRA',
  "FLA:dyogo-alves": 'BRA',
  "FLA:leo-ortiz": 'BRA',
  "FLA:vitao": 'BRA',
  "FLA:danilo": 'BRA',
  "FLA:joao-souza": 'BRA',
  "FLA:ayrton-lucas": 'BRA',
  "FLA:emerson-royal": 'BRA',
  "FLA:guillermo-varela": 'URU',
  "FLA:evertton-araujo": 'BRA',
  "FLA:jorginho": 'ITA',
  "FLA:nicolas-de-la-cruz": 'URU',
  "FLA:saul-niguez": 'ESP',
  "FLA:lucas-paqueta": 'BRA',
  "FLA:jorge-carrascal": 'COL',
  "FLA:giorgian-de-arrascaeta": 'URU',
  "FLA:samuel-lino": 'BRA',
  "FLA:gonzalo-plata": 'EQU',
  "FLA:luiz-araujo": 'BRA',
  "FLA:anthony-valencia": 'EQU',
  "FLA:pedro": 'BRA',
  "FLA:joaquin-freitas": 'ARG',
  "FLA:bruno-henrique": 'BRA',
  "PAL:carlos-miguel": 'BRA',
  "PAL:marcelo-lomba": 'BRA',
  "PAL:bruno-bertinato": 'BRA',
  "PAL:murilo": 'BRA',
  "PAL:alexander-barboza": 'URU',
  "PAL:bruno-fuchs": 'BRA',
  "PAL:luis-benedetti": 'BRA',
  "PAL:joaquin-piquerez": 'URU',
  "PAL:arthur-gabriel": 'BRA',
  "PAL:agustin-giay": 'ARG',
  "PAL:khellven": 'BRA',
  "PAL:marlon-freitas": 'BRA',
  "PAL:emiliano-martinez": 'URU',
  "PAL:luis-pacheco": 'BRA',
  "PAL:andreas-pereira": 'BRA',
  "PAL:larson": 'BRA',
  "PAL:mauricio": 'PAR',
  "PAL:erick-bele": 'BRA',
  "PAL:ramon-sosa": 'PAR',
  "PAL:felipe-anderson": 'BRA',
  "PAL:jhon-arias": 'COL',
  "PAL:vitor-roque": 'BRA',
  "PAL:jose-manuel-lopez": 'ARG',
  "BOT:gabriel-batista": 'BRA',
  "BOT:warleson": 'BRA',
  "BOT:cristhian-loor": 'EQU',
  "BOT:arthur-chaves": 'BRA',
  "BOT:nahuel-ferraresi": 'VEN',
  "BOT:kaio": 'BRA',
  "BOT:lucas-monzon": 'URU',
  "BOT:gabriel-justino": 'BRA',
  "BOT:anthony": 'BRA',
  "BOT:kawan": 'BRA',
  "BOT:paulinho": 'BRA',
  "BOT:marcal": 'BRA',
  "BOT:jhoan-hernandez": 'COL',
  "BOT:vitinho": 'BRA',
  "BOT:mateo-ponte": 'URU',
  "BOT:kadu-santos": 'BRA',
  "BOT:domingos-andrade": 'ANG',
  "BOT:allan": 'BRA',
  "BOT:wallace-davi": 'BRA',
  "BOT:danilo": 'BRA',
  "BOT:cristian-medina": 'ARG',
  "BOT:edenilson": 'BRA',
  "BOT:alvaro-montoro": 'ARG',
  "BOT:matheus-martins": 'BRA',
  "BOT:junior-santos": 'BRA',
  "BOT:hakim-ziyech": 'MAR',
  "BOT:lucas-villalba": 'URU',
  "BOT:kauan-toledo": 'BRA',
  "BOT:arthur-cabral": 'BRA',
  "BOT:kadir-barria": 'PAN',
  "BOT:tiquinho-soares": 'BRA',
  "FLU:vitor-eudes": 'BRA',
  "FLU:marcelo-pitaluga": 'BRA',
  "FLU:fabio": 'BRA',
  "FLU:juan-pablo-freytes": 'ARG',
  "FLU:ignacio": 'BRA',
  "FLU:jemmes": 'BRA',
  "FLU:igor-rabello": 'BRA',
  "FLU:thiago-silva": 'BRA',
  "FLU:guilherme-arana": 'BRA',
  "FLU:rene": 'BRA',
  "FLU:leo-jance": 'BRA',
  "FLU:guga": 'BRA',
  "FLU:julio-fidelis": 'BRA',
  "FLU:jhonny": 'BRA',
  "FLU:martinelli": 'BRA',
  "FLU:otavio": 'BRA',
  "FLU:luis-fernando": 'BRA',
  "FLU:hercules": 'BRA',
  "FLU:nonato": 'BRA',
  "FLU:luciano-acosta": 'ARG',
  "FLU:ganso": 'BRA',
  "FLU:yago-ferreira": 'BRA',
  "FLU:jefferson-savarino": 'VEN',
  "FLU:yeferson-soteldo": 'VEN',
  "FLU:wesley-nata": 'BRA',
  "FLU:agustin-canobbio": 'URU',
  "FLU:riquelme": 'BRA',
  "FLU:kevin-serna": 'COL',
  "FLU:rodrigo-castillo": 'ARG',
  "FLU:hulk": 'BRA',
  "FLU:german-cano": 'ARG',
  "SAO:carlos-coronel": 'PAR',
  "SAO:rafael": 'BRA',
  "SAO:young": 'BRA',
  "SAO:joao-pedro": 'BRA',
  "SAO:felipe-preis": 'BRA',
  "SAO:matheus-belem": 'BRA',
  "SAO:luis-osorio": 'BRA',
  "SAO:robert-arboleda": 'EQU',
  "SAO:isac": 'BRA',
  "SAO:iago": 'BRA',
  "SAO:enzo-diaz": 'ARG',
  "SAO:wendell": 'BRA',
  "SAO:pedro-lima": 'BRA',
  "SAO:lucas-ramon": 'BRA',
  "SAO:cedric-soares": 'POR',
  "SAO:igor-felisberto": 'BRA',
  "SAO:pablo-maia": 'BRA',
  "SAO:newton": 'BRA',
  "SAO:damian-bobadilla": 'PAR',
  "SAO:djhordney": 'BRA',
  "SAO:danielzinho": 'BRA',
  "SAO:cauly": 'BRA',
  "SAO:pedro-ferreira": 'BRA',
  "SAO:ferreirinha": 'BRA',
  "SAO:lucca": 'BRA',
  "SAO:victor-sa": 'BRA',
  "SAO:tete": 'BRA',
  "SAO:artur": 'BRA',
  "SAO:lucas-moura": 'BRA',
  "SAO:ryan-francisco": 'BRA',
  "SAO:andre-silva": 'BRA',
  "SAO:luciano": 'BRA',
  "SAO:gustavo-santana": 'BRA',
  "COR:hugo-souza": 'BRA',
  "COR:kaue": 'BRA',
  "COR:felipe-longo": 'BRA',
  "COR:joao-pedro-tchoca": 'BRA',
  "COR:andre-ramalho": 'BRA',
  "COR:gabriel-paulista": 'BRA',
  "COR:renato-santos": 'BRA',
  "COR:matheus-bidu": 'BRA',
  "COR:hugo": 'BRA',
  "COR:fabrizio-angileri": 'ARG',
  "COR:matheuzinho": 'BRA',
  "COR:pedro-milans": 'URU',
  "COR:leo-mana": 'BRA',
  "COR:raniele": 'BRA',
  "COR:allan": 'BRA',
  "COR:charles": 'BRA',
  "COR:breno-bidon": 'BRA',
  "COR:andre": 'BRA',
  "COR:matheus-pereira": 'BRA',
  "COR:alex-santana": 'BRA',
  "COR:andre-carrillo": 'PER',
  "COR:bahia": 'BRA',
  "COR:jesse-lingard": 'ING',
  "COR:vitinho": 'BRA',
  "COR:kaio-cesar": 'BRA',
  "COR:dieguinho": 'BRA',
  "COR:yuri-alberto": 'BRA',
  "COR:memphis-depay": 'HOL',
  "COR:gui-negao": 'BRA',
  "COR:pedro-raul": 'BRA',
  "CAM:gabriel-delfim": 'BRA',
  "CAM:pedro-cobra": 'BRA',
  "CAM:robert": 'BRA',
  "CAM:lyanco": 'BRA',
  "CAM:ruan": 'BRA',
  "CAM:leo-duarte": 'BRA',
  "CAM:vitao": 'BRA',
  "CAM:vitor-hugo": 'BRA',
  "CAM:renan-lodi": 'BRA',
  "CAM:kaua-pascini": 'BRA',
  "CAM:natanael": 'BRA',
  "CAM:angelo-preciado": 'EQU',
  "CAM:alexsander": 'BRA',
  "CAM:kevin-castano": 'COL',
  "CAM:tomas-perez": 'ARG',
  "CAM:victor-hugo": 'BRA',
  "CAM:fred": 'BRA',
  "CAM:mamady-cisse": 'GUI',
  "CAM:indio": 'BRA',
  "CAM:gustavo-scarpa": 'BRA',
  "CAM:igor-gomes": 'BRA',
  "CAM:tomas-cuello": 'ARG',
  "CAM:dudu": 'BRA',
  "CAM:bernard": 'BRA',
  "CAM:mateo-cassierra": 'COL',
  "CAM:thiago-borbas": 'URU',
  "CAM:caua-soares": 'BRA',
  "CRU:otavio": 'BRA',
  "CRU:leo-aragao": 'BRA',
  "CRU:cassio": 'BRA',
  "CRU:jonathan-jesus": 'BRA',
  "CRU:fabricio-bruno": 'BRA',
  "CRU:gabriel-rojas": 'ARG',
  "CRU:matias-vina": 'URU',
  "CRU:lucas-villalba": 'ARG',
  "CRU:kaua-moraes": 'BRA',
  "CRU:william": 'BRA',
  "CRU:fagner": 'BRA',
  "CRU:ze-lucas": 'BRA',
  "CRU:lucas-romero": 'ARG',
  "CRU:matheus-henrique": 'BRA',
  "CRU:matheus-pereira": 'BRA',
  "CRU:wesley": 'BRA',
  "CRU:kaique-kenji": 'BRA',
  "CRU:wanderson": 'BRA',
  "CRU:bruno-rodrigues": 'BRA',
  "CRU:keny-arroyo": 'EQU',
  "CRU:gabriel-pec": 'BRA',
  "CRU:marquinhos": 'BRA',
  "CRU:joao-costa": 'POR',
  "CRU:luciano-rodriguez": 'URU',
  "CRU:neiser-villarreal": 'COL',
  "INT:anthoni": 'BRA',
  "INT:matheus-cunha": 'BRA',
  "INT:kauan": 'BRA',
  "INT:victor-gabriel": 'BRA',
  "INT:guillermo-maripan": 'CHI',
  "INT:felix-torres": 'EQU',
  "INT:juninho": 'BRA',
  "INT:gabriel-mercado": 'ARG',
  "INT:matheus-bahia": 'BRA',
  "INT:bruno-gomes": 'BRA',
  "INT:braian-aguirre": 'ARG',
  "INT:rodrigo-villagra": 'ARG',
  "INT:ronaldo": 'BRA',
  "INT:thiago-maia": 'BRA',
  "INT:paulinho-paula": 'BRA',
  "INT:bruno-henrique": 'BRA',
  "INT:niclas-eliasson": 'SUE',
  "INT:calebe": 'BRA',
  "INT:allex": 'BRA',
  "INT:yago-noal": 'BRA',
  "INT:johan-carbonero": 'COL',
  "INT:vitinho": 'BRA',
  "INT:alerrandro": 'BRA',
  "INT:antonio-sanabria": 'PAR',
  "INT:raykkonen": 'BRA',
  "GRE:gabriel-grando": 'BRA',
  "GRE:weverton": 'BRA',
  "GRE:thiago-beltrame": 'BRA',
  "GRE:gabriel-menegon": 'BRA',
  "GRE:gustavo-martins": 'BRA',
  "GRE:wallace": 'BRA',
  "GRE:wagner-leonardo": 'BRA',
  "GRE:fabian-balbuena": 'PAR',
  "GRE:luis-eduardo": 'BRA',
  "GRE:athos-thawan": 'BRA',
  "GRE:marlon": 'BRA',
  "GRE:pedro-gabriel": 'BRA',
  "GRE:caio-paulista": 'BRA',
  "GRE:diego-caito": 'BRA',
  "GRE:marcos-rocha": 'BRA',
  "GRE:erick-noriega": 'PER',
  "GRE:mathias-villasanti": 'PAR',
  "GRE:danilo-barbosa": 'BRA',
  "GRE:filip-krovinovic": 'CRO',
  "GRE:dodi": 'BRA',
  "GRE:tiago-augusto": 'BRA',
  "GRE:riquelme": 'BRA',
  "GRE:francis-amuzu": 'GAN',
  "GRE:jovane-cabral": 'CPV',
  "GRE:tete": 'BRA',
  "GRE:cristian-pavon": 'ARG',
  "GRE:carlos-vinicius": 'BRA',
  "GRE:matheus-nascimento": 'BRA',
  "GRE:martin-braithwaite": 'DIN',
  "BAH:ronaldo": 'BRA',
  "BAH:guido-herrera": 'ARG',
  "BAH:victor": 'BRA',
  "BAH:kanu": 'BRA',
  "BAH:david-duarte": 'BRA',
  "BAH:marco-moreno": 'ESP',
  "BAH:luiz-gustavo": 'BRA',
  "BAH:marcos-victor": 'BRA',
  "BAH:fredi-gomes": 'BRA',
  "BAH:luciano-juba": 'BRA',
  "BAH:ze-guilherme": 'BRA',
  "BAH:roman-gomez": 'ARG',
  "BAH:caio-alexandre": 'BRA',
  "BAH:erick": 'BRA',
  "BAH:lautaro-lopez": 'ARG',
  "BAH:jean-lucas": 'BRA',
  "BAH:rodrigo-nestor": 'BRA',
  "BAH:david-martins": 'BRA',
  "BAH:roger-gabriel": 'BRA',
  "BAH:erick-pulga": 'BRA',
  "BAH:ruan-pablo": 'BRA',
  "BAH:mateo-sanabria": 'ARG',
  "BAH:cristian-olivera": 'URU',
  "BAH:michel-araujo": 'URU',
  "BAH:ademir": 'BRA',
  "BAH:alejo-veliz": 'ARG',
  "BAH:dell": 'BRA',
  "BAH:willian-jose": 'BRA',
  "BAH:everaldo": 'BRA',
  "VAS:leo-jardim": 'BRA',
  "VAS:daniel-fuzato": 'BRA',
  "VAS:pablo": 'BRA',
  "VAS:gabriel-pereira": 'BRA',
  "VAS:lucas-freitas": 'BRA',
  "VAS:alan-saldivia": 'URU',
  "VAS:walace-falcao": 'BRA',
  "VAS:cuiabano": 'BRA',
  "VAS:lucas-piton": 'ITA',
  "VAS:riquelme": 'BRA',
  "VAS:paulinho": 'BRA',
  "VAS:jose-luis-rodriguez": 'URU',
  "VAS:joao-mutano": 'BRA',
  "VAS:santiago-sosa": 'ARG',
  "VAS:mateus-carvalho": 'BRA',
  "VAS:jair": 'BRA',
  "VAS:euder": 'BRA',
  "VAS:ramon-rique": 'BRA',
  "VAS:alan-lescano": 'ARG',
  "VAS:johan-rojas": 'COL',
  "VAS:guilherme-estrella": 'BRA',
  "VAS:andres-gomez": 'COL',
  "VAS:david": 'BRA',
  "VAS:marino-hinestroza": 'COL',
  "VAS:adson": 'BRA',
  "VAS:loide-augusto": 'ANG',
  "VAS:facundo-colidio": 'ARG',
  "VAS:bruno-duarte": 'BRA',
  "VAS:brenner": 'BRA',
  "VAS:claudio-spinelli": 'ARG',
  "SAN:joao-paulo": 'BRA',
  "SAN:diogenes": 'BRA',
  "SAN:joao-fernandes": 'BRA',
  "SAN:rodrigo-falcao": 'BRA',
  "SAN:joao-ananias": 'BRA',
  "SAN:willian-arao": 'BRA',
  "SAN:luan-peres": 'BRA',
  "SAN:joao-alencar": 'BRA',
  "SAN:gonzalo-escobar": 'ARG',
  "SAN:gabriel-menino": 'BRA',
  "SAN:igor-vinicius": 'BRA',
  "SAN:rodinei": 'BRA',
  "SAN:arthur-melo": 'BRA',
  "SAN:christian-oliva": 'URU',
  "SAN:joao-schmidt": 'BRA',
  "SAN:gabriel-bontempo": 'BRA',
  "SAN:miguelito": 'BOL',
  "SAN:philippe-coutinho": 'BRA',
  "SAN:lima": 'BRA',
  "SAN:thaciano": 'BRA',
  "SAN:nadson": 'BRA',
  "SAN:pepe-fermino": 'BRA',
  "SAN:everton": 'BRA',
  "SAN:moises": 'BRA',
  "SAN:gustavo-caballero": 'PAR',
  "SAN:mateus-xavier": 'BRA',
  "SAN:benjamin-rollheiser": 'ARG',
  "SAN:andrey-quintino": 'BRA',
  "SAN:enzo-boer": 'BRA',
  "SAN:gabriel-barbosa": 'BRA',
  "SAN:rony": 'BRA',
  "RBB:tiago-volpi": 'BRA',
  "RBB:gustavo-reis": 'BRA',
  "RBB:gustavo-marques": 'BRA',
  "RBB:alix": 'BRA',
  "RBB:guzman-rodriguez": 'URU',
  "RBB:eduardo": 'BRA',
  "RBB:juninho-capixaba": 'BRA',
  "RBB:vanderlan": 'BRA',
  "RBB:caue-nascimento": 'BRA',
  "RBB:agustin-sant-anna": 'URU',
  "RBB:jose-andres-hurtado": 'EQU',
  "RBB:ryan-augusto": 'BRA',
  "RBB:fabinho": 'BRA',
  "RBB:gabriel": 'BRA',
  "RBB:ignacio-sosa": 'URU',
  "RBB:eric-ramires": 'BRA',
  "RBB:gustavo-neves": 'BRA',
  "RBB:bruninho": 'BRA',
  "RBB:marcelinho-braz": 'BRA',
  "RBB:henry-mosquera": 'COL',
  "RBB:vinicinho": 'BRA',
  "RBB:lucas-barbosa": 'BRA',
  "RBB:jose-herrera": 'ARG',
  "RBB:isidro-pitta": 'PAR',
  "RBB:wallace-yan": 'BRA',
  "RBB:eduardo-sasha": 'BRA',
  "MIR:walter": 'BRA',
  "MIR:alex-muralha": 'BRA',
  "MIR:georgemy": 'BRA',
  "MIR:thomazella": 'BRA',
  "MIR:willian-machado": 'BRA',
  "MIR:joao-victor": 'BRA',
  "MIR:lucas-oliveira": 'BRA',
  "MIR:gabriel": 'BRA',
  "MIR:victor-luis": 'BRA',
  "MIR:igor-formiga": 'BRA',
  "MIR:elias": 'BRA',
  "MIR:daniel-borges": 'BRA',
  "MIR:gustavo-cazonatti": 'BRA',
  "MIR:denilson": 'BRA',
  "MIR:aldo-filho": 'BRA',
  "MIR:japa": 'BRA',
  "MIR:shaylon": 'BRA',
  "MIR:eduardo": 'BRA',
  "MIR:chico-kim": 'BRA',
  "MIR:alesson": 'BRA',
  "MIR:fernandinho": 'BRA',
  "MIR:gustavo-silva": 'BRA',
  "MIR:carlos-eduardo": 'BRA',
  "MIR:luiz-filipe": 'BRA',
  "MIR:andre-luis": 'BRA',
  "MIR:ze-roberto": 'BRA',
  "MIR:bruno-santos": 'BRA',
  "VIT:lucas-arcanjo": 'BRA',
  "VIT:fintelman": 'BRA',
  "VIT:yuri-sena": 'BRA',
  "VIT:riccieli": 'BRA',
  "VIT:caca": 'BRA',
  "VIT:ze-marcos": 'BRA',
  "VIT:emanuel-britez": 'ARG',
  "VIT:edenilson": 'BRA',
  "VIT:camutanga": 'BRA',
  "VIT:darlan": 'BRA',
  "VIT:luan-candido": 'BRA',
  "VIT:ramon": 'BRA',
  "VIT:jamerson": 'BRA',
  "VIT:walace": 'BRA',
  "VIT:ruben-ismael": 'POR',
  "VIT:caique-goncalves": 'BRA',
  "VIT:ze-vitor": 'BRA',
  "VIT:matheuzinho": 'BRA',
  "VIT:tomas-pochettino": 'ARG',
  "VIT:emmanuel-martinez": 'ARG',
  "VIT:rene": 'BRA',
  "VIT:diego-tarzia": 'ARG',
  "VIT:anderson-pato": 'BRA',
  "VIT:erick": 'BRA',
  "VIT:ignacio-laquintana": 'URU',
  "VIT:lucas-silva": 'BRA',
  "VIT:marinho": 'BRA',
  "VIT:osvaldo": 'BRA',
  "VIT:renato-kayzer": 'BRA',
  "VIT:fabri": 'BRA',
  "VIT:alex-bruno": 'BRA',
  "CAP:mycael": 'BRA',
  "CAP:matheus-soares": 'BRA',
  "CAP:arthur-dias": 'BRA',
  "CAP:carlos-teran": 'COL',
  "CAP:juan-felipe-aguirre": 'COL',
  "CAP:leo": 'BRA',
  "CAP:dantas": 'BRA',
  "CAP:lucas-esquivel": 'ARG',
  "CAP:leo-derik": 'BRA',
  "CAP:gaston-benavidez": 'ARG',
  "CAP:gilberto-junior": 'BRA',
  "CAP:gilberto": 'BRA',
  "CAP:diogo-riquelme": 'BRA',
  "CAP:luiz-gustavo": 'BRA',
  "CAP:joao-cruz": 'BRA',
  "CAP:juan-portilla": 'COL',
  "CAP:felipinho": 'BRA',
  "CAP:jadson": 'BRA',
  "CAP:alejandro-garcia": 'COL',
  "CAP:dudu": 'BRA',
  "CAP:bruno-zapelli": 'ARG',
  "CAP:chiqueti": 'BRA',
  "CAP:stiven-mendoza": 'COL',
  "CAP:kerwin-vargas": 'COL',
  "CAP:leozinho": 'BRA',
  "CAP:jorge-rivaldo": 'COL',
  "CAP:renan-peixoto": 'BRA',
  "CAP:renan-viana": 'BRA',
  "CHA:anderson": 'BRA',
  "CHA:matheus-aurelio": 'BRA',
  "CHA:rafael-santos": 'BRA',
  "CHA:gabriel-werner": 'BRA',
  "CHA:doma": 'BRA',
  "CHA:joao-paulo": 'BRA',
  "CHA:victor-caetano": 'BRA',
  "CHA:kauan-faria": 'BRA',
  "CHA:rafael-thyere": 'BRA',
  "CHA:vinicius-eduardo": 'BRA',
  "CHA:mancha": 'BRA',
  "CHA:fernando": 'BRA',
  "CHA:bruno-pacheco": 'BRA',
  "CHA:da-silva": 'BRA',
  "CHA:dudu": 'BRA',
  "CHA:heitor": 'BRA',
  "CHA:everton": 'BRA',
  "CHA:camilo": 'BRA',
  "CHA:rosivan": 'BRA',
  "CHA:bruno-matias": 'BRA',
  "CHA:david-antunes": 'BRA',
  "CHA:robert-santos": 'BRA',
  "CHA:max": 'BRA',
  "CHA:miguel-carvalho": 'ESP',
  "CHA:giovanni-augusto": 'BRA',
  "CHA:kevin-ramirez": 'URU',
  "CHA:marcinho": 'BRA',
  "CHA:rubens": 'BRA',
  "CHA:bruno-tubarao": 'BRA',
  "CHA:tulio-eduardo": 'BRA',
  "CHA:franco-rossi": 'URU',
  "CHA:yannick-bolasie": 'COD',
  "CFC:pedro-morisco": 'BRA',
  "CFC:pedro-rangel": 'BRA',
  "CFC:keiller": 'BRA',
  "CFC:benassi": 'BRA',
  "CFC:tiago-coser": 'BRA',
  "CFC:maicon": 'BRA',
  "CFC:thiago-santos": 'BRA',
  "CFC:felipe-jonatan": 'BRA',
  "CFC:rodrigo-gelado": 'BRA',
  "CFC:bruno-melo": 'BRA',
  "CFC:fabricio-bustos": 'ARG',
  "CFC:lucas-taverna": 'BRA',
  "CFC:tinga": 'BRA',
  "CFC:tissi": 'BRA',
  "CFC:richard": 'BRA',
  "CFC:vini-paulista": 'BRA',
  "CFC:gustavo": 'BRA',
  "CFC:josue": 'POR',
  "CFC:joaquin-lavega": 'URU',
  "CFC:breno-lopes": 'BRA',
  "CFC:brian-ocampo": 'URU',
  "CFC:fabinho": 'BRA',
  "CFC:paulo-roberto": 'BRA',
  "CFC:pedro-rocha": 'BRA',
  "CFC:renato-marques": 'BRA',
  "CFC:rodrigo-rodrigues": 'BRA',
  "CFC:eberth": 'BRA',
  "REM:ivan": 'BRA',
  "REM:marcelo-rangel": 'BRA',
  "REM:ygor-vinhas": 'BRA',
  "REM:ze-ivaldo": 'BRA',
  "REM:tchamba": 'CMR',
  "REM:leo-andrade": 'BRA',
  "REM:cristian-tassano": 'URU',
  "REM:mayk": 'BRA',
  "REM:marlon": 'BRA',
  "REM:edson-kaua": 'BRA',
  "REM:joao-lucas": 'BRA',
  "REM:matheus-alexandre": 'BRA',
  "REM:marcelinho": 'BRA',
  "REM:ze-welison": 'BRA',
  "REM:david-braga": 'BRA',
  "REM:ze-ricardo": 'BRA',
  "REM:edson-fernando": 'BRA',
  "REM:patrick": 'BRA',
  "REM:franco-catarozzi": 'URU',
  "REM:vitor-bueno": 'BRA',
  "REM:jaderson": 'BRA',
  "REM:antonio-galeano": 'PAR',
  "REM:yago-pikachu": 'BRA',
  "REM:tico": 'BRA',
  "REM:gabriel-taliari": 'BRA',
  "REM:gabriel-poveda": 'BRA',
  "REM:eduardo-melo": 'BRA',
  "RIV:thiago-almada": 'ARG',
  "RIV:angel-correa": 'ARG',
  "RIV:francisco-ortega": 'ARG',
  "RIV:mauro-arambarri": 'URU',
  "RIV:lucas-beltran": 'ARG',
  "RIV:sebastian-driussi": 'ARG',
  "RIV:santiago-beltran": 'ARG',
  "RIV:lucas-martinez-quarta": 'ARG',
  "RIV:giovanni-gonzalez": 'URU',
  "RIV:rafael-santos-borre": 'COL',
  "RIV:lautaro-rivero": 'ARG',
  "RIV:fausto-vera": 'ARG',
  "RIV:tomas-galvan": 'ARG',
  "RIV:marcos-acuna": 'ARG',
  "RIV:tobias-andrada": 'ARG',
  "RIV:juan-carlos-portillo": 'ARG',
  "RIV:ezequiel-centurion": 'ARG',
  "RIV:tobias-ramirez": 'ARG',
  "RIV:juan-cruz-meza": 'ARG',
  "RIV:lautaro-pereyra": 'ARG',
  "RIV:facundo-gonzalez": 'ARG',
  "RIV:lucas-silva": 'ARG',
  "BOC:sebastian-villa": 'COL',
  "BOC:miguel-merentiel": 'URU',
  "BOC:ayrton-costa": 'ARG',
  "BOC:santiago-ascacibar": 'ARG',
  "BOC:enner-valencia": 'EQU',
  "BOC:lautaro-blanco": 'ARG',
  "BOC:leandro-lozano": 'URU',
  "BOC:milton-delgado": 'ARG',
  "BOC:adam-bareiro": 'PAR',
  "BOC:alvaro-montero": 'COL',
  "BOC:lautaro-di-lollo": 'ARG',
  "BOC:tomas-aranda": 'ARG',
  "BOC:tomas-belmonte": 'ARG',
  "BOC:milton-gimenez": 'ARG',
  "BOC:malcom-braida": 'ARG',
  "BOC:williams-alarcon": 'CHI',
  "BOC:carlos-palacios": 'CHI',
  "BOC:leonel-flores": 'ARG',
  "BOC:marco-pellegrino": 'ARG',
  "BOC:facundo-herrera": 'ARG',
  "BOC:rodrigo-battaglia": 'ARG',
  "BOC:alan-velasco": 'ARG',
  "BOC:dylan-gorosito": 'ARG',
  "BOC:leandro-brey": 'ARG',
  "BOC:angel-romero": 'PAR',
  "BOC:nicolas-figal": 'ARG',
  "BOC:camilo-rey-domenech": 'ARG',
  "BOC:matias-satas": 'ARG',
  "BOC:juan-ramirez": 'ARG',
  "BOC:javier-garcia": 'ARG',
  "RAC:adrian-martinez": 'ARG',
  "RAC:facundo-cambeses": 'ARG',
  "RAC:gaston-lodico": 'ARG',
  "RAC:matko-miljevic": 'EUA',
  "RAC:matias-zaracho": 'ARG',
  "RAC:nazareno-colombo": 'ARG',
  "RAC:matias-perez": 'ARG',
  "RAC:juan-barinaga": 'ARG',
  "RAC:leonel-perez": 'ARG',
  "RAC:tomas-conechny": 'ARG',
  "RAC:duvan-vergara": 'COL',
  "RAC:alfonso-espino": 'URU',
  "RAC:ezequiel-cannavo": 'ARG',
  "RAC:ulises-ortegoza": 'CHI',
  "RAC:lautaro-diaz": 'ARG',
  "RAC:matias-tagliamonte": 'ARG',
  "RAC:matias-kranevitter": 'ARG',
  "RAC:ignacio-rodriguez": 'ARG',
  "RAC:elias-torres": 'ARG',
  "RAC:adrian-fernandez": 'ARG',
  "RAC:mateo-martinez": 'ARG',
  "RAC:alejandro-tello": 'ARG',
  "RAC:leandro-cordoba": 'ARG',
  "RAC:gonzalo-escudero": 'ARG',
  "EST:fernando-muslera": 'URU',
  "EST:tomas-palacios": 'ARG',
  "EST:tiago-palacios": 'URU',
  "EST:eros-mancuso": 'ARG',
  "EST:edwuin-cetre": 'COL',
  "EST:joaquin-correa": 'ARG',
  "EST:santiago-arzamendia": 'PAR',
  "EST:eric-meza": 'ARG',
  "EST:jalil-elias": 'SIR',
  "EST:ezequiel-piovi": 'ARG',
  "EST:alexis-castro": 'ARG',
  "EST:brian-aguirre": 'ARG',
  "EST:santiago-nunez": 'ARG',
  "EST:gaston-benedetti": 'ARG',
  "EST:miguel-monsalve": 'COL',
  "EST:gabriel-neves": 'URU',
  "EST:joaquin-tobio-burgos": 'ARG',
  "EST:leandro-gonzalez-pirez": 'ARG',
  "EST:fabricio-perez": 'ARG',
  "EST:adolfo-gaich": 'ARG',
  "EST:marcos-rojo": 'ARG',
  "EST:lucas-alario": 'ARG',
  "EST:jose-sosa": 'ARG',
  "EST:fabricio-iacovich": 'ARG',
  "EST:bautista-kociubinski": 'ARG',
  "EST:rodrigo-borzone": 'ARG',
  "EST:ramiro-funes-mori": 'ARG',
  "EST:valente-pierani": 'ARG',
  "EST:joaquin-pereyra": 'ARG',
  "VEL:diego-valdes": 'CHI',
  "VEL:ronaldo-martinez": 'PAR',
  "VEL:emanuel-mammana": 'ARG',
  "VEL:tomas-marchiori": 'ARG',
  "VEL:joaquin-garcia": 'ARG',
  "VEL:claudio-baeza": 'CHI',
  "VEL:facundo-sanguinetti": 'ARG',
  "VEL:lisandro-magallan": 'ARG',
  "VEL:lucas-robertone": 'ARG',
  "VEL:thiago-silvero": 'ARG',
  "VEL:manuel-lanzini": 'ARG',
  "VEL:leo-cristaldo": 'PAR',
  "VEL:matias-pellegrini": 'ARG',
  "VEL:rodrigo-aliendro": 'ARG',
  "VEL:alex-veron": 'ARG',
  "VEL:thiago-aguirre": 'ARG',
  "VEL:luca-feler": 'ARG',
  "VEL:dilan-godoy": 'ARG',
  "VEL:franco-villalba": 'ARG',
  "VEL:agustin-cortez": 'ARG',
  "VEL:simon-prima": 'ARG',
  "VEL:alvaro-busso": 'ARG',
  "VEL:joaquin-vaquero": 'ARG',
  "VEL:matias-arias": 'ARG',
  "IND:santiago-montiel": 'ARG',
  "IND:rodrigo-rey": 'ARG',
  "IND:matias-abaldo": 'URU',
  "IND:santiago-mele": 'URU',
  "IND:sebastian-valdez": 'ARG',
  "IND:facundo-zabala": 'ARG',
  "IND:ivan-morales": 'CHI',
  "IND:leonardo-godoy": 'ARG',
  "IND:maximiliano-meza": 'ARG',
  "IND:franco-calderon": 'ARG',
  "IND:lautaro-millan": 'CHI',
  "IND:nahuel-banegas": 'ARG',
  "IND:luciano-cabral": 'CHI',
  "IND:mateo-perez-curci": 'ARG',
  "IND:juan-miguel-arrayago": 'ARG',
  "IND:juan-fedorco": 'ARG',
  "IND:david-martinez": 'ARG',
  "IND:joaquin-blazquez": 'ARG',
  "IND:imanol-machuca": 'MAS',
  "IND:josias-palais": 'ARG',
  "IND:jonathan-de-irastorza": 'ARG',
  "IND:rodrigo-marquez": 'ARG',
  "IND:felipe-tempone": 'ARG',
  "TAL:franco-cristaldo": 'ARG',
  "TAL:matias-galarza": 'ARG',
  "TAL:ezequiel-unsain": 'ARG',
  "TAL:rick": 'BRA',
  "TAL:santiago-fernandez": 'ARG',
  "TAL:federico-fattori": 'ARG',
  "TAL:matias-catalan": 'CHI',
  "TAL:diego-valoyes": 'COL',
  "TAL:agustin-alvarez": 'URU',
  "TAL:roman-riquelme": 'ARG',
  "TAL:alexandro-maidana": 'PAR',
  "TAL:augusto-schott": 'ARG',
  "TAL:valentin-fascendini": 'ARG',
  "TAL:gabriel-baez": 'ARG',
  "TAL:juan-sforza": 'ARG',
  "TAL:valentin-davila": 'ARG',
  "TAL:valentin-depietri": 'ARG',
  "TAL:mateo-caceres": 'ARG',
  "TAL:timoteo-chamorro": 'ARG',
  "TAL:santino-barbi": 'ARG',
  "TAL:tomas-olmos": 'ARG',
  "TAL:thiago-baroni": 'ARG',
  "TAL:gonzalo-nuccio": 'ARG',
  "TAL:bruno-trey": 'ARG',
  "TAL:lautaro-ortiz": 'ARG',
  "TAL:ignacio-alastra": 'ARG',
  "TAL:emiliano-chiavassa": 'ARG',
  "PEN:matias-arezo": 'URU',
  "PEN:nicolas-fernandez": 'URU',
  "PEN:nahuel-herrera": 'URU',
  "PEN:lucas-ferreira": 'URU',
  "PEN:german-pezzella": 'ARG',
  "PEN:eric-remedi": 'ARG',
  "PEN:eduardo-darias": 'URU',
  "PEN:leonel-jaime": 'ARG',
  "PEN:jonathan-rodriguez": 'URU',
  "PEN:washington-aguerre": 'URU',
  "PEN:thiago-espinosa": 'URU',
  "PEN:jesus-trindade": 'URU',
  "PEN:luis-angulo": 'COL',
  "PEN:mauricio-lemos": 'URU',
  "PEN:javier-cabrera": 'URU',
  "PEN:facundo-batista": 'URU',
  "PEN:abel-hernandez": 'URU',
  "PEN:sebastian-britos": 'URU',
  "PEN:leandro-umpierrez": 'URU',
  "PEN:lucas-hernandez": 'URU',
  "PEN:franco-gonzalez": 'URU',
  "PEN:stiven-muhlethaler": 'URU',
  "PEN:brian-barboza": 'URU',
  "PEN:gonzalo-gelini": 'ARG',
  "PEN:facundo-alvez": 'URU',
  "PEN:ignacio-alegre": 'URU',
  "PEN:tomas-olase": 'URU',
  "PEN:luciano-gonzalez": 'URU',
  "NAC:gaston-martirena": 'URU',
  "NAC:maxi-gomez": 'URU',
  "NAC:maximiliano-silvera": 'URU',
  "NAC:francisco-calvo": 'CRC',
  "NAC:luciano-boggio": 'URU',
  "NAC:emiliano-ancheta": 'URU',
  "NAC:tomas-veron-lupi": 'ARG',
  "NAC:alexis-martin-arias": 'ARG',
  "NAC:nicolas-rodriguez": 'URU',
  "NAC:lucas-rodriguez": 'URU',
  "NAC:ruben-botta": 'ARG',
  "NAC:camilo-candido": 'URU',
  "NAC:santiago-silva": 'URU',
  "NAC:agustin-rogel": 'URU',
  "NAC:benjamin-nunez": 'URU',
  "NAC:tiziano-correa": 'URU',
  "NAC:ignacio-suarez": 'URU',
  "NAC:agustin-dos-santos": 'URU',
  "NAC:tomas-viera": 'URU',
  "NAC:rodrigo-martinez": 'URU',
  "NAC:pavel-nunez": 'URU',
  "NAC:nahuel-gelos": 'URU',
  "NAC:luciano-rodriguez": 'URU',
  "NAC:juan-ignacio-garcia": 'URU',
  "NAC:luciano-gonzalez": 'URU',
  "OLI:gabriel-avalos": 'PAR',
  "OLI:richard-sanchez": 'PAR',
  "OLI:mateo-gamarra": 'PAR',
  "OLI:ruben-lezcano": 'PAR',
  "OLI:gustavo-vargas": 'PAR',
  "OLI:braian-romero": 'ARG',
  "OLI:gaston-olveira": 'PAR',
  "OLI:ivan-leguizamon": 'PAR',
  "OLI:rodney-redes": 'PAR',
  "OLI:alan-rodriguez": 'PAR',
  "OLI:juan-fernando-alfaro": 'ARG',
  "OLI:sebastian-ferreira": 'PAR',
  "OLI:juan-vera": 'PAR',
  "OLI:esteban-matus": 'CHI',
  "OLI:tim-payne": 'NZL',
  "OLI:cesar-mino": 'PAR',
  "OLI:derlis-gonzalez": 'PAR',
  "OLI:sebastian-lentinelly": 'URU',
  "OLI:cesar-olmedo": 'PAR',
  "OLI:raul-caceres": 'PAR',
  "OLI:alex-franco": 'PAR',
  "OLI:bryan-bentaberry": 'URU',
  "OLI:fernando-cardozo": 'PAR',
  "OLI:javier-dominguez": 'PAR',
  "OLI:eduardo-delmas": 'PAR',
  "OLI:tiago-caballero": 'PAR',
  "OLI:pedro-zarza": 'PAR',
  "OLI:romeo-benitez": 'PAR',
  "OLI:sebastian-quintana": 'PAR',
  "OLI:hugo-sandoval": 'PAR',
  "OLI:lucas-verza": 'PAR',
  "OLI:franco-alfonso": 'ARG',
  "CCP:pablo-vegetti": 'ARG',
  "CCP:manuel-roffo": 'ARG',
  "CCP:lucas-quintana": 'PAR',
  "CCP:agustin-almendra": 'ARG',
  "CCP:lucas-merolla": 'ARG',
  "CCP:mateo-klimowicz": 'ALE',
  "CCP:ignacio-aliseda": 'ARG',
  "CCP:cecilio-dominguez": 'PAR',
  "CCP:piris-da-motta": 'PAR',
  "CCP:fabricio-dominguez": 'URU',
  "CCP:ivan-ramirez": 'PAR',
  "CCP:jorge-morel": 'PAR',
  "CCP:cristhian-paredes": 'PAR',
  "CCP:roberto-fernandez": 'PAR',
  "CCP:derlis-rodriguez": 'PAR',
  "CCP:juan-iturbe": 'PAR',
  "CCP:jonatan-torres": 'ARG',
  "CCP:ariel-gamarra": 'PAR',
  "CCP:abel-luciatti": 'ARG',
  "CCP:guillermo-benitez": 'ARG',
  "CCP:santiago-mosquera": 'COL',
  "CCP:alexis-canete": 'PAR',
  "CCP:marcelo-chaparro": 'PAR',
  "CCP:sergio-araujo": 'ARG',
  "CCP:angel-martinez": 'PAR',
  "CCP:cesar-bobadilla": 'PAR',
  "CCP:carlos-franco": 'PAR',
  "CCP:amin-cristaldo": 'PAR',
  "CCP:carlos-chena": 'PAR',
  "CCP:freddy-noguera": 'PAR',
  "LIB:robert-rojas": 'PAR',
  "LIB:agustin-manzur": 'PLE',
  "LIB:rodrigo-morinigo": 'PAR',
  "LIB:nestor-gimenez": 'PAR',
  "LIB:gilberto-flores": 'PAR',
  "LIB:alvaro-campuzano": 'PAR',
  "LIB:lucas-sanabria": 'PAR',
  "LIB:federico-carrizo": 'ARG',
  "LIB:hugo-fernandez": 'PAR',
  "LIB:ivan-franco": 'PAR',
  "LIB:luciano-nequecaur": 'ARG',
  "LIB:nicolas-freire": 'ARG',
  "LIB:alan-benitez": 'PAR',
  "LIB:hernesto-caballero": 'PAR',
  "LIB:elvio-vera": 'PAR',
  "LIB:ivan-ramirez": 'PAR',
  "LIB:rodrigo-villalba": 'PAR',
  "LIB:gustavo-aguilar": 'PAR',
  "LIB:alexis-fretes": 'PAR',
  "LIB:marcelo-fernandez": 'PAR',
  "LIB:amin-molinas": 'PAR',
  "LIB:estiven-villalba": 'PAR',
  "LIB:joaquin-bogarin": 'PAR',
  "LIB:thiago-fernandez": 'PAR',
  "LIB:rodrigo-acuna": 'PAR',
  "LIB:angel-gonzalez": 'PAR',
  "LIB:pedro-villalba": 'PAR',
  "LIB:victor-rojas": 'PAR',
  "LIB:christian-martinez": 'PAR',
  "COL:vozinha": 'CPV',
  "COL:maximiliano-romero": 'ARG',
  "COL:victor-mendez": 'CHI',
  "COL:jonathan-villagra": 'CHI',
  "COL:tomas-alarcon": 'CHI',
  "COL:alvaro-madrid": 'CHI',
  "COL:erick-wiemberg": 'CHI',
  "COL:ivan-roman": 'CHI',
  "COL:joaquin-sosa": 'URU',
  "COL:leandro-hernandez": 'CHI',
  "COL:javier-mendez": 'URU',
  "COL:matias-fernandez": 'CHI',
  "COL:lautaro-pastran": 'CHI',
  "COL:marcos-bolados": 'CHI',
  "COL:jeyson-rojas": 'CHI',
  "COL:francisco-marchant": 'CHI',
  "COL:gabriel-maureira": 'CHI',
  "COL:yastin-cuevas": 'CHI',
  "COL:miguel-toledo": 'CHI',
  "COL:bastian-silva": 'CHI',
  "COL:eduardo-villanueva": 'CHI',
  "UCH:fabian-hormazabal": 'CHI',
  "UCH:javier-altamirano": 'CHI',
  "UCH:charles-aranguiz": 'CHI',
  "UCH:juan-martin-lucero": 'ARG',
  "UCH:matias-zaldivia": 'CHI',
  "UCH:octavio-rivero": 'URU',
  "UCH:gabriel-castellon": 'CHI',
  "UCH:israel-poblete": 'CHI',
  "UCH:nicolas-ramirez": 'CHI',
  "UCH:maximiliano-guerrero": 'CHI',
  "UCH:tobias-reinhart": 'ARG',
  "UCH:cristopher-toselli": 'CHI',
  "UCH:nicolas-fernandez": 'CHI',
  "UCH:agustin-arce": 'CHI',
  "UCH:ignacio-vasquez": 'CHI',
  "UCH:bianneider-tamayo": 'VEN',
  "UCH:lucas-barrera": 'ARG',
  "UCH:diego-vargas": 'CHI',
  "UCH:gonzalo-reyna": 'ARG',
  "ANA:james-rodriguez": 'COL',
  "ANA:franco-armani": 'ARG',
  "ANA:juan-manuel-rengifo": 'COL',
  "ANA:jorman-campuzano": 'COL',
  "ANA:alfredo-morelos": 'COL',
  "ANA:matheus-uribe": 'COL',
  "ANA:william-tesillo": 'COL',
  "ANA:andres-felipe-roman": 'COL',
  "ANA:elias-cabrera": 'ARG',
  "ANA:edwin-cardona": 'COL',
  "ANA:marlos-moreno": 'COL',
  "ANA:ian-poveda": 'COL',
  "ANA:andres-reyes": 'COL',
  "ANA:juan-zapata": 'COL',
  "ANA:andres-sarmiento": 'COL',
  "ANA:milton-casco": 'ARG',
  "ANA:kevin-parra": 'COL',
  "ANA:cesar-haydar": 'COL',
  "ANA:samuel-velasquez": 'COL',
  "ANA:nicolas-rodriguez": 'COL',
  "ANA:neider-parra": 'COL',
  "ANA:luis-marquinez": 'COL',
  "ANA:yeicar-perlaza": 'COL',
  "ANA:elkin-rivero": 'COL',
  "ANA:felipe-marin": 'COL',
  "ANA:xavi-rios": 'COL',
  "ANA:emmanuel-benitez": 'COL',
  "JUN:luis-muriel": 'COL',
  "JUN:cristian-barrios": 'COL',
  "JUN:jean-carlos-pestana": 'COL',
  "JUN:jermein-pena": 'COL',
  "JUN:juan-david-rios": 'COL',
  "JUN:jesus-rivas": 'COL',
  "JUN:francisco-fydriszewski": 'ARG',
  "JUN:mauro-silveira": 'URU',
  "JUN:yeison-suarez": 'COL',
  "JUN:edwin-herrera": 'COL',
  "JUN:jannenson-sarmiento": 'COL',
  "JUN:joel-canchimbo": 'COL',
  "JUN:guillermo-celis": 'COL',
  "JUN:deiber-caicedo": 'COL',
  "JUN:bryan-castrillon": 'COL',
  "JUN:guillermo-paiva": 'PAR',
  "JUN:teofilo-gutierrez": 'COL',
  "JUN:jefersson-martinez": 'COL',
  "JUN:daniel-rivera": 'COL',
  "JUN:kevin-perez": 'COL',
  "JUN:fabian-angel": 'COL',
  "JUN:pablo-ortiz": 'COL',
  "JUN:harold-rivera": 'COL',
  "JUN:daniel-socarras": 'COL',
  "JUN:andres-shmalbach": 'COL',
  "JUN:jaime-acosta": 'COL',
  "LDU:gonzalo-valle": 'EQU',
  "LDU:lucas-rodriguez": 'ARG',
  "LDU:marcelo-weigandt": 'ARG',
  "LDU:fernando-cornejo": 'CHI',
  "LDU:ricardo-ade": 'HAI',
  "LDU:janner-corozo": 'EQU',
  "LDU:michael-estrada": 'EQU',
  "LDU:deyverson": 'BRA',
  "LDU:luis-segovia": 'EQU',
  "LDU:jose-carabali": 'EQU',
  "LDU:leonel-quinonez": 'EQU',
  "LDU:ivan-zambrano": 'EQU',
  "LDU:gabriel-villamil": 'BOL',
  "LDU:cristian-tobar": 'EQU',
  "LDU:alexander-alvarado": 'EQU',
  "LDU:alexander-dominguez": 'EQU',
  "LDU:richard-mina": 'EQU',
  "LDU:yerlin-quinonez": 'EQU',
  "LDU:jesus-pretell": 'PER',
  "LDU:gian-franco-allala": 'URU',
  "LDU:josue-cuero": 'EQU',
  "LDU:juanse-rodriguez": 'EQU',
  "LDU:kevin-velasco": 'EQU',
  "LDU:sebastian-gonzalez": 'EQU',
  "LDU:alexis-villa": 'EQU',
  "LDU:ederson-castillo": 'EQU',
  "LDU:ruddy-mina": 'EQU',
  "LDU:paul-duran": 'EQU',
  "LDU:patrick-ortiz": 'EQU',
  "IDV:aldair-quintana": 'COL',
  "IDV:jordy-alcivar": 'EQU',
  "IDV:hugo-quintana": 'PAR',
  "IDV:matias-perello": 'ARG',
  "IDV:junior-sornoza": 'EQU',
  "IDV:carlos-gonzalez": 'PAR',
  "IDV:layan-loor": 'EQU',
  "IDV:daykol-romero": 'EQU',
  "IDV:emerson-pata": 'EQU',
  "IDV:ronald-briones": 'EQU',
  "IDV:djorkaeff-reasco": 'EQU',
  "IDV:mateo-carabajal": 'ARG',
  "IDV:gustavo-cortez": 'EQU',
  "IDV:jhegson-mendez": 'EQU',
  "IDV:aron-rodriguez": 'EQU',
  "IDV:richard-schunke": 'ARG',
  "IDV:jhon-espinoza": 'EQU',
  "IDV:juan-viacava": 'URU',
  "IDV:andy-velasco": 'EQU',
  "IDV:youri-ochoa": 'EQU',
  "IDV:luis-zarate": 'PAR',
  "IDV:steven-gongora": 'EQU',
  "IDV:yandri-vasquez": 'EQU',
  "IDV:miguel-peralta": 'EQU',
  "IDV:anibal-gomez": 'EQU',
  "UNI:anderson-santamaria": 'PER',
  "UNI:jairo-concha": 'PER',
  "UNI:andy-polo": 'PER',
  "UNI:alex-valera": 'PER',
  "UNI:williams-riveros": 'PAR',
  "UNI:piero-quispe": 'PER',
  "UNI:edison-flores": 'PER',
  "UNI:diego-romero": 'PER',
  "UNI:matias-di-benedetto": 'ARG',
  "UNI:cesar-inga": 'PER',
  "UNI:jorge-gutierrez": 'PAN',
  "UNI:horacio-calcaterra": 'PER',
  "UNI:jose-rivera": 'PER',
  "UNI:miguel-vargas": 'CHI',
  "UNI:cain-fara": 'ARG',
  "UNI:adrian-quiroz": 'PER',
  "UNI:jorge-murrugarra": 'PER',
  "UNI:juan-manuel-requena": 'ARG',
  "UNI:jordan-guivin": 'PER',
  "UNI:bryan-reyna": 'PER',
  "UNI:hector-fertoli": 'ARG',
  "UNI:sebastian-flores": 'PER',
  "UNI:fabian-cabanillas": 'PER',
  "UNI:diogo-vasquez": 'PER',
  "UNI:christopher-loayza": 'PER',
  "UNI:jhon-guzman": 'PER',
  "UNI:jhefferson-rodriguez": 'PER',
  "UNI:nicolas-rengifo": 'PER',
  "BOL:xavier-arreaga": 'EQU',
  "BOL:bruno-miranda": 'BOL',
  "BOL:carlos-melgar": 'BOL',
  "BOL:jose-sagredo": 'BOL',
  "BOL:dairon-asprilla": 'COL',
  "BOL:dorny-romero": 'DOM',
  "BOL:martin-cauteruccio": 'URU',
  "BOL:jesus-sagredo": 'BOL',
  "BOL:john-garcia": 'BOL',
  "BOL:pato-rodriguez": 'ARG',
  "BOL:carlos-lampe": 'BOL',
  "BOL:santiago-echeverria": 'ARG',
  "BOL:robson-matheus": 'BOL',
  "BOL:billy-arce": 'EQU',
  "BOL:erwin-saavedra": 'BOL',
  "BOL:jhon-velasquez": 'BOL',
  "BOL:damian-batallini": 'ARG',
  "BOL:diego-mendez": 'BOL',
  "BOL:luis-paz": 'BOL',
  "BOL:ervin-vaca": 'BOL',
  "BOL:leonardo-zabala": 'BOL',
  "BOL:escleizon-freita": 'BOL',
  "BOL:carlos-sejas": 'BOL',
  "BOL:lucas-chavez": 'BOL',
  "BOL:fernando-mena": 'BOL',
  "BOL:matias-galindo": 'BOL',
  "BOL:juan-jose-lopez": 'BOL',
  "BOL:heiden-butron": 'BOL',
  "BOL:anderson-ayhuana": 'BOL',
  "CRZ:jose-paradela": 'ARG',
  "CRZ:willer-ditta": 'COL',
  "CRZ:kevin-mier": 'COL',
  "CRZ:jeremy-marquez": 'MEX',
  "CRZ:carlos-rodriguez": 'MEX',
  "CRZ:agustin-palavecino": 'ARG',
  "CRZ:gonzalo-piovi": 'ARG',
  "CRZ:nicolas-ibanez": 'ARG',
  "CRZ:jesus-orozco-chiquete": 'MEX',
  "CRZ:omar-campos": 'MEX',
  "CRZ:carlos-rotondi": 'ARG',
  "CRZ:gabriel-fernandez": 'URU',
  "CRZ:alan-mozo": 'MEX',
  "CRZ:andres-gudino": 'MEX',
  "CRZ:luka-romero": 'ARG',
  "CRZ:alan-montes": 'MEX',
  "CRZ:christian-ebere": 'NGA',
  "CRZ:ralph-orquin": 'MEX',
  "CRZ:andres-montano": 'MEX',
  "CRZ:amaury-garcia": 'MEX',
  "CRZ:juan-calero": 'COL',
  "CRZ:ricardo-rodriguez": 'MEX',
  "CRZ:jorge-rodarte": 'MEX',
  "CRZ:emmanuel-ochoa": 'MEX',
  "CRZ:raymundo-rubio": 'MEX',
  "CRZ:fernando-samano": 'MEX',
  "CRZ:bryan-gamboa": 'MEX',
  "CRZ:rogelio-gonzalez": 'MEX',
  "HIL:gabriel-martinelli": 'BRA',
  "HIL:crysencio-summerville": 'HOL',
  "HIL:ollie-watkins": 'ING',
  "HIL:ruben-neves": 'POR',
  "HIL:theo-hernandez": 'FRA',
  "HIL:sergej-milinkovic-savic": 'SER',
  "HIL:kalidou-koulibaly": 'SEN',
  "HIL:yassine-bounou": 'MAR',
  "HIL:kader-meite": 'CIV',
  "HIL:yusuf-akcicek": 'TUR',
  "HIL:hassan-tambakti": 'SAU',
  "HIL:mohamed-kanno": 'SAU',
  "HIL:moteb-al-harbi": 'SAU',
  "HIL:murad-al-hawsawi": 'SAU',
  "HIL:mohammed-al-owais": 'SAU',
  "HIL:ali-lajami": 'SAU',
  "HIL:nasser-al-dawsari": 'SAU',
  "HIL:sabri-dahal": 'SAU',
  "HIL:hamad-al-yami": 'SAU',
  "HIL:mohammed-al-yami": 'SAU',
  "HIL:mohammed-mahzari": 'SAU',
  "HIL:nawaf-al-habashi": 'SAU',
  "HIL:abdullah-al-anazi": 'SAU',
  "HIL:rayan-al-dossary": 'SAU',
  "HIL:suhayb-al-zaid": 'SAU',
  "HIL:mohamed-al-sarnukh": 'SAU',
  "AHL:emam-ashour": 'EGY',
  "AHL:marwan-ateya": 'EGY',
  "AHL:achraf-bencharki": 'MAR',
  "AHL:zizo": 'EGY',
  "AHL:mounsef-bakrar": 'ALG',
  "AHL:mohamed-hany": 'EGY',
  "AHL:oufa-shobeir": 'EGY',
  "AHL:soufiane-benjdida": 'MAR',
  "AHL:achraf-dari": 'MAR',
  "AHL:ahmed-kouka": 'EGY',
  "AHL:reda-slim": 'MAR',
  "AHL:hady-reyad": 'EGY',
  "AHL:akram-tawfik": 'EGY',
  "AHL:afsha": 'EGY',
  "AHL:hussein-el-shahat": 'EGY',
  "AHL:yassin-marei": 'EGY',
  "AHL:tawfik-mohamed": 'EGY',
  "AHL:ahmed-reda": 'EGY',
  "AHL:ali-mahmoud": 'EGY',
  "AHL:omar-el-saaiy": 'EGY',
  "AHL:aqtay-abdallah": 'EGY',
  "AHL:karim-fouad": 'EGY',
  "AHL:mahmoud-salah": 'EGY',
  "AHL:karim-el-debes": 'EGY',
  "AHL:ahmed-eid": 'EGY',
  "AHL:mohamed-abdallah": 'EGY',
  "AHL:mohamed-raafat": 'EGY',
  "AHL:hamza-alaa": 'EGY',
  "AHL:omar-moawad": 'EGY',
  "RMA:kylian-mbappe": 'FRA',
  "RMA:vinicius-junior": 'BRA',
  "RMA:jude-bellingham": 'ING',
  "RMA:marc-cucurella": 'ESP',
  "RMA:trent-alexander-arnold": 'ING',
  "RMA:aurelien-tchouameni": 'FRA',
  "RMA:thibaut-courtois": 'BEL',
  "RMA:ibrahima-konate": 'FRA',
  "RMA:arda-guler": 'TUR',
  "RMA:bernardo-silva": 'POR',
  "RMA:alvaro-carreras": 'ESP',
  "RMA:denzel-dumfries": 'HOL',
  "RMA:eduardo-camavinga": 'FRA',
  "RMA:yan-diomande": 'CIV',
  "RMA:brahim-diaz": 'MAR',
  "RMA:dean-huijsen": 'ESP',
  "RMA:eder-militao": 'BRA',
  "RMA:carlos-espi": 'ESP',
  "RMA:andriy-lunin": 'UCR',
  "RMA:antonio-rudiger": 'ALE',
  "RMA:thiago-pitarch": 'ESP',
  "PSG:vitinha": 'POR',
  "PSG:achraf-hakimi": 'MAR',
  "PSG:ousmane-dembele": 'FRA',
  "PSG:willian-pacho": 'EQU',
  "PSG:joao-neves": 'POR',
  "PSG:nuno-mendes": 'POR',
  "PSG:fabian-ruiz": 'ESP',
  "PSG:ferran-torres": 'ESP',
  "PSG:matvey-safonov": 'RUS',
  "PSG:maghnes-akliouche": 'FRA',
  "PSG:ilya-zabarnyi": 'UCR',
  "PSG:lucas-hernandez": 'FRA',
  "PSG:warren-zaire-emery": 'FRA',
  "PSG:lucas-chevalier": 'FRA',
  "PSG:mika-godts": 'BEL',
  "PSG:lucas-digne": 'FRA',
  "PSG:senny-mayulu": 'FRA',
  "PSG:lucas-beraldo": 'BRA',
  "PSG:dro-fernandez": 'ESP',
  "PSG:quentin-ndjantou": 'FRA',
  "PSG:alessandro-longoni": 'ITA',
  "PSG:david-boly": 'FRA',
  "BAY:dayot-upamecano": 'FRA',
  "BAY:luis-diaz": 'COL',
  "BAY:aleksandar-pavlovic": 'ALE',
  "BAY:joshua-kimmich": 'ALE',
  "BAY:jamal-musiala": 'ALE',
  "BAY:jonathan-tah": 'ALE',
  "BAY:nathaniel-brown": 'ALE',
  "BAY:josip-stanisic": 'CRO',
  "BAY:konrad-laimer": 'AUT',
  "BAY:min-jae-kim": 'COR',
  "BAY:tom-bischof": 'ALE',
  "BAY:hiroki-ito": 'JAP',
  "BAY:lennart-karl": 'ALE',
  "BAY:jonas-urbig": 'ALE',
  "BAY:sacha-boey": 'FRA',
  "BAY:sven-ulreich": 'ALE',
  "BAY:bara-sapoko-ndiaye": 'SEN',
  "BAY:david-santos-daiber": 'POR',
  "MCI:erling-haaland": 'NOR',
  "MCI:enzo-fernandez": 'ARG',
  "MCI:elliot-anderson": 'ING',
  "MCI:rayan-cherki": 'FRA',
  "MCI:gianluigi-donnarumma": 'ITA',
  "MCI:josko-gvardiol": 'CRO',
  "MCI:matheus-nunes": 'POR',
  "MCI:phil-foden": 'ING',
  "MCI:jeremy-doku": 'BEL',
  "MCI:iliman-ndiaye": 'SEN',
  "MCI:nico-o-reilly": 'ING',
  "MCI:rayan-ait-nouri": 'ALG',
  "MCI:abdukodir-khusanov": 'UZB',
  "MCI:ayyoub-bouaddi": 'MAR',
  "MCI:geronimo-rulli": 'ARG',
  "MCI:mateo-kovacic": 'CRO',
  "MCI:rico-lewis": 'ING',
  "MCI:allan": 'BRA',
  "MCI:vitor-reis": 'BRA',
  "MCI:ryan-mcaidoo": 'ING',
  "MCI:marcus-bettinelli": 'ING',
  "LIV:dominik-szoboszlai": 'HUN',
  "LIV:alexander-isak": 'SUE',
  "LIV:alexis-mac-allister": 'ARG',
  "LIV:bradley-barcola": 'FRA',
  "LIV:cody-gakpo": 'HOL',
  "LIV:alisson": 'BRA',
  "LIV:ryan-gravenberch": 'HOL',
  "LIV:florian-wirtz": 'ALE',
  "LIV:jeremy-jacquet": 'FRA',
  "LIV:giorgi-mamardashvili": 'GEO',
  "LIV:ronald-araujo": 'URU',
  "LIV:milos-kerkez": 'HUN',
  "LIV:jeremie-frimpong": 'HOL',
  "LIV:victor-munoz": 'ESP',
  "LIV:rio-ngumoha": 'ING',
  "LIV:joe-gomez": 'ING',
  "LIV:konstantinos-tsimikas": 'GRE',
  "LIV:trey-nyoni": 'ING',
  "LIV:lewis-koumas": 'GAL',
  "LIV:freddie-woodman": 'ING',
  "LIV:james-mcconnell": 'ING',
  "LIV:luke-chambers": 'ING',
  "LIV:harvey-davies": 'ING',
  "LIV:jayden-danns": 'ING',
  "BAR:pedri": 'ESP',
  "BAR:jules-kounde": 'FRA',
  "BAR:fermin-lopez": 'ESP',
  "BAR:dani-olmo": 'ESP',
  "BAR:anthony-gordon": 'ING',
  "BAR:joan-garcia": 'ESP',
  "BAR:eric-garcia": 'ESP',
  "BAR:gerard-martin": 'ESP',
  "BAR:alejandro-balde": 'ESP',
  "BAR:frenkie-de-jong": 'HOL',
  "BAR:karim-adeyemi": 'ALE',
  "BAR:gabriel-jesus": 'BRA',
  "BAR:joao-cancelo": 'POR',
  "BAR:marc-bernal": 'ESP',
  "BAR:gavi": 'ESP',
  "BAR:andreas-christensen": 'DIN',
  "BAR:dominik-livakovic": 'CRO',
  "BAR:wojciech-szczesny": 'POL',
  "BAR:jesse-bisiwu": 'BEL',
  "BAR:hamza-abdelkarim": 'EGY',
  "BAR:brian-farinas": 'ESP',
  "CHE:moises-caicedo": 'EQU',
  "CHE:cole-palmer": 'ING',
  "CHE:morgan-rogers": 'ING',
  "CHE:maxence-lacroix": 'FRA',
  "CHE:pedro-neto": 'POR',
  "CHE:emiliano-martinez": 'ARG',
  "CHE:levi-colwill": 'ING',
  "CHE:wesley-fofana": 'FRA',
  "CHE:marco-palestra": 'ITA',
  "CHE:malo-gusto": 'FRA',
  "CHE:estevao": 'BRA',
  "CHE:pep-chavarria": 'ESP',
  "CHE:valentin-barco": 'ARG',
  "CHE:mike-penders": 'BEL',
  "CHE:jorrel-hato": 'HOL',
  "CHE:romeo-lavia": 'BEL',
  "CHE:jamie-gittens": 'ING',
  "CHE:geovany-quenda": 'POR',
  "CHE:emmanuel-emegha": 'HOL',
  "CHE:josh-acheampong": 'ING',
  "CHE:danny-welbeck": 'ING',
  "CHE:jordan-henderson": 'ING',
  "CHE:aaron-anselmino": 'ARG',
  "CHE:gabriel-slonina": 'EUA',
  "CHE:mahdi-nicoll-jazuli": 'ING',
  "CHE:teddy-sharman-lowe": 'ING',
  "FLA:leo-pereira": 'BRA',
  "FLA:alex-sandro": 'BRA',
  "FLA:erick-pulgar": 'CHI',
  "PAL:gustavo-gomez": 'PAR',
  "PAL:jefte": 'BRA',
  "PAL:lucas-evangelista": 'BRA',
  "PAL:paulinho": 'BRA',
  "BOT:alex-telles": 'BRA',
  "BOT:huguinho": 'BRA',
  "BOT:jordan-barrera": 'COL',
  "FLU:alisson": 'BRA',
  "FLU:matheus-reis": 'MEX',
  "JUN:yimmi-chara": 'COL',
  "IDV:patrik-mercado": 'EQU',
  "HIL:saimon-bouabre": 'FRA',
  "PSG:marquinhos": 'BRA',
  "BAY:harry-kane": 'ING',
  "BAY:alphonso-davies": 'CAN',
  "LIV:federico-chiesa": 'ITA',
  "FLU:samuel-xavier": 'BRA',
  "SAO:sabino": 'BRA',
  "SAO:rafael-toloi": 'ITA',
  "SAO:domingos-duarte": 'POR',
  "SAO:nicolas": 'BRA',
  "SAO:aurelio-buta": 'POR',
  "SAO:marcos-antonio": 'BRA',
  "SAO:jonathan-calleri": 'ARG',
  "COR:gustavo-henrique": 'BRA',
  "COR:rodrigo-garro": 'ARG',
  "COR:zakaria-labyad": 'MAR',
  "COR:kayke": 'BRA',
  "CAM:everson": 'BRA',
  "CAM:alan-minda": 'EQU',
  "CRU:joao-marcelo": 'BRA',
  "CRU:lucas-silva": 'BRA',
  "CRU:gerson": 'BRA',
  "CRU:fabrizio-peralta": 'PAR',
  "CRU:felipe-morais": 'BRA',
  "RIV:nicolas-otamendi": 'ARG',
  "RIV:anibal-moreno": 'ARG',
  "RIV:gonzalo-montiel": 'ARG',
  "RIV:agustin-ruberto": 'ARG',
  "BOC:leandro-paredes": 'ARG',
  "BOC:agustin-marchesin": 'ARG',
  "RAC:valentin-carboni": 'ARG',
  "RAC:marco-di-cesare": 'ARG',
  "RAC:alan-forneris": 'ARG',
  "EST:baltasar-rodriguez": 'ARG',
  "EST:guido-carrillo": 'ARG',
  "VEL:elias-gomez": 'ARG',
  "VEL:jano-gordon": 'ARG',
  "IND:santiago-arias": 'COL',
  "IND:ivan-marcone": 'ARG',
  "IND:chimy-avila": 'ARG',
  "IND:joel-medina": 'ARG',
  "TAL:matias-gomez": 'ARG',
  "PEN:leonardo-fernandez": 'URU',
  "PEN:diego-laxalt": 'URU',
  "PEN:franco-romero": 'URU',
  "PEN:maximiliano-olivera": 'URU',
  "NAC:sebastian-coates": 'URU',
  "NAC:luis-mejia": 'PAN',
  "NAC:bruno-zuculini": 'ARG',
  "NAC:alejandro-martinez": 'ARG',
  "OLI:richard-ortiz": 'PAR',
  "OLI:manuel-romero": 'PAR',
  "CCP:gustavo-velazquez": 'PAR',
  "CCP:blas-riveros": 'PAR',
  "CCP:gaston-gimenez": 'PAR',
  "CCP:gabriel-aguayo": 'PAR',
  "LIB:lorenzo-melgarejo": 'PAR',
  "LIB:matias-espinoza": 'PAR',
  "COL:javier-correa": 'ARG',
  "COL:claudio-aquino": 'ARG',
  "COL:arturo-vidal": 'CHI',
  "COL:fernando-de-paul": 'CHI',
  "COL:diego-ulloa": 'CHI',
  "UCH:igor-lichnovsky": 'CHI',
  "UCH:marcelo-morales": 'CHI',
  "UCH:eduardo-vargas": 'CHI',
  "UCH:marcelo-diaz": 'CHI',
  "ANA:cristian-arango": 'COL',
  "LDU:jose-quintero": 'EQU',
  "IDV:guido-villar": 'ARG',
  "IDV:juan-cazares": 'EQU',
  "IDV:jean-arroyo": 'EQU',
  "UNI:gianluca-lapadula": 'PER',
  "UNI:lisandro-alzugaray": 'ARG',
  "UNI:aldo-corzo": 'PER',
  "BOL:leonel-justiniano": 'BOL',
  "CRZ:erik-lira": 'MEX',
  "CRZ:amaury-morales": 'MEX',
  "CRZ:mateo-levy": 'MEX',
  "HIL:sultan-mandash": 'SAU',
  "AHL:mohamed-el-shenawy": 'EGY',
  "AHL:youssef-belammari": 'MAR',
  "AHL:amr-el-gazar": 'EGY',
  "AHL:yasser-ibrahim": 'EGY',
  "AHL:taher-mohamed": 'EGY',
  "AHL:cristo": 'TUN',
  "AHL:kabaka": 'EGY',
  "CRZ:cristian-jimenez": 'MEX',
  "HIL:salem-al-dawsari": 'SAU',
  "PEN:brandon-alvarez": 'URU',
  "AHL:ibrahim-el-asyuti": 'EGY',
  "FLU:julian-millan": 'COL',
  "FLU:john-kennedy": 'BRA',
  "CAM:alan-franco": 'EQU',
  "CAM:maycon": 'BRA',
  "CAM:reinier": 'BRA',
  "CRU:luis-sinisterra": 'COL',
  "CRU:kaio-jorge": 'BRA',
  "INT:sergio-rochet": 'URU',
  "INT:diego-esser": 'BRA',
  "INT:alexandro-bernabei": 'ARG',
  "INT:benjamin": 'GAN',
  "INT:alan-patrick": 'BRA',
  "INT:kayky": 'BRA',
  "GRE:walter-kannemann": 'ARG',
  "GRE:joao-pedro": 'BRA',
  "GRE:juan-nardoni": 'ARG',
  "GRE:jose-enamorado": 'COL',
  "GRE:roger": 'BRA',
  "BAH:leo-vieira": 'BRA',
  "BAH:nicolas-acevedo": 'URU',
  "BAH:everton-ribeiro": 'BRA',
  "VAS:robert-renan": 'BRA',
  "VAS:carlos-cuesta": 'COL',
  "VAS:paulo-henrique": 'BRA',
  "VAS:cauan-barros": 'BRA',
  "VAS:thiago-mendes": 'BRA',
  "VAS:tche-tche": 'BRA',
  "VAS:nuno-moreira": 'POR',
  "SAN:gabriel-brazao": 'BRA',
  "SAN:lucas-verissimo": 'BRA',
  "SAN:alexis-duarte": 'PAR',
  "SAN:vinicius-lira": 'BRA',
  "SAN:gustavinho": 'BRA',
  "SAN:neymar": 'BRA',
  "RBB:fabricio": 'BRA',
  "RBB:patrick": 'BRA',
  "RBB:matheus-fernandes": 'BRA',
  "RBB:rodriguinho": 'BRA',
  "RBB:davi-gomes": 'BRA',
  "RBB:fernando": 'BRA',
  "MIR:reinaldo": 'BRA',
  "MIR:neto-moura": 'BRA',
  "MIR:wallisson": 'BRA',
  "MIR:negueba": 'BRA',
  "MIR:edson-carioca": 'BRA',
  "VIT:edu-ribeiro": 'BRA',
  "VIT:nathan-mendes": 'BRA',
  "VIT:fabiano": 'BRA',
  "VIT:mateus-silva": 'BRA',
  "VIT:baralhas": 'BRA',
  "VIT:dudu": 'BRA',
  "CAP:santos": 'BRA',
  "CAP:kevin-viveros": 'COL',
  "CHA:carvalheira": 'BRA',
  "CHA:vinicius-balieiro": 'BRA',
  "CHA:yago-felipe": 'BRA',
  "CHA:dylan-borrero": 'COL',
  "CHA:mauricio-garcez": 'BRA',
  "CFC:jacy": 'BRA',
  "CFC:rodrigo-moledo": 'BRA',
  "CFC:nicolas-fonseca": 'URU',
  "CFC:sebastian-gomez": 'COL',
  "CFC:keno": 'BRA',
  "CFC:lucas-ronier": 'BRA',
  "REM:matheus-felipe": 'BRA',
  "REM:marllon": 'BRA',
  "REM:leonel-picco": 'ARG',
  "RBB:cleiton": 'BRA',
  "REM:jaja": 'BRA',
  "SAN:alvaro-barreal": 'ARG',
  "RMA:federico-valverde": 'URU',
  "RMA:rodrygo": 'BRA',
  "RMA:raul-asencio": 'ESP',
  "RMA:endrick": 'BRA',
  "RMA:ferland-mendy": 'FRA',
  "RMA:jorge-cestero": 'ESP',
  "BAR:rodri": 'ESP',
  "BAR:lamine-yamal": 'ESP',
  "BAR:raphinha": 'BRA',
  "BAR:pau-cubarsi": 'ESP',
  "BAR:xavi-espart": 'ESP',
  "BAR:roony-bardghji": 'SUE',
  "MCI:marc-guehi": 'ING',
  "MCI:antoine-semenyo": 'GAN',
  "MCI:ruben-dias": 'POR',
  "LIV:virgil-van-dijk": 'HOL',
  "LIV:hugo-ekitike": 'FRA',
  "LIV:conor-bradley": 'IRN',
  "LIV:giovanni-leoni": 'ITA',
  "LIV:wataru-endo": 'JAP',
  "LIV:vitezslav-jaros": 'TCH',
  "CHE:joao-pedro": 'BRA',
  "CHE:reece-james": 'ING',
  "PSG:khvicha-kvaratskhelia": 'GEO',
  "PSG:desire-doue": 'FRA',
  "BAY:michael-olise": 'FRA',
  "BAY:manuel-neuer": 'ALE',
  "BAY:ismael-saibari": 'MAR',
  "BAY:serge-gnabry": 'ALE',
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
      // nacionalidade (Transfermarkt). Sem o dado: brasileiro se joga no Brasileirão; em clube estrangeiro fica
      // sem nacionalidade (não dá química de nação), para não virar "espanhol" só por jogar na Espanha
      const nat = (typeof PLAYER_NATIONS !== 'undefined' && PLAYER_NATIONS[id]) || (c.country ? null : 'BRA');
      PLAYERS[id] = { id, name, shirt: (SHIRT_NAMES && SHIRT_NAMES[name]) || name, pos, ovr: o, club: c.id, photo, value: gamePrice(o), mv: realMv, nat };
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
/* Draft online livre: nas rodadas de titulares cada um escolhe, na sua vez, qualquer vaga que ainda
   falta na própria formação. takenSlots = vagas (0 a 10) já preenchidas. */
function draftOpenSlots(formation, takenSlots) {
  const f = FORMATIONS[formation] || FORMATIONS['4-3-3'];
  return f.map((s, i) => i).filter(i => !takenSlots.includes(i));
}
/* vaga onde entra um jogador da posição "pos" (a primeira vaga aberta dessa função) ou undefined */
function draftSlotFor(formation, takenSlots, pos) {
  const f = FORMATIONS[formation] || FORMATIONS['4-3-3'];
  return draftOpenSlots(formation, takenSlots).find(i => f[i].role === pos);
}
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
   sobe). Mínimo de €1 mi. Dobra a cada 6 pontos de overall: craque é caro, mas dá para comprar.
   Ex.: 60 → €2 mi · 70 → €5 mi · 75 → €10 mi · 80 → €17 mi · 85 → €30 mi · 90 → €54 mi
   Com €135 mi dá um time inteiro de ~77, ou um craque e o resto mais barato. */
function gamePrice(ovr) {
  return Math.max(1, Math.round(17 * Math.pow(2, (ovr - 80) / 6)));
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

/* ---------- Química (mesma lógica do Ultimate Team) ----------
   Cada titular tem de 0 a 3 pontos de química; o time vai de 0 a 33.
   Só ganha química (e só conta para os outros) quem joga na posição dele: fora de posição = 0.
   Os pontos vêm de quantos titulares em posição dividem com ele:
     clube:        2 → +1 · 5 → +2 · 7 → +3
     liga:         3 → +1 · 5 → +2 · 8 → +3
     nacionalidade 2 → +1 · 5 → +2 · 8 → +3
   A soma é limitada a 3. Como o modo individual é todo do Brasileirão, a liga brasileira não dá pontos
   (senão todo mundo teria 3 só por jogar na posição); as ligas estrangeiras do online dão. */
const CHEM_CLUB = [2, 5, 7], CHEM_LEAGUE = [3, 5, 8], CHEM_NATION = [2, 5, 8];
const CHEM_BONUS = 2 / 3; // cada ponto de química soma isto ao overall do jogador (3 pontos = +2)
function chemSteps(n, steps) { return n >= steps[2] ? 3 : n >= steps[1] ? 2 : n >= steps[0] ? 1 : 0; }
function playerLeague(p) { return CLUBS[p.club] && CLUBS[p.club].country || 'BRA'; }
function chemistry(ids, formation) {
  const f = FORMATIONS[formation];
  const on = ids.map((id, i) => { const p = PLAYERS[id]; return p && f[i] && p.pos === f[i].role ? p : null; });
  const cnt = { c: {}, l: {}, n: {} };
  for (const p of on) if (p) {
    cnt.c[p.club] = (cnt.c[p.club] || 0) + 1;
    const lg = playerLeague(p); cnt.l[lg] = (cnt.l[lg] || 0) + 1;
    if (p.nat) cnt.n[p.nat] = (cnt.n[p.nat] || 0) + 1;
  }
  const by = on.map(p => {
    if (!p) return 0;
    const lg = playerLeague(p);
    return Math.min(3, chemSteps(cnt.c[p.club], CHEM_CLUB) + (lg === 'BRA' ? 0 : chemSteps(cnt.l[lg], CHEM_LEAGUE)) + (p.nat ? chemSteps(cnt.n[p.nat], CHEM_NATION) : 0));
  });
  return { by, total: by.reduce((a, b) => a + b, 0) };
}

/* Força de um time: média de overall efetivo, com o bônus da química de cada jogador */
function teamProfile(ids, formation, boost = 0) {
  const f = FORMATIONS[formation];
  const acc = { att: [0, 0], mid: [0, 0], def: [0, 0], gk: [0, 0] };
  const ch = chemistry(ids, formation);
  let sum = 0, bsum = 0;
  ids.forEach((id, i) => {
    const p = PLAYERS[id]; if (!p) return;
    const role = f[i].role;
    const b = ch.by[i] * CHEM_BONUS;
    const e = effOvr(p, role) + b;
    sum += e - b; bsum += b;
    for (const k in ROLE_W[role]) { acc[k][0] += e * ROLE_W[role][k]; acc[k][1] += ROLE_W[role][k]; }
  });
  const chem = Math.round(ch.total / 33 * 100);
  const g = k => (acc[k][1] ? acc[k][0] / acc[k][1] : 35) + boost;
  return { base: sum / 11, ovr: (sum + bsum) / 11 + boost, att: g('att'), mid: g('mid'), def: g('def'), gk: g('gk'), chem, chemPts: ch.total, chemBy: ch.by };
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

/* chance de vermelho direto por time e por jogo (fora os segundos amarelos) */
const RED_CHANCE = 0.085;
const SCORE_W = { ATA: 5, PD: 3.6, PE: 3.6, MEI: 2.6, VOL: 1, LD: .7, LE: .7, ZAG: .6, GOL: 0 };
const ASSIST_W = { MEI: 4, PD: 3.2, PE: 3.2, ATA: 2.2, LD: 2, LE: 2, VOL: 1.5, ZAG: .5, GOL: .05 };
const FOUL_W = { ZAG: 3, VOL: 3.5, LD: 2.5, LE: 2.5, MEI: 1.5, PD: 1.2, PE: 1.2, ATA: 1.2, GOL: .3 };

/* Simulação completa de uma partida.
   side: {lineup, formation, boost}. Retorna placar, eventos e estatísticas.
   opt.from / opt.added: simula só o trecho depois do minuto "from" (usado na troca de tática durante o jogo). */
function simulateMatch(A, B, opt = {}) {
  const from = opt.from || 0;
  const pa = teamProfile(A.lineup, A.formation, A.boost || 0);
  const pb = teamProfile(B.lineup, B.formation, B.boost || 0);
  const fa = 1 + gauss() * 0.025, fb = 1 + gauss() * 0.025; // fase do dia (imprevisibilidade)
  const tm = tacticMods(A.tactic, B.tactic, pa, pb);
  const added = opt.added != null ? opt.added : rint(2, 6);
  const end = 90 + added, frac = from ? Math.max(0, end - from) / end : 1; // parte do jogo que falta
  const xa = clamp(expectedGoals(pa, pb, fa, fb) * tm.a, 0.1, 5.5) * frac, xb = clamp(expectedGoals(pb, pa, fb, fa) * tm.b, 0.1, 5.5) * frac;
  let ga = poisson(xa), gb = poisson(xb);
  const events = [];

  const roster = side => side.lineup.map((id, i) => ({ id, role: FORMATIONS[side.formation][i].role })).filter(x => PLAYERS[x.id]);
  const ra = roster(A), rb = roster(B);
  const randMin = from ? () => rint(Math.min(from + 1, end), end) : () => Math.random() < 0.5 ? rint(1, 45) : rint(46, 90 + added);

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

  // cartões: amarelos, vermelho direto e segundo amarelo (vira expulsão)
  const yA = poisson(1.8 * frac), yB = poisson(1.9 * frac);
  const cardsFor = (side, r, n) => {
    for (let k = 0; k < n; k++) events.push({ min: randMin(), type: 'yellow', side, player: weightedPick(r, x => FOUL_W[x.role]).id });
  };
  cardsFor('A', ra, yA); cardsFor('B', rb, yB);
  const redMin = () => from ? rint(Math.min(from + 1, end), end) : rint(20, 88);
  for (const [side, r, p] of [['A', ra, RED_CHANCE], ['B', rb, RED_CHANCE * 1.1]]) {
    if (Math.random() < p * frac) events.push({ min: redMin(), type: 'red', side, player: weightedPick(r, x => FOUL_W[x.role] * (x.role === 'GOL' ? .3 : 1)).id });
  }
  // dois amarelos no mesmo jogador = expulso no minuto do segundo
  const ys = {};
  for (const e of events.filter(e => e.type === 'yellow').sort((x, y) => x.min - y.min)) {
    const k = e.side + e.player; ys[k] = (ys[k] || 0) + 1;
    if (ys[k] !== 2) continue;
    // o juiz nem sempre dá o segundo amarelo: muitas vezes o jogador "segura" e o cartão vai para outro
    if (Math.random() < 0.35 && !events.some(x => x.type === 'red' && x.player === e.player)) events.push({ min: e.min, type: 'red', side: e.side, player: e.player, second: true });
    else { const r = e.side === 'A' ? ra : rb; e.player = weightedPick(r.filter(x => x.id !== e.player), x => FOUL_W[x.role]).id; }
  }
  // um expulso por time conta (o primeiro); depois dele o time joga com um a menos
  const firstRed = {};
  for (const e of events.filter(e => e.type === 'red').sort((x, y) => x.min - y.min)) if (!firstRed[e.side]) firstRed[e.side] = e;
  for (let i = events.length - 1; i >= 0; i--) { const e = events[i]; if (e.type === 'red' && firstRed[e.side] !== e) events.splice(i, 1); }
  // cartão de quem já foi expulso some; e o expulso não faz mais nada no jogo
  for (let i = events.length - 1; i >= 0; i--) { const e = events[i], r = firstRed[e.side]; if (r && e.type === 'yellow' && e.player === r.player && e.min > r.min) events.splice(i, 1); }
  for (const side of ['A', 'B']) {
    const r = firstRed[side]; if (!r) continue;
    const mine = side === 'A' ? ra : rb, opp = side === 'A' ? rb : ra, xOpp = side === 'A' ? xb : xa;
    const left = Math.max(0, end - r.min) / Math.max(1, end - from);
    // com um a menos: parte dos gols depois da expulsão não sai...
    for (let i = events.length - 1; i >= 0; i--) { const e = events[i]; if (e.type === 'goal' && e.side === side && e.min > r.min && Math.random() < 0.3) events.splice(i, 1); }
    // ...e o rival cria mais
    const extra = poisson(xOpp * left * 0.4);
    for (let k = 0; k < extra; k++) {
      const sc = weightedPick(opp, x => SCORE_W[x.role] * Math.pow(effOvr(PLAYERS[x.id], x.role) / 70, 3));
      const others = opp.filter(x => x.id !== sc.id);
      events.push({ min: rint(Math.min(r.min + 1, end), end), type: 'goal', side: side === 'A' ? 'B' : 'A', player: sc.id, assist: Math.random() < 0.72 ? weightedPick(others, x => ASSIST_W[x.role]).id : null });
    }
    // o expulso não marca nem dá passe depois de sair
    for (const e of events) if (e.side === side && e.min > r.min) {
      if (e.player === r.player && (e.type === 'goal' || e.type === 'chance')) e.player = weightedPick(mine.filter(x => x.id !== r.player), x => SCORE_W[x.role] + .2).id;
      if (e.assist === r.player) e.assist = null;
    }
  }
  ga = events.filter(e => e.type === 'goal' && e.side === 'A').length; gb = events.filter(e => e.type === 'goal' && e.side === 'B').length;
  const rA = events.filter(e => e.type === 'red' && e.side === 'A').length, rB = events.filter(e => e.type === 'red' && e.side === 'B').length;
  const yAc = events.filter(e => e.type === 'yellow' && e.side === 'A').length, yBc = events.filter(e => e.type === 'yellow' && e.side === 'B').length;

  const shotsA = Math.max(ga + (from ? 0 : 1), Math.round(xa * 5.5 + (3 + Math.random() * 4) * frac));
  const shotsB = Math.max(gb + (from ? 0 : 1), Math.round(xb * 5.5 + (3 + Math.random() * 4) * frac));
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
  chances('A', ra, rb, Math.round(Math.min(4, Math.max(0, shotsA - ga - rint(2, 5))) * (from ? Math.min(1, frac * 1.6) : 1)));
  chances('B', rb, ra, Math.round(Math.min(4, Math.max(0, shotsB - gb - rint(2, 5))) * (from ? Math.min(1, frac * 1.6) : 1)));

  // chances criadas depois da expulsão não podem ser do expulso
  for (const side of ['A', 'B']) {
    const r = firstRed[side]; if (!r) continue;
    const mine = side === 'A' ? ra : rb;
    for (const e of events) if (e.side === side && e.min > r.min && e.player === r.player && e.type !== 'red') e.player = weightedPick(mine.filter(x => x.id !== r.player), x => SCORE_W[x.role] + .2).id;
  }
  // narração tática: como os estilos se encaixaram
  if (A.tactic && B.tactic && from) {
    // depois de uma troca: um comentário se o novo encaixe deu vantagem a alguém
    const winner = tm.edge === 1 ? 'A' : tm.edge === -1 ? 'B' : null;
    if (winner && end - from > 6) events.push({ min: rint(from + 3, Math.min(end, from + 15)), type: 'tactic', side: winner, style: (winner === 'A' ? A.tactic : B.tactic).style, good: true, late: true });
  } else if (A.tactic && B.tactic) {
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
    yellows: [yAc, yBc],
    reds: [rA, rB],
    passAcc: [passA, passB],
    xg: [+xa.toFixed(2), +xb.toFixed(2)],
  };
  return { ga, gb, added, events, stats, profA: pa, profB: pb, tactic: { edge: tm.edge, fitA: tm.fitA, fitB: tm.fitB } };
}

/* Troca de tática durante o jogo: mantém tudo o que aconteceu até o minuto "min" e simula o resto
   com as táticas novas. prev: { events, stats, added }. side: 'A' ou 'B' (quem trocou, para a narração).
   Devolve o jogo completo (eventos, placar e estatísticas juntando as duas partes). */
function resimulateFrom(prev, A, B, min, side, newTactic) {
  const end = 90 + prev.added;
  min = clamp(Math.round(min), 0, end);
  const rest = simulateMatch(A, B, { from: min, added: prev.added });
  const keep = prev.events.filter(e => e.min <= min);
  const change = { min, type: 'tacswap', side, style: newTactic.style, mentality: newTactic.mentality };
  const events = [...keep, change, ...rest.events];
  const goals = s => events.filter(e => e.type === 'goal' && e.side === s).length;
  const w = min / end, st = prev.stats, ns = rest.stats;
  const mixSum = k => [0, 1].map(i => Math.round(st[k][i] * w + ns[k][i]));
  const mixAvg = k => [0, 1].map(i => Math.round(st[k][i] * w + ns[k][i] * (1 - w)));
  const possA = Math.round(st.poss[0] * w + ns.poss[0] * (1 - w));
  const stats = {
    poss: [possA, 100 - possA], shots: mixSum('shots'), onTarget: mixSum('onTarget'), corners: mixSum('corners'), fouls: mixSum('fouls'),
    yellows: [0, 1].map(i => events.filter(e => e.type === 'yellow' && e.side === 'AB'[i]).length),
    reds: [0, 1].map(i => events.filter(e => e.type === 'red' && e.side === 'AB'[i]).length),
    passAcc: mixAvg('passAcc'), xg: [0, 1].map(i => +(st.xg[i] * w + ns.xg[i]).toFixed(2)),
  };
  stats.shots = stats.shots.map((v, i) => Math.max(v, goals('AB'[i])));
  stats.onTarget = stats.onTarget.map((v, i) => Math.min(stats.shots[i], Math.max(v, goals('AB'[i]))));
  return { ga: goals('A'), gb: goals('B'), added: prev.added, events, stats, tactic: rest.tactic };
}

/* =========================================================================
   PÊNALTIS — disputa cobrança a cobrança
   Cada cobrador converte conforme a "qualidade de batida" (overall + bônus da posição)
   contra o goleiro adversário. 5 cobranças alternadas (para antes se já estiver decidido)
   e, empatado, alternadas até alguém errar. Depois dos 5 escolhidos, batem os demais titulares.
   ========================================================================= */
const PEN_POS = { ATA: 5, PD: 4, PE: 4, MEI: 4, VOL: 1, LD: 0, LE: 0, ZAG: -2, GOL: -10 };
function penSkill(p) { return p.ovr + (PEN_POS[p.pos] || 0); }
function penChance(takerId, keeperId) {
  const t = PLAYERS[takerId], k = PLAYERS[keeperId];
  return clamp(0.75 + (penSkill(t) - (k ? k.ovr : 60)) / 120, 0.5, 0.93);
}
function autoTakers(lineup) { return lineup.filter(id => PLAYERS[id]).sort((a, b) => penSkill(PLAYERS[b]) - penSkill(PLAYERS[a])).slice(0, 5); }
function keeperOf(lineup, formation) { const i = FORMATIONS[formation].findIndex(s => s.role === 'GOL'); return lineup[i]; }
function takerOrder(lineup, takers) {
  const valid = lineup.filter(id => PLAYERS[id]);
  const chosen = (takers || []).filter((id, i, a) => valid.includes(id) && a.indexOf(id) === i).slice(0, 5);
  // depois dos escolhidos (ou no lugar dos que faltarem), os melhores batedores que sobraram
  return [...chosen, ...valid.filter(id => !chosen.includes(id)).sort((x, y) => penSkill(PLAYERS[y]) - penSkill(PLAYERS[x]))];
}
/* A, B: { lineup, formation, takers }. Devolve { kicks: [{ side, taker, keeper, scored, kind }], a, b, winner: 'A' | 'B' } */
function shootout(A, B) {
  const oA = takerOrder(A.lineup, A.takers), oB = takerOrder(B.lineup, B.takers);
  const kA = keeperOf(B.lineup, B.formation), kB = keeperOf(A.lineup, A.formation); // quem defende o chute de A é o goleiro de B
  const kicks = []; let a = 0, b = 0;
  const kick = (side, n) => {
    const order = side === 'A' ? oA : oB, taker = order[n % order.length], keeper = side === 'A' ? kA : kB;
    const scored = Math.random() < penChance(taker, keeper);
    const kind = scored ? 'gol' : weightedPick(['defesa', 'fora', 'trave'], k => ({ defesa: 6, fora: 2.5, trave: 1.5 })[k]);
    kicks.push({ side, taker, keeper, scored, kind });
    if (scored) { if (side === 'A') a++; else b++; }
  };
  for (let n = 0; n < 5; n++) {
    kick('A', n); if (a > b + (5 - n) || b > a + (5 - n - 1)) break;
    kick('B', n); if (a > b + (5 - n - 1) || b > a + (5 - n - 1)) break;
  }
  for (let n = 5; a === b && n < 60; n++) { kick('A', n); kick('B', n); }
  return { kicks, a, b, winner: a > b ? 'A' : 'B' };
}

export { SEASON, CLUBS, CLUB_LIST, PLAYERS, POS_LIST, POS_NAME, FORMATIONS, STYLES, MENTALITIES,
  teamProfile, assignLineup, bestLineup, simulateMatch, resimulateFrom, shootout, autoTakers, effOvr, gamePrice, BENCH_MAX, DRAFT_BENCH, draftSeq, draftOpenSlots, draftSlotFor };
