import { useState } from 'react';
import {
  LEATHER_TONES,
  UI,
  formatKm,
  getVariantForTone,
  t,
} from '../data/catalog';
import { buildHash } from '../lib/router';
import { Lang, LeatherToneId, Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  lang: Lang;
  product: Product;
  initialToneId?: LeatherToneId;
  onQuickAdd: (params: {
    productId: string;
    toneId: LeatherToneId;
    monogram: string;
    giftWrap: boolean;
    quantity: number;
  }) => void;
}

export function ProductCard({
  lang,
  product,
  initialToneId,
  onQuickAdd,
}: ProductCardProps) {
  const [toneId, setToneId] = useState<LeatherToneId>(
    initialToneId ?? product.variants[0].toneId
  );

  const activeVariant = getVariantForTone(product, toneId);
  const activeTone = LEATHER_TONES[activeVariant.toneId];
  const productHref = buildHash({
    name: 'product',
    productId: product.id,
    toneId: activeVariant.toneId,
  });

  return (
    <article className="group flex flex-col">
      <a
        href={productHref}
        className="w-full overflow-hidden bg-[#f2f0eb] aspect-[3/4] p-5 mb-4 flex items-center justify-center"
      >
        <ResilientImage
          src={activeVariant.cardImage}
          alt={`${t(product.name, lang)} — ${t(activeTone.name, lang)}`}
          fit={activeVariant.cardFit ?? 'contain'}
          blendMultiply={Boolean(activeVariant.cardIsStudio)}
          className={`w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
            activeVariant.cardIsStudio ? 'mix-blend-multiply' : ''
          }`}
        />
      </a>

      <div className="flex items-center justify-between gap-3 mb-1.5">
        <div className="flex items-center gap-2 text-xs text-[#656058]">
          <span>{t(product.category, lang)}</span>
          <span aria-hidden="true">·</span>
          <span>{t(product.leadTime, lang)}</span>
        </div>

        {product.variants.length > 1 && (
          <div className="flex items-center gap-1.5">
            {product.variants.map((variant) => {
              const tone = LEATHER_TONES[variant.toneId];
              const isActive = variant.toneId === activeVariant.toneId;
              return (
                <button
                  key={variant.toneId}
                  type="button"
                  onClick={() => setToneId(variant.toneId)}
                  title={t(tone.name, lang)}
                  aria-label={`${t(product.name, lang)} — ${t(tone.name, lang)}`}
                  aria-pressed={isActive}
                  className={`w-4 h-4 rounded-full border border-black/15 transition-transform ${
                    isActive
                      ? 'ring-1 ring-[#262523] ring-offset-2 ring-offset-[#f7f5f1] scale-105'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: tone.swatchHex }}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-4 mb-1">
        <h3 className="font-serif text-[22px] font-normal leading-snug text-[#262523]">
          <a href={productHref} className="hover:text-[#6b4a36] transition-colors">
            {t(product.name, lang)}
          </a>
        </h3>
        <span className="text-[15px] font-medium tabular-nums text-[#262523] shrink-0">
          {formatKm(product.priceKm)}
        </span>
      </div>

      <p className="text-xs text-[#656058] mb-4">
        {t(activeTone.name, lang)}
        {product.variants.length > 1
          ? ` · ${product.variants.length} ${t(UI.collection.colorsCount, lang)}`
          : ''}
      </p>

      <div className="mt-auto flex items-center gap-3 pt-3 border-t border-[#ddd9d1]">
        <button
          type="button"
          onClick={() =>
            onQuickAdd({
              productId: product.id,
              toneId: activeVariant.toneId,
              monogram: '',
              giftWrap: false,
              quantity: 1,
            })
          }
          className="flex-1 py-2.5 bg-[#262523] text-[#f7f5f1] text-[11.5px] tracking-[0.12em] uppercase hover:bg-[#4e5340] transition-colors whitespace-nowrap"
        >
          {t(UI.collection.quickAdd, lang)}
        </button>
        <a
          href={productHref}
          className="px-4 py-2.5 border border-[#ddd9d1] text-[11.5px] tracking-[0.12em] uppercase text-[#4f4b45] hover:border-[#262523] hover:text-[#262523] transition-colors whitespace-nowrap shrink-0 text-center"
        >
          {t(UI.collection.viewDetails, lang)}
        </a>
      </div>
    </article>
  );
}
