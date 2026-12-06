'use client';
import { useState } from 'react';
import Link from 'next/link';
import AuthShell from '@/components/AuthShell';
import { createClient } from '@/lib/supabase/client';
import { authErrorMessage, validPassword } from '@/lib/errors';

export default function Page() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const n = name.trim();
    if (n.length < 2 || n.length > 40) return setError('Escolha um nome de exibição entre 2 e 40 caracteres.');
    const pe = validPassword(password);
    if (pe) return setError(pe);
    if (password !== confirm) return setError('As senhas não conferem.');
    if (!terms) return setError('Aceite os termos de uso e a política de privacidade para continuar.');
    setLoading(true);
    const { data, error } = await createClient().auth.signUp({
      email: email.trim(),
      password,
      options: { data: { display_name: n }, emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setLoading(false);
    if (error) return setError(authErrorMessage(error.message));
    // Com confirmação de e-mail ativa, e-mail já cadastrado volta sem identidades.
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      return setError('Este e-mail já tem cadastro. Tente entrar ou recuperar a senha.');
    }
    setDone(true);
  }

  if (done) {
    return (
      <AuthShell title="Quase lá!">
        <p className="alert-ok">Enviamos um link de confirmação para <strong>{email}</strong>. Abra o e-mail (olhe também o spam) e clique no link para ativar a conta.</p>
        <Link href="/entrar" className="btn-ghost mt-4 w-full">Ir para o login</Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Criar conta" subtitle="Grátis. Seu progresso fica salvo automaticamente.">
      <form onSubmit={submit} className="space-y-4">
        {error && <p className="alert-error" role="alert">{error}</p>}
        <div>
          <label className="label" htmlFor="nome">Nome de exibição</label>
          <input id="nome" required maxLength={40} autoComplete="nickname" className="input" value={name} onChange={(e) => setName(e.target.value)} />
          <p className="mt-1 text-xs text-neutral-500">Use um apelido se preferir. Seu e-mail nunca aparece para outros alunos.</p>
        </div>
        <div>
          <label className="label" htmlFor="email">E-mail</label>
          <input id="email" type="email" required autoComplete="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="senha">Senha</label>
          <input id="senha" type="password" required autoComplete="new-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
          <p className="mt-1 text-xs text-neutral-500">Mínimo de 8 caracteres, com letras e números.</p>
        </div>
        <div>
          <label className="label" htmlFor="confirma">Confirmar senha</label>
          <input id="confirma" type="password" required autoComplete="new-password" className="input" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        </div>
        <label className="flex items-start gap-2 text-sm text-neutral-400">
          <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-1 accent-pink" />
          <span>Li e aceito os <Link href="/termos" target="_blank" className="text-pink hover:underline">termos de uso</Link> e a <Link href="/privacidade" target="_blank" className="text-pink hover:underline">política de privacidade</Link>.</span>
        </label>
        <button className="btn w-full" disabled={loading}>{loading ? 'Criando...' : 'Criar conta'}</button>
        <p className="text-center text-sm text-neutral-400">Já tem conta? <Link href="/entrar" className="text-pink hover:underline">Entrar</Link></p>
      </form>
    </AuthShell>
  );
}
