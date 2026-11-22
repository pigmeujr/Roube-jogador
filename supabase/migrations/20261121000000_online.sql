-- =========================================================================
-- Brasileirão – Roube o Craque · MODO ONLINE
-- Usuários (auth anônima + apelido), salas, elencos, partidas e roubos.
-- Segurança: os navegadores só LEEM (RLS). Toda escrita passa pela Edge
-- Function "game", que usa a service role, valida as regras e simula as
-- partidas no servidor. Assim ninguém altera resultado nem elenco alheio.
-- =========================================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null check (char_length(nickname) between 2 and 20),
  created_at timestamptz not null default now()
);

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  host uuid not null references auth.users (id),
  status text not null default 'lobby'
    check (status in ('lobby', 'draft', 'lineups', 'result', 'finished', 'closed')),
  max_players int not null default 2 check (max_players between 2 and 8),
  budget int not null default 110,
  round int not null default 0,
  current_match uuid,
  draft_done boolean not null default false,   -- elencos ficam visíveis a todos só depois disto
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.room_players (
  room_id uuid not null references public.rooms (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  nickname text not null,
  seat int not null,
  ready boolean not null default false,          -- pronto no lobby
  squad_confirmed boolean not null default false,
  lineup_ready boolean not null default false,   -- confirmou a escalação da rodada
  club_id text,                                   -- escudo escolhido
  left_room boolean not null default false,
  wins int not null default 0, draws int not null default 0, losses int not null default 0,
  goals_for int not null default 0, goals_against int not null default 0,
  joined_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

-- Elenco de cada participante (secreto até todos confirmarem)
create table if not exists public.squads (
  room_id uuid not null references public.rooms (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  formation text not null default '4-3-3',
  lineup text[] not null default '{}',
  bench text[] not null default '{}',
  start_ovr numeric,
  updated_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

-- Tática da próxima partida: só o dono vê (revelada no resultado da partida)
create table if not exists public.tactics (
  room_id uuid not null references public.rooms (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  tactic jsonb not null default '{"style":"posse","mentality":"equilibrada"}',
  primary key (room_id, user_id)
);

create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms (id) on delete cascade,
  round int not null,
  home uuid not null references auth.users (id),
  away uuid not null references auth.users (id),
  home_goals int not null,
  away_goals int not null,
  winner uuid references auth.users (id),        -- null = empate
  result jsonb not null,                         -- eventos, estatísticas, escalações e táticas usadas
  steal_status text not null default 'none' check (steal_status in ('none', 'pending', 'done')),
  created_at timestamptz not null default now()
);

create table if not exists public.transfers (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms (id) on delete cascade,
  match_id uuid references public.matches (id) on delete set null,
  player_id text not null,
  from_user uuid not null references auth.users (id),
  to_user uuid not null references auth.users (id),
  created_at timestamptz not null default now()
);

create index if not exists matches_room_idx on public.matches (room_id, round);
create index if not exists transfers_room_idx on public.transfers (room_id);
create index if not exists room_players_user_idx on public.room_players (user_id);

-- ---------- RLS: somente leitura para membros ----------
alter table public.profiles enable row level security;
alter table public.rooms enable row level security;
alter table public.room_players enable row level security;
alter table public.squads enable row level security;
alter table public.matches enable row level security;
alter table public.tactics enable row level security;
drop policy if exists "tactics own" on public.tactics;
create policy "tactics own" on public.tactics for select to authenticated using (user_id = auth.uid());
alter table public.transfers enable row level security;

create or replace function public.is_room_member(rid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from room_players where room_id = rid and user_id = auth.uid());
$$;

drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles for select to authenticated using (true);

drop policy if exists "rooms read" on public.rooms;
create policy "rooms read" on public.rooms for select to authenticated using (public.is_room_member(id));

drop policy if exists "room players read" on public.room_players;
create policy "room players read" on public.room_players for select to authenticated using (public.is_room_member(room_id));

drop policy if exists "squads read" on public.squads;
create policy "squads read" on public.squads for select to authenticated using (
  user_id = auth.uid()
  or (public.is_room_member(room_id) and exists (select 1 from rooms r where r.id = room_id and r.draft_done))
);

drop policy if exists "matches read" on public.matches;
create policy "matches read" on public.matches for select to authenticated using (public.is_room_member(room_id));

drop policy if exists "transfers read" on public.transfers;
create policy "transfers read" on public.transfers for select to authenticated using (public.is_room_member(room_id));

-- ---------- Ranking de amigos: você + quem já dividiu sala com você ----------
create or replace function public.friends_ranking()
returns table (user_id uuid, nickname text, played int, wins int, draws int, losses int,
               goals_for int, goals_against int, points int, stolen int)
language sql stable security definer set search_path = public as $$
  with friends as (
    select distinct rp2.user_id
    from room_players rp1 join room_players rp2 on rp2.room_id = rp1.room_id
    where rp1.user_id = auth.uid()
  ),
  games as (
    select m.home as uid, m.home_goals as gf, m.away_goals as ga from matches m
    union all
    select m.away, m.away_goals, m.home_goals from matches m
  )
  select f.user_id, coalesce(p.nickname, '?'),
    count(g.uid)::int,
    count(*) filter (where g.gf > g.ga)::int,
    count(*) filter (where g.gf = g.ga and g.uid is not null)::int,
    count(*) filter (where g.gf < g.ga)::int,
    coalesce(sum(g.gf), 0)::int, coalesce(sum(g.ga), 0)::int,
    (3 * count(*) filter (where g.gf > g.ga) + count(*) filter (where g.gf = g.ga and g.uid is not null))::int,
    (select count(*) from transfers t where t.to_user = f.user_id)::int
  from friends f
  left join profiles p on p.id = f.user_id
  left join games g on g.uid = f.user_id
  group by f.user_id, p.nickname
  order by 9 desc, 4 desc, (coalesce(sum(g.gf), 0) - coalesce(sum(g.ga), 0)) desc;
$$;
grant execute on function public.friends_ranking() to authenticated;

-- ---------- Realtime ----------
do $$
begin
  begin alter publication supabase_realtime add table public.rooms; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.room_players; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.squads; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.matches; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.transfers; exception when duplicate_object then null; end;
end $$;
