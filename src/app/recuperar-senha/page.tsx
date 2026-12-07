'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import AuthShell from '@/components/AuthShell';
import Field from '@/components/Field';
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
    <AuthShell title={'Recuperar\nsenha'} subtitle="Enviamos um link para você criar uma nova senha." art="ic-lock">
      {sent ? (
        <p className="alert-ok">Se existir uma conta com esse e-mail, o link já está a caminho. Olhe também o spam.</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          {error && <p className="alert-error" role="alert">{error}</p>}
          <Field id="email" label="E-mail" type="email" icon={<Mail size={18} />} required autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn w-full text-base" disabled={loading}>{loading ? 'Enviando...' : <>Enviar link <ArrowRight size={18} /></>}</button>
        </form>
      )}
      <Link href="/entrar" className="mt-4 flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-bold text-pink hover:underline"><ArrowLeft size={16} /> Voltar ao login</Link>
    </AuthShell>
  );
}
