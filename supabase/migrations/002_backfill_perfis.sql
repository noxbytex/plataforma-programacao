-- 002_backfill_perfis.sql
-- Cria perfil e estatísticas para contas que foram criadas ANTES do gatilho existir.
-- Pode rodar mais de uma vez sem problema.
insert into public.profiles (id, display_name)
select u.id,
       case when char_length(n) >= 2 then n else 'Aluno' end
from (
  select id, left(trim(coalesce(nullif(trim(raw_user_meta_data ->> 'display_name'), ''), split_part(email, '@', 1))), 40) as n
  from auth.users
) u
on conflict (id) do nothing;

insert into public.user_stats (user_id)
select id from auth.users
on conflict (user_id) do nothing;
