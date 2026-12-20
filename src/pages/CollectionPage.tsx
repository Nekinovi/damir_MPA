import { useMemo, useState } from 'react';
import {
  CATEGORY_FILTERS,
  PRODUCTS,
  UI,
  t,
} from '../data/catalog';
import { buildHash, navigateTo } from '../lib/router';
import { Lang, LeatherToneId, ProductCategoryId } from '../types';
import { ProductCard } from '../components/ProductCard';

interface CollectionPageProps {
  lang: Lang;
  initialCategory?: string;
  onQuickAdd: (params: {
    productId: string;
    toneId: LeatherToneId;
    monogram: string;
    giftWrap: boolean;
    quantity: number;
  }) => void;
}

type SortOption = 'featured' | 'price_asc' | 'price_desc';

export function CollectionPage({
  lang,
  initialCategory,
  onQuickAdd,
}: CollectionPageProps) {
  const validInitial: ProductCategoryId =
    initialCategory === 'tote' ||
    initialCategory === 'crossbody' ||
    initialCategory === 'backpack'
      ? initialCategory
      : 'all';

  const [category, setCategory] = useState<ProductCategoryId>(validInitial);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const items = useMemo(() => {
    const filtered =
      category === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.categoryId === category);
    if (sortBy === 'price_asc') {
      return [...filtered].sort((a, b) => a.priceKm - b.priceKm);
    }
    if (sortBy === 'price_desc') {
      return [...filtered].sort((a, b) => b.priceKm - a.priceKm);
    }
    return filtered;
  }, [category, sortBy]);

  function handleCategoryChange(next: ProductCategoryId) {
    setCategory(next);
    navigateTo({ name: 'collection', category: next });
  }

  return (
    <section className="py-14 lg:py-20">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#656058] mb-8 flex items-center gap-2">
          <a href={buildHash({ name: 'home' })} className="hover:text-[#262523]">
            {lang === 'bs' ? 'Početna' : 'Home'}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#262523]">{t(UI.nav.collection, lang)}</span>
        </nav>

        <div className="border-b border-[#ddd9d1] pb-10 mb-10 flex flex-col gap-6">
          <div className="max-w-[56ch] space-y-3">
            <p className="text-xs tracking-[0.18em] uppercase text-[#656058]">
              {t(UI.collection.eyebrow, lang)}
            </p>
            <h1 className="font-serif text-[38px] lg:text-[48px] font-normal leading-[1.1] text-[#262523]">
              {t(UI.collection.title, lang)}
            </h1>
            <p className="text-[15.5px] text-[#656058] leading-relaxed">
              {lang === 'bs'
                ? 'Svaka torba se izrađuje od prirodno štavljene kože punog zrna. Kliknite na nijansu kože direktno na kartici ili otvorite stranicu modela.'
                : 'Every piece is crafted from full-grain vegetable-tanned leather. Preview finishes directly on each card or open a dedicated product page.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label={lang === 'bs' ? 'Kategorije' : 'Categories'}
            >
              {CATEGORY_FILTERS.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-xs tracking-[0.08em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#262523] bg-[#262523] text-[#f7f5f1]'
                        : 'border-[#ddd9d1] text-[#656058] hover:border-[#262523] hover:text-[#262523]'
                    }`}
                  >
                    {t(cat.label, lang)}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <label htmlFor="sort-select" className="text-xs text-[#656058] whitespace-nowrap">
                {lang === 'bs' ? 'Sortiraj:' : 'Sort:'}
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent border border-[#ddd9d1] px-3 py-2 text-xs text-[#262523] focus:border-[#262523] focus:outline-none"
              >
                <option value="featured">
                  {lang === 'bs' ? 'Preporučeno' : 'Featured'}
                </option>
                <option value="price_asc">
                  {lang === 'bs' ? 'Cijena: niža prvo' : 'Price: low to high'}
                </option>
                <option value="price_desc">
                  {lang === 'bs' ? 'Cijena: viša prvo' : 'Price: high to low'}
                </option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {items.map((product) => (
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
  );
}
