import { createClient } from '@/lib/supabase/server';

export type Outline = { id: string; module_id: string; course_id: string; day_number: number; title: string; estimated_minutes: number };

export async function getCourseState() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const [profile, stats, outline, progress, achievements, unlocked, modules] = await Promise.all([
    supabase.from('profiles').select('display_name, ranking_opt_in').eq('id', user.id).maybeSingle(),
    supabase.from('user_stats').select('*').eq('user_id', user.id).maybeSingle(),
    supabase.from('lesson_outline').select('*').order('day_number'),
    supabase.from('lesson_progress').select('lesson_id, completed, best_score').eq('user_id', user.id),
    supabase.from('achievements').select('id, title, description, icon'),
    supabase.from('user_achievements').select('achievement_id, unlocked_at').eq('user_id', user.id),
    supabase.from('modules').select('id, title, order_index').order('order_index'),
  ]);

  const lessons = (outline.data ?? []) as Outline[];
  const done = new Map((progress.data ?? []).map((p) => [p.lesson_id as string, p]));
  const completedIds = new Set([...done.values()].filter((p) => p.completed).map((p) => p.lesson_id as string));
  // liberada = primeira, ou a anterior concluída (mesma regra aplicada pelo banco)
  const state = lessons.map((l, i) => ({
    ...l,
    completed: completedIds.has(l.id),
    best_score: (done.get(l.id)?.best_score as number | undefined) ?? 0,
    unlocked: i === 0 || completedIds.has(lessons[i - 1].id),
  }));
  const next = state.find((l) => !l.completed) ?? null;
  const unlockedIds = new Set((unlocked.data ?? []).map((u) => u.achievement_id as string));

  const errors = [outline.error, modules.error, progress.error]
    .filter(Boolean)
    .map((e) => e!.message);

  return {
    errors,
    user,
    profile: profile.data,
    stats: stats.data,
    lessons: state,
    next,
    modules: modules.data ?? [],
    achievements: (achievements.data ?? []).map((a) => ({ ...a, unlocked: unlockedIds.has(a.id as string) })),
  };
}
