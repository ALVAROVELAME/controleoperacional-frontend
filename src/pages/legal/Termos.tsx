import LegalLayout, { type SecaoLegal } from '../../components/LegalLayout';

const SECOES: SecaoLegal[] = [
  {
    id: 'aceitacao',
    titulo: 'Aceitação dos termos',
    conteudo: (
      <>
        <p>
          Ao criar uma conta ou utilizar a plataforma <strong>CtOperacional</strong>,
          você declara que leu, entendeu e concorda integralmente com estes
          Termos de Uso e com a nossa Política de Privacidade.
        </p>
        <p>
          Caso não concorde com qualquer disposição, recomendamos que não utilize
          os serviços. Estes termos se aplicam a todos os usuários, sejam pessoas
          físicas ou jurídicas.
        </p>
      </>
    ),
  },
  {
    id: 'servico',
    titulo: 'Descrição do serviço',
    conteudo: (
      <>
        <p>
          O CtOperacional é uma plataforma web de controle operacional e gestão
          de tarefas no modelo Kanban, que permite organizar tarefas em colunas, definir prioridades e prazos, acompanhar
          relatórios e utilizar um temporizador Pomodoro.
        </p>
        <p>
          O serviço é fornecido no modelo <em>Software as a Service (SaaS)</em>,
          com atualizações contínuas e evolução funcional. Podemos adicionar,
          modificar ou descontinuar recursos, observadas as obrigações legais aplicáveis.
        </p>
      </>
    ),
  },
  {
    id: 'conta',
    titulo: 'Cadastro e conta de usuário',
    conteudo: (
      <>
        <p>
          Para acessar as funcionalidades da plataforma, você deverá criar uma
          conta informando dados verdadeiros, completos e atualizados.
        </p>
        <ul>
          <li>
            Você é o único responsável por manter a confidencialidade de sua
            senha.
          </li>
          <li>
            É proibido compartilhar credenciais ou permitir acesso por terceiros
            não autorizados.
          </li>
          <li>
            Utilize sua conta de forma pessoal e mantenha seus dados atualizados.
          </li>
          <li>
            Em caso de uso indevido ou suspeita de acesso não autorizado,
            notifique-nos imediatamente.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'uso-aceitavel',
    titulo: 'Uso aceitável',
    conteudo: (
      <>
        <p>Ao utilizar o CtOperacional, você concorda em <strong>não</strong>:</p>
        <ul>
          <li>
            Empregar a plataforma para atividades ilícitas, fraudulentas ou que
            violem direitos de terceiros.
          </li>
          <li>
            Tentar acessar áreas restritas, realizar engenharia reversa ou
            explorar vulnerabilidades.
          </li>
          <li>
            Realizar <em>scraping</em> automatizado, sobrecarga intencional ou
            ataques de qualquer natureza.
          </li>
          <li>
            Publicar conteúdo ofensivo, difamatório ou que viole direitos
            autorais.
          </li>
        </ul>
        <div className="legal-callout">
          <span className="legal-callout-icon" aria-hidden="true">!</span>
          <p>
            O descumprimento destas regras pode resultar em suspensão ou
            encerramento da conta, sem prejuízo das medidas legais cabíveis.
          </p>
        </div>
      </>
    ),
  },
  {
    id: 'propriedade',
    titulo: 'Propriedade intelectual',
    conteudo: (
      <>
        <p>
          Todo o conteúdo da plataforma — incluindo marca, layout, código-fonte,
          textos, ícones e funcionalidades — é de propriedade exclusiva do
          CtOperacional e protegido pelas leis de propriedade intelectual.
        </p>
        <p>
          Os <strong>dados inseridos por você</strong> (quadros, tarefas,
          descrições, comentários e relatórios) permanecem de sua propriedade.
          Você nos concede apenas a licença necessária para operar o serviço.
        </p>
      </>
    ),
  },
  {
    id: 'cancelamento',
    titulo: 'Cancelamento e exclusão',
    conteudo: (
      <>
        <p>
          Você pode solicitar a exclusão da conta nas configurações, mediante
          confirmação de sua senha, ou entrar em contato pelo e-mail informado abaixo.
        </p>
        <p>
          Ao confirmar, a conta, as tarefas e os eventos de Pomodoro associados
          são excluídos do banco de dados da plataforma, e a sessão é encerrada.
          Essa ação é irreversível. Cópias exportadas e dados em outros
          dispositivos devem ser gerenciados pelo próprio usuário. A retenção
          em outros sistemas, quando aplicável, está sujeita à legislação.
        </p>
      </>
    ),
  },
  {
    id: 'responsabilidade',
    titulo: 'Limitação de responsabilidade',
    conteudo: (
      <>
        <p>
          O CtOperacional é fornecido &quot;como está&quot;. Empregamos esforços
          razoáveis para manter a plataforma disponível e segura, mas não
          garantimos operação ininterrupta ou livre de erros.
        </p>
        <p>
          Você é responsável por manter cópias dos seus dados e avaliar as
          decisões tomadas com auxílio da plataforma. Nada nestes termos afasta
          direitos garantidos pela legislação aplicável.
        </p>
      </>
    ),
  },
  {
    id: 'alteracoes',
    titulo: 'Alterações destes termos',
    conteudo: (
      <>
        <p>
          Podemos atualizar estes Termos de Uso periodicamente para refletir
          mudanças legais, técnicas ou operacionais.
        </p>
        <p>
          A versão atualizada ficará disponível nesta página, observadas as
          exigências de comunicação e os direitos previstos em lei.
        </p>
      </>
    ),
  },
  {
    id: 'foro',
    titulo: 'Legislação e foro',
    conteudo: (
      <>
        <p>
          Estes Termos são regidos pelas leis da República Federativa do Brasil.
        </p>
        <p>
          Eventuais controvérsias serão discutidas preferencialmente por meio de
          negociação amigável. Não havendo composição, fica eleito o foro do
          domicílio do usuário consumidor, conforme o Código de Defesa do
          Consumidor.
        </p>
      </>
    ),
  },
  {
    id: 'contato-termos',
    titulo: 'Contato',
    conteudo: (
      <>
        <p>Dúvidas sobre estes Termos podem ser enviadas por e-mail:</p>
        <div className="legal-contato-box">
          <h3>Fale com a gente</h3>
          <p><a href="mailto:alvarovelameprofissional@gmail.com">alvarovelameprofissional@gmail.com</a></p>
        </div>
      </>
    ),
  },
];

export default function Termos() {
  return (
    <LegalLayout
      tipo="termos"
      titulo="Termos de Uso"
      subtitulo="As regras que regem o uso da plataforma CtOperacional. Escritas de forma clara, sem letras miúdas."
      atualizadoEm="9 de dezembro de 2026"
      versao="2.3"
      secoes={SECOES}
      voltarPara={{ rota: '/signup', texto: 'Voltar ao cadastro' }}
    />
  );
}