'use client';
import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import AuthShell from '@/components/AuthShell';
import Field from '@/components/Field';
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
      {params.get('erro') && <p className="alert-error" role="alert">O link expirou ou é inválido. Tente de novo.</p>}
      {error && <p className="alert-error" role="alert">{error}</p>}
      <Field id="email" label="E-mail" type="email" icon={<Mail size={18} />} required autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Field id="senha" label="Senha" toggle icon={<Lock size={18} />} required autoComplete="current-password" enterKeyHint="go" value={password} onChange={(e) => setPassword(e.target.value)} />
      <div className="flex items-center justify-between gap-3 text-sm">
        <label className="flex min-h-[44px] items-center gap-2.5 text-ink/75">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-5 w-5 accent-pink" /> Manter sessão
        </label>
        <Link href="/recuperar-senha" className="flex min-h-[44px] items-center font-bold text-pink hover:underline">Esqueci a senha</Link>
      </div>
      <button className="btn w-full text-base" disabled={loading}>{loading ? 'Entrando...' : <>Entrar <ArrowRight size={18} /></>}</button>
      <p className="pt-1 text-center text-sm text-ink/70">Ainda não tem conta? <Link href="/cadastro" className="font-bold text-pink hover:underline">Criar conta</Link></p>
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
