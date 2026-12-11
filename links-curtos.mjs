// Links curtos do domínio da LAS para campanhas (lasforlife.com.br/<nome>).
// Redirecionamento temporário (307), para o destino poder mudar sem trocar o link já publicado
// e sem o navegador guardar o destino antigo. Cada link leva os parâmetros UTM da sua origem.
// Link novo: uma linha aqui e uma publicação. Não reutilize um nome que já circulou.
const LP_CAROLINA_ONLINE =
  'https://lp.lasforlife.com.br/las-clubs-ginecologia-dra-carolina-delage-10-12-2026-online';
const CAMPANHA_CAROLINA = 'utm_campaign=lasclub-gineco-carolina-1012-online';

const linksCurtos = [
  // LASclubs Ginecologia, Dra. Carolina Delage, 10/12/2026, participação online (criados em 04/12/2026)
  ['/clubs-ig', `${LP_CAROLINA_ONLINE}?utm_source=instagram&utm_medium=direct&${CAMPANHA_CAROLINA}&utm_content=comente-clubs`],
  ['/clubs-yt', `${LP_CAROLINA_ONLINE}?utm_source=youtube&utm_medium=social&${CAMPANHA_CAROLINA}&utm_content=link-na-legenda`],
  ['/clubs-in', `${LP_CAROLINA_ONLINE}?utm_source=linkedin&utm_medium=social&${CAMPANHA_CAROLINA}&utm_content=link-na-legenda`],
  ['/clubs-fb', `${LP_CAROLINA_ONLINE}?utm_source=facebook&utm_medium=social&${CAMPANHA_CAROLINA}&utm_content=link-na-legenda`],
  // O botão do modelo de WhatsApp aprovado na Meta (S1a, LASclubs Delage) aponta para a ficha em PDF:
  // quem clica vai para a página de materiais, que traz a ficha. Vale também para o S6 da mesma régua.
  ['/wp-content/uploads/2026/12/LAS_Ficha_Oxiplex.pdf', '/lasclubs-delage?utm_source=whatsapp&utm_medium=disparo&utm_campaign=lasclub-gineco-delage-2026-s1a'],
];

export default linksCurtos;
