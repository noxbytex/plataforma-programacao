import Link from 'next/link';
import { Play, ChevronRight } from 'lucide-react';
import Logo from '@/components/Logo';
import { Ui } from '@/components/Ui';
import { Scenery, HangingBow, CloudEdge } from '@/components/Backdrop';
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
    <main className="relative overflow-x-hidden pb-0">
      <Scenery />
      <HangingBow className="left-[58%]" length={44} h={30} />
      <HangingBow className="left-[86%]" length={78} h={22} />

      <header className="relative border-b border-violet/50">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <Logo />
          <Link href="/entrar" className="btn !min-h-[44px] !px-4 !py-2">Entrar <ChevronRight size={16} /></Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative mx-auto max-w-3xl px-4 pb-8 pt-8">
        <div className="relative mx-auto w-fit">
          <Ui name="logo" h={150} eager alt="Código do Zero: aprenda, evolua, conquiste!" className="relative z-10 drop-shadow-[0_0_28px_rgba(168,85,247,0.55)]" />
          <Ui name="bow-purple" h={38} className="float absolute -left-10 top-8 -rotate-12" />
          {/* balão de conversa com coração */}
          <div className="absolute -right-14 -top-1 grid h-12 w-14 place-items-center rounded-2xl border-2 border-violet bg-[#140a24]">
            <Ui name="ic-heart-pixel" h={26} />
            <span className="absolute -bottom-[7px] left-3 h-3 w-3 rotate-45 border-b-2 border-r-2 border-violet bg-[#140a24]" />
          </div>
        </div>

        <div className="mt-7 flex items-start gap-3">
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
      <section className="relative mx-auto max-w-3xl px-4 pb-10" aria-label="Exemplo de código">
        <div className="overflow-hidden rounded-3xl border-2 border-violet/60 bg-[#10081c]/90 shadow-[0_0_40px_rgba(124,58,237,0.25)]">
          <div className="flex items-center justify-between border-b border-violet/30 px-4 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-3 w-3 rounded-full bg-pink" /><span className="h-3 w-3 rounded-full bg-amber-300" /><span className="h-3 w-3 rounded-full bg-violet" />
            </span>
            <Ui name="ic-code" h={22} className="opacity-90" />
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
      <CloudEdge />
      <section className="relative bg-violet/[0.07] pb-10 pt-2">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="flex items-center justify-center gap-2 text-xl font-black text-ink sm:text-2xl">
            <Ui name="ic-star" h={30} /> Sua jornada em <span className="text-pink">7</span> fases
          </h2>
          <p className="mt-1 text-center text-xs text-ink/50 md:hidden">Deslize para o lado para ver todas</p>
        </div>
        <ol className="no-scrollbar mx-auto mt-8 flex max-w-3xl scroll-pl-4 snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 pt-3 md:grid md:grid-cols-7 md:gap-2 md:overflow-visible">
          {fases.map((f, i) => (
            <li key={f.t} className="relative w-[132px] shrink-0 snap-start rounded-2xl border border-violet/50 bg-[#1a0d2e]/90 px-2 pb-4 pt-6 text-center md:w-auto">
              <span className="absolute -top-3 left-1/2 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full bg-violet text-sm font-black text-white shadow-[0_0_14px_rgba(168,85,247,0.7)]">{i + 1}</span>
              <Ui name={`fase-${i + 1}`} h={42} className="mx-auto" />
              <p className="mt-2.5 text-[13px] font-extrabold leading-tight text-ink">{f.t}</p>
              <p className="mt-1 text-[11px] leading-snug text-ink/60">{f.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* RECURSOS */}
      <section className="relative mx-auto grid max-w-3xl gap-3 px-4 pb-12 pt-8 sm:grid-cols-3">
        {extras.map((e) => (
          <div key={e.t} className="panel flex items-center gap-4 !p-4 sm:flex-col sm:text-center">
            <span className="grid h-20 w-20 shrink-0 place-items-center"><Ui name={e.icon} h={72} /></span>
            <div>
              <p className="text-lg font-black text-ink">{e.t}</p>
              <p className="mt-0.5 text-sm text-ink/70">{e.d} <Ui name="heart-mini" h={13} className="inline-block align-[-1px]" /></p>
            </div>
          </div>
        ))}
      </section>

      {/* RODAPÉ */}
      <CloudEdge />
      <footer className="relative bg-violet/[0.07] px-4 pb-24 pt-4 text-center">
        <Ui name="bow-pixel" h={58} className="tint-purple float-slow absolute -left-3 bottom-3 opacity-90" />
        <Ui name="bow-pixel" h={58} className="tint-purple float-slow absolute -right-3 bottom-3 opacity-90" />
        <p className="relative text-sm text-ink/80">
          <Link href="/termos" className="font-bold hover:text-pink">Termos de uso</Link> <span className="px-1 text-ink/40">·</span> <Link href="/privacidade" className="font-bold hover:text-pink">Privacidade</Link>
        </p>
        <div className="relative mx-auto my-4 flex max-w-[15rem] items-center gap-3" aria-hidden>
          <span className="h-px flex-1 bg-violet/50" /><Ui name="heart-pink" h={18} /><span className="h-px flex-1 bg-violet/50" />
        </div>
        <p className="relative text-[15px] italic text-pink-soft">Feito com carinho para quem está começando.</p>
      </footer>
    </main>
  );
}
