import { Trash2 } from 'lucide-react';
import { UI, formatKm, t } from '../data/catalog';
import { buildHash } from '../lib/router';
import { DemoOrder, Lang } from '../types';

interface OrdersPageProps {
  lang: Lang;
  orders: DemoOrder[];
  onClearOrders: () => void;
}

export function OrdersPage({ lang, orders, onClearOrders }: OrdersPageProps) {
  return (
    <section className="py-14 lg:py-20">
      <div className="max-w-[820px] mx-auto px-6">
        <nav aria-label="Breadcrumb" className="text-xs text-[#656058] mb-8 flex items-center gap-2">
          <a href={buildHash({ name: 'home' })} className="hover:text-[#262523]">
            {lang === 'bs' ? 'Početna' : 'Home'}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#262523]">{t(UI.checkout.viewOrders, lang)}</span>
        </nav>

        <div className="flex items-end justify-between gap-4 border-b border-[#ddd9d1] pb-6 mb-8">
          <div className="space-y-2">
            <h1 className="font-serif text-[34px] lg:text-[42px] font-normal leading-[1.1] text-[#262523]">
              {t(UI.checkout.viewOrders, lang)}
            </h1>
            <p className="text-sm text-[#656058]">
              {lang === 'bs'
                ? 'Simulirane narudžbe sačuvane lokalno u vašem pregledniku.'
                : 'Simulated orders saved locally in your browser.'}
            </p>
          </div>
          {orders.length > 0 && (
            <button
              type="button"
              onClick={onClearOrders}
              className="flex items-center gap-1.5 text-xs tracking-[0.1em] uppercase text-[#656058] hover:text-[#8b2e24] whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{lang === 'bs' ? 'Obriši historiju' : 'Clear history'}</span>
            </button>
          )}
        </div>

        {orders.length === 0 ? (
          <div className="py-16 text-center space-y-5 bg-[#eceae4]/50 border border-[#ddd9d1]">
            <p className="text-sm text-[#656058]">
              {lang === 'bs'
                ? 'Još nema sačuvanih demo narudžbi u ovom pregledniku.'
                : 'No demo orders have been placed in this browser yet.'}
            </p>
            <a
              href={buildHash({ name: 'collection' })}
              className="inline-block px-6 py-2.5 border border-[#262523] text-xs tracking-[0.12em] uppercase hover:bg-[#262523] hover:text-[#f7f5f1] transition-colors"
            >
              {t(UI.cart.browse, lang)}
            </a>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <article key={order.id} className="border border-[#ddd9d1] bg-[#eceae4]/45 p-6 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <p className="text-base font-medium text-[#262523] tabular-nums">{order.id}</p>
                    <p className="text-xs text-[#656058]">
                      {new Date(order.createdAt).toLocaleString(lang === 'bs' ? 'bs-BA' : 'en-GB', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                      {' · '}
                      {order.customer.fullName}
                      {' · '}
                      {order.customer.city}
                    </p>
                  </div>
                  <span className="text-base font-medium tabular-nums text-[#262523]">
                    {formatKm(order.totalKm)}
                  </span>
                </div>
                <ul className="text-sm text-[#4f4b45] space-y-1.5 border-t border-[#ddd9d1] pt-3">
                  {order.items.map((item, i) => (
                    <li key={i} className="flex justify-between gap-3">
                      <span>
                        {item.quantity}× {t(item.productName, lang)} ({t(item.toneName, lang)}
                        {item.monogram ? ` · ${item.monogram}` : ''})
                      </span>
                      <span className="tabular-nums shrink-0">
                        {formatKm(item.unitPriceKm * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
