-- Permissões explícitas (projetos novos do Supabase não expõem tabelas automaticamente).
-- Navegadores (authenticated): só leitura, filtrada pelo RLS. Servidor (service_role): leitura e escrita.
grant usage on schema public to authenticated, service_role;
grant select on public.profiles, public.rooms, public.room_players, public.squads, public.tactics,
  public.matches, public.transfers to authenticated;
grant select, insert, update, delete on public.profiles, public.rooms, public.room_players, public.squads,
  public.tactics, public.matches, public.transfers to service_role;
grant execute on function public.friends_ranking() to authenticated;
grant execute on function public.is_room_member(uuid) to authenticated;
