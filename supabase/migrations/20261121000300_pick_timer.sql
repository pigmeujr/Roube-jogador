-- Tempo limite por escolha no draft: quando passa do prazo, o servidor escolhe automaticamente.
alter table public.rooms add column if not exists pick_deadline timestamptz;
alter table public.rooms add column if not exists pick_seconds int not null default 60;
alter table public.draft_picks add column if not exists auto boolean not null default false;  -- escolha automática (tempo esgotado)
