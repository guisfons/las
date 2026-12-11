import createNextIntlPlugin from 'next-intl/plugin';
import siteAntigo from './redirects-site-antigo.mjs';
import linksCurtos from './links-curtos.mjs';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Endereços de versões anteriores do site que o Google ainda rastreia e que
  // davam 404 (Search Console, 21/10/2026). Redirecionamento permanente para a
  // página equivalente de hoje.
  async redirects() {
    const antigos = [
      ['/generate-health', '/gerar-saude'],
      ['/treating-disease', '/tratar-doenca'],
      ['/technical', '/servicos-tecnicos'],
      ['/sobre-nos', '/'],
      ['/products/13', '/produtos'],
      ['/produtos/oxiplexap', '/produtos/oxiplex-ap'],
      ['/produtos/oxiplexiu', '/produtos/oxiplex-iu'],
      ['/produtos/motor-acf', '/produtos/motor-cirurgico-acf-sign'],
      // Página antiga da apresentação 2×6 (hoje as duas apresentações estão na página única do PerOssal).
      ['/produtos/perossal-2x6-3cm', '/produtos/perossal'],
      ['/produtos/rfa---ablacao-por-radiofrequencia', '/produtos/rfa-ablacao-por-radiofrequencia'],
      ['/produtos/rfa%E2%80%94ablacao-por-radiofrequencia', '/produtos/rfa-ablacao-por-radiofrequencia'],
    ];
    return [
      ...[...antigos, ...siteAntigo].map(([source, destination]) => ({ source, destination, permanent: true })),
      ...linksCurtos.map(([source, destination]) => ({ source, destination, permanent: false })),
    ];
  },
  async rewrites() {
    return [
      // Página de materiais do LASclubs da Dra. Carolina Delage (oculta, noindex), em endereço fixo.
      { source: '/lasclubs-delage', destination: '/lasclubs-delage.html' },
      {
        source: '/wp-content/:path*',
        destination:
          'https://mediumblue-swallow-341910.hostingersite.com/wp-content/:path*',
      },
    ];
  },
};

export default withNextIntl(nextConfig);
