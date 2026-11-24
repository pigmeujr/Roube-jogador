-- Presença no modo online: cada navegador avisa a cada 15 s que está na sala.
-- Quem some por mais de 1 minuto (fechou o navegador, saiu do jogo) passa a ser
-- controlado por um bot no servidor: escolhe no draft, confirma a escalação e rouba.
-- Tabela separada de room_players para não disparar recargas do Realtime a cada aviso.
create table if not exists public.room_presence (
  room_id uuid not null references public.rooms(id) on delete cascade,
  user_id uuid not null,
  last_seen timestamptz not null default now(),
  primary key (room_id, user_id)
);
alter table public.room_presence enable row level security;
-- sem políticas: só a função do servidor (service role) lê e grava
