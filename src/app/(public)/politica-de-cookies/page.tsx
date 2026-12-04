import { Metadata } from 'next';
import Link from 'next/link';
import { PaginaLegal, Secao, Tabela } from '@/components/legal/pagina-legal';
import { BotaoPreferenciasCookies } from '@/components/legal/botao-preferencias';
import { EMAIL_PRIVACIDADE } from '@/lib/consentimento/controlador';

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description:
    'Quais cookies o site da LAS FOR LIFE usa, para quê, por quanto tempo e como mudar a sua escolha a qualquer momento.',
};

const link = 'text-[#31a1ff] underline';
const botao =
  'self-start font-bold text-base rounded-full px-6 h-11 inline-flex items-center bg-[#3B3D63] text-white hover:bg-[#474F99]';

export default function PoliticaDeCookies() {
  return (
    <PaginaLegal
      titulo="Política de Cookies"
      resumo="Quais cookies e tecnologias parecidas usamos no site da LAS FOR LIFE, para quê, por quanto tempo, e como você escolhe o que permitir."
    >
      <Secao titulo="O que são cookies">
        <p>
          Cookies são pequenos arquivos gravados no seu navegador quando você
          visita um site. Alguns são indispensáveis para o site funcionar;
          outros servem para medir o uso do site ou o resultado de campanhas. Os
          cookies que não são necessários só são gravados se você permitir.
        </p>
        <BotaoPreferenciasCookies className={botao}>
          Mudar minhas preferências
        </BotaoPreferenciasCookies>
      </Secao>

      <Secao titulo="Necessários">
        <p>Sempre ligados, porque o site depende deles.</p>
        <Tabela
          colunas={['Cookie', 'De quem', 'Para quê', 'Duração']}
          linhas={[
            [
              'las_consentimento',
              'LAS FOR LIFE',
              'Guardar a sua escolha sobre cookies e o código do seu consentimento',
              '12 meses',
            ],
          ]}
        />
      </Secao>

      <Secao titulo="Análise (com a sua permissão)">
        <p>
          Mostram quantas pessoas visitam o site, por quais páginas passam e
          onde clicam, para melhorarmos o conteúdo. Os relatórios que usamos são
          agregados.
        </p>
        <Tabela
          colunas={['Cookie', 'De quem', 'Para quê', 'Duração']}
          linhas={[
            ['_ga', 'Google Analytics', 'Distinguir visitantes', 'até 2 anos'],
            [
              '_ga_<código>',
              'Google Analytics',
              'Manter o estado da visita',
              'até 2 anos',
            ],
            [
              '_clck',
              'Microsoft Clarity',
              'Identificar o visitante entre visitas',
              'até 1 ano',
            ],
            [
              '_clsk',
              'Microsoft Clarity',
              'Agrupar as páginas de uma mesma visita',
              '1 dia',
            ],
            [
              'CLID, MUID',
              'Microsoft Clarity',
              'Identificar o navegador nos serviços da Microsoft',
              'até 1 ano',
            ],
          ]}
        />
        <p>
          O Microsoft Clarity grava como a página é usada (movimento do mouse,
          cliques e rolagem) em forma de reprodução da visita, para encontrarmos
          o que atrapalha a navegação.
        </p>
      </Secao>

      <Secao titulo="Marketing (com a sua permissão)">
        <p>
          Medem o resultado das nossas campanhas e ligam a visita ao contato que
          você deixar em um formulário, para enviarmos conteúdo e convites do
          seu interesse.
        </p>
        <Tabela
          colunas={['Cookie', 'De quem', 'Para quê', 'Duração']}
          linhas={[
            [
              '_fbp',
              'Meta (Facebook e Instagram)',
              'Medir anúncios e formar públicos',
              'até 3 meses',
            ],
            [
              '_gcl_au',
              'Google',
              'Medir conversões de anúncios',
              'até 3 meses',
            ],
            [
              '__trf.src',
              'RD Station',
              'Guardar a origem da visita',
              'até 1 ano',
            ],
            [
              'rdtrk',
              'RD Station',
              'Ligar as páginas visitadas ao contato informado em formulário',
              'até 1 ano',
            ],
          ]}
        />
      </Secao>

      <Secao titulo="Quando você não permite">
        <p>
          Sem a sua permissão, nenhum cookie de análise ou de marketing é
          gravado. As ferramentas do Google podem ainda enviar sinais sem cookie
          e sem identificador (como a página vista e o horário), usados apenas
          para estimativas agregadas. Os formulários continuam funcionando
          normalmente e o seu pedido chega à nossa equipe do mesmo jeito.
        </p>
      </Secao>

      <Secao titulo="Como mudar a sua escolha">
        <p>
          Use o botão <BotaoPreferenciasCookies className={link} /> nesta página
          ou no rodapé de qualquer página do site. Você também pode apagar ou
          bloquear cookies nas configurações do seu navegador; nesse caso, o
          aviso de cookies volta a aparecer na próxima visita.
        </p>
        <p>
          Os nomes e prazos acima são os informados pelos fornecedores e podem
          mudar quando eles atualizam as ferramentas. Dúvidas:{' '}
          <a className={link} href={`mailto:${EMAIL_PRIVACIDADE}`}>
            {EMAIL_PRIVACIDADE}
          </a>
          . Mais detalhes sobre o tratamento de dados no{' '}
          <Link className={link} href="/aviso-de-privacidade">
            Aviso de Privacidade
          </Link>
          .
        </p>
      </Secao>
    </PaginaLegal>
  );
}
