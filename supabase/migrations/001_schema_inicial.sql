-- =====================================================================
-- 001_schema_inicial.sql
-- Plataforma de ensino de programação - estrutura do banco (Supabase)
-- Cole este arquivo inteiro no SQL Editor do Supabase e clique em RUN.
-- É seguro rodar uma vez em um projeto novo.
-- =====================================================================

-- ---------- TABELAS DE CONTEÚDO ----------

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null default 'programacao',
  order_index int not null default 0,
  created_at timestamptz not null default now()
);

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text,
  order_index int not null default 0,
  unique (course_id, order_index)
);
create index modules_course_idx on public.modules(course_id);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  day_number int not null check (day_number > 0),
  title text not null,
  content jsonb not null default '{}'::jsonb,   -- seções da aula (bora entender, teoria, exemplos...)
  objectives text[] not null default '{}',
  estimated_minutes int not null default 30 check (estimated_minutes > 0),
  order_index int not null default 0,
  created_at timestamptz not null default now(),
  unique (module_id, order_index)
);
create index lessons_module_idx on public.lessons(module_id);
create index lessons_day_idx on public.lessons(day_number);

create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  question text not null,
  options jsonb not null,                        -- ["opção A","opção B",...]
  correct_answer int not null check (correct_answer >= 0),
  explanation text,
  order_index int not null default 0,
  check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) >= 2)
);
create index quiz_questions_lesson_idx on public.quiz_questions(lesson_id);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  course_id uuid references public.courses(id) on delete cascade,
  requirements jsonb not null default '[]'::jsonb,
  order_index int not null default 0
);
create index projects_course_idx on public.projects(course_id);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,                     -- usado pelas regras no servidor
  title text not null,
  description text,
  icon text,
  xp_reward int not null default 0 check (xp_reward >= 0)
);

-- ---------- TABELAS DO ALUNO ----------

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 40),
  avatar_url text,
  ranking_opt_in boolean not null default false, -- ranking privado por padrão
  created_at timestamptz not null default now()
);

create table public.user_stats (
  user_id uuid primary key references auth.users(id) on delete cascade,
  total_xp int not null default 0 check (total_xp >= 0),
  level int not null default 1 check (level >= 1),
  completed_lessons int not null default 0,
  current_streak int not null default 0,
  best_streak int not null default 0,
  last_study_date date,
  last_lesson_id uuid references public.lessons(id) on delete set null
);

create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  score int not null default 0 check (score between 0 and 100),       -- última nota
  best_score int not null default 0 check (best_score between 0 and 100),
  attempts int not null default 0,
  completed_at timestamptz,
  unique (user_id, lesson_id)
);
create index lesson_progress_user_idx on public.lesson_progress(user_id);

create table public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  unique (user_id, achievement_id)
);
create index user_achievements_user_idx on public.user_achievements(user_id);

create table public.user_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid not null references public.projects(id) on delete cascade,
  status text not null default 'em_andamento' check (status in ('em_andamento','enviado')),
  submission text check (submission is null or char_length(submission) <= 20000),
  updated_at timestamptz not null default now(),
  unique (user_id, project_id)
);
create index user_projects_user_idx on public.user_projects(user_id);

-- Administradores: preenchida SOMENTE manualmente pelo SQL Editor (ou service role).
-- Nenhuma política de escrita existe para usuários comuns.
create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ---------- FUNÇÕES AUXILIARES ----------

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

-- Aula liberada: é a primeira do curso, ou a anterior já foi concluída.
create or replace function public.is_lesson_unlocked(p_lesson_id uuid)
returns boolean language plpgsql stable security definer set search_path = public as $$
declare
  v_course uuid; v_day int; v_prev uuid;
begin
  if auth.uid() is null then return false; end if;
  if public.is_admin() then return true; end if;

  select m.course_id, l.day_number into v_course, v_day
  from public.lessons l join public.modules m on m.id = l.module_id
  where l.id = p_lesson_id;
  if v_course is null then return false; end if;

  select l.id into v_prev
  from public.lessons l join public.modules m on m.id = l.module_id
  where m.course_id = v_course and l.day_number < v_day
  order by l.day_number desc limit 1;

  if v_prev is null then return true; end if;

  return exists (
    select 1 from public.lesson_progress
    where user_id = auth.uid() and lesson_id = v_prev and completed
  );
end $$;

-- Cria perfil e estatísticas automaticamente quando a conta é criada.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_name text;
begin
  v_name := left(trim(coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))), 40);
  if char_length(v_name) < 2 then v_name := 'Aluno'; end if;
  insert into public.profiles (id, display_name) values (new.id, v_name);
  insert into public.user_stats (user_id) values (new.id);
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- CORREÇÃO DO QUIZ + XP (tudo validado no servidor) ----------
-- p_answers: objeto JSON { "<id da pergunta>": <índice da opção escolhida>, ... }
-- Regras: aprovado com >= 70%. XP só na PRIMEIRA conclusão da aula.

create or replace function public.submit_quiz(p_lesson_id uuid, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid();
  v_total int := 0; v_correct int := 0; v_score int;
  v_given int; q record;
  v_results jsonb := '[]'::jsonb;
  v_was_completed boolean := false;
  v_passed boolean; v_new_completion boolean := false;
  v_xp int := 0; v_bonus int := 0;
  v_today date := (now() at time zone 'America/Sao_Paulo')::date;
  s public.user_stats%rowtype;
  v_codes text[] := '{}';
begin
  if v_uid is null then raise exception 'not_authenticated'; end if;
  if jsonb_typeof(p_answers) is distinct from 'object' then raise exception 'invalid_answers'; end if;
  if not public.is_lesson_unlocked(p_lesson_id) then raise exception 'lesson_locked'; end if;

  for q in select id, correct_answer, explanation from public.quiz_questions
           where lesson_id = p_lesson_id order by order_index, id loop
    v_total := v_total + 1;
    begin
      v_given := (p_answers ->> q.id::text)::int;
    exception when others then
      v_given := null;
    end;
    if v_given is not distinct from q.correct_answer then v_correct := v_correct + 1; end if;
    v_results := v_results || jsonb_build_object(
      'question_id', q.id,
      'correct', v_given is not distinct from q.correct_answer,
      'correct_answer', q.correct_answer,
      'explanation', q.explanation);
  end loop;

  if v_total = 0 then raise exception 'lesson_without_quiz'; end if;
  v_score := round(100.0 * v_correct / v_total);
  v_passed := v_score >= 70;

  select coalesce(completed, false) into v_was_completed
  from public.lesson_progress where user_id = v_uid and lesson_id = p_lesson_id;
  v_was_completed := coalesce(v_was_completed, false);

  insert into public.lesson_progress as lp (user_id, lesson_id, completed, score, best_score, attempts, completed_at)
  values (v_uid, p_lesson_id, v_passed, v_score, v_score, 1, case when v_passed then now() end)
  on conflict (user_id, lesson_id) do update set
    score = excluded.score,
    best_score = greatest(lp.best_score, excluded.score),
    attempts = lp.attempts + 1,
    -- nunca desfaz uma conclusão: errar depois não apaga o progresso
    completed = lp.completed or excluded.completed,
    completed_at = coalesce(lp.completed_at, excluded.completed_at);

  v_new_completion := v_passed and not v_was_completed;

  insert into public.user_stats (user_id) values (v_uid) on conflict do nothing;
  select * into s from public.user_stats where user_id = v_uid for update;

  -- sequência de estudos
  if s.last_study_date is distinct from v_today then
    if s.last_study_date = v_today - 1 then s.current_streak := s.current_streak + 1;
    else s.current_streak := 1; end if;
    s.best_streak := greatest(s.best_streak, s.current_streak);
    s.last_study_date := v_today;
  end if;

  if v_new_completion then
    v_xp := 50 + case when v_score = 100 then 25 else 0 end;
    s.completed_lessons := s.completed_lessons + 1;
  end if;
  s.total_xp := s.total_xp + v_xp;
  s.last_lesson_id := p_lesson_id;

  -- conquistas
  if s.completed_lessons >= 1 then v_codes := array_append(v_codes, 'primeira_aula'); end if;
  if s.completed_lessons >= 10 then v_codes := array_append(v_codes, 'dez_aulas'); end if;
  if s.completed_lessons >= 30 then v_codes := array_append(v_codes, 'meio_caminho'); end if;
  if s.completed_lessons >= 60 then v_codes := array_append(v_codes, 'formado'); end if;
  if s.best_streak >= 7 then v_codes := array_append(v_codes, 'sequencia_7'); end if;
  if v_score = 100 then v_codes := array_append(v_codes, 'nota_maxima'); end if;

  with ins as (
    insert into public.user_achievements (user_id, achievement_id)
    select v_uid, a.id from public.achievements a where a.code = any(v_codes)
    on conflict (user_id, achievement_id) do nothing
    returning achievement_id
  )
  select coalesce(sum(a.xp_reward), 0) into v_bonus
  from ins join public.achievements a on a.id = ins.achievement_id;

  s.total_xp := s.total_xp + v_bonus;
  s.level := 1 + (s.total_xp / 200);

  update public.user_stats set
    total_xp = s.total_xp, level = s.level, completed_lessons = s.completed_lessons,
    current_streak = s.current_streak, best_streak = s.best_streak,
    last_study_date = s.last_study_date, last_lesson_id = s.last_lesson_id
  where user_id = v_uid;

  return jsonb_build_object(
    'score', v_score, 'passed', v_passed, 'correct', v_correct, 'total', v_total,
    'newly_completed', v_new_completion, 'xp_gained', v_xp + v_bonus,
    'total_xp', s.total_xp, 'level', s.level, 'results', v_results);
end $$;

-- ---------- VIEWS PÚBLICAS (sem dados sensíveis) ----------

-- Índice das aulas (sem conteúdo), para mostrar a trilha com cadeados.
create view public.lesson_outline as
  select l.id, l.module_id, m.course_id, l.day_number, l.title, l.estimated_minutes, l.order_index
  from public.lessons l join public.modules m on m.id = l.module_id;

-- Ranking: só aparece quem ativou. Nunca expõe e-mail.
create view public.leaderboard as
  select p.display_name, s.total_xp, s.level
  from public.profiles p join public.user_stats s on s.user_id = p.id
  where p.ranking_opt_in
  order by s.total_xp desc
  limit 50;

-- ---------- ROW LEVEL SECURITY ----------

alter table public.courses           enable row level security;
alter table public.modules           enable row level security;
alter table public.lessons           enable row level security;
alter table public.quiz_questions    enable row level security;
alter table public.projects          enable row level security;
alter table public.achievements      enable row level security;
alter table public.profiles          enable row level security;
alter table public.user_stats        enable row level security;
alter table public.lesson_progress   enable row level security;
alter table public.user_achievements enable row level security;
alter table public.user_projects     enable row level security;
alter table public.admin_users       enable row level security;

-- Conteúdo: leitura por alunos autenticados; escrita só por admin.
create policy courses_read on public.courses for select to authenticated using (true);
create policy modules_read on public.modules for select to authenticated using (true);
create policy projects_read on public.projects for select to authenticated using (true);
create policy achievements_read on public.achievements for select to authenticated using (true);
-- Conteúdo da aula só para aulas já liberadas.
create policy lessons_read on public.lessons for select to authenticated
  using (public.is_lesson_unlocked(id));
create policy quiz_read on public.quiz_questions for select to authenticated
  using (public.is_lesson_unlocked(lesson_id));

create policy courses_admin on public.courses for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy modules_admin on public.modules for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy lessons_admin on public.lessons for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy quiz_admin on public.quiz_questions for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy projects_admin on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy achievements_admin on public.achievements for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Dados do aluno: só os próprios.
create policy profiles_select on public.profiles for select to authenticated using (id = auth.uid());
create policy profiles_update on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
create policy stats_select on public.user_stats for select to authenticated using (user_id = auth.uid());
create policy progress_select on public.lesson_progress for select to authenticated using (user_id = auth.uid());
create policy uach_select on public.user_achievements for select to authenticated using (user_id = auth.uid());
-- (sem INSERT/UPDATE para stats, progresso e conquistas: só a função submit_quiz escreve)

create policy uproj_select on public.user_projects for select to authenticated using (user_id = auth.uid());
create policy uproj_insert on public.user_projects for insert to authenticated with check (user_id = auth.uid());
create policy uproj_update on public.user_projects for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- admin_users: o usuário só enxerga a si mesmo; ninguém grava pelo navegador.
create policy admin_self on public.admin_users for select to authenticated using (user_id = auth.uid());

-- ---------- PERMISSÕES ----------

-- Respostas certas e explicações NÃO ficam visíveis antes do envio do quiz.
revoke select on public.quiz_questions from authenticated, anon;
grant select (id, lesson_id, question, options, order_index) on public.quiz_questions to authenticated;

-- Visitantes sem login não acessam nada.
revoke all on all tables in schema public from anon;
grant select on public.lesson_outline, public.leaderboard to authenticated;

-- Ninguém grava direto em tabelas controladas pelo servidor.
revoke insert, update, delete on public.user_stats, public.lesson_progress, public.user_achievements from authenticated;
revoke insert, delete on public.profiles from authenticated;
grant update (display_name, avatar_url, ranking_opt_in) on public.profiles to authenticated;

revoke all on function public.submit_quiz(uuid, jsonb) from public, anon;
grant execute on function public.submit_quiz(uuid, jsonb) to authenticated;
revoke all on function public.is_lesson_unlocked(uuid) from public, anon;
grant execute on function public.is_lesson_unlocked(uuid) to authenticated;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- ---------- DADOS INICIAIS ----------

insert into public.achievements (code, title, description, icon, xp_reward) values
  ('primeira_aula', 'Primeiro passo',   'Concluiu sua primeira aula.',        'rocket',   20),
  ('dez_aulas',     'Pegando o ritmo',  'Concluiu 10 aulas.',                 'flame',    50),
  ('meio_caminho',  'Meio caminho',     'Concluiu 30 aulas.',                 'mountain', 100),
  ('formado',       'Formação completa','Concluiu as 60 aulas.',              'trophy',   300),
  ('sequencia_7',   'Semana focada',    'Estudou 7 dias seguidos.',           'zap',      50),
  ('nota_maxima',   'Nota máxima',      'Acertou 100% de um quiz.',           'star',     25);

do $$
declare v_course uuid;
begin
  insert into public.courses (title, description, category, order_index)
  values ('Programação do Zero ao Avançado',
          'Formação de 60 dias: do primeiro código à base para programação avançada.',
          'programacao', 1)
  returning id into v_course;

  insert into public.modules (course_id, title, description, order_index) values
    (v_course, 'Fase 1 - Primeiros passos',            'Dias 1 a 5',   1),
    (v_course, 'Fase 2 - Fundamentos de JavaScript',   'Dias 6 a 15',  2),
    (v_course, 'Fase 3 - Lógica de programação',       'Dias 16 a 25', 3),
    (v_course, 'Fase 4 - Organização de códigos',      'Dias 26 a 35', 4),
    (v_course, 'Fase 5 - HTML, CSS e JavaScript',      'Dias 36 a 45', 5),
    (v_course, 'Fase 6 - Pensando como desenvolvedor', 'Dias 46 a 55', 6),
    (v_course, 'Fase 7 - Segurança e conclusão',       'Dias 56 a 60', 7);
end $$;
-- Obs.: a divisão de dias por fase acima é provisória; ajuste quando a grade final for definida.
