import LegalLayout, { type SecaoLegal } from '../../components/LegalLayout';

const SECOES: SecaoLegal[] = [
  {
    id: 'introducao', titulo: 'Introdução', conteudo: <>
      <p>Esta política explica o tratamento de dados pessoais no <strong>CtOperacional</strong> e como entrar em contato sobre seus direitos previstos na Lei Geral de Proteção de Dados (LGPD).</p>
    </>,
  },
  {
    id: 'dados', titulo: 'Dados utilizados', conteudo: <>
      <p>O cadastro solicita nome, e-mail e senha. A plataforma também processa as tarefas e informações inseridas por você, como descrição, prioridade e prazo, além de dados de uso do temporizador. Ao entrar em contato, você fornece o conteúdo da mensagem e seu endereço de e-mail.</p>
      <p>O navegador e os serviços necessários à operação podem processar dados técnicos, como endereço IP e informações da conexão. Evite inserir dados pessoais sensíveis ou informações de terceiros sem necessidade e sem autorização ou outra base legal adequada.</p>
    </>,
  },
  {
    id: 'finalidades', titulo: 'Como os dados são usados', conteudo: <>
      <p>Os dados são utilizados para criar e autenticar a conta, disponibilizar tarefas e relatórios, permitir o uso do temporizador, atender solicitações e manter a segurança e o funcionamento do serviço. O e-mail também pode ser usado para confirmação da conta e recuperação de senha.</p>
    </>,
  },
  {
    id: 'base-legal', titulo: 'Bases legais', conteudo: <>
      <p>Conforme a finalidade e as circunstâncias, o tratamento pode se apoiar na execução de contrato ou de procedimentos preliminares, no cumprimento de obrigação legal, no legítimo interesse ou em outra hipótese prevista na LGPD. Quando o consentimento for necessário, ele poderá ser revogado.</p>
    </>,
  },
  {
    id: 'armazenamento-local', titulo: 'Armazenamento no navegador', conteudo: <>
      <p>O aplicativo usa o armazenamento local do navegador para guardar informações de sessão, dados do usuário, preferências de tema, tarefas em cache e informações do Pomodoro. Esses dados podem permanecer no dispositivo; limpe os dados do site nas configurações do navegador quando necessário. Isso pode encerrar a sessão e apagar preferências locais.</p>
      <p>O frontend não demonstra o uso de cookies para autenticação. Outros serviços utilizados na operação podem empregar tecnologias próprias.</p>
    </>,
  },
  {
    id: 'compartilhamento', titulo: 'Compartilhamento e infraestrutura', conteudo: <>
      <p>Para operar a plataforma, os dados informados são enviados à API configurada. Serviços de hospedagem, infraestrutura e envio de e-mails podem processar dados na medida necessária à prestação do serviço. Dados também podem ser fornecidos quando houver obrigação legal ou determinação de autoridade competente.</p>
      <p>Informações sobre os prestadores utilizados e eventual transferência internacional podem ser solicitadas pelo contato abaixo.</p>
    </>,
  },
  {
    id: 'seguranca', titulo: 'Segurança', conteudo: <>
      <p>O acesso à conta utiliza credenciais e uma sessão autenticada. A API armazena a senha como hash e verifica se a conta está ativa nas requisições autenticadas. Proteja sua senha e o dispositivo usado para acessar a plataforma. Nenhum sistema é totalmente livre de riscos; incidentes serão tratados conforme a legislação aplicável.</p>
    </>,
  },
  {
    id: 'direitos', titulo: 'Seus direitos', conteudo: <>
      <p>Nos termos da LGPD, você pode solicitar confirmação e acesso aos dados, correção, anonimização, bloqueio ou eliminação quando aplicável, informações sobre compartilhamento, portabilidade e revogação de consentimento, entre outros direitos previstos em lei.</p>
      <p>Envie sua solicitação ao e-mail abaixo. Poderemos pedir informações para confirmar sua identidade. As solicitações serão tratadas conforme os prazos e condições legais. Você também pode apresentar petição à Autoridade Nacional de Proteção de Dados (ANPD), nos termos aplicáveis.</p>
    </>,
  },
  {
    id: 'retencao', titulo: 'Retenção e exclusão', conteudo: <>
      <p>Você pode excluir a conta nas configurações, mediante confirmação da senha, ou solicitar atendimento pelo contato abaixo. Ao confirmar a exclusão nas configurações, a conta, suas tarefas e os eventos de Pomodoro são removidos do banco de dados da plataforma, e a sessão é encerrada.</p>
      <p>O aplicativo limpa a sessão e o cache de tarefas da conta no navegador utilizado para a exclusão. Cópias exportadas, dados em outros dispositivos e eventuais cópias mantidas em outros sistemas exigem tratamento separado; a retenção, quando aplicável, está sujeita à legislação.</p>
    </>,
  },
  {
    id: 'alteracoes-politica', titulo: 'Alterações desta política', conteudo: <>
      <p>Esta política pode ser atualizada. A data no início da página indica sua última revisão; alterações serão tratadas conforme a legislação aplicável.</p>
    </>,
  },
  {
    id: 'contato', titulo: 'Contato sobre dados pessoais', conteudo: <>
      <p>Para dúvidas ou solicitações sobre privacidade e dados pessoais, escreva para:</p>
      <div className="legal-contato-box"><h3>Contato</h3><p><a href="mailto:alvarovelameprofissional@gmail.com">alvarovelameprofissional@gmail.com</a></p></div>
    </>,
  },
];

export default function Privacidade() {
  return (
    <LegalLayout
      tipo="privacidade"
      titulo="Política de Privacidade"
      subtitulo="Saiba como seus dados são utilizados e como exercer seus direitos."
      atualizadoEm="9 de dezembro de 2026"
      versao="2.3"
      secoes={SECOES}
      voltarPara={{ rota: '/signup', texto: 'Voltar ao cadastro' }}
    />
  );
}
