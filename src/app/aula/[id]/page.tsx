import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Clock, Target, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import Nav from '@/components/Nav';
import Quiz from '@/components/Quiz';
import VideoPlayer from '@/components/VideoPlayer';
import ActivityGate from '@/components/ActivityGate';
import { parseVideo } from '@/lib/video';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

type Section = { title: string; body: string; code?: string };

/** O vídeo entra depois destas seções de texto (Bora entender e Explicação teórica). */
const VIDEO_AFTER = 2;

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/entrar');

  // RLS só devolve a aula se ela estiver liberada para este aluno.
  const { data: lesson } = await supabase.from('lessons').select('id, day_number, title, content, objectives, estimated_minutes, video_url, video_credit').eq('id', id).maybeSingle();

  if (!lesson) {
    const { data: exists } = await supabase.from('lesson_outline').select('day_number, title').eq('id', id).maybeSingle();
    if (!exists) notFound();
    return (
      <>
        <Nav />
        <main className="mx-auto max-w-xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-ink">Aula bloqueada</h1>
          <p className="mt-3 text-ink/70">Conclua a aula anterior com pelo menos 70% no quiz para liberar o Dia {String(exists.day_number).padStart(2, '0')}.</p>
          <Link href="/curso" className="btn mt-6">Voltar ao curso</Link>
        </main>
      </>
    );
  }

  const [{ data: questions }, { data: outline }, { data: progress }] = await Promise.all([
    supabase.from('quiz_questions').select('id, question, options, order_index').eq('lesson_id', id).order('order_index'),
    supabase.from('lesson_outline').select('id, day_number, title').order('day_number'),
    supabase.from('lesson_progress').select('completed, best_score').eq('lesson_id', id).maybeSingle(),
  ]);
  const list = outline ?? [];
  const idx = list.findIndex((l) => l.id === id);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx >= 0 ? list[idx + 1] ?? null : null;
  const earlier = idx > 0 ? list.slice(0, idx) : [];
  const completed = !!progress?.completed;
  const sections: Section[] = Array.isArray((lesson.content as { sections?: Section[] })?.sections) ? (lesson.content as { sections: Section[] }).sections : [];
  const before = sections.slice(0, VIDEO_AFTER);
  const after = sections.slice(VIDEO_AFTER);
  const video = parseVideo(lesson.video_url);
  const total = questions?.length ?? 0;
  const needed = Math.ceil(total * 0.7);

  const renderSection = (sec: Section, key: string) => (
    <article key={key} className="card">
      <h2 className="text-xl font-semibold text-ink">{sec.title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-ink/80">
        {sec.body.split('\n\n').map((p, j) => <p key={j}>{p}</p>)}
      </div>
      {sec.code && <pre className="code-block mt-4"><code>{sec.code}</code></pre>}
    </article>
  );

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl space-y-6 px-4 pt-6 pb-28">
        <div>
          <Link href="/curso" className="mb-3 inline-flex min-h-[40px] items-center gap-1 text-sm font-bold text-pink hover:underline"><ChevronLeft size={16} /> Todas as aulas</Link>
          <p className="font-mono text-sm text-pink">Dia {String(lesson.day_number).padStart(2, '0')}</p>
          <h1 className="mt-1 text-3xl font-black leading-tight text-ink">{lesson.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-ink/60"><Clock size={14} /> cerca de {lesson.estimated_minutes} min</p>
        </div>

        {earlier.length > 0 && (
          <details className="card group !p-0">
            <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-2 px-5 text-sm font-bold text-ink">
              Aulas anteriores ({earlier.length})
              <ChevronRight size={18} className="transition group-open:rotate-90" />
            </summary>
            <ul className="space-y-1 px-3 pb-3">
              {[...earlier].reverse().map((l) => (
                <li key={l.id}>
                  <Link href={`/aula/${l.id}`} className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink/85 hover:bg-white/5">
                    <span className="font-mono text-xs text-pink">Dia {String(l.day_number).padStart(2, '0')}</span>
                    <span className="min-w-0 flex-1 truncate">{l.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        )}

        {lesson.objectives?.length > 0 && (
          <div className="card">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Target size={16} className="text-pink" /> O que você vai aprender</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/80">{lesson.objectives.map((o: string) => <li key={o}>{o}</li>)}</ul>
          </div>
        )}

        {/* texto, vídeo, texto, atividades */}
        {before.map((sec, i) => renderSection(sec, `a${i}`))}
        {video && <VideoPlayer video={video} title={lesson.title} credit={lesson.video_credit} />}
        {after.map((sec, i) => renderSection(sec, `b${i}`))}
        {sections.length === 0 && <p className="card text-ink/70">O conteúdo desta aula ainda não foi cadastrado.</p>}

        {total > 0 ? (
          <ActivityGate total={total} needed={needed} completed={completed} bestScore={progress?.best_score ?? 0}>
            <Quiz lessonId={lesson.id} questions={questions as { id: string; question: string; options: string[] }[]} nextLessonId={next?.id ?? null} />
          </ActivityGate>
        ) : (
          <p className="card text-ink/70">Esta aula ainda não tem atividades.</p>
        )}

        {/* aula anterior / próxima */}
        <nav aria-label="Navegar entre aulas" className="grid grid-cols-2 gap-3">
          {prev ? (
            <Link href={`/aula/${prev.id}`} className="btn-ghost !justify-start !px-4 text-left">
              <ChevronLeft size={18} className="shrink-0" />
              <span className="min-w-0"><span className="block text-[11px] font-medium text-ink/60">Anterior</span><span className="block truncate">Dia {String(prev.day_number).padStart(2, '0')}</span></span>
            </Link>
          ) : <span />}
          {next ? (
            completed ? (
              <Link href={`/aula/${next.id}`} className="btn !justify-end !px-4 text-right">
                <span className="min-w-0"><span className="block text-[11px] font-medium text-white/80">Próxima</span><span className="block truncate">Dia {String(next.day_number).padStart(2, '0')}</span></span>
                <ChevronRight size={18} className="shrink-0" />
              </Link>
            ) : (
              <span className="btn-ghost !justify-end !px-4 text-right opacity-60" aria-disabled>
                <span className="min-w-0"><span className="block text-[11px] font-medium">Bloqueada</span><span className="block truncate">Dia {String(next.day_number).padStart(2, '0')}</span></span>
                <Lock size={16} className="shrink-0" />
              </span>
            )
          ) : <span />}
        </nav>
      </main>
    </>
  );
}
