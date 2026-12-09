/**
 * Perguntas frequentes do produto, cadastradas no WordPress pelo plugin
 * "LAS Produtos – Perguntas frequentes". A rota pública só devolve as que têm
 * "Publicar no site" ligado, então rascunho não chega aqui.
 *
 * Vem por REST, e não na consulta GraphQL do produto, de propósito: se o plugin
 * sair do ar, a página perde a seção de perguntas e continua inteira.
 */
export type PerguntaFrequente = {
  pergunta: string;
  resposta: string;
  publico: 'todos' | 'medico' | 'paciente';
};

const API =
  process.env.LAS_PRODUTOS_API_URL ||
  'https://mediumblue-swallow-341910.hostingersite.com/wp-json/las-produtos/v1';

export async function getFaqDoProduto(
  slug: string,
): Promise<PerguntaFrequente[]> {
  try {
    const res = await fetch(`${API}/faq/${encodeURIComponent(slug)}`, {
      next: { revalidate: process.env.NODE_ENV === 'development' ? 0 : 60 },
    });
    if (!res.ok) return [];
    // A hospedagem do WordPress troca o domínio do site pelo dela em toda
    // resposta, e o e-mail de cotação sairia errado na página.
    const texto = (await res.text()).replace(
      /mediumblue-swallow-341910\.hostingersite\.com/g,
      'lasforlife.com.br',
    );
    const dados = JSON.parse(texto) as { faq?: PerguntaFrequente[] };
    return Array.isArray(dados.faq)
      ? dados.faq.filter((f) => f.pergunta && f.resposta)
      : [];
  } catch {
    return [];
  }
}
