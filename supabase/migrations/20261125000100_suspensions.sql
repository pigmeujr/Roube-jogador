-- Cartão vermelho: o expulso fica fora do próximo jogo do time (sai da escalação e entra o melhor reserva).
alter table public.squads add column if not exists suspended text[] not null default '{}';
