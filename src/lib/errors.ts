/** Traduz erros do Supabase Auth para mensagens compreensíveis. */
export function authErrorMessage(message: string): string {
  const m = message.toLowerCase();
  if (m.includes('invalid login credentials')) return 'E-mail ou senha incorretos.';
  if (m.includes('email not confirmed')) return 'Confirme seu e-mail antes de entrar. Procure a mensagem na caixa de entrada ou no spam.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'Este e-mail já tem cadastro. Tente entrar ou recuperar a senha.';
  if (m.includes('rate limit') || m.includes('too many')) return 'Muitas tentativas. Aguarde alguns minutos e tente de novo.';
  if (m.includes('password') && m.includes('weak')) return 'Senha fraca. Use pelo menos 8 caracteres com letras e números.';
  if (m.includes('same password')) return 'A nova senha precisa ser diferente da atual.';
  if (m.includes('network') || m.includes('fetch')) return 'Sem conexão. Verifique a internet e tente de novo.';
  return 'Algo deu errado. Tente novamente em instantes.';
}
export function validPassword(p: string): string | null {
  if (p.length < 8) return 'A senha precisa ter pelo menos 8 caracteres.';
  if (!/[A-Za-z]/.test(p) || !/\d/.test(p)) return 'Use letras e números na senha.';
  return null;
}
