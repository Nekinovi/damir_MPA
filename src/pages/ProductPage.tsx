import { useEffect, useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import {
  CARRY_MODES,
  GIFT_WRAP_PRICE_KM,
  LEATHER_TONES,
  MONOGRAM_PRICE_KM,
  PRODUCTS,
  UI,
  formatEurApprox,
  formatKm,
  getProductById,
  getVariantForTone,
  t,
} from '../data/catalog';
import { buildHash, navigateTo } from '../lib/router';
import { CarryModeId, Lang, LeatherToneId } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { ProductCard } from '../components/ProductCard';

interface ProductPageProps {
  lang: Lang;
  productId: string;
  initialToneId?: LeatherToneId;
  onAddToCart: (params: {
    productId: string;
    toneId: LeatherToneId;
    monogram: string;
    giftWrap: boolean;
    quantity: number;
  }) => void;
}

export function ProductPage({
  lang,
  productId,
  initialToneId,
  onAddToCart,
}: ProductPageProps) {
  const product = getProductById(productId);
  const resolvedInitialTone =
    initialToneId && product.variants.some((v) => v.toneId === initialToneId)
      ? initialToneId
      : product.variants[0].toneId;

  const [toneId, setToneId] = useState<LeatherToneId>(resolvedInitialTone);
  const activeVariant = getVariantForTone(product, toneId);

  const [activeImageId, setActiveImageId] = useState<string>(activeVariant.gallery[0].id);
  const [carryMode, setCarryMode] = useState<CarryModeId>(product.carryModes[0]);
  const [monogram, setMonogram] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setToneId(resolvedInitialTone);
    const nextVar = getVariantForTone(product, resolvedInitialTone);
    setActiveImageId(nextVar.gallery[0].id);
    setCarryMode(product.carryModes[0]);
    setQuantity(1);
    setJustAdded(false);
  }, [productId, resolvedInitialTone, product]);

  useEffect(() => {
    const nextVar = getVariantForTone(product, toneId);
    setActiveImageId(nextVar.gallery[0].id);
  }, [toneId, product]);

  const activeGallery =
    activeVariant.gallery.find((img) => img.id === activeImageId) ?? activeVariant.gallery[0];
  const activeTone = LEATHER_TONES[activeVariant.toneId];
  const activeCarry = CARRY_MODES[carryMode] ?? CARRY_MODES.shoulder;
  const cleanMonogram = monogram.trim().toUpperCase().replace(/[^A-ZČĆŽŠĐ]/g, '').slice(0, 3);

  const unitPriceKm =
    product.priceKm +
    (cleanMonogram.length > 0 ? MONOGRAM_PRICE_KM : 0) +
    (giftWrap ? GIFT_WRAP_PRICE_KM : 0);

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  function handleToneSelect(nextTone: LeatherToneId) {
    setToneId(nextTone);
    navigateTo({ name: 'product', productId: product.id, toneId: nextTone });
  }

  function handleAdd() {
    onAddToCart({
      productId: product.id,
      toneId: activeVariant.toneId,
      monogram: cleanMonogram,
      giftWrap,
      quantity,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  }

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#656058] mb-8 flex flex-wrap items-center gap-2">
          <a href={buildHash({ name: 'home' })} className="hover:text-[#262523]">
            {lang === 'bs' ? 'Početna' : 'Home'}
          </a>
          <span aria-hidden="true">/</span>
          <a href={buildHash({ name: 'collection' })} className="hover:text-[#262523]">
            {t(UI.nav.collection, lang)}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#262523]">{t(product.name, lang)}</span>
        </nav>

        {/* Main 2-column PDP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div
              className={`aspect-[3/4] w-full overflow-hidden flex items-center justify-center ${
                activeGallery.isStudio ? 'bg-[#f2f0eb] p-6 sm:p-8' : 'bg-[#eceae4]'
              }`}
            >
              <ResilientImage
                src={activeGallery.src}
                alt={t(activeGallery.alt, lang)}
                objectPosition={activeGallery.objectPosition}
                fit={activeGallery.fit ?? 'cover'}
                blendMultiply={Boolean(activeGallery.isStudio)}
                loading="eager"
              />
            </div>

            {activeVariant.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {activeVariant.gallery.map((img) => {
                  const isActive = activeGallery.id === img.id;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImageId(img.id)}
                      className={`group text-left transition-opacity ${
                        isActive
                          ? 'opacity-100 ring-1 ring-[#262523] ring-offset-2 ring-offset-[#f7f5f1]'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                      aria-label={t(img.caption, lang)}
                      aria-pressed={isActive}
                    >
                      <div
                        className={`aspect-[3/4] overflow-hidden flex items-center justify-center ${
                          img.isStudio ? 'bg-[#f2f0eb] p-1.5' : 'bg-[#eceae4]'
                        }`}
                      >
                        <ResilientImage
                          src={img.src}
                          alt={t(img.alt, lang)}
                          objectPosition={img.objectPosition}
                          fit={img.fit ?? 'cover'}
                          blendMultiply={Boolean(img.isStudio)}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <p className="text-xs text-[#656058]">
              {t(activeGallery.caption, lang)} · {product.sku}
              {activeVariant.seasonLabel ? ` · ${t(activeVariant.seasonLabel, lang)}` : ''}
            </p>
          </div>

          {/* Purchase Module */}
          <div className="lg:col-span-6 space-y-7">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#656058] mb-2">
                {t(product.category, lang)} · {product.sku}
              </p>
              <h1 className="font-serif text-[34px] lg:text-[42px] font-normal leading-[1.12] text-[#262523] mb-3">
                {t(product.name, lang)}
              </h1>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                <span className="text-2xl font-medium tabular-nums text-[#262523]">
                  {formatKm(unitPriceKm)}
                </span>
                <span className="text-sm tabular-nums text-[#656058]">
                  {formatEurApprox(unitPriceKm)}
                </span>
                <span className="text-xs text-[#656058]">·</span>
                <span className="text-xs text-[#656058]">
                  {t(UI.collection.leadPrefix, lang)}: {t(product.leadTime, lang)}
                </span>
              </div>

              <p className="text-[15px] leading-relaxed text-[#4f4b45] max-w-[54ch]">
                {t(product.description, lang)}
              </p>
            </div>

            {/* Finish Swatches */}
            <div className="space-y-3 pt-4 border-t border-[#ddd9d1]">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs tracking-[0.14em] uppercase text-[#656058]">
                  {t(UI.pdp.toneLabel, lang)}
                </span>
                <span className="text-xs text-[#262523] font-medium">
                  {t(activeTone.name, lang)}
                  {activeVariant.seasonLabel
                    ? ` · ${t(activeVariant.seasonLabel, lang)} lookbook`
                    : ''}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const tone = LEATHER_TONES[variant.toneId];
                  const active = variant.toneId === activeVariant.toneId;
                  return (
                    <button
                      key={variant.toneId}
                      type="button"
                      onClick={() => handleToneSelect(variant.toneId)}
                      className={`flex items-center gap-2.5 px-3.5 py-2 border text-sm transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#262523] bg-[#f7f5f1] text-[#262523] font-medium'
                          : 'border-[#ddd9d1] text-[#656058] hover:border-[#262523]'
                      }`}
                      aria-pressed={active}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: tone.swatchHex }}
                        aria-hidden="true"
                      />
                      <span>{t(tone.name, lang)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Carry Modes */}
            <div className="space-y-3">
              <span className="block text-xs tracking-[0.14em] uppercase text-[#656058]">
                {t(UI.pdp.carryLabel, lang)}
              </span>
              <div
                className={`grid gap-2 ${
                  product.carryModes.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                }`}
              >
                {product.carryModes.map((modeId) => {
                  const mode = CARRY_MODES[modeId];
                  const active = carryMode === modeId;
                  return (
                    <button
                      key={modeId}
                      type="button"
                      onClick={() => setCarryMode(modeId)}
                      className={`py-2.5 px-3 text-xs tracking-[0.06em] border transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#262523] bg-[#eceae4] text-[#262523] font-medium'
                          : 'border-[#ddd9d1] text-[#656058] hover:border-[#262523] hover:text-[#262523]'
                      }`}
                      aria-pressed={active}
                    >
                      {t(mode.label, lang)}
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-[#656058]">{t(activeCarry.detail, lang)}</p>
            </div>

            {/* Monogram & Gift Wrap */}
            <div className="space-y-4 pt-4 border-t border-[#ddd9d1]">
              <div>
                <label
                  htmlFor="pdp-monogram"
                  className="block text-xs tracking-[0.14em] uppercase text-[#656058] mb-2"
                >
                  {t(UI.pdp.monogramLabel, lang)}
                </label>
                <div className="flex items-center gap-3 flex-wrap">
                  <input
                    id="pdp-monogram"
                    type="text"
                    maxLength={3}
                    value={monogram}
                    onChange={(e) => setMonogram(e.target.value)}
                    placeholder={t(UI.pdp.monogramPlaceholder, lang)}
                    className="w-28 px-3.5 py-2.5 bg-transparent border border-[#ddd9d1] text-sm uppercase tracking-[0.2em] text-[#262523] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#8f897f] focus:border-[#262523] focus:outline-none"
                  />
                  {cleanMonogram ? (
                    <span className="text-xs text-[#4e5340]">
                      {lang === 'bs' ? 'Otisak' : 'Stamp'}:{' '}
                      <strong className="tracking-[0.2em]">{cleanMonogram}</strong> (+
                      {formatKm(MONOGRAM_PRICE_KM)})
                    </span>
                  ) : (
                    <span className="text-xs text-[#656058]">{t(UI.pdp.monogramHelp, lang)}</span>
                  )}
                </div>
              </div>

              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#4e5340]"
                />
                <span className="text-sm text-[#4f4b45]">{t(UI.pdp.giftLabel, lang)}</span>
              </label>
            </div>

            {/* Qty + Add to Bag */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="flex items-center border border-[#262523] h-12 w-fit shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-full flex items-center justify-center text-[#262523] hover:bg-[#eceae4]"
                  aria-label={lang === 'bs' ? 'Smanji količinu' : 'Decrease quantity'}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm tabular-nums font-medium">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-11 h-full flex items-center justify-center text-[#262523] hover:bg-[#eceae4]"
                  aria-label={lang === 'bs' ? 'Povećaj količinu' : 'Increase quantity'}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 h-12 px-7 text-xs tracking-[0.14em] uppercase font-medium transition-colors flex items-center justify-center gap-2 whitespace-nowrap ${
                  justAdded
                    ? 'bg-[#4e5340] text-[#f7f5f1]'
                    : 'bg-[#262523] text-[#f7f5f1] hover:bg-[#4e5340]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{t(UI.pdp.addedToast, lang)}</span>
                  </>
                ) : (
                  <span>
                    {t(UI.pdp.addToCart, lang)} — {formatKm(unitPriceKm * quantity)}
                  </span>
                )}
              </button>
            </div>

            <div className="pt-1">
              <a
                href={buildHash({ name: 'contact' })}
                className="text-xs tracking-[0.1em] uppercase text-[#656058] underline underline-offset-4 hover:text-[#262523]"
              >
                {t(UI.pdp.askOrder, lang)}
              </a>
            </div>

            {/* Specifications */}
            <dl className="border-t border-[#ddd9d1] text-sm">
              {[
                [t(UI.pdp.specs.material, lang), t(product.material, lang)],
                [t(UI.pdp.specs.dimensions, lang), product.dimensions],
                [t(UI.pdp.specs.weight, lang), product.weight],
                [t(UI.pdp.specs.lining, lang), t(product.lining, lang)],
                [t(UI.pdp.specs.leadTime, lang), t(product.leadTime, lang)],
                [t(UI.pdp.specs.shipping, lang), t(UI.pdp.specs.shippingValue, lang)],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="flex justify-between gap-6 py-3 border-b border-[#ddd9d1]"
                >
                  <dt className="text-[#656058]">{label}</dt>
                  <dd className="text-right text-[#262523] tabular-nums">{val}</dd>
                </div>
              ))}
            </dl>

            <ul className="space-y-1.5 text-sm text-[#4f4b45]">
              {product.highlights.map((item) => (
                <li key={item.bs} className="flex items-start gap-2.5">
                  <span className="text-[#656058] select-none" aria-hidden="true">–</span>
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Related models */}
        <section className="mt-24 pt-16 border-t border-[#ddd9d1]">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="font-serif text-[28px] lg:text-[34px] font-normal text-[#262523]">
              {lang === 'bs' ? 'Drugi modeli iz kolekcije' : 'More from the collection'}
            </h2>
            <a
              href={buildHash({ name: 'collection' })}
              className="text-xs tracking-[0.12em] uppercase text-[#656058] underline underline-offset-4 hover:text-[#262523] whitespace-nowrap"
            >
              {lang === 'bs' ? 'Svi modeli' : 'View all'}
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                lang={lang}
                product={item}
                onQuickAdd={onAddToCart}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
