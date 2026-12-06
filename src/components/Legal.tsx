import Logo from './Logo';
export default function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Logo />
      <h1 className="mt-8 text-3xl font-bold text-white">{title}</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-neutral-300 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_ul]:list-disc [&_ul]:pl-6">{children}</div>
    </main>
  );
}
