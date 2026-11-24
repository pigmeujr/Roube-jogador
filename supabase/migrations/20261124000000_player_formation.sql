-- Cada participante escolhe a formação no lobby, antes do draft por turnos.
alter table public.room_players add column if not exists formation text not null default '4-3-3';
