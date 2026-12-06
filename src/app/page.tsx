import Link from 'next/link';
import { Heart, Sparkles, Star, Code2, Trophy, BookOpen } from 'lucide-react';
import Logo from '@/components/Logo';
import Bow from '@/components/Bow';

const fases = [
  { t: 'Primeiros passos', d: 'Como o computador pensa' },
  { t: 'Fundamentos de JavaScript', d: 'Variáveis, textos e números' },
  { t: 'Lógica de programação', d: 'Decisões e repetições' },
  { t: 'Organização de códigos', d: 'Funções, listas e objetos' },
  { t: 'HTML, CSS e JavaScript', d: 'Sua primeira página interativa' },
  { t: 'Pensando como desenvolvedor', d: 'Resolver problemas e achar erros' },
  { t: 'Segurança e conclusão', d: 'Proteger contas e fechar o curso' },
];

const extras = [
  { Icon: Code2, t: 'Editor no site', d: 'Teste seu código direto no celular.' },
  { Icon: Trophy, t: 'XP e conquistas', d: 'Suba de nível a cada aula.' },
  { Icon: BookOpen, t: 'Certificado', d: 'Certificado de conclusão de curso livre.' },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <Logo />
        <Link href="/entrar" className="btn-ghost !px-5 !py-2">Entrar</Link>
      </header>

      <section className="relative mx-auto max-w-3xl px-4 pb-12 pt-8 text-center sm:pt-14">
        <Star className="absolute left-6 top-6 fill-violet text-violet" size={18} aria-hidden />
        <Sparkles className="absolute right-8 top-16 text-pink-soft" size={26} aria-hidden />
        <Heart className="absolute left-10 top-56 fill-violet text-violet" size={16} aria-hidden />
        <Bow className="bob mx-auto h-24 w-36 drop-shadow-[0_0_28px_rgba(168,85,247,0.55)]" />
        <p className="mt-6 inline-block rounded-full border-2 border-line bg-surface px-4 py-1 text-sm font-bold text-pink">60 dias · do zero ao primeiro projeto</p>
        <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight text-ink sm:text-6xl">
          Aprenda a programar, um diazinho de cada vez.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-ink/70">
          Uma aula curtinha por dia, quiz no final e um editor para testar seu código no próprio celular. Seu progresso fica salvo na sua conta.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link href="/cadastro" className="btn w-full max-w-xs text-base sm:w-auto">Começar o Dia 01</Link>
          <Link href="/entrar" className="btn-ghost w-full max-w-xs text-base sm:w-auto">Já tenho conta</Link>
        </div>

        <div className="mx-auto mt-12 max-w-sm text-left" aria-label="Exemplo de código">
          <div className="rounded-3xl border-2 border-line bg-surface p-2 shadow-[0_4px_0_#3d2266]">
            <div className="flex gap-1.5 px-3 py-2" aria-hidden>
              <span className="h-3 w-3 rounded-full bg-pink-soft" /><span className="h-3 w-3 rounded-full bg-line" /><span className="h-3 w-3 rounded-full bg-line" />
            </div>
            <pre className="code-block !rounded-2xl">{`let nome = "Ana";
console.log("Oi, " + nome + "!");
// Oi, Ana!`}</pre>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <h2 className="text-2xl font-black text-ink">Sua jornada em 7 fases</h2>
        <ol className="mt-5 space-y-3">
          {fases.map((f, i) => (
            <li key={f.t} className="card flex items-center gap-4 !p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-lg font-black text-white">{i + 1}</span>
              <span>
                <span className="block font-extrabold text-ink">{f.t}</span>
                <span className="text-sm text-ink/70">{f.d}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto grid max-w-3xl gap-3 px-4 pb-16 sm:grid-cols-3">
        {extras.map(({ Icon, t, d }) => (
          <div key={t} className="card !p-4">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-raised"><Icon className="text-pink" size={22} /></span>
            <p className="mt-3 font-extrabold text-ink">{t}</p>
            <p className="text-sm text-ink/70">{d}</p>
          </div>
        ))}
      </section>

      <footer className="border-t-2 border-line bg-surface/70 py-8 text-center text-sm text-ink/60">
        <Link href="/termos" className="font-bold hover:text-pink">Termos de uso</Link> · <Link href="/privacidade" className="font-bold hover:text-pink">Privacidade</Link>
        <p className="mt-2">Feito com carinho para quem está começando.</p>
      </footer>
    </main>
  );
}
