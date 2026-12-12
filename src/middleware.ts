import { NextRequest, NextResponse } from 'next/server';

/**
 * Passa o caminho da página num cabeçalho para o layout raiz montar o endereço
 * canônico (o Next 14 não entrega o pathname a generateMetadata).
 *
 * ⚠️ Com a pasta src/, o Next só lê o middleware daqui. Havia um middleware.ts
 * na raiz do projeto que nunca rodou; ele punha "cache-control: no-store" em
 * tudo, e esse comportamento não foi trazido de propósito: travaria o cache de
 * todas as páginas.
 */
export function middleware(request: NextRequest) {
  // Botão de WhatsApp com link em variável: o BotConversa codifica "?", "=" e
  // "&", e o endereço chega como um caminho só, que dá 404. Aconteceu no XV
  // Ortoinfecto (12/12/2026) com mensagens já entregues.
  const caminho = request.nextUrl.pathname;
  if (/^\/produtos%3F/i.test(caminho)) {
    const [base, ...consulta] = decodeURIComponent(caminho).split('?');
    const url = request.nextUrl.clone();
    url.pathname = base;
    url.search = `?${consulta.join('?')}`;
    return NextResponse.redirect(url, 307);
  }

  const cabecalhos = new Headers(request.headers);
  cabecalhos.set('x-pathname', request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: cabecalhos } });
}

export const config = {
  // Só páginas: arquivos estáticos, imagens e a API não precisam.
  matcher: ['/((?!api|_next/static|_next/image|.*\\.[a-z0-9]+$).*)'],
};
