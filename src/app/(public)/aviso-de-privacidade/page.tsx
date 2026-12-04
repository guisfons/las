import { Metadata } from 'next';
import Link from 'next/link';
import { PaginaLegal, Secao, Tabela } from '@/components/legal/pagina-legal';
import { BotaoPreferenciasCookies } from '@/components/legal/botao-preferencias';
import {
  CONTROLADOR,
  EMAIL_PRIVACIDADE,
  ENCARREGADO,
  TELEFONE_PRIVACIDADE,
} from '@/lib/consentimento/controlador';

export const metadata: Metadata = {
  title: 'Aviso de Privacidade',
  description:
    'Como a LAS FOR LIFE trata os dados pessoais de quem visita o site e preenche formulários: o que coletamos, para quê, com quem compartilhamos e como exercer seus direitos (LGPD).',
};

const lista = 'list-disc pl-6 flex flex-col gap-2';
const link = 'text-[#31a1ff] underline';

export default function AvisoDePrivacidade() {
  // Razão social e CNPJ entram quando a LAS confirmar (controlador.ts).
  const empresa = [
    CONTROLADOR.razaoSocial,
    CONTROLADOR.cnpj ? `CNPJ ${CONTROLADOR.cnpj}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <PaginaLegal
      titulo="Aviso de Privacidade"
      resumo="Como tratamos os dados pessoais de quem visita o site da LAS FOR LIFE e preenche os nossos formulários, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD)."
    >
      <Secao titulo="1. Quem é responsável pelos seus dados">
        <p>
          O controlador dos dados tratados neste site é o Movimento LAS FOR LIFE
          {empresa ? ` (${empresa})` : ''}, com sede na {CONTROLADOR.endereco}.
          Para qualquer assunto sobre os seus dados, fale conosco pelo e-mail{' '}
          <a className={link} href={`mailto:${EMAIL_PRIVACIDADE}`}>
            {EMAIL_PRIVACIDADE}
          </a>{' '}
          ou pelo telefone {TELEFONE_PRIVACIDADE}, informando no assunto
          &quot;Privacidade&quot;.
          {ENCARREGADO && (
            <>
              {' '}
              O encarregado pelo tratamento de dados pessoais é {ENCARREGADO}.
            </>
          )}
        </p>
      </Secao>

      <Secao titulo="2. A quem este aviso se aplica">
        <p>
          A quem navega em {CONTROLADOR.site} e a quem nos envia dados pelos
          formulários do site. O site é voltado a profissionais de saúde,
          instituições, distribuidores e ao público adulto interessado nos
          nossos produtos e programas, e não se destina a menores de 18 anos.
        </p>
      </Secao>

      <Secao titulo="3. Que dados tratamos e para quê">
        <p>
          Só coletamos os dados que você digita nos formulários e os dados de
          navegação descritos na{' '}
          <Link className={link} href="/politica-de-cookies">
            Política de Cookies
          </Link>
          .
        </p>
        <Tabela
          colunas={['Onde', 'Dados', 'Para quê', 'Base legal (LGPD)']}
          linhas={[
            [
              'Solicitar orçamento',
              'Nome, cargo, empresa ou instituição, região, área de atuação, telefone, e-mail, produtos com que trabalha e produto de interesse',
              'Responder ao seu pedido e fazer o contato comercial',
              'Procedimentos preliminares a contrato, a seu pedido (art. 7º, V)',
            ],
            [
              'Seja um distribuidor',
              'Nome, cargo, empresa, região, área de atuação, telefone, e-mail e produtos que distribui',
              'Avaliar a parceria e retornar o contato',
              'Procedimentos preliminares a contrato (art. 7º, V)',
            ],
            [
              'Contato',
              'Nome, telefone e mensagem',
              'Responder à sua mensagem',
              'Procedimentos preliminares a contrato e legítimo interesse (art. 7º, V e IX)',
            ],
            [
              'Serviços técnicos',
              'Nome, CNPJ, telefone, e-mail, cliente, cargo, referência e lote do produto, data e descrição da ocorrência e arquivos anexados',
              'Atender à solicitação técnica e cumprir as obrigações de tecnovigilância de dispositivos médicos',
              'Cumprimento de obrigação regulatória (art. 7º, II) e execução de contrato (art. 7º, V)',
            ],
            [
              'Newsletter (rodapé)',
              'E-mail',
              'Enviar novidades do Movimento LAS FOR LIFE',
              'Consentimento (art. 7º, I)',
            ],
            [
              'Quero ser avisado (eventos)',
              'E-mail, especialidade e tipo de evento de interesse',
              'Avisar sobre eventos e programas de educação',
              'Consentimento (art. 7º, I)',
            ],
            [
              'Navegação',
              'Cookies e identificadores descritos na Política de Cookies',
              'Funcionamento do site, estatísticas de uso e medição de campanhas',
              'Necessários: legítimo interesse; análise e marketing: consentimento',
            ],
            [
              'Escolha sobre cookies',
              'Código aleatório do navegador, escolha feita, data, página, versão do aviso, navegador e um resumo cifrado do endereço IP',
              'Comprovar o seu consentimento',
              'Cumprimento de obrigação legal e exercício regular de direitos (art. 7º, II e VI)',
            ],
          ]}
        />
        <p>
          No formulário de serviços técnicos, não envie dados de saúde que
          identifiquem pacientes. Se for necessário relatar um caso, descreva a
          ocorrência sem nome, documento ou outro dado que permita identificar a
          pessoa.
        </p>
      </Secao>

      <Secao titulo="4. Com quem compartilhamos">
        <p>
          Não vendemos dados pessoais. Compartilhamos apenas o necessário com:
        </p>
        <ul className={lista}>
          <li>
            a equipe comercial e técnica da LAS FOR LIFE, inclusive os
            representantes que atendem a sua região, para responder ao seu
            pedido;
          </li>
          <li>
            fornecedores que operam os dados por nossa conta: FormSubmit
            (entrega dos formulários por e-mail), RD Station (comunicação e
            automação de marketing), Pipedrive (gestão do relacionamento
            comercial), Hostinger (hospedagem do conteúdo do site e dos
            registros de consentimento e de aviso de eventos), Vercel
            (hospedagem do site), Google (Tag Manager e Analytics), Microsoft
            (Clarity) e Meta (pixel de medição);
          </li>
          <li>
            fabricantes dos produtos e autoridades sanitárias, quando a
            notificação de uma ocorrência técnica for obrigatória;
          </li>
          <li>
            autoridades públicas, quando a lei ou uma ordem judicial exigir.
          </li>
        </ul>
        <p>
          Os fornecedores de análise e de marketing só recebem dados de
          navegação se você permitir, nas{' '}
          <BotaoPreferenciasCookies className={link} />.
        </p>
      </Secao>

      <Secao titulo="5. Transferência para outros países">
        <p>
          Parte desses fornecedores guarda dados fora do Brasil, principalmente
          nos Estados Unidos e na União Europeia. Nesses casos a transferência
          segue o art. 33 da LGPD, com as garantias contratuais oferecidas por
          cada fornecedor.
        </p>
      </Secao>

      <Secao titulo="6. Por quanto tempo guardamos">
        <ul className={lista}>
          <li>
            Pedidos de orçamento, contatos e cadastros de distribuidor: enquanto
            durar a relação comercial e pelos prazos legais de guarda e de
            prescrição.
          </li>
          <li>
            Solicitações técnicas: pelo prazo exigido pelas normas de
            tecnovigilância e de registro de dispositivos médicos.
          </li>
          <li>
            Newsletter e avisos de eventos: até você pedir para sair, pelo link
            em qualquer mensagem ou pelo e-mail acima.
          </li>
          <li>
            Registro da sua escolha sobre cookies: enquanto for preciso para
            comprovar o consentimento e pelos prazos de prescrição.
          </li>
          <li>Cookies: pelos prazos da Política de Cookies.</li>
        </ul>
      </Secao>

      <Secao titulo="7. Seus direitos">
        <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
        <ul className={lista}>
          <li>confirmação de que tratamos dados seus e acesso a eles;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>
            anonimização, bloqueio ou eliminação de dados desnecessários ou
            tratados em desacordo com a lei;
          </li>
          <li>portabilidade dos dados a outro fornecedor;</li>
          <li>
            eliminação dos dados tratados com base no seu consentimento e
            informação sobre as consequências de não consentir;
          </li>
          <li>informação sobre com quem compartilhamos os seus dados;</li>
          <li>revogação do consentimento e oposição a um tratamento.</li>
        </ul>
        <p>
          Escreva para{' '}
          <a className={link} href={`mailto:${EMAIL_PRIVACIDADE}`}>
            {EMAIL_PRIVACIDADE}
          </a>
          . Respondemos em até 15 dias. Para mudar a sua escolha sobre cookies,
          use as <BotaoPreferenciasCookies className={link} />. Se não ficar
          satisfeito com a resposta, você pode recorrer à Autoridade Nacional de
          Proteção de Dados (ANPD), em gov.br/anpd.
        </p>
      </Secao>

      <Secao titulo="8. Segurança">
        <p>
          O site usa conexão criptografada (https), o acesso aos dados é
          restrito a quem precisa deles para trabalhar, e os fornecedores são
          escolhidos também pelas práticas de segurança que adotam. Se houver um
          incidente que possa trazer risco a você, comunicaremos você e a ANPD,
          como manda a lei.
        </p>
      </Secao>

      <Secao titulo="9. Links para outros sites">
        <p>
          O site leva a páginas de terceiros, como as nossas redes sociais e o
          assistente virtual de alguns produtos. Ao abri-las, vale a política de
          privacidade de cada uma.
        </p>
      </Secao>

      <Secao titulo="10. Mudanças neste aviso">
        <p>
          Podemos atualizar este aviso. A data da versão em vigor fica no topo
          da página e, se a mudança afetar a sua escolha sobre cookies, o aviso
          de cookies volta a aparecer para você decidir de novo.
        </p>
      </Secao>
    </PaginaLegal>
  );
}
