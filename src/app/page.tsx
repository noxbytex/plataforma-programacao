import Link from 'next/link';
import { Play, ChevronRight, Copy } from 'lucide-react';
import Logo from '@/components/Logo';
import { Ui } from '@/components/Ui';
import { HERO_IMAGE } from '@/lib/site';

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
  { icon: 'feat-editor', t: 'Editor no site', d: 'Teste seu código direto no celular.' },
  { icon: 'feat-xp', t: 'XP e conquistas', d: 'Suba de nível a cada aula.' },
  { icon: 'feat-cert', t: 'Certificado', d: 'Certificado de conclusão de curso livre.' },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden pb-6">
      <header className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
        <Logo />
        <Link href="/entrar" className="btn !px-4 !py-2">Entrar <ChevronRight size={16} /></Link>
      </header>

      {/* HERO */}
      <section className="relative mx-auto max-w-3xl px-4 pb-8 pt-4">
        <Ui name="sparkle-a" h={28} className="float-slow absolute left-3 top-2" />
        <Ui name="heart-pink" h={30} className="float absolute right-6 top-6" />
        <Ui name="sparkle-b" h={22} className="float absolute right-16 top-28" />

        <div className="relative mx-auto w-fit">
          <Ui name="logo" h={150} eager alt="Código do Zero: aprenda, evolua, conquiste!" className="relative z-10 drop-shadow-[0_0_26px_rgba(168,85,247,0.5)]" />
          <Ui name="bow-purple" h={38} className="float absolute -left-9 top-8 -rotate-12" />
          <Ui name="heart-pixel-purple" h={30} className="float-slow absolute -right-8 top-24" />
        </div>

        <div className="mt-6 flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-sm font-extrabold text-pink">
              <Ui name="ic-calendar" h={26} /> 60 dias · do zero ao primeiro projeto
            </p>
            <h1 className="mt-3 text-[1.9rem] font-black leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Aprenda a programar, um <span className="text-pink">diazinho</span> de cada vez.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink/75">
              Uma aula curtinha por dia, quiz no final e um editor para testar seu código no próprio celular. Seu progresso fica salvo na sua conta.
            </p>
          </div>
          {HERO_IMAGE && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={HERO_IMAGE} alt="" className="hidden w-40 shrink-0 sm:block" />
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/cadastro" className="btn min-h-[52px] flex-1 text-base sm:flex-none sm:px-8"><Play size={18} className="fill-current" /> Começar o Dia 01</Link>
          <Link href="/entrar" className="btn-ghost min-h-[52px] flex-1 text-base sm:flex-none sm:px-8">Já tenho conta <ChevronRight size={18} /></Link>
        </div>
      </section>

      {/* JANELA DE CÓDIGO */}
      <section className="mx-auto max-w-3xl px-4 pb-8" aria-label="Exemplo de código">
        <div className="overflow-hidden rounded-3xl border-2 border-violet/50 bg-[#10081c]">
          <div className="flex items-center justify-between border-b border-violet/30 px-4 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-3 w-3 rounded-full bg-pink" /><span className="h-3 w-3 rounded-full bg-amber-300" /><span className="h-3 w-3 rounded-full bg-violet" />
            </span>
            <Copy size={16} className="text-violet" aria-hidden />
          </div>
          <pre className="overflow-x-auto px-4 py-4 font-mono text-[12px] leading-7 sm:text-sm">
            <code>
              <span className="select-none text-ink/30">1  </span><span className="text-pink">let</span> nome = <span className="text-pink-soft">&quot;Ana&quot;</span>;{'\n'}
              <span className="select-none text-ink/30">2  </span><span className="text-teal-300">console.log</span>(<span className="text-pink-soft">&quot;Oi, &quot;</span> + nome + <span className="text-pink-soft">&quot;!&quot;</span>); <span className="text-ink/40">{'// Oi, Ana!'}</span>
            </code>
          </pre>
        </div>
      </section>

      {/* JORNADA */}
      <section className="mx-auto max-w-3xl px-4 pb-8">
        <div className="panel">
          <h2 className="flex items-center justify-center gap-2 text-xl font-black text-ink sm:text-2xl">
            <Ui name="ic-star" h={30} /> Sua jornada em <span className="text-pink">7</span> fases <Ui name="heart-pink" h={22} />
          </h2>
          <ol className="relative mt-6 space-y-5 md:grid md:grid-cols-7 md:gap-2 md:space-y-0">
            <span aria-hidden className="absolute bottom-4 left-[15px] top-4 w-0.5 bg-violet/40 md:hidden" />
            <span aria-hidden className="absolute left-[7%] right-[7%] top-[15px] hidden h-0.5 bg-violet/40 md:block" />
            {fases.map((f, i) => (
              <li key={f.t} className="relative flex items-center gap-4 md:flex-col md:gap-2 md:text-center">
                <span className="z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-violet bg-[#2a1450] text-sm font-black text-ink">{i + 1}</span>
                <span className="grid h-12 w-12 shrink-0 place-items-center md:h-14 md:w-14"><Ui name={`fase-${i + 1}`} h={44} /></span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-extrabold leading-tight text-ink md:text-xs">{f.t}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink/65 md:text-[11px]">{f.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RECURSOS */}
      <section className="mx-auto grid max-w-3xl gap-3 px-4 pb-10 sm:grid-cols-3">
        {extras.map((e) => (
          <div key={e.t} className="panel flex items-center gap-4 !p-4 sm:flex-col sm:text-center">
            <span className="grid h-20 w-20 shrink-0 place-items-center"><Ui name={e.icon} h={72} /></span>
            <div>
              <p className="text-lg font-black text-ink">{e.t}</p>
              <p className="mt-0.5 text-sm text-ink/70">{e.d}</p>
            </div>
          </div>
        ))}
      </section>

      {/* RODAPÉ */}
      <footer className="relative mx-auto max-w-3xl px-4 pb-4 text-center">
        <div className="flex items-center justify-center gap-3">
          <Ui name="bow-pixel" h={28} className="float-slow shrink-0" />
          <span className="pill whitespace-nowrap !px-3 text-[13px] sm:!px-4 sm:text-sm">
            <Link href="/termos" className="font-bold hover:text-pink">Termos de uso</Link>
            <span className="text-ink/40">·</span>
            <Link href="/privacidade" className="font-bold hover:text-pink">Privacidade</Link>
            <Ui name="heart-mini" h={16} />
          </span>
          <Ui name="bow-pixel" h={28} className="float-slow shrink-0" />
        </div>
        <p className="pill mt-4 !text-[13px] italic text-pink-soft"><Ui name="heart-mini" h={14} /> Feito com carinho para quem está começando.</p>
      </footer>
    </main>
  );
}
