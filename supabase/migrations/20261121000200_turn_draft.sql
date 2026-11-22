-- Draft por turnos: ordem sorteada, uma posição por vez (goleiros primeiro).
-- A cada nova posição, quem escolheu por último passa a escolher primeiro.
alter table public.rooms add column if not exists draft_order uuid[] not null default '{}';
alter table public.rooms add column if not exists draft_pick int not null default 0;  -- índice da próxima escolha

create table if not exists public.draft_picks (
  room_id uuid not null references public.rooms (id) on delete cascade,
  pick_no int not null,
  user_id uuid not null references auth.users (id),
  slot int not null,            -- vaga da formação base (4-3-3)
  player_id text not null,
  created_at timestamptz not null default now(),
  primary key (room_id, pick_no),
  unique (room_id, player_id)   -- o mesmo atleta não pode ser escolhido duas vezes na sala
);

alter table public.draft_picks enable row level security;
drop policy if exists "draft picks read" on public.draft_picks;
create policy "draft picks read" on public.draft_picks for select to authenticated using (public.is_room_member(room_id));
grant select on public.draft_picks to authenticated;
grant select, insert, update, delete on public.draft_picks to service_role;

do $$ begin
  begin alter publication supabase_realtime add table public.draft_picks; exception when duplicate_object then null; end;
end $$;
