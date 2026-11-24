-- Partida "ao vivo": enquanto a transmissão passa, os jogadores podem trocar a tática e o servidor
-- refaz o resto do jogo. Vitórias, gols e roubo só são gravados quando a partida termina.
alter table public.matches drop constraint if exists matches_steal_status_check;
alter table public.matches add constraint matches_steal_status_check check (steal_status in ('none', 'pending', 'done', 'live'));

-- Cobradores de pênalti escolhidos por cada jogador (até 5, na ordem); usados na disputa do mata-mata.
alter table public.tactics add column if not exists takers jsonb;
