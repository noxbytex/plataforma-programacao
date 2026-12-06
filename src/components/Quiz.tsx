'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, XCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

type Q = { id: string; question: string; options: string[] };
type Result = { question_id: string; correct: boolean; correct_answer: number; explanation: string | null };
type Outcome = { score: number; passed: boolean; correct: number; total: number; newly_completed: boolean; xp_gained: number; results: Result[] };

export default function Quiz({ lessonId, questions, nextLessonId }: { lessonId: string; questions: Q[]; nextLessonId: string | null }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const answered = Object.keys(answers).length;

  async function send() {
    setLoading(true);
    setError(null);
    const { data, error } = await createClient().rpc('submit_quiz', { p_lesson_id: lessonId, p_answers: answers });
    setLoading(false);
    if (error) {
      setError(error.message.includes('lesson_locked') ? 'Esta aula ainda está bloqueada.' : 'Não foi possível enviar o quiz. Tente de novo.');
      return;
    }
    setOutcome(data as Outcome);
    router.refresh();
  }

  function retry() {
    setAnswers({});
    setOutcome(null);
  }

  const byId = new Map(outcome?.results.map((r) => [r.question_id, r]));

  return (
    <section className="card space-y-6" aria-labelledby="quiz-title">
      <div>
        <h2 id="quiz-title" className="text-xl font-bold text-white">Quiz</h2>
        <p className="text-sm text-neutral-400">Acerte pelo menos 70% para liberar a próxima aula. Você pode refazer quantas vezes quiser.</p>
      </div>

      {questions.map((q, i) => {
        const r = byId.get(q.id);
        return (
          <fieldset key={q.id} className="space-y-2" disabled={!!outcome}>
            <legend className="mb-2 font-medium text-white">{i + 1}. {q.question}</legend>
            {q.options.map((opt, oi) => {
              const chosen = answers[q.id] === oi;
              const isRight = r && r.correct_answer === oi;
              const isWrongChoice = r && chosen && !r.correct;
              return (
                <label key={oi} className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-sm transition ${isRight ? 'border-pink bg-pink/10' : isWrongChoice ? 'border-red-500/60 bg-red-500/10' : chosen ? 'border-pink/70' : 'border-line hover:border-neutral-600'}`}>
                  <input type="radio" name={q.id} className="mt-0.5 accent-pink" checked={chosen} onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))} />
                  <span>{opt}</span>
                </label>
              );
            })}
            {r && (
              <p className={`flex items-start gap-2 text-sm ${r.correct ? 'text-pink-soft' : 'text-red-300'}`}>
                {r.correct ? <CheckCircle2 size={16} className="mt-0.5 shrink-0" /> : <XCircle size={16} className="mt-0.5 shrink-0" />}
                <span>{r.explanation}</span>
              </p>
            )}
          </fieldset>
        );
      })}

      {error && <p className="alert-error" role="alert">{error}</p>}

      {!outcome ? (
        <button className="btn" onClick={send} disabled={loading || answered < questions.length}>
          {loading ? 'Corrigindo...' : answered < questions.length ? `Responda todas (${answered}/${questions.length})` : 'Enviar respostas'}
        </button>
      ) : (
        <div className={outcome.passed ? 'alert-ok space-y-3' : 'alert-error space-y-3'} role="status">
          <p className="text-base font-semibold">
            {outcome.passed ? 'Aprovado!' : 'Quase lá.'} Você acertou {outcome.correct} de {outcome.total} ({outcome.score}%).
          </p>
          {outcome.xp_gained > 0 && <p>+{outcome.xp_gained} XP</p>}
          {!outcome.passed && <p>Seu progresso foi mantido. Releia a aula e tente de novo para chegar a 70%.</p>}
          <div className="flex flex-wrap gap-2">
            <button className="btn-ghost" onClick={retry}>Refazer quiz</button>
            {outcome.passed && nextLessonId && <Link href={`/aula/${nextLessonId}`} className="btn">Próxima aula</Link>}
            {outcome.passed && !nextLessonId && <Link href="/painel" className="btn">Voltar ao painel</Link>}
          </div>
        </div>
      )}
    </section>
  );
}
