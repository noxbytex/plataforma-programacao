-- 005_corrige_quiz.sql
-- Corrige o erro ao enviar o quiz ("malformed array literal"). Pode rodar mais de uma vez.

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
