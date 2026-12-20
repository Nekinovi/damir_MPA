import { FormEvent, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  DEMO_PROMO_CODE,
  DEMO_PROMO_RATE,
  FREE_SHIPPING_THRESHOLD_KM,
  UI,
  formatEurApprox,
  formatKm,
  getProductById,
  getToneById,
  getVariantForTone,
  t,
} from '../data/catalog';
import { CartItem, Lang } from '../types';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  lang: Lang;
  items: CartItem[];
  promoCode: string | null;
  onApplyPromo: (code: string | null) => void;
  onUpdateQty: (key: string, qty: number) => void;
  onRemoveItem: (key: string) => void;
  onClose: () => void;
  onProceedCheckout: () => void;
}

export function CartDrawer({
  open,
  lang,
  items,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onClose,
  onProceedCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode ?? '');
  const [promoError, setPromoError] = useState('');

  if (!open) return null;

  const subtotalKm = items.reduce((sum, item) => sum + item.unitPriceKm * item.quantity, 0);
  const discountKm = promoCode ? Math.round(subtotalKm * DEMO_PROMO_RATE) : 0;
  const totalAfterDiscount = subtotalKm - discountKm;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD_KM - totalAfterDiscount);
  const progressPct = Math.min(100, (totalAfterDiscount / FREE_SHIPPING_THRESHOLD_KM) * 100);

  function handlePromoSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      setPromoError('');
      onApplyPromo(null);
      return;
    }
    if (cleaned === DEMO_PROMO_CODE) {
      setPromoError('');
      onApplyPromo(cleaned);
    } else {
      setPromoError(
        lang === 'bs'
          ? `Kod nije prepoznat. Isprobajte demo kod ${DEMO_PROMO_CODE}.`
          : `Code not recognized. Try demo code ${DEMO_PROMO_CODE}.`
      );
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={t(UI.cart.title, lang)}
    >
      <div
        className="absolute inset-0 bg-[#1e1d1b]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-[440px] h-full bg-[#f7f5f1] border-l border-[#ddd9d1] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#ddd9d1]">
          <h2 className="font-serif text-2xl font-normal text-[#262523]">
            {t(UI.cart.title, lang)}{' '}
            <span className="text-base font-sans tabular-nums text-[#656058]">
              ({items.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-[#656058] hover:text-[#262523] transition-colors"
            aria-label={lang === 'bs' ? 'Zatvori korpu' : 'Close bag'}
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Free shipping progress */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#eceae4] border-b border-[#ddd9d1]">
            <p className="text-xs text-[#4f4b45] mb-2">
              {remainingForFree === 0
                ? t(UI.cart.freeShippingUnlocked, lang)
                : t(UI.cart.freeShippingAway, lang).replace('{amount}', formatKm(remainingForFree))}
            </p>
            <div className="h-1 w-full bg-[#d8d3c9] overflow-hidden">
              <div
                className="h-full bg-[#4e5340] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
              <ShoppingBag className="w-8 h-8 text-[#8f897f]" strokeWidth={1.25} />
              <div className="space-y-1.5">
                <p className="font-serif text-xl text-[#262523]">
                  {t(UI.cart.emptyTitle, lang)}
                </p>
                <p className="text-sm text-[#656058] max-w-[28ch] mx-auto">
                  {t(UI.cart.emptyBody, lang)}
                </p>
              </div>
              <a
                href="#/kolekcija"
                onClick={onClose}
                className="inline-block px-6 py-2.5 border border-[#262523] text-xs tracking-[0.12em] uppercase hover:bg-[#262523] hover:text-[#f7f5f1] transition-colors"
              >
                {t(UI.cart.browse, lang)}
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#ddd9d1]">
              {items.map((item) => {
                const product = getProductById(item.productId);
                const tone = getToneById(item.toneId);
                const variant = getVariantForTone(product, item.toneId);
                return (
                  <li key={item.key} className="py-5 first:pt-1 flex gap-4">
                    <div className="w-20 aspect-[3/4] bg-[#f2f0eb] p-1.5 shrink-0 overflow-hidden flex items-center justify-center">
                      <ResilientImage
                        src={variant.cardImage}
                        alt={t(product.name, lang)}
                        fit="contain"
                        blendMultiply={Boolean(variant.cardIsStudio)}
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-serif text-lg leading-snug text-[#262523]">
                            {t(product.name, lang)}
                          </h3>
                          <p className="text-xs text-[#656058] mt-0.5">
                            {t(tone.name, lang)}
                            {item.monogram ? ` · ${t(UI.cart.monogramTag, lang)}: ${item.monogram}` : ''}
                            {item.giftWrap ? ` · ${t(UI.cart.giftTag, lang)}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[#8f897f] hover:text-[#8b2e24] transition-colors p-1 shrink-0"
                          aria-label={t(UI.cart.remove, lang)}
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center border border-[#ddd9d1] h-8">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                            className="w-8 h-full flex items-center justify-center text-[#262523] hover:bg-[#eceae4]"
                            aria-label={lang === 'bs' ? 'Smanji količinu' : 'Decrease quantity'}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                            className="w-8 h-full flex items-center justify-center text-[#262523] hover:bg-[#eceae4]"
                            aria-label={lang === 'bs' ? 'Povećaj količinu' : 'Increase quantity'}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium tabular-nums text-[#262523]">
                          {formatKm(item.unitPriceKm * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#ddd9d1] px-6 py-5 space-y-4 bg-[#f7f5f1]">
            <form onSubmit={handlePromoSubmit} className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={t(UI.cart.promoLabel, lang)}
                  className="flex-1 min-w-0 px-3 py-2 text-xs bg-transparent border border-[#ddd9d1] text-[#262523] uppercase tracking-[0.08em] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#8f897f] focus:border-[#262523] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-xs tracking-[0.1em] uppercase border border-[#262523] text-[#262523] hover:bg-[#eceae4] transition-colors whitespace-nowrap shrink-0"
                >
                  {t(UI.cart.apply, lang)}
                </button>
              </div>
              {promoError && <p className="text-xs text-[#8b2e24]">{promoError}</p>}
              {promoCode && (
                <div className="flex items-center justify-between text-xs text-[#4e5340]">
                  <span>
                    {lang === 'bs' ? `Kod primijenjen: ${promoCode} (-10%)` : `Code applied: ${promoCode} (-10%)`}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPromo(null);
                      setPromoInput('');
                    }}
                    className="underline hover:text-[#262523]"
                  >
                    {t(UI.cart.remove, lang)}
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-1.5 text-sm border-t border-[#ddd9d1] pt-3">
              <div className="flex justify-between text-[#656058]">
                <span>{t(UI.cart.subtotal, lang)}</span>
                <span className="tabular-nums">{formatKm(subtotalKm)}</span>
              </div>
              {discountKm > 0 && (
                <div className="flex justify-between text-[#4e5340]">
                  <span>{t(UI.cart.discount, lang)}</span>
                  <span className="tabular-nums">−{formatKm(discountKm)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#656058]">
                <span>{t(UI.cart.shipping, lang)}</span>
                <span className="tabular-nums">
                  {remainingForFree === 0
                    ? t(UI.cart.shippingFree, lang)
                    : t(UI.cart.shippingCalc, lang)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-[#ddd9d1] text-[#262523] font-medium">
                <span>{t(UI.cart.total, lang)}</span>
                <span className="text-lg tabular-nums">
                  {formatKm(totalAfterDiscount)}{' '}
                  <span className="text-xs font-normal text-[#656058]">
                    {formatEurApprox(totalAfterDiscount)}
                  </span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full h-12 bg-[#262523] text-[#f7f5f1] text-xs tracking-[0.14em] uppercase font-medium hover:bg-[#4e5340] transition-colors"
            >
              {t(UI.cart.proceed, lang)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
