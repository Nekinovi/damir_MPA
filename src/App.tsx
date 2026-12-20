import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import {
  GIFT_WRAP_PRICE_KM,
  LEATHER_TONES,
  MONOGRAM_PRICE_KM,
  UI,
  getProductById,
  t,
} from './data/catalog';
import { Route, buildHash, navigateTo, parseHash } from './lib/router';
import { CartItem, DemoOrder, Lang, LeatherToneId } from './types';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductPage } from './pages/ProductPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';

const CART_KEY = 'atelje_cart_v1';
const ORDERS_KEY = 'atelje_orders_v1';
const LANG_KEY = 'atelje_lang_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'bs';
    } catch {
      return 'bs';
    }
  });
  const [showDemoBar, setShowDemoBar] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => loadJson<CartItem[]>(CART_KEY, []));
  const [orders, setOrders] = useState<DemoOrder[]>(() => loadJson<DemoOrder[]>(ORDERS_KEY, []));
  const [promoCode, setPromoCode] = useState<string | null>(null);

  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    function handleHashChange() {
      setRoute(parseHash(window.location.hash));
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }

  function handleAddToCart(params: {
    productId: string;
    toneId: LeatherToneId;
    monogram: string;
    giftWrap: boolean;
    quantity: number;
  }) {
    const product = getProductById(params.productId);
    const toneName = LEATHER_TONES[params.toneId]?.name[lang] ?? '';
    const cleanMono = params.monogram.trim().toUpperCase().slice(0, 3);
    const unitPriceKm =
      product.priceKm +
      (cleanMono ? MONOGRAM_PRICE_KM : 0) +
      (params.giftWrap ? GIFT_WRAP_PRICE_KM : 0);
    const key = `${product.id}|${params.toneId}|${cleanMono}|${params.giftWrap ? 'G' : 'N'}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + params.quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          toneId: params.toneId,
          monogram: cleanMono,
          giftWrap: params.giftWrap,
          unitPriceKm,
          quantity: params.quantity,
        },
      ];
    });

    showToast(`${t(UI.pdp.addedToast, lang)}: ${t(product.name, lang)} (${toneName})`);
  }

  function handleUpdateQty(key: string, qty: number) {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) => prev.map((item) => (item.key === key ? { ...item, quantity: qty } : item)));
  }

  function handleRemoveItem(key: string) {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }

  function handleOrderCreated(order: DemoOrder) {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode(null);
  }

  const navItems: { label: string; route: Route; active: boolean }[] = [
    {
      label: lang === 'bs' ? 'Početna' : 'Home',
      route: { name: 'home' },
      active: route.name === 'home',
    },
    {
      label: t(UI.nav.collection, lang),
      route: { name: 'collection' },
      active: route.name === 'collection' || route.name === 'product',
    },
    {
      label: lang === 'bs' ? 'Priča' : 'Story',
      route: { name: 'story' },
      active: route.name === 'story',
    },
    {
      label: t(UI.nav.contact, lang),
      route: { name: 'contact' },
      active: route.name === 'contact',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f5f1] text-[#262523] flex flex-col">
      {/* Slim dismissible top demo notice strip */}
      {showDemoBar && (
        <div className="bg-[#4e5340] text-[#eef0e8] text-[11px] tracking-[0.09em] uppercase">
          <div className="max-w-[1160px] mx-auto px-6 h-9 flex items-center justify-between gap-4">
            <span className="truncate">{t(UI.demoBar, lang)}</span>
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-1" role="group" aria-label="Language">
                <button
                  type="button"
                  onClick={() => setLang('bs')}
                  aria-pressed={lang === 'bs'}
                  className={`px-1 py-0.5 transition-opacity whitespace-nowrap ${
                    lang === 'bs'
                      ? 'opacity-100 underline underline-offset-4'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  BS
                </button>
                <span className="opacity-40" aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`px-1 py-0.5 transition-opacity whitespace-nowrap ${
                    lang === 'en'
                      ? 'opacity-100 underline underline-offset-4'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  EN
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowDemoBar(false)}
                className="opacity-75 hover:opacity-100 transition-opacity"
                aria-label={lang === 'bs' ? 'Zatvori obavijest' : 'Dismiss banner'}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Multipage Header */}
      <header className="sticky top-0 z-30 border-b border-[#ddd9d1] bg-[#f7f5f1]/94 backdrop-blur-md">
        <div className="max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden w-9 h-9 flex items-center justify-center text-[#262523] -ml-2"
              aria-label={lang === 'bs' ? 'Otvori meni' : 'Toggle menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <a
              href={buildHash({ name: 'home' })}
              className="font-serif text-[22px] tracking-[0.26em] uppercase text-[#262523] whitespace-nowrap shrink-0"
            >
              Atelje
            </a>
          </div>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-[12px] tracking-[0.11em] uppercase"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={buildHash(item.route)}
                className={`transition-colors whitespace-nowrap shrink-0 py-1 ${
                  item.active
                    ? 'text-[#262523] border-b border-[#262523]'
                    : 'text-[#656058] hover:text-[#262523]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 px-4 py-2 border border-[#262523] text-[12px] tracking-[0.11em] uppercase text-[#262523] hover:bg-[#262523] hover:text-[#f7f5f1] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>
              {t(UI.nav.cart, lang)} ({totalCount})
            </span>
          </button>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden border-t border-[#ddd9d1] bg-[#f7f5f1] px-6 py-4 flex flex-col gap-3 text-xs tracking-[0.12em] uppercase"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={buildHash(item.route)}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 border-b border-[#eceae4] last:border-b-0 ${
                  item.active ? 'text-[#262523] font-medium' : 'text-[#656058]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildHash({ name: 'orders' })}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[#656058]"
            >
              {t(UI.footer.orders, lang)} ({orders.length})
            </a>
          </nav>
        )}
      </header>

      {/* Route Outlet */}
      <main className="flex-1">
        {route.name === 'home' && <HomePage lang={lang} onQuickAdd={handleAddToCart} />}
        {route.name === 'collection' && (
          <CollectionPage
            lang={lang}
            initialCategory={route.category}
            onQuickAdd={handleAddToCart}
          />
        )}
        {route.name === 'product' && (
          <ProductPage
            lang={lang}
            productId={route.productId}
            initialToneId={route.toneId}
            onAddToCart={handleAddToCart}
          />
        )}
        {route.name === 'story' && <StoryPage lang={lang} />}
        {route.name === 'contact' && <ContactPage lang={lang} />}
        {route.name === 'checkout' && (
          <CheckoutPage
            lang={lang}
            items={cart}
            promoCode={promoCode}
            onOrderCreated={handleOrderCreated}
            onOpenCart={() => setCartOpen(true)}
          />
        )}
        {route.name === 'orders' && (
          <OrdersPage
            lang={lang}
            orders={orders}
            onClearOrders={() => setOrders([])}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#ddd9d1] py-12 text-sm text-[#656058]">
        <div className="max-w-[1160px] mx-auto px-6 flex flex-col sm:flex-row justify-between gap-8 items-start">
          <div className="space-y-2">
            <a
              href={buildHash({ name: 'home' })}
              className="block font-serif text-[20px] tracking-[0.26em] uppercase text-[#262523]"
            >
              Atelje
            </a>
            <p className="text-xs">{t(UI.footer.location, lang)}</p>
            <p className="text-xs text-[#8f897f]">{t(UI.footer.copy, lang)}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs tracking-[0.1em] uppercase">
            <a
              href={buildHash({ name: 'collection' })}
              className="hover:text-[#262523] transition-colors whitespace-nowrap"
            >
              {t(UI.nav.collection, lang)}
            </a>
            <a
              href={buildHash({ name: 'story' })}
              className="hover:text-[#262523] transition-colors whitespace-nowrap"
            >
              {lang === 'bs' ? 'Priča' : 'Story'}
            </a>
            <a
              href={buildHash({ name: 'orders' })}
              className="hover:text-[#262523] transition-colors whitespace-nowrap"
            >
              {t(UI.footer.orders, lang)} ({orders.length})
            </a>
            <a
              href={buildHash({ name: 'contact' })}
              className="hover:text-[#262523] transition-colors whitespace-nowrap"
            >
              {t(UI.nav.contact, lang)}
            </a>
            <div className="flex items-center gap-1 pl-2 border-l border-[#ddd9d1]">
              <button
                type="button"
                onClick={() => setLang('bs')}
                aria-pressed={lang === 'bs'}
                className={lang === 'bs' ? 'text-[#262523] font-medium' : 'hover:text-[#262523]'}
              >
                BS
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={lang === 'en' ? 'text-[#262523] font-medium' : 'hover:text-[#262523]'}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Non-blocking add-to-bag toast */}
      {toast && !cartOpen && route.name !== 'checkout' && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-40 bg-[#262523] text-[#f7f5f1] px-5 py-3.5 flex items-center gap-5 shadow-xl text-sm max-w-[calc(100vw-3rem)]"
        >
          <span className="truncate">{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="text-xs tracking-[0.12em] uppercase underline underline-offset-4 text-[#e6e2da] hover:text-white whitespace-nowrap shrink-0"
          >
            {t(UI.nav.cart, lang)} ({totalCount})
          </button>
        </div>
      )}

      {/* Persistent slide-over Cart Drawer available from every page */}
      <CartDrawer
        open={cartOpen}
        lang={lang}
        items={cart}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClose={() => setCartOpen(false)}
        onProceedCheckout={() => {
          setCartOpen(false);
          navigateTo({ name: 'checkout' });
        }}
      />
    </div>
  );
}
