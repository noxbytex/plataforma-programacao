'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function ProfileForm({ userId, name, ranking }: { userId: string; name: string; ranking: boolean }) {
  const router = useRouter();
  const [displayName, setDisplayName] = useState(name);
  const [rank, setRank] = useState(ranking);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const n = displayName.trim();
    if (n.length < 2 || n.length > 40) return setMsg({ ok: false, text: 'O nome deve ter entre 2 e 40 caracteres.' });
    setLoading(true);
    const { error } = await createClient().from('profiles').update({ display_name: n, ranking_opt_in: rank }).eq('id', userId);
    setLoading(false);
    setMsg(error ? { ok: false, text: 'Não foi possível salvar. Tente de novo.' } : { ok: true, text: 'Perfil salvo!' });
    if (!error) router.refresh();
  }

  return (
    <form onSubmit={save} className="space-y-4">
      {msg && <p className={msg.ok ? 'alert-ok' : 'alert-error'} role="status">{msg.text}</p>}
      <div>
        <label className="label" htmlFor="nome">Nome de exibição</label>
        <input id="nome" className="input" maxLength={40} value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
      </div>
      <label className="flex items-start gap-2 text-sm text-neutral-400">
        <input type="checkbox" className="mt-1 accent-pink" checked={rank} onChange={(e) => setRank(e.target.checked)} />
        <span>Aparecer no ranking (mostra só seu nome de exibição e XP). Desativado por padrão.</span>
      </label>
      <button className="btn" disabled={loading}>{loading ? 'Salvando...' : 'Salvar'}</button>
    </form>
  );
}
