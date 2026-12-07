import Logo from './Logo';
import { Ui } from './Ui';

export default function AuthShell({ title, subtitle, children, art = 'bow-pink' }: { title: string; subtitle?: string; children: React.ReactNode; art?: string }) {
  return (
    <main className="relative mx-auto flex min-h-[100svh] max-w-md flex-col px-5 pb-10 pt-5">
      <Logo />
      <div className="relative mt-9">
        <h1 className="glow-text whitespace-pre-line pb-2 text-[clamp(3.4rem,20vw,5.75rem)] font-black leading-[0.9] tracking-tighter">{title}</h1>
        <Ui name={art} h={54} className="float absolute right-0 top-1" />
        {subtitle && <p className="mt-3 max-w-[22rem] text-base leading-relaxed text-ink/75">{subtitle}</p>}
      </div>
      <div className="card mt-6">{children}</div>
    </main>
  );
}
