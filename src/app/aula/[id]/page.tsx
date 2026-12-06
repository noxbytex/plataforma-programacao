import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Clock, Target } from 'lucide-react';
import Nav from '@/components/Nav';
import Quiz from '@/components/Quiz';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

type Section = { title: string; body: string; code?: string };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/entrar');

  // RLS só devolve a aula se ela estiver liberada para este aluno.
  const { data: lesson } = await supabase.from('lessons').select('id, day_number, title, content, objectives, estimated_minutes').eq('id', id).maybeSingle();

  if (!lesson) {
    const { data: exists } = await supabase.from('lesson_outline').select('day_number, title').eq('id', id).maybeSingle();
    if (!exists) notFound();
    return (
      <>
        <Nav />
        <main className="mx-auto max-w-xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-white">Aula bloqueada</h1>
          <p className="mt-3 text-neutral-400">Conclua a aula anterior com pelo menos 70% no quiz para liberar o Dia {String(exists.day_number).padStart(2, '0')}.</p>
          <Link href="/curso" className="btn mt-6">Voltar ao curso</Link>
        </main>
      </>
    );
  }

  const [{ data: questions }, { data: outline }] = await Promise.all([
    supabase.from('quiz_questions').select('id, question, options, order_index').eq('lesson_id', id).order('order_index'),
    supabase.from('lesson_outline').select('id, day_number').order('day_number'),
  ]);
  const idx = (outline ?? []).findIndex((l) => l.id === id);
  const nextId = idx >= 0 ? outline?.[idx + 1]?.id ?? null : null;
  const sections: Section[] = Array.isArray((lesson.content as { sections?: Section[] })?.sections) ? (lesson.content as { sections: Section[] }).sections : [];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
        <div>
          <p className="font-mono text-sm text-pink">Dia {String(lesson.day_number).padStart(2, '0')}</p>
          <h1 className="mt-1 text-3xl font-bold text-white">{lesson.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-neutral-500"><Clock size={14} /> cerca de {lesson.estimated_minutes} min</p>
        </div>

        {lesson.objectives?.length > 0 && (
          <div className="card">
            <h2 className="flex items-center gap-2 font-semibold text-white"><Target size={16} className="text-pink" /> O que você vai aprender</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-300">{lesson.objectives.map((o: string) => <li key={o}>{o}</li>)}</ul>
          </div>
        )}

        {sections.map((sec, i) => (
          <article key={i} className="card">
            <h2 className="text-xl font-semibold text-white">{sec.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-neutral-300">
              {sec.body.split('\n\n').map((p, j) => <p key={j}>{p}</p>)}
            </div>
            {sec.code && <pre className="mt-4 overflow-x-auto rounded-xl border border-line bg-black p-4 font-mono text-sm text-neutral-200"><code>{sec.code}</code></pre>}
          </article>
        ))}
        {sections.length === 0 && <p className="card text-neutral-400">O conteúdo desta aula ainda não foi cadastrado.</p>}

        {questions && questions.length > 0 ? (
          <Quiz lessonId={lesson.id} questions={questions as { id: string; question: string; options: string[] }[]} nextLessonId={nextId} />
        ) : (
          <p className="card text-neutral-400">Esta aula ainda não tem quiz.</p>
        )}
      </main>
    </>
  );
}
