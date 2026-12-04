/**
 * Consentimento de cookies (LGPD).
 *
 * Três categorias:
 *  - necessários: o próprio cookie de consentimento e o funcionamento do site.
 *    Sempre ligados, não dependem de escolha.
 *  - análise: Google Analytics 4 e Microsoft Clarity.
 *  - marketing: pixel da Meta e o script do RD Station.
 *
 * Antes de qualquer escolha tudo o que não é necessário fica negado (opt-in):
 * o script em CONSENT_DEFAULT_SCRIPT roda antes do Google Tag Manager e diz ao
 * Consent Mode do Google que análise e anúncio estão negados. Quem decide o
 * que cada tag faz é o GTM: as tags do Google se ajustam sozinhas, e as de
 * terceiros (Clarity, Meta, RD) exigem a permissão correspondente.
 *
 * Cada escolha é gravada em três lugares:
 *  1. o cookie las_consentimento, por 12 meses, no navegador da pessoa;
 *  2. o Consent Mode (gtag 'consent' 'update') e o evento
 *     consentimento_atualizado no dataLayer, que libera as tags na hora;
 *  3. o registro no WordPress (plugin las-consentimento), que é a prova do
 *     consentimento exigida pela LGPD.
 *
 * Mudou o texto do aviso de forma relevante? Suba VERSAO_AVISO: o cookie com
 * versão antiga deixa de valer e o banner volta a aparecer para todo mundo.
 */

export const VERSAO_AVISO = '2026-12-04';
export const COOKIE_CONSENTIMENTO = 'las_consentimento';
const DURACAO_SEGUNDOS = 365 * 24 * 60 * 60;
const URL_REGISTRO =
  'https://mediumblue-swallow-341910.hostingersite.com/wp-json/las-consentimento/v1/registrar';

/** Evento que reabre as preferências (link do rodapé e das páginas de política). */
export const EVENTO_ABRIR_PREFERENCIAS = 'las:abrir-preferencias-cookies';

export type Acao = 'aceitar_todos' | 'recusar' | 'personalizar';

export type Consentimento = {
  /** Código aleatório deste navegador; é o que aparece no registro do WordPress. */
  id: string;
  /** Versão do aviso aceita. */
  v: string;
  /** Análise (GA4, Clarity). */
  a: boolean;
  /** Marketing (Meta, RD Station). */
  m: boolean;
  /** Quando foi escolhido (ISO). */
  t: string;
};

export function lerConsentimento(): Consentimento | null {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(
    new RegExp(`(?:^|; )${COOKIE_CONSENTIMENTO}=([^;]*)`),
  );
  if (!m) return null;
  try {
    const c = JSON.parse(decodeURIComponent(m[1])) as Consentimento;
    if (!c || c.v !== VERSAO_AVISO || typeof c.id !== 'string') return null;
    return c;
  } catch {
    return null;
  }
}

function novoId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

type JanelaComGtag = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

/** Repassa a escolha ao Consent Mode e ao dataLayer (o GTM libera as tags na hora). */
function aplicar(c: Consentimento, acao: Acao) {
  const w = window as JanelaComGtag;
  w.dataLayer = w.dataLayer || [];
  const gtag =
    w.gtag ||
    function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
  const sim = (v: boolean) => (v ? 'granted' : 'denied');
  gtag('consent', 'update', {
    analytics_storage: sim(c.a),
    ad_storage: sim(c.m),
    ad_user_data: sim(c.m),
    ad_personalization: sim(c.m),
  });
  w.dataLayer.push({
    event: 'consentimento_atualizado',
    consentimento_acao: acao,
    consentimento_analise: c.a,
    consentimento_marketing: c.m,
  });
}

/** Registro da escolha no WordPress. Falha não impede a escolha de valer. */
function registrar(c: Consentimento, acao: Acao) {
  try {
    fetch(URL_REGISTRO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        id: c.id,
        acao,
        analise: c.a,
        marketing: c.m,
        versao: c.v,
        pagina: window.location.pathname,
      }),
    }).catch(() => undefined);
  } catch {
    // sem registro, a escolha continua valendo no navegador
  }
}

export function salvarConsentimento(
  acao: Acao,
  escolha: { analise: boolean; marketing: boolean },
): Consentimento {
  const anterior = lerConsentimento();
  const c: Consentimento = {
    id: anterior?.id || novoId(),
    v: VERSAO_AVISO,
    a: escolha.analise,
    m: escolha.marketing,
    t: new Date().toISOString(),
  };
  const seguro = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE_CONSENTIMENTO}=${encodeURIComponent(
    JSON.stringify(c),
  )}; Max-Age=${DURACAO_SEGUNDOS}; Path=/; SameSite=Lax${seguro}`;
  aplicar(c, acao);
  registrar(c, acao);
  return c;
}

export function abrirPreferenciasCookies() {
  window.dispatchEvent(new Event(EVENTO_ABRIR_PREFERENCIAS));
}

/**
 * Roda no <head>, antes do GTM: tudo negado por padrão e, se a pessoa já
 * escolheu nesta versão do aviso, a escolha dela no lugar. Sem isso o GTM
 * carregaria antes do React e dispararia as tags sem consentimento.
 */
export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{var m=document.cookie.match(/(?:^|; )${COOKIE_CONSENTIMENTO}=([^;]*)/);if(m){var c=JSON.parse(decodeURIComponent(m[1]));if(c&&c.v==='${VERSAO_AVISO}'){var s=function(v){return v?'granted':'denied'};gtag('consent','update',{analytics_storage:s(c.a),ad_storage:s(c.m),ad_user_data:s(c.m),ad_personalization:s(c.m)});}}}catch(e){}
`.trim();
