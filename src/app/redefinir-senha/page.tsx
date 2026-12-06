'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthShell from '@/components/AuthShell';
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
    <AuthShell title="Nova senha" subtitle="Escolha uma senha forte que você não usa em outros sites.">
      <form onSubmit={submit} className="space-y-4">
        {error && <p className="alert-error" role="alert">{error}</p>}
        <div>
          <label className="label" htmlFor="senha">Nova senha</label>
          <input id="senha" type="password" required autoComplete="new-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="confirma">Confirmar nova senha</label>
          <input id="confirma" type="password" required autoComplete="new-password" className="input" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
        <button className="btn w-full" disabled={loading}>{loading ? 'Salvando...' : 'Salvar nova senha'}</button>
      </form>
    </AuthShell>
  );
}
