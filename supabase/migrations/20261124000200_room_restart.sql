-- Reiniciar a sala depois do fim da competição, sem criar outra.
-- Cada campeonato da mesma sala é uma "edição": as partidas e roubos antigos ficam
-- guardados (continuam valendo no ranking de amigos), mas a sala só mostra os da edição atual.
alter table public.rooms add column if not exists edition int not null default 1;
alter table public.matches add column if not exists edition int not null default 1;
alter table public.transfers add column if not exists edition int not null default 1;
