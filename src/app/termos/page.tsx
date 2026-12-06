import Legal from '@/components/Legal';
export const metadata = { title: 'Termos de uso' };
export default function Page() {
  return (
    <Legal title="Termos de uso">
      <p><em>Rascunho para revisão: antes de divulgar o site, o responsável deve revisar este texto (de preferência com apoio jurídico) e incluir seus dados de contato.</em></p>
      <h2>1. O que é a plataforma</h2>
      <p>Plataforma gratuita de estudo de programação. O certificado emitido é de conclusão de curso livre e não substitui diploma de ensino formal.</p>
      <h2>2. Sua conta</h2>
      <ul>
        <li>Você é responsável por manter sua senha em segredo.</li>
        <li>Menores de 18 anos devem usar o site com ciência de um responsável.</li>
        <li>Não tente acessar dados de outras pessoas nem burlar o sistema de XP e conquistas.</li>
      </ul>
      <h2>3. Código que você escreve</h2>
      <p>O editor executa seu código apenas no seu navegador, de forma isolada. Não envie conteúdo ilegal, ofensivo ou que viole direitos de terceiros.</p>
      <h2>4. Alterações</h2>
      <p>Estes termos podem mudar. Mudanças relevantes serão avisadas no site.</p>
    </Legal>
  );
}
