import { ArrowRight } from 'lucide-react';
import {
  MEDIA,
  PRODUCTS,
  SEASONS_STORY,
  UI,
  t,
} from '../data/catalog';
import { buildHash } from '../lib/router';
import { Lang, LeatherToneId } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  lang: Lang;
  onQuickAdd: (params: {
    productId: string;
    toneId: LeatherToneId;
    monogram: string;
    giftWrap: boolean;
    quantity: number;
  }) => void;
}

export function HomePage({ lang, onQuickAdd }: HomePageProps) {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <>
      {/* Full-bleed Campaign Hero */}
      <section className="relative min-h-[72vh] max-h-[760px] flex items-end bg-[#2a2a26] overflow-hidden">
        <ResilientImage
          src={MEDIA.hero}
          alt={
            lang === 'bs'
              ? 'Žena u maslinastom kaputu nosi kestenjastu kožnu torbu jesenjim šetalištem'
              : 'Woman in an olive coat carrying a chestnut leather tote down an autumn promenade'
          }
          objectPosition="50% 38%"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141412]/78 via-[#141412]/28 to-[#141412]/15"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1160px] mx-auto px-6 pb-14 sm:pb-16 pt-28 text-[#f6f4ef]">
          <p className="text-[11.5px] tracking-[0.2em] uppercase text-[#e6e2da]/90 mb-3">
            {t(UI.hero.kicker, lang)}
          </p>
          <h1 className="font-serif text-[clamp(2.25rem,4.6vw,3.75rem)] font-normal leading-[1.1] max-w-[17ch] mb-4">
            {t(UI.hero.title, lang)}
          </h1>
          <p className="text-[15.5px] sm:text-[16.5px] text-[#e6e2da] max-w-[48ch] mb-8 leading-relaxed">
            {t(UI.hero.body, lang)}
          </p>
          <a
            href={buildHash({ name: 'collection' })}
            className="inline-block px-7 py-3.5 border border-[#f6f4ef] text-[12px] tracking-[0.14em] uppercase text-[#f6f4ef] hover:bg-[#f6f4ef] hover:text-[#262523] transition-colors whitespace-nowrap"
          >
            {t(UI.hero.cta, lang)}
          </a>
        </div>
      </section>

      {/* Curated Featured Collection Strip */}
      <section className="py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#656058] mb-2">
                {lang === 'bs' ? 'Izdvojeno' : 'Featured'}
              </p>
              <h2 className="font-serif text-[32px] lg:text-[38px] font-normal leading-[1.15] text-[#262523]">
                {lang === 'bs' ? 'Tri modela u fokusu' : 'Three signature silhouettes'}
              </h2>
            </div>

            <a
              href={buildHash({ name: 'collection' })}
              className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#262523] underline underline-offset-4 hover:text-[#6b4a36] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'bs' ? 'Svi modeli (5)' : 'View all 5 models'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                lang={lang}
                product={product}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Four Seasons Story Teaser */}
      <section className="bg-[#eceae4] border-y border-[#ddd9d1] py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-[54ch] space-y-2.5">
              <p className="text-xs tracking-[0.18em] uppercase text-[#656058]">
                {t(UI.story.eyebrow, lang)}
              </p>
              <h2 className="font-serif text-[32px] lg:text-[38px] font-normal leading-[1.15] text-[#262523]">
                {t(UI.story.title, lang)}
              </h2>
            </div>
            <a
              href={buildHash({ name: 'story' })}
              className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#262523] underline underline-offset-4 hover:text-[#6b4a36] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'bs' ? 'Cijela priča i film' : 'Read story & watch film'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SEASONS_STORY.map((season) => (
              <figure key={season.id} className="group space-y-3">
                <a
                  href={buildHash({
                    name: 'product',
                    productId: season.productId,
                    toneId: season.toneId,
                  })}
                  className="block w-full aspect-[3/4] bg-[#ddd9d1] overflow-hidden"
                >
                  <ResilientImage
                    src={season.image}
                    alt={t(season.alt, lang)}
                    objectPosition={season.objectPosition}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </a>
                <figcaption className="flex flex-col gap-0.5">
                  <span className="text-[11.5px] tracking-[0.14em] uppercase text-[#262523] font-medium">
                    {t(season.label, lang)}
                  </span>
                  <a
                    href={buildHash({
                      name: 'product',
                      productId: season.productId,
                      toneId: season.toneId,
                    })}
                    className="text-xs text-[#656058] hover:text-[#262523] underline-offset-4 hover:underline transition-colors"
                  >
                    {t(season.bagTitle, lang)}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
