'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import AuthShell from '@/components/AuthShell';
import { createClient, SESSION_ONLY_COOKIE } from '@/lib/supabase/client';
import { authErrorMessage } from '@/lib/errors';

function Form() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    // flag lida pelo servidor para manter cookies só da sessão quando não marcar "manter sessão"
    document.cookie = `${SESSION_ONLY_COOKIE}=${remember ? '0' : '1'}; path=/; SameSite=Lax; Secure`;
    const { error } = await createClient(remember).auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setError(authErrorMessage(error.message));
      setLoading(false);
      return;
    }
    const next = params.get('next');
    router.push(next && next.startsWith('/') && !next.startsWith('//') ? next : '/painel');
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {params.get('erro') && <p className="alert-error">O link expirou ou é inválido. Tente de novo.</p>}
      {error && <p className="alert-error" role="alert">{error}</p>}
      <div>
        <label className="label" htmlFor="email">E-mail</label>
        <input id="email" type="email" required autoComplete="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label className="label" htmlFor="senha">Senha</label>
        <input id="senha" type="password" required autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-neutral-400">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-pink" /> Manter sessão
        </label>
        <Link href="/recuperar-senha" className="text-pink hover:underline">Esqueci a senha</Link>
      </div>
      <button className="btn w-full" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</button>
      <p className="text-center text-sm text-neutral-400">Ainda não tem conta? <Link href="/cadastro" className="text-pink hover:underline">Criar conta</Link></p>
    </form>
  );
}

export default function Page() {
  return (
    <AuthShell title="Entrar" subtitle="Continue de onde parou.">
      <Suspense><Form /></Suspense>
    </AuthShell>
  );
}
