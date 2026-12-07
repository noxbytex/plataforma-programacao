'use client';
import { useState } from 'react';
import Link from 'next/link';
import { User, Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import AuthShell from '@/components/AuthShell';
import Field from '@/components/Field';
import PasswordStrength from '@/components/PasswordStrength';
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
      <AuthShell title={'Confirme\nseu e-mail'} art="ic-check">
        <div className="space-y-4">
          <p className="alert-ok">Enviamos um link para <strong className="break-all">{email}</strong>. Toque nele para ativar a conta.</p>
          <p className="text-sm text-ink/65">Não chegou? Olhe a caixa de spam. Se o e-mail estiver errado, volte e faça o cadastro de novo.</p>
          <Link href="/entrar" className="btn-ghost w-full">Ir para o login</Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title={'Criar\nconta'} subtitle="Grátis. Seu progresso fica salvo automaticamente." art="heart-pink">
      <form onSubmit={submit} className="space-y-4">
        {error && <p className="alert-error" role="alert">{error}</p>}
        <Field id="nome" label="Nome de exibição" icon={<User size={18} />} required maxLength={40} autoComplete="nickname" enterKeyHint="next" hint="Pode ser um apelido. Seu e-mail nunca aparece para outros alunos." value={name} onChange={(e) => setName(e.target.value)} />
        <Field id="email" label="E-mail" type="email" icon={<Mail size={18} />} required autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="next" value={email} onChange={(e) => setEmail(e.target.value)} />
        <div>
          <Field id="senha" label="Senha" toggle icon={<Lock size={18} />} required autoComplete="new-password" enterKeyHint="next" value={password} onChange={(e) => setPassword(e.target.value)} />
          <PasswordStrength password={password} />
        </div>
        <Field id="confirma" label="Confirmar senha" toggle icon={<ShieldCheck size={18} />} required autoComplete="new-password" enterKeyHint="go" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        <label className="flex items-start gap-3 py-1 text-sm leading-snug text-ink/75">
          <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-pink" />
          <span>Li e aceito os <Link href="/termos" target="_blank" className="font-bold text-pink hover:underline">termos de uso</Link> e a <Link href="/privacidade" target="_blank" className="font-bold text-pink hover:underline">política de privacidade</Link>.</span>
        </label>
        <button className="btn w-full text-base" disabled={loading}>{loading ? 'Criando...' : <>Criar conta <ArrowRight size={18} /></>}</button>
        <p className="pt-1 text-center text-sm text-ink/70">Já tem conta? <Link href="/entrar" className="font-bold text-pink hover:underline">Entrar</Link></p>
      </form>
    </AuthShell>
  );
}
