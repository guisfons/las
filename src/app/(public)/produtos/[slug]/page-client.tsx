'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BannerHero from './_components/banner-hero';
import Footer from '@/components/footer';

import { Product } from '../_components/card-product';
import AboutExpansion from './_components/about-expansion';
import type { PerguntaFrequente } from '@/lib/api/faq';

export default function Home({
  initialProduct,
  faq,
}: {
  initialProduct: Product;
  faq: PerguntaFrequente[];
}) {
  const router = useRouter();

  const product = initialProduct;

  useEffect(() => {
    if (!product) {
      router.push('/produtos');
    }
  }, [product, router]);

  if (!product) return null;

  return (
    <>
      {product && (
        <>
          <BannerHero product={product}></BannerHero>
          <AboutExpansion product={product} faq={faq}></AboutExpansion>
        </>
      )}
      <Footer></Footer>
    </>
  );
}
