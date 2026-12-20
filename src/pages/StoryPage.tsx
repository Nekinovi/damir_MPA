import { MEDIA, SEASONS_STORY, UI, t } from '../data/catalog';
import { buildHash } from '../lib/router';
import { Lang } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface StoryPageProps {
  lang: Lang;
}

export function StoryPage({ lang }: StoryPageProps) {
  return (
    <div className="py-14 lg:py-20">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#656058] mb-8 flex items-center gap-2">
          <a href={buildHash({ name: 'home' })} className="hover:text-[#262523]">
            {lang === 'bs' ? 'Početna' : 'Home'}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#262523]">{t(UI.nav.story, lang)}</span>
        </nav>

        <div className="max-w-[60ch] space-y-4 mb-16">
          <p className="text-xs tracking-[0.18em] uppercase text-[#656058]">
            {t(UI.story.eyebrow, lang)}
          </p>
          <h1 className="font-serif text-[38px] lg:text-[50px] font-normal leading-[1.08] text-[#262523]">
            {t(UI.story.title, lang)}
          </h1>
          <p className="text-[16px] text-[#4f4b45] leading-relaxed">
            {t(UI.story.body, lang)}
          </p>
        </div>

        {/* Four Seasons Full Editorial Spread */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {SEASONS_STORY.map((season) => (
            <figure key={season.id} className="group space-y-3">
              <a
                href={buildHash({
                  name: 'product',
                  productId: season.productId,
                  toneId: season.toneId,
                })}
                className="block aspect-[3/4] bg-[#eceae4] overflow-hidden"
              >
                <ResilientImage
                  src={season.image}
                  alt={t(season.alt, lang)}
                  objectPosition={season.objectPosition}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </a>
              <figcaption className="flex flex-col gap-0.5">
                <span className="text-xs tracking-[0.14em] uppercase text-[#262523] font-medium">
                  {t(season.label, lang)}
                </span>
                <a
                  href={buildHash({
                    name: 'product',
                    productId: season.productId,
                    toneId: season.toneId,
                  })}
                  className="text-xs text-[#656058] underline-offset-4 hover:underline hover:text-[#262523]"
                >
                  {t(season.bagTitle, lang)} — {t(UI.story.openPiece, lang)}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Ambient Film Band */}
      <section className="bg-[#eceae4] border-y border-[#ddd9d1] py-20 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <video
                src={MEDIA.videoWalk}
                poster={MEDIA.videoPoster}
                controls
                playsInline
                preload="metadata"
                className="w-full aspect-video bg-[#1e1d1b] block"
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#656058]">
                {t(UI.film.eyebrow, lang)}
              </p>
              <h2 className="font-serif text-[32px] lg:text-[38px] font-normal leading-[1.15] text-[#262523]">
                {t(UI.film.title, lang)}
              </h2>
              <p className="text-[15px] text-[#4f4b45] leading-relaxed max-w-[42ch]">
                {t(UI.film.body, lang)}
              </p>
              <p className="text-xs text-[#656058] pt-1">{t(UI.film.hint, lang)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Columns */}
      <section className="max-w-[1160px] mx-auto px-6 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[#ddd9d1] pt-12">
          {(
            [
              {
                num: '01.',
                title: { bs: 'Prirodno štavljena koža', en: 'Vegetable-tanned leather' },
                body: {
                  bs: 'Biramo deblju goveđu i mekanu teleću kožu punog zrna koja s godinama nošenja dobija toplu, individualnu patinu.',
                  en: 'We select thick full-grain cowhide and supple calfskin designed to develop an unmistakable patina over years of wear.',
                },
              },
              {
                num: '02.',
                title: { bs: 'Ručna obrada ivica', en: 'Hand-burnished edges' },
                body: {
                  bs: 'Svaka ivica se brusi, boji u dva sloja i polira prirodnim pčelinjim voskom kako bi izdržala vlagu i svakodnevno nošenje.',
                  en: 'Every cut edge is sanded, dyed in two coats, and sealed with natural beeswax to withstand weather and daily use.',
                },
              },
              {
                num: '03.',
                title: { bs: 'Izrada po narudžbi', en: 'Made to order in Sarajevo' },
                body: {
                  bs: 'Ne radimo masovne zalihe. Svaki komad se kroji i šije tek nakon vaše narudžbe, uz opciju monograma i prilagođenih dimenzija.',
                  en: 'No mass warehousing. Each bag is cut and stitched only after you order, with optional embossing and custom sizing.',
                },
              },
            ] as const
          ).map((item) => (
            <div key={item.num} className="space-y-3">
              <p className="text-xs tabular-nums text-[#656058]">{item.num}</p>
              <h3 className="font-serif text-2xl font-normal text-[#262523]">
                {t(item.title, lang)}
              </h3>
              <p className="text-sm text-[#656058] leading-relaxed">{t(item.body, lang)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
