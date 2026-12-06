import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Flame, Trophy, Zap, Award, Play } from 'lucide-react';
import Nav from '@/components/Nav';
import { getCourseState } from '@/lib/data';

export const metadata = { title: 'Painel' };
export const dynamic = 'force-dynamic';

export default async function Page() {
  const s = await getCourseState();
  if (!s) redirect('/entrar');
  const total = s.lessons.length;
  const done = s.lessons.filter((l) => l.completed).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const last = s.lessons.find((l) => l.id === s.stats?.last_lesson_id);
  const xp = s.stats?.total_xp ?? 0;
  const level = s.stats?.level ?? 1;
  const xpInLevel = xp % 200;
  const unlockedAch = s.achievements.filter((a) => a.unlocked);

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl space-y-6 px-4 pt-6 pb-28">
        <div>
          <h1 className="text-3xl font-bold text-ink">Olá, {s.profile?.display_name ?? 'aluno'}!</h1>
          <p className="mt-1 text-ink/70">
            {total === 0 ? 'O conteúdo do curso ainda está sendo preparado.' : done === 0 ? 'Vamos começar o Dia 01?' : done === total ? 'Você concluiu todas as aulas!' : 'Bom te ver de volta.'}
          </p>
        </div>

        <section className="card">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-ink/70">Progresso geral</p>
              <p className="text-4xl font-extrabold text-ink">{pct}%</p>
              <p className="text-sm text-ink/60">{done} de {total} aulas concluídas</p>
            </div>
            {s.next ? (
              <Link href={`/aula/${s.next.id}`} className="btn px-6 py-3">
                <Play size={16} /> {done === 0 ? 'Começar' : 'Continuar aprendendo'}
              </Link>
            ) : null}
          </div>
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-raised" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-pink transition-all duration-700" style={{ width: `${pct}%` }} />
          </div>
          {(last || s.next) && (
            <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              {last && <p className="text-ink/70">Última aula: <Link className="text-ink hover:text-pink" href={`/aula/${last.id}`}>Dia {String(last.day_number).padStart(2, '0')} - {last.title}</Link></p>}
              {s.next && <p className="text-ink/70">Próxima: <Link className="text-ink hover:text-pink" href={`/aula/${s.next.id}`}>Dia {String(s.next.day_number).padStart(2, '0')} - {s.next.title}</Link></p>}
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="card">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-raised"><Zap className="text-pink" size={22} /></span>
            <p className="mt-3 text-3xl font-bold text-ink">{xp} <span className="text-base font-normal text-ink/60">XP</span></p>
            <p className="text-sm text-ink/70">Nível {level}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-raised"><div className="h-full bg-pink" style={{ width: `${(xpInLevel / 200) * 100}%` }} /></div>
            <p className="mt-1 text-xs text-ink/60">{200 - xpInLevel} XP para o nível {level + 1}</p>
          </div>
          <div className="card">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-raised"><Flame className="text-pink" size={22} /></span>
            <p className="mt-3 text-3xl font-bold text-ink">{s.stats?.current_streak ?? 0} <span className="text-base font-normal text-ink/60">dias</span></p>
            <p className="text-sm text-ink/70">Sequência de estudos</p>
            <p className="mt-3 text-xs text-ink/60">Melhor sequência: {s.stats?.best_streak ?? 0} dias</p>
          </div>
          <div className="card">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-raised"><Trophy className="text-pink" size={22} /></span>
            <p className="mt-3 text-3xl font-bold text-ink">{unlockedAch.length} <span className="text-base font-normal text-ink/60">de {s.achievements.length}</span></p>
            <p className="text-sm text-ink/70">Conquistas desbloqueadas</p>
          </div>
        </section>

        <section className="card">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-ink"><Award size={18} className="text-pink" /> Conquistas</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {s.achievements.map((a) => (
              <li key={a.id as string} className={`rounded-xl border p-4 ${a.unlocked ? 'border-pink/50 bg-pink/5' : 'border-line opacity-50'}`}>
                <p className="font-medium text-ink">{a.title}</p>
                <p className="text-sm text-ink/70">{a.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-semibold text-ink">Cursos disponíveis</h2>
          <Link href="/curso" className="card block transition hover:border-pink">
            <p className="text-xl font-semibold text-ink">Programação do Zero ao Avançado</p>
            <p className="mt-1 text-ink/70">60 dias, 7 fases, quizzes e projetos práticos.</p>
          </Link>
        </section>
      </main>
    </>
  );
}
