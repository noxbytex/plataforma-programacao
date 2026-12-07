'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import AuthShell from '@/components/AuthShell';
import Field from '@/components/Field';
import PasswordStrength from '@/components/PasswordStrength';
import { createClient } from '@/lib/supabase/client';
import { authErrorMessage, validPassword } from '@/lib/errors';

export default function Page() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const pe = validPassword(password);
    if (pe) return setError(pe);
    if (password !== confirm) return setError('As senhas não conferem.');
    setLoading(true);
    const { error } = await createClient().auth.updateUser({ password });
    setLoading(false);
    if (error) return setError(authErrorMessage(error.message));
    router.push('/painel');
    router.refresh();
  }

  return (
    <AuthShell title={'Nova\nsenha'} subtitle="Escolha uma senha forte que você não usa em outros sites." art="ic-lock">
      <form onSubmit={submit} className="space-y-4">
        {error && <p className="alert-error" role="alert">{error}</p>}
        <div>
          <Field id="senha" label="Nova senha" toggle icon={<Lock size={18} />} required autoComplete="new-password" enterKeyHint="next" value={password} onChange={(e) => setPassword(e.target.value)} />
          <PasswordStrength password={password} />
        </div>
        <Field id="confirma" label="Confirmar nova senha" toggle icon={<ShieldCheck size={18} />} required autoComplete="new-password" enterKeyHint="go" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        <button className="btn w-full text-base" disabled={loading}>{loading ? 'Salvando...' : <>Salvar nova senha <ArrowRight size={18} /></>}</button>
      </form>
    </AuthShell>
  );
}
