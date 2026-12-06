'use client';
import { useState } from 'react';
import Link from 'next/link';
import AuthShell from '@/components/AuthShell';
import { createClient } from '@/lib/supabase/client';
import { authErrorMessage } from '@/lib/errors';

export default function Page() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await createClient().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth/callback?next=/redefinir-senha`,
    });
    setLoading(false);
    if (error) return setError(authErrorMessage(error.message));
    setSent(true); // mesma resposta exista ou não a conta (evita revelar e-mails cadastrados)
  }

  return (
    <AuthShell title="Recuperar senha" subtitle="Enviaremos um link para você criar uma nova senha.">
      {sent ? (
        <p className="alert-ok">Se existir uma conta com esse e-mail, o link já está a caminho. Olhe também o spam.</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          {error && <p className="alert-error" role="alert">{error}</p>}
          <div>
            <label className="label" htmlFor="email">E-mail</label>
            <input id="email" type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <button className="btn w-full" disabled={loading}>{loading ? 'Enviando...' : 'Enviar link'}</button>
        </form>
      )}
      <p className="mt-4 text-center text-sm"><Link href="/entrar" className="text-pink hover:underline">Voltar ao login</Link></p>
    </AuthShell>
  );
}
