import Link from 'next/link';
import Logo from '@/components/Logo';

const fases = [
  'Primeiros passos', 'Fundamentos de JavaScript', 'Lógica de programação', 'Organização de códigos',
  'HTML, CSS e JavaScript', 'Pensando como desenvolvedor', 'Segurança e conclusão',
];

export default function Home() {
  return (
    <main>
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5">
        <Logo />
        <div className="flex gap-2">
          <Link href="/entrar" className="btn-ghost">Entrar</Link>
          <Link href="/cadastro" className="btn hidden sm:inline-flex">Criar conta</Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 pb-16 pt-14 sm:pt-24">
        <p className="font-mono text-sm text-pink">60 dias · do zero ao primeiro projeto</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
          Aprenda a programar escrevendo código desde a primeira aula.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-400">
          Um capítulo por dia, quiz no final e um editor no próprio site para testar o que você aprendeu. Seu progresso fica salvo na sua conta.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/cadastro" className="btn px-7 py-3 text-base">Começar o Dia 01</Link>
          <Link href="/entrar" className="btn-ghost px-7 py-3 text-base">Já tenho conta</Link>
        </div>

        <pre className="mt-14 max-w-xl overflow-x-auto rounded-xl2 border border-line bg-surface p-5 font-mono text-sm leading-relaxed text-neutral-300" aria-label="Exemplo de código">
{`let nome = "Ana";
console.log("Olá, " + nome + "!");
// Olá, Ana!`}
        </pre>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20">
        <h2 className="text-2xl font-bold text-white">Sete fases</h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {fases.map((f, i) => (
            <li key={f} className="card flex items-center gap-4 !p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-pink/50 font-mono text-sm text-pink">{i + 1}</span>
              <span className="text-white">{f}</span>
            </li>
          ))}
        </ol>
      </section>

      <footer className="border-t border-line py-8 text-center text-sm text-neutral-500">
        <Link href="/termos" className="hover:text-white">Termos de uso</Link> · <Link href="/privacidade" className="hover:text-white">Privacidade</Link>
        <p className="mt-2">Certificado de conclusão de curso livre.</p>
      </footer>
    </main>
  );
}
