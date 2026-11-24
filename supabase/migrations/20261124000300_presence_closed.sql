-- Distingue quem FECHOU a página (aviso de saída) de quem só está parado.
-- No draft o bot só assume para quem fechou; quem está parado leva a penalidade do tempo esgotado.
alter table public.room_presence add column if not exists closed boolean not null default false;
