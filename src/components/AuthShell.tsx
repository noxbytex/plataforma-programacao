import Logo from './Logo';
export default function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10">
      <div className="mb-8"><Logo /></div>
      <h1 className="text-3xl font-bold tracking-tight text-white">{title}</h1>
      {subtitle && <p className="mt-2 text-neutral-400">{subtitle}</p>}
      <div className="card mt-6">{children}</div>
    </main>
  );
}
