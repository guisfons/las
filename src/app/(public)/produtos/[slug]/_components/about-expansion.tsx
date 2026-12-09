'use client';

import { Fragment } from 'react';
import { Product } from '../../_components/card-product';
import { cn } from '@/lib/utils';
import GeneralInformationProduct from './expansion/general_information-product';
import TechnicalDataProduct from './expansion/technical-data-product';
import MediasProduct from './expansion/medias-product';
import ContentsProduct from './expansion/contents-product';
import ProductTestimonials from './expansion/product-testimonials';
import SourceProduct from './expansion/source-product';
import UnidadesProduct from './expansion/unidades-product';
import { mapaDoProduto } from './expansion/unidades';
import FaqProduct from './expansion/faq-product';
import type { PerguntaFrequente } from '@/lib/api/faq';

export default function AboutExpansion({
  product,
  faq,
}: {
  product: Product;
  faq: PerguntaFrequente[];
}) {
  const mapa = mapaDoProduto(product.slug);
  const expansion = [
    {
      number: '01',
      title: 'Indicações de uso',
      content: (
        <GeneralInformationProduct
          product={product}
        ></GeneralInformationProduct>
      ),
      is_active: !!(
        product?.detail?.general_information &&
        product.detail.general_information.replace(/<[^>]*>?/gm, '').trim()
          .length > 0
      ),
    },
    {
      number: '02',
      title: mapa?.titulo ?? '',
      content: mapa ? <UnidadesProduct mapa={mapa} /> : null,
      is_active: !!mapa,
    },
    {
      number: '03',
      title: 'Dados Técnicos',
      content: <TechnicalDataProduct product={product}></TechnicalDataProduct>,
      is_active: (product.detail?.technical_data || []).length > 0,
    },
    {
      number: '03b',
      title: 'Dados Técnicos 2',
      content: (
        <TechnicalDataProduct
          product={product}
          dataKey="technical_data2"
        ></TechnicalDataProduct>
      ),
      is_active: (product.detail?.technical_data2 || []).length > 0,
    },
    // {
    //   number: '04',
    //   title: 'Preços e Comercial',
    //   content: <p> - </p>,
    // },
    {
      number: '05',
      title: 'Conteúdo',
      content: <ContentsProduct product={product} />,
      is_active: (product?.detail?.links || []).length > 0,
    },
    {
      number: '06',
      title: 'Depoimentos',
      content: <ProductTestimonials product={product}></ProductTestimonials>, // ← Substitui VideoProduct
      is_active: !!product.detail?.testimonial?.doctor?.name,
    },
    {
      number: '07',
      title: 'Imagens e Mídias',
      content: <MediasProduct product={product}></MediasProduct>,
      is_active: (product?.detail?.pictures || []).filter(Boolean).length > 0,
    },
    {
      number: '08',
      title: 'Referências',
      content: <SourceProduct product={product}></SourceProduct>,
      is_active: !!(
        product?.detail?.sources &&
        product.detail.sources.replace(/<[^>]*>?/gm, '').trim().length > 0
      ),
    },
  ];
  const ativas = expansion.filter((el) => el.is_active);
  // As referências fecham a página; as perguntas entram logo antes delas.
  const referencias = ativas.filter((el) => el.number === '08');
  const secoes = ativas.filter((el) => el.number !== '08');

  const secao = (item: (typeof expansion)[number]) => (
    <Fragment key={item.number}>
      <div className="flex items-center gap-6 md:gap-16 justify-between">
        <p className="font-exo2 font-bold text-base md:text-2xl mr-auto">
          {item.title}
        </p>
      </div>

      <div className={cn(`w-full mb-10`)}>{item.content}</div>
    </Fragment>
  );

  return (
    <>
      <div className="w-full max-w-7xl px-3 mx-auto flex flex-col justify-start gap-6 py-10">
        <div className="mb-10">
          <p className="font-exo2 font-bold text-xl md:text-4xl mb-4">
            Sobre o produto
          </p>
          {product.detail?.about?.map((item, index) => (
            <p
              key={index}
              className="w-11/12 font-exo2 text-sm md:text-lg text-label"
            >
              {item}
            </p>
          ))}
        </div>

        {secoes.map(secao)}

        {faq.length > 0 && (
          <section
            id="perguntas-frequentes"
            aria-labelledby="titulo-perguntas"
            className="w-full mb-10 scroll-mt-28"
          >
            <h2
              id="titulo-perguntas"
              className="font-exo2 font-bold text-base md:text-2xl mb-6"
            >
              Perguntas frequentes sobre {product.name}
            </h2>
            <FaqProduct faq={faq} />
          </section>
        )}

        {referencias.map(secao)}
      </div>
    </>
  );
}
