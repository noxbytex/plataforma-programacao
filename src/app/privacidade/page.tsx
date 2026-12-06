import Legal from '@/components/Legal';
export const metadata = { title: 'Política de privacidade' };
export default function Page() {
  return (
    <Legal title="Política de privacidade">
      <p><em>Rascunho para revisão: o responsável deve completar nome, contato e canal do encarregado (LGPD) antes de divulgar o site.</em></p>
      <h2>Dados que coletamos</h2>
      <ul>
        <li>E-mail e senha (a senha é guardada apenas em forma criptografada pelo serviço de autenticação).</li>
        <li>Nome de exibição que você escolhe.</li>
        <li>Seu progresso: aulas concluídas, notas de quiz, XP, conquistas e projetos.</li>
      </ul>
      <p>Não coletamos mais nada que não seja necessário para o funcionamento do curso.</p>
      <h2>Para que usamos</h2>
      <p>Somente para criar sua conta, salvar seu progresso e emitir seu certificado. Não vendemos nem compartilhamos seus dados para publicidade.</p>
      <h2>Quem vê seus dados</h2>
      <p>Só você. Seu e-mail nunca é exibido a outros alunos. O ranking é opcional e, se ativado por você, mostra apenas nome de exibição e XP.</p>
      <h2>Seus direitos (LGPD)</h2>
      <p>Você pode acessar, corrigir e pedir a exclusão dos seus dados a qualquer momento pelo contato do responsável. Menores de idade devem contar com a ciência dos responsáveis.</p>
      <h2>Segurança</h2>
      <p>Conexão HTTPS, regras de acesso por usuário no banco de dados e validação no servidor.</p>
    </Legal>
  );
}
