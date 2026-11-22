-- Formatos de competição do modo online: pontos corridos, mata-mata e grupos + mata-mata.
alter table public.rooms add column if not exists format text not null default 'league'
  check (format in ('league', 'knockout', 'groups'));
alter table public.rooms add column if not exists legs int not null default 1 check (legs in (1, 2));
-- calendário: { rounds: [{ stage, label, games: [{ h, a }] }], groups: { A: [...] }, champion }
alter table public.rooms add column if not exists schedule jsonb not null default '{}'::jsonb;
alter table public.rooms add column if not exists champion uuid references auth.users (id);

alter table public.matches add column if not exists stage text not null default 'league';  -- league | groups | ko
alter table public.matches add column if not exists label text;                             -- "Rodada 2", "Semifinal"...
alter table public.matches add column if not exists group_key text;                         -- grupo (fase de grupos)
