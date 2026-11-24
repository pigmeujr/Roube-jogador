-- A tabela de presença precisa de permissão explícita para o servidor (projetos novos não expõem tabelas sozinhos).
-- Sem isto o sinal de presença falhava e o bot nunca sabia quem tinha saído.
grant select, insert, update, delete on public.room_presence to service_role;
