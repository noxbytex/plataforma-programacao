-- 004_permissoes.sql
-- Corrige "permission denied for table ...": projetos novos do Supabase não liberam
-- automaticamente as tabelas para usuários logados. A SEGURANÇA continua nas regras RLS
-- (cada aluno só vê os próprios dados). Pode rodar mais de uma vez.

grant usage on schema public to authenticated, service_role;

-- Conteúdo do curso: leitura por alunos logados (RLS decide o que cada um enxerga)
grant select on public.courses, public.modules, public.lessons, public.projects, public.achievements to authenticated;

-- Dados do aluno: só leitura (quem grava é a função submit_quiz no servidor)
grant select on public.profiles, public.user_stats, public.lesson_progress, public.user_achievements to authenticated;

-- Projetos do aluno: ele cria e atualiza os seus
grant select, insert, update on public.user_projects to authenticated;

-- Perfil: só pode alterar estes campos
grant update (display_name, avatar_url, ranking_opt_in) on public.profiles to authenticated;

-- Administração (as regras RLS só deixam passar quem está em admin_users)
grant select on public.admin_users to authenticated;
grant insert, update, delete on public.courses, public.modules, public.lessons,
  public.quiz_questions, public.projects, public.achievements to authenticated;

-- Perguntas do quiz: o gabarito (correct_answer, explanation) continua escondido
revoke select on public.quiz_questions from authenticated;
grant select (id, lesson_id, question, options, order_index) on public.quiz_questions to authenticated;

-- Servidor (chave secreta, nunca no navegador)
grant all on all tables in schema public to service_role;
