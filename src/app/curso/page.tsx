import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Lock, CheckCircle2, Circle } from 'lucide-react';
import Nav from '@/components/Nav';
import { getCourseState } from '@/lib/data';

export const metadata = { title: 'Curso' };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const s = await getCourseState();
  if (!s) redirect('/entrar');

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl space-y-8 px-4 py-8">
        <h1 className="text-3xl font-bold text-white">Programação do Zero ao Avançado</h1>
        {s.lessons.length === 0 && <p className="card text-neutral-400">As aulas ainda não foram cadastradas no banco. Rode o arquivo de conteúdo (seed) no Supabase.</p>}
        {s.modules.map((m) => {
          const ls = s.lessons.filter((l) => l.module_id === m.id);
          if (ls.length === 0) return null;
          return (
            <section key={m.id as string}>
              <h2 className="mb-3 text-lg font-semibold text-pink">{m.title}</h2>
              <ul className="space-y-2">
                {ls.map((l) => {
                  const inner = (
                    <>
                      {l.completed ? <CheckCircle2 className="text-pink" size={20} /> : l.unlocked ? <Circle className="text-neutral-500" size={20} /> : <Lock className="text-neutral-600" size={20} />}
                      <span className="flex-1">
                        <span className="font-mono text-xs text-neutral-500">Dia {String(l.day_number).padStart(2, '0')}</span>
                        <span className="block text-white">{l.title}</span>
                      </span>
                      <span className="text-xs text-neutral-500">{l.completed ? `${l.best_score}%` : `${l.estimated_minutes} min`}</span>
                    </>
                  );
                  return (
                    <li key={l.id}>
                      {l.unlocked ? (
                        <Link href={`/aula/${l.id}`} className="card flex items-center gap-4 !p-4 transition hover:border-pink">{inner}</Link>
                      ) : (
                        <div className="card flex items-center gap-4 !p-4 opacity-50" aria-disabled>{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </main>
    </>
  );
}
