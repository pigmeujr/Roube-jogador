-- Fecha sozinha a sala parada. Só muda o status para 'closed' (some de "Suas salas"):
-- partidas, roubos e o ranking entre amigos continuam guardados. Nada é apagado.
--   sala de espera: 30 minutos sem nenhuma mudança (o contador aparece na tela)
--   draft ou campeonato no meio: 3 dias sem nenhuma mudança
--   campeonato terminado: não mexe (dá para reiniciar)
-- Mesmos prazos em index.ts (IDLE_LOBBY_MS / IDLE_GAME_MS) e online.js (ON_IDLE_LOBBY_MS / ON_IDLE_GAME_MS).
create or replace function public.close_idle_rooms()
returns integer
language sql
security definer
set search_path = ''
as $$
  with fechadas as (
    update public.rooms
       set status = 'closed', updated_at = now()
     where status in ('lobby', 'draft', 'lineups', 'result')
       and updated_at < now() - case when status = 'lobby' then interval '30 minutes' else interval '3 days' end
    returning 1
  )
  select count(*)::int from fechadas;
$$;

-- só o agendador chama: nenhum jogador pode fechar salas por aqui
revoke all on function public.close_idle_rooms() from public, anon, authenticated;

-- a cada 5 minutos, dentro do próprio banco: pega as salas em que ninguém está com o site aberto
-- (com alguém na sala, o site avisa o servidor e ela fecha na hora em que o contador zera)
create extension if not exists pg_cron;
select cron.schedule('fechar-salas-inativas', '*/5 * * * *', 'select public.close_idle_rooms()');
