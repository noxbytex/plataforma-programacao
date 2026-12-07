import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Circle } from 'lucide-react';
import { Ui } from '@/components/Ui';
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
      <main className="mx-auto max-w-3xl space-y-8 px-4 pt-6 pb-28">
        <h1 className="text-3xl font-bold text-ink">Programação do Zero ao Avançado</h1>
        {s.errors.length > 0 && (
          <p className="alert-error" role="alert">Não foi possível carregar o curso: {s.errors.join(' | ')}</p>
        )}
        {s.lessons.length === 0 && s.errors.length === 0 && <p className="card text-ink/70">As aulas ainda não foram cadastradas no banco. Rode o arquivo de conteúdo (seed) no Supabase.</p>}
        {[...s.modules, ...(s.lessons.some((l) => !s.modules.find((m) => m.id === l.module_id)) ? [{ id: '__outras', title: 'Aulas', order_index: 999 }] : [])].map((m) => {
          const ls = m.id === '__outras' ? s.lessons.filter((l) => !s.modules.find((x) => x.id === l.module_id)) : s.lessons.filter((l) => l.module_id === m.id);
          if (ls.length === 0) return null;
          return (
            <section key={m.id as string}>
              <h2 className="mb-3 text-lg font-semibold text-pink">{m.title}</h2>
              <ul className="space-y-2">
                {ls.map((l) => {
                  const inner = (
                    <>
                      {l.completed ? <Ui name="ic-check" h={26} /> : l.unlocked ? <Circle className="text-ink/60" size={20} /> : <Ui name="ic-lock" h={26} className="opacity-60" />}
                      <span className="flex-1">
                        <span className="font-mono text-xs text-ink/60">Dia {String(l.day_number).padStart(2, '0')}</span>
                        <span className="block text-ink">{l.title}</span>
                      </span>
                      <span className="text-xs text-ink/60">{l.completed ? `${l.best_score}%` : `${l.estimated_minutes} min`}</span>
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
