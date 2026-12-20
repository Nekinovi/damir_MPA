import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  Building2,
  Check,
  CreditCard,
  Lock,
  Printer,
  ShoppingBag,
} from 'lucide-react';
import {
  DEMO_PROMO_RATE,
  SHIPPING_OPTIONS,
  UI,
  formatEurApprox,
  formatKm,
  getProductById,
  getToneById,
  getVariantForTone,
  t,
} from '../data/catalog';
import { buildHash } from '../lib/router';
import {
  CardDraft,
  CartItem,
  CheckoutCustomer,
  DemoOrder,
  Lang,
  PaymentMethodId,
  ShippingMethodId,
} from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface CheckoutPageProps {
  lang: Lang;
  items: CartItem[];
  promoCode: string | null;
  onOrderCreated: (order: DemoOrder) => void;
  onOpenCart: () => void;
}

type CheckoutStep = 'shipping' | 'payment' | 'confirmed';

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function CheckoutPage({
  lang,
  items,
  promoCode,
  onOrderCreated,
  onOpenCart,
}: CheckoutPageProps) {
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethodId>('courier_bih');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('cod');
  const [customer, setCustomer] = useState<CheckoutCustomer>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Sarajevo',
    postalCode: '71000',
    country: 'Bosna i Hercegovina',
    note: '',
  });
  const [card, setCard] = useState<CardDraft>({
    holder: '',
    number: '',
    expiry: '',
    cvc: '',
  });
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<DemoOrder | null>(null);

  const subtotalKm = items.reduce((sum, item) => sum + item.unitPriceKm * item.quantity, 0);
  const discountKm = promoCode ? Math.round(subtotalKm * DEMO_PROMO_RATE) : 0;
  const afterDiscountKm = subtotalKm - discountKm;

  const selectedShipping =
    SHIPPING_OPTIONS.find((opt) => opt.id === shippingMethod) ?? SHIPPING_OPTIONS[0];
  const shippingCostKm =
    selectedShipping.freeThresholdKm && afterDiscountKm >= selectedShipping.freeThresholdKm
      ? 0
      : selectedShipping.priceKm;
  const totalKm = afterDiscountKm + shippingCostKm;

  function fillDemoCustomer() {
    setCustomer({
      fullName: 'Amira Kovačević',
      email: 'amira.kovacevic@primjer.ba',
      phone: '+387 61 234 567',
      address: 'Ferhadija 18',
      city: 'Sarajevo',
      postalCode: '71000',
      country: 'Bosna i Hercegovina',
      note: lang === 'bs' ? 'Pozvati 15 minuta prije dostave.' : 'Please call 15 minutes before delivery.',
    });
    setCard({
      holder: 'AMIRA KOVACEVIC',
      number: '4242 4242 4242 4242',
      expiry: '08/29',
      cvc: '424',
    });
    setError('');
  }

  function handleShippingSubmit(e: FormEvent) {
    e.preventDefault();
    if (!customer.fullName.trim()) {
      setError(lang === 'bs' ? 'Unesite ime i prezime.' : 'Please enter your full name.');
      return;
    }
    if (!customer.email.includes('@')) {
      setError(lang === 'bs' ? 'Unesite ispravnu email adresu.' : 'Please enter a valid email address.');
      return;
    }
    if (customer.phone.trim().length < 6) {
      setError(lang === 'bs' ? 'Unesite broj telefona za dostavu.' : 'Please enter a contact phone number.');
      return;
    }
    if (shippingMethod !== 'pickup_sarajevo') {
      if (!customer.address.trim() || !customer.city.trim() || !customer.postalCode.trim()) {
        setError(
          lang === 'bs'
            ? 'Unesite adresu, grad i poštanski broj.'
            : 'Please enter your street address, city, and postal code.'
        );
        return;
      }
    }
    setError('');
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handlePaymentSubmit(e: FormEvent) {
    e.preventDefault();
    if (paymentMethod === 'card') {
      const digits = card.number.replace(/\D/g, '');
      if (!card.holder.trim() || digits.length < 12 || card.expiry.length < 5 || card.cvc.length < 3) {
        setError(
          lang === 'bs'
            ? 'Popunite testne podatke kartice (ili kliknite „Popuni test podatke“).'
            : 'Complete the demo card fields (or click "Fill demo details").'
        );
        return;
      }
    }

    setError('');
    setProcessing(true);

    window.setTimeout(() => {
      const orderNum = `ATL-2026-${Math.floor(1000 + Math.random() * 8999)}`;
      const cardDigits = card.number.replace(/\D/g, '');
      const order: DemoOrder = {
        id: orderNum,
        createdAt: new Date().toISOString(),
        status: 'confirmed',
        customer: { ...customer },
        shippingMethod,
        paymentMethod,
        cardLast4: paymentMethod === 'card' ? cardDigits.slice(-4) : undefined,
        promoCode: promoCode ?? undefined,
        subtotalKm,
        discountKm,
        shippingKm: shippingCostKm,
        totalKm,
        items: items.map((item) => {
          const p = getProductById(item.productId);
          const tone = getToneById(item.toneId);
          const variant = getVariantForTone(p, item.toneId);
          return {
            productName: p.name,
            toneName: tone.name,
            monogram: item.monogram,
            giftWrap: item.giftWrap,
            image: variant.cardImage,
            unitPriceKm: item.unitPriceKm,
            quantity: item.quantity,
          };
        }),
      };

      setCompletedOrder(order);
      setProcessing(false);
      setStep('confirmed');
      onOrderCreated(order);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 600);
  }

  const paymentLabel = (method: PaymentMethodId) => {
    if (method === 'cod') return t(UI.checkout.codTitle, lang);
    if (method === 'card') return t(UI.checkout.cardTitle, lang);
    return t(UI.checkout.bankTitle, lang);
  };

  if (items.length === 0 && step !== 'confirmed') {
    return (
      <section className="py-24 lg:py-32">
        <div className="max-w-[520px] mx-auto px-6 text-center space-y-5">
          <ShoppingBag className="w-8 h-8 mx-auto text-[#8f897f]" strokeWidth={1.25} />
          <h1 className="font-serif text-3xl font-normal text-[#262523]">
            {t(UI.cart.emptyTitle, lang)}
          </h1>
          <p className="text-sm text-[#656058]">{t(UI.cart.emptyBody, lang)}</p>
          <a
            href={buildHash({ name: 'collection' })}
            className="inline-block px-7 py-3 bg-[#262523] text-[#f7f5f1] text-xs tracking-[0.14em] uppercase hover:bg-[#4e5340] transition-colors"
          >
            {t(UI.cart.browse, lang)}
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ddd9d1] pb-6 mb-8">
          <div className="space-y-1">
            {step === 'shipping' && (
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase text-[#656058] hover:text-[#262523] mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t(UI.checkout.backToCart, lang)}</span>
              </button>
            )}
            {step === 'payment' && (
              <button
                type="button"
                onClick={() => setStep('shipping')}
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase text-[#656058] hover:text-[#262523] mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t(UI.checkout.back, lang)}</span>
              </button>
            )}
            <h1 className="font-serif text-[34px] lg:text-[42px] font-normal leading-[1.1] text-[#262523]">
              {t(UI.checkout.title, lang)}
            </h1>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <div className="flex items-center gap-3 text-xs tracking-[0.1em] uppercase">
              <span className={step === 'shipping' ? 'text-[#262523] font-semibold' : 'text-[#4e5340]'}>
                1. {t(UI.checkout.stepShipping, lang)}
              </span>
              <span className="text-[#a8a299]" aria-hidden="true">·</span>
              <span
                className={
                  step === 'payment'
                    ? 'text-[#262523] font-semibold'
                    : step === 'confirmed'
                      ? 'text-[#4e5340]'
                      : 'text-[#8f897f]'
                }
              >
                2. {t(UI.checkout.stepPayment, lang)}
              </span>
              <span className="text-[#a8a299]" aria-hidden="true">·</span>
              <span className={step === 'confirmed' ? 'text-[#262523] font-semibold' : 'text-[#8f897f]'}>
                3. {t(UI.checkout.stepConfirm, lang)}
              </span>
            </div>

            {step !== 'confirmed' && (
              <button
                type="button"
                onClick={fillDemoCustomer}
                className="text-xs underline underline-offset-4 text-[#4e5340] hover:text-[#262523]"
              >
                {t(UI.checkout.fillDemo, lang)}
              </button>
            )}
          </div>
        </div>

        {step === 'confirmed' && completedOrder ? (
          <div id="printable-receipt" className="max-w-[700px] mx-auto space-y-8 py-4">
            <div className="space-y-3 border-b border-[#ddd9d1] pb-6">
              <div className="flex items-center gap-2.5 text-[#4e5340]">
                <Check className="w-5 h-5" strokeWidth={2} />
                <span className="text-xs tracking-[0.16em] uppercase font-medium">
                  {t(UI.checkout.orderConfirmed, lang)} · {completedOrder.id}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#262523]">
                {lang === 'bs'
                  ? `Hvala na narudžbi, ${completedOrder.customer.fullName.split(' ')[0]}.`
                  : `Thank you for your order, ${completedOrder.customer.fullName.split(' ')[0]}.`}
              </h2>
              <p className="text-sm text-[#656058] max-w-[54ch]">
                {t(UI.checkout.orderSub, lang)}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm border-b border-[#ddd9d1] pb-6">
              <div className="space-y-1">
                <p className="text-xs tracking-[0.12em] uppercase text-[#656058]">
                  {t(UI.checkout.stepShipping, lang)}
                </p>
                <p className="text-[#262523] font-medium">{completedOrder.customer.fullName}</p>
                <p className="text-[#4f4b45]">{completedOrder.customer.email}</p>
                <p className="text-[#4f4b45]">{completedOrder.customer.phone}</p>
                {completedOrder.shippingMethod === 'pickup_sarajevo' ? (
                  <p className="text-[#4f4b45]">
                    {lang === 'bs' ? 'Lično preuzimanje — Baščaršija, Sarajevo' : 'Pickup — Baščaršija, Sarajevo'}
                  </p>
                ) : (
                  <p className="text-[#4f4b45]">
                    {completedOrder.customer.address}, {completedOrder.customer.postalCode}{' '}
                    {completedOrder.customer.city}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-xs tracking-[0.12em] uppercase text-[#656058]">
                  {t(UI.checkout.stepPayment, lang)}
                </p>
                <p className="text-[#262523] font-medium">
                  {paymentLabel(completedOrder.paymentMethod)}
                  {completedOrder.cardLast4 ? ` · •••• ${completedOrder.cardLast4}` : ''}
                </p>
                <p className="text-[#4f4b45]">
                  {lang === 'bs' ? 'Status: Potvrđeno — priprema izrade' : 'Status: Confirmed — preparing craft'}
                </p>
                <p className="text-[#4f4b45]">
                  {lang === 'bs' ? 'Procijenjen rok: 10–14 dana' : 'Estimated craft time: 10–14 days'}
                </p>
              </div>
            </div>

            {completedOrder.paymentMethod === 'bank' && (
              <div className="bg-[#eceae4] p-5 text-sm space-y-1">
                <p className="text-xs tracking-[0.12em] uppercase text-[#656058]">
                  {lang === 'bs' ? 'Demo upute za uplatu' : 'Demo transfer instructions'}
                </p>
                <p className="text-[#262523] tabular-nums">
                  {lang === 'bs' ? 'Račun (demo)' : 'Account (demo)'}: 154-001-20048821-09 · Atelje d.o.o. Sarajevo
                </p>
                <p className="text-[#262523] tabular-nums">
                  {lang === 'bs' ? 'Poziv na broj' : 'Reference'}: {completedOrder.id}
                </p>
              </div>
            )}

            <ul className="divide-y divide-[#ddd9d1]">
              {completedOrder.items.map((line, idx) => (
                <li key={`${line.productName.bs}-${idx}`} className="py-3 flex justify-between gap-4 text-sm">
                  <div>
                    <p className="text-[#262523]">
                      {line.quantity}× {t(line.productName, lang)}
                    </p>
                    <p className="text-xs text-[#656058]">
                      {t(line.toneName, lang)}
                      {line.monogram ? ` · ${line.monogram}` : ''}
                      {line.giftWrap ? ` · ${t(UI.cart.giftTag, lang)}` : ''}
                    </p>
                  </div>
                  <span className="tabular-nums text-[#262523] shrink-0">
                    {formatKm(line.unitPriceKm * line.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#ddd9d1] pt-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-[#656058]">
                <span>{t(UI.cart.subtotal, lang)}</span>
                <span className="tabular-nums">{formatKm(completedOrder.subtotalKm)}</span>
              </div>
              {completedOrder.discountKm > 0 && (
                <div className="flex justify-between text-[#4e5340]">
                  <span>{t(UI.cart.discount, lang)}</span>
                  <span className="tabular-nums">−{formatKm(completedOrder.discountKm)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#656058]">
                <span>{t(UI.cart.shipping, lang)}</span>
                <span className="tabular-nums">
                  {completedOrder.shippingKm === 0
                    ? t(UI.cart.shippingFree, lang)
                    : formatKm(completedOrder.shippingKm)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#ddd9d1] font-medium text-base text-[#262523]">
                <span>{t(UI.cart.total, lang)}</span>
                <span className="tabular-nums">
                  {formatKm(completedOrder.totalKm)} ({formatEurApprox(completedOrder.totalKm)})
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildHash({ name: 'collection' })}
                className="px-6 py-3 bg-[#262523] text-[#f7f5f1] text-xs tracking-[0.14em] uppercase hover:bg-[#4e5340] transition-colors"
              >
                {t(UI.checkout.continueShopping, lang)}
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-3 border border-[#262523] text-[#262523] text-xs tracking-[0.12em] uppercase hover:bg-[#eceae4] transition-colors flex items-center gap-2"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{t(UI.checkout.printReceipt, lang)}</span>
              </button>
              <a
                href={buildHash({ name: 'orders' })}
                className="px-5 py-3 text-xs tracking-[0.12em] uppercase text-[#656058] underline underline-offset-4 hover:text-[#262523]"
              >
                {t(UI.checkout.viewOrders, lang)}
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Form */}
            <div className="lg:col-span-7">
              {step === 'shipping' ? (
                <form onSubmit={handleShippingSubmit} className="space-y-8" noValidate>
                  <div className="space-y-3">
                    <p className="text-xs tracking-[0.14em] uppercase text-[#656058]">
                      {lang === 'bs' ? 'Način dostave' : 'Delivery method'}
                    </p>
                    <div className="space-y-2.5">
                      {SHIPPING_OPTIONS.map((opt) => {
                        const active = shippingMethod === opt.id;
                        const effectivePrice =
                          opt.freeThresholdKm && afterDiscountKm >= opt.freeThresholdKm
                            ? 0
                            : opt.priceKm;
                        return (
                          <label
                            key={opt.id}
                            className={`flex items-start justify-between gap-4 p-4 border cursor-pointer transition-colors ${
                              active
                                ? 'border-[#262523] bg-[#eceae4]'
                                : 'border-[#ddd9d1] hover:border-[#9e978b]'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <input
                                type="radio"
                                name="shipping"
                                checked={active}
                                onChange={() => setShippingMethod(opt.id)}
                                className="mt-1 accent-[#4e5340]"
                              />
                              <div>
                                <p className="text-sm font-medium text-[#262523]">
                                  {t(opt.title, lang)}
                                </p>
                                <p className="text-xs text-[#656058] mt-0.5">
                                  {t(opt.description, lang)} · {t(opt.eta, lang)}
                                </p>
                              </div>
                            </div>
                            <span className="text-sm font-medium tabular-nums text-[#262523] whitespace-nowrap shrink-0">
                              {effectivePrice === 0
                                ? t(UI.cart.shippingFree, lang)
                                : formatKm(effectivePrice)}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs tracking-[0.14em] uppercase text-[#656058]">
                      {lang === 'bs' ? 'Podaci kupca' : 'Customer details'}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-name">
                          {lang === 'bs' ? 'Ime i prezime *' : 'Full name *'}
                        </label>
                        <input
                          id="pg-name"
                          type="text"
                          value={customer.fullName}
                          onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-transparent border border-[#ddd9d1] text-sm focus:border-[#262523] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-email">
                          Email *
                        </label>
                        <input
                          id="pg-email"
                          type="email"
                          value={customer.email}
                          onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-transparent border border-[#ddd9d1] text-sm focus:border-[#262523] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-phone">
                          {lang === 'bs' ? 'Telefon *' : 'Phone *'}
                        </label>
                        <input
                          id="pg-phone"
                          type="tel"
                          value={customer.phone}
                          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-transparent border border-[#ddd9d1] text-sm focus:border-[#262523] focus:outline-none"
                        />
                      </div>

                      {shippingMethod !== 'pickup_sarajevo' && (
                        <>
                          <div className="sm:col-span-2">
                            <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-addr">
                              {lang === 'bs' ? 'Ulica i broj *' : 'Street address *'}
                            </label>
                            <input
                              id="pg-addr"
                              type="text"
                              value={customer.address}
                              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                              className="w-full px-3.5 py-2.5 bg-transparent border border-[#ddd9d1] text-sm focus:border-[#262523] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-city">
                              {lang === 'bs' ? 'Grad *' : 'City *'}
                            </label>
                            <input
                              id="pg-city"
                              type="text"
                              value={customer.city}
                              onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                              className="w-full px-3.5 py-2.5 bg-transparent border border-[#ddd9d1] text-sm focus:border-[#262523] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-zip">
                              {lang === 'bs' ? 'Poštanski broj *' : 'Postal code *'}
                            </label>
                            <input
                              id="pg-zip"
                              type="text"
                              value={customer.postalCode}
                              onChange={(e) =>
                                setCustomer({ ...customer, postalCode: e.target.value })
                              }
                              className="w-full px-3.5 py-2.5 bg-transparent border border-[#ddd9d1] text-sm tabular-nums focus:border-[#262523] focus:outline-none"
                            />
                          </div>
                        </>
                      )}

                      <div className="sm:col-span-2">
                        <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-note">
                          {lang === 'bs' ? 'Napomena za radionicu ili kurira' : 'Note for workshop or courier'}
                        </label>
                        <textarea
                          id="pg-note"
                          rows={2}
                          value={customer.note}
                          onChange={(e) => setCustomer({ ...customer, note: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-transparent border border-[#ddd9d1] text-sm focus:border-[#262523] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {error && <p className="text-sm text-[#8b2e24]" role="alert">{error}</p>}

                  <button
                    type="submit"
                    className="w-full h-12 bg-[#262523] text-[#f7f5f1] text-xs tracking-[0.14em] uppercase font-medium hover:bg-[#4e5340] transition-colors"
                  >
                    {t(UI.checkout.nextPayment, lang)}
                  </button>
                </form>
              ) : (
                <form onSubmit={handlePaymentSubmit} className="space-y-6" noValidate>
                  <div className="space-y-3">
                    <p className="text-xs tracking-[0.14em] uppercase text-[#656058]">
                      {lang === 'bs' ? 'Izaberite način plaćanja' : 'Select payment method'}
                    </p>

                    {(
                      [
                        {
                          id: 'cod' as PaymentMethodId,
                          title: t(UI.checkout.codTitle, lang),
                          desc: t(UI.checkout.codDesc, lang),
                          icon: Banknote,
                        },
                        {
                          id: 'card' as PaymentMethodId,
                          title: t(UI.checkout.cardTitle, lang),
                          desc: t(UI.checkout.cardDesc, lang),
                          icon: CreditCard,
                        },
                        {
                          id: 'bank' as PaymentMethodId,
                          title: t(UI.checkout.bankTitle, lang),
                          desc: t(UI.checkout.bankDesc, lang),
                          icon: Building2,
                        },
                      ] as const
                    ).map((pm) => {
                      const active = paymentMethod === pm.id;
                      const Icon = pm.icon;
                      return (
                        <label
                          key={pm.id}
                          className={`flex items-start gap-3.5 p-4 border cursor-pointer transition-colors ${
                            active
                              ? 'border-[#262523] bg-[#eceae4]'
                              : 'border-[#ddd9d1] hover:border-[#9e978b]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            checked={active}
                            onChange={() => setPaymentMethod(pm.id)}
                            className="mt-1 accent-[#4e5340]"
                          />
                          <Icon className="w-4 h-4 text-[#4f4b45] mt-0.5 shrink-0" strokeWidth={1.5} />
                          <div>
                            <p className="text-sm font-medium text-[#262523]">{pm.title}</p>
                            <p className="text-xs text-[#656058] mt-0.5">{pm.desc}</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4 p-5 bg-[#eceae4] border border-[#ddd9d1]">
                      <div className="flex items-center gap-2 text-xs text-[#4e5340]">
                        <Lock className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'bs'
                            ? 'Simulirani unos kartice — stvarna naplata se ne izvršava.'
                            : 'Simulated card input — no real payment is processed.'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-card-holder">
                            {lang === 'bs' ? 'Ime na kartici' : 'Cardholder name'}
                          </label>
                          <input
                            id="pg-card-holder"
                            type="text"
                            value={card.holder}
                            onChange={(e) => setCard({ ...card, holder: e.target.value })}
                            placeholder="AMIRA KOVACEVIC"
                            className="w-full px-3.5 py-2.5 bg-[#f7f5f1] border border-[#ddd9d1] text-sm uppercase focus:border-[#262523] focus:outline-none"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-card-num">
                            {lang === 'bs' ? 'Broj kartice (demo)' : 'Card number (demo)'}
                          </label>
                          <input
                            id="pg-card-num"
                            type="text"
                            inputMode="numeric"
                            value={card.number}
                            onChange={(e) =>
                              setCard({ ...card, number: formatCardNumber(e.target.value) })
                            }
                            placeholder="4242 4242 4242 4242"
                            className="w-full px-3.5 py-2.5 bg-[#f7f5f1] border border-[#ddd9d1] text-sm tabular-nums tracking-[0.06em] focus:border-[#262523] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-card-exp">
                            MM/YY
                          </label>
                          <input
                            id="pg-card-exp"
                            type="text"
                            inputMode="numeric"
                            value={card.expiry}
                            onChange={(e) =>
                              setCard({ ...card, expiry: formatExpiry(e.target.value) })
                            }
                            placeholder="08/29"
                            className="w-full px-3.5 py-2.5 bg-[#f7f5f1] border border-[#ddd9d1] text-sm tabular-nums focus:border-[#262523] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[#656058] mb-1.5" htmlFor="pg-card-cvc">
                            CVC
                          </label>
                          <input
                            id="pg-card-cvc"
                            type="text"
                            inputMode="numeric"
                            maxLength={4}
                            value={card.cvc}
                            onChange={(e) =>
                              setCard({ ...card, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })
                            }
                            placeholder="424"
                            className="w-full px-3.5 py-2.5 bg-[#f7f5f1] border border-[#ddd9d1] text-sm tabular-nums focus:border-[#262523] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'bank' && (
                    <div className="p-4 bg-[#eceae4] border border-[#ddd9d1] text-sm text-[#4f4b45]">
                      {lang === 'bs'
                        ? 'Nakon potvrde dobit ćete broj narudžbe i podatke za demo žiralnu uplatu.'
                        : 'After confirming you will receive an order reference and demo bank transfer details.'}
                    </div>
                  )}

                  {error && <p className="text-sm text-[#8b2e24]" role="alert">{error}</p>}

                  <button
                    type="submit"
                    disabled={processing}
                    className="w-full h-12 bg-[#262523] text-[#f7f5f1] text-xs tracking-[0.14em] uppercase font-medium hover:bg-[#4e5340] transition-colors disabled:opacity-60"
                  >
                    {processing
                      ? t(UI.checkout.processing, lang)
                      : `${t(UI.checkout.placeOrder, lang)} — ${formatKm(totalKm)}`}
                  </button>
                </form>
              )}
            </div>

            {/* Sticky Right Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 p-6 sm:p-8 bg-[#eceae4] border border-[#ddd9d1] space-y-5">
              <p className="text-xs tracking-[0.14em] uppercase text-[#656058]">
                {lang === 'bs' ? 'Sažetak narudžbe' : 'Order summary'}
              </p>

              <ul className="divide-y divide-[#ddd9d1]">
                {items.map((item) => {
                  const p = getProductById(item.productId);
                  const tone = getToneById(item.toneId);
                  const variant = getVariantForTone(p, item.toneId);
                  return (
                    <li key={item.key} className="py-3 flex gap-3 items-center">
                      <div className="w-14 aspect-[3/4] bg-[#f2f0eb] p-1 shrink-0 overflow-hidden flex items-center justify-center">
                        <ResilientImage
                          src={variant.cardImage}
                          alt={t(p.name, lang)}
                          fit="contain"
                          blendMultiply={Boolean(variant.cardIsStudio)}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[#262523] truncate">
                          {item.quantity}× {t(p.name, lang)}
                        </p>
                        <p className="text-xs text-[#656058] truncate">
                          {t(tone.name, lang)}
                          {item.monogram ? ` · ${item.monogram}` : ''}
                          {item.giftWrap ? ` · ${t(UI.cart.giftTag, lang)}` : ''}
                        </p>
                      </div>
                      <span className="text-sm tabular-nums text-[#262523] shrink-0">
                        {formatKm(item.unitPriceKm * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-[#ddd9d1] pt-4 space-y-2 text-sm">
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
                    {shippingCostKm === 0
                      ? t(UI.cart.shippingFree, lang)
                      : formatKm(shippingCostKm)}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-[#ddd9d1] text-[#262523] font-medium">
                  <span>{t(UI.cart.total, lang)}</span>
                  <span className="text-lg tabular-nums">
                    {formatKm(totalKm)}{' '}
                    <span className="text-xs font-normal text-[#656058]">
                      {formatEurApprox(totalKm)}
                    </span>
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
