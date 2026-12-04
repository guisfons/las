/**
 * Quem responde pelos dados no Aviso de Privacidade e na Política de Cookies.
 * Ponto único: trocar aqui troca nas duas páginas.
 *
 * PENDENTE (04/12/2026): razão social, CNPJ e o encarregado (DPO) da LAS não
 * estão confirmados. Enquanto isso o canal do titular é o e-mail comercial que
 * a LAS já publica nas lâminas. Quando a LAS indicar o encarregado e um e-mail
 * próprio de privacidade, preencha ENCARREGADO e troque EMAIL_PRIVACIDADE.
 */
export const CONTROLADOR = {
  nome: 'LAS FOR LIFE',
  razaoSocial: '', // a confirmar com a LAS
  cnpj: '', // a confirmar com a LAS
  endereco: 'Rua das Rosas, 762, São Paulo (SP)',
  site: 'www.lasforlife.com.br',
};

export const EMAIL_PRIVACIDADE = 'cotacao@lasforlife.com.br';
export const TELEFONE_PRIVACIDADE = '(11) 97190-0282';

/** Nome do encarregado pelo tratamento de dados (LGPD, art. 41). Vazio: não exibe. */
export const ENCARREGADO = '';

/** Data da versão em vigor dos textos, exibida nas duas páginas. */
export const ATUALIZADO_EM = '4 de dezembro de 2026';
