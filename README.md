# Brasileirão – Roube o Craque ⚽🦹

Jogo de futebol para navegador baseado no **Campeonato Brasileiro Série A 2026**.
Escolha um clube, monte o seu elenco com jogadores reais dentro do orçamento e dispute o
Brasileirão em pontos corridos. **Venceu? Roube o craque que quiser do rival. Perdeu? O rival pode roubar de você.**

## Como jogar

Basta abrir o `index.html` em qualquer navegador moderno (não precisa instalar nada).
É necessário estar conectado à internet para carregar fotos e escudos.

## Recursos

- **20 clubes da Série A 2026** e 668 jogadores reais, com foto, posição (LD, LE, ZAG, VOL, MEI, PD, PE, ATA, GOL), overall e preço.
- **Escolha do clube:** você assume o nome e o escudo de um dos 20 clubes; o elenco é você quem monta.
- **Draft com orçamento equilibrado:** preço cresce com o overall e o jogo garante que sempre dá para completar os 11.
- **Brasileirão de pontos corridos:** 20 times, turno único (19 rodadas) ou turno e returno (38 rodadas), com classificação, mando de campo, zonas de Libertadores, Sul-Americana e rebaixamento.
- **Roubo de jogadores:** o vencedor pode levar um jogador do perdedor — vale para você, para os rivais contra você e para os jogos entre os clubes. Se ninguém do rival melhorar o time, o vencedor pula o roubo.
- **Tática:** estilo (Posse, Pressão alta, Contra-ataque, Jogo direto) e mentalidade. Um olheiro mostra como o rival costuma jogar; acertar a tática aumenta as chances de vitória.
- **Partidas simuladas ao vivo** com narração, gols, cartões, estatísticas e análise tática.
- **Gestão do elenco:** titulares e reservas, troca de formação e evolução do overall.
- **Banco de jogadores** com o overall de todos, acessível sem começar um jogo.
- **Fim do campeonato:** classificação final, artilharia e líderes de assistência.
- Progresso salvo automaticamente no navegador.

## Modo Online (com amigos)

Salas privadas com código de convite, draft secreto, partidas simuladas no servidor e roubo de
jogadores entre os participantes. Usa [Supabase](https://supabase.com) (login anônimo com apelido,
Postgres com RLS, Realtime e a Edge Function `game`).

- **Para jogar com amigos pela internet**, publique o site (ex.: GitHub Pages: Settings → Pages → branch `main`)
  e mande o link + o código da sala. Abrir o `index.html` direto do computador também funciona, mas o link
  de convite só serve quando o jogo está publicado.
- **Configuração** (já feita neste repositório): `js/online-config.js` tem a URL e a *publishable key* do projeto.
  Nunca coloque a *secret key* no código.
- **Publicar mudanças no servidor** (precisa do Node.js):
  ```
  node tools/build-core.mjs                       # copia jogadores + simulação para o servidor
  npx supabase db push --remote                   # aplica supabase/migrations
  npx supabase functions deploy game --no-verify-jwt --use-api
  ```
- **Testar dois jogadores no mesmo computador:** abra duas abas com `?perfil=1` e `?perfil=2` no endereço.
- Segurança: os navegadores só leem os dados (RLS). Criar sala, confirmar elenco, simular partida e roubar
  passam pela função no servidor, que valida as regras; o elenco do adversário fica secreto até os dois
  confirmarem e a tática fica secreta até o jogo.

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página do jogo |
| `css/style.css` | Visual (tema escuro, responsivo) |
| `js/data.js` | Elencos, clubes, overalls e valores — **edite aqui para atualizar os elencos** |
| `js/photos.js` | Fotos dos jogadores |
| `js/engine.js` | Formações, força dos times, tática e simulação das partidas |
| `js/app.js` | Telas e regras do jogo (draft, liga, roubos, histórico) |
| `js/online.js` | Modo online: salas, lobby, draft secreto, partidas, roubo, ranking |
| `js/online-config.js` | URL e chave pública do Supabase |
| `supabase/migrations/` | Banco do modo online (tabelas, RLS, ranking) |
| `supabase/functions/game/` | Servidor: regras, simulação das partidas e roubos |
| `tools/build-core.mjs` | Gera o motor do servidor a partir de `data.js` + `engine.js` |

## Dados

Elencos, posições, valores de mercado, fotos, escudos e estatísticas da temporada: Transfermarkt (2026).
Os overalls são uma estimativa do jogo (valor de mercado ajustado por idade, desempenho na Série A 2026 e
avaliação individual), não notas oficiais. Fotos e escudos pertencem aos seus respectivos donos;
este é um projeto de fã, sem fins comerciais.
