'use client';
import { useRef, useState } from 'react';
import { Ui } from './Ui';

/** Botão "Atividades": as perguntas só aparecem quando o aluno toca nele. */
export default function ActivityGate({ total, needed, completed, bestScore, children }: { total: number; needed: number; completed: boolean; bestScore: number; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  function start() {
    setOpen(true);
    setTimeout(() => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }

  if (open) return <div ref={ref} className="scroll-mt-20">{children}</div>;

  return (
    <section className="card flex flex-col items-center gap-3 text-center" aria-labelledby="atividades-title">
      <Ui name="ic-clipboard" h={60} />
      <h2 id="atividades-title" className="text-2xl font-black text-ink">Atividades</h2>
      <p className="max-w-xs text-sm leading-relaxed text-ink/75">
        {total} perguntas. Acerte {needed} ou mais para {completed ? 'melhorar sua nota' : 'concluir a aula e liberar a próxima'}.
      </p>
      {completed && <p className="pill !py-1 text-xs text-pink">Sua melhor nota: {bestScore}%</p>}
      <button onClick={start} className="btn mt-1 w-full text-base sm:w-auto sm:px-10">{completed ? 'Refazer atividades' : 'Fazer atividades'}</button>
    </section>
  );
}
