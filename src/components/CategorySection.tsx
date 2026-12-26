import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { categories, type CategoryId } from '../data/categories';
import { products, type Product } from '../data/products';
import { ProductCard } from './ProductCard';
import { useInView } from '../hooks/useInView';

interface CategorySectionProps {
  onEnquireProduct: (product: Product) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ onEnquireProduct }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryId | 'all'>('all');
  const { ref: headerRef, inView: headerInView } = useInView<HTMLDivElement>();

  const handleJumpToCategory = (id: CategoryId) => {
    setActiveFilter(id);
    const el = document.getElementById('category-products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const visibleCategories =
    activeFilter === 'all' ? categories : categories.filter((c) => c.id === activeFilter);

  return (
    <section id="collections" className="py-16 sm:py-24 bg-ivory/75 border-y border-dashed border-lavender/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto reveal ${headerInView ? 'is-visible' : ''}`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
            Shop By Category
          </p>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-semibold text-plum leading-tight">
            A Little Something <span className="italic font-medium text-violet">for Everyone</span>
          </h2>
          <p className="mt-3 text-base text-plum-soft leading-relaxed">
            Explore our handmade world of colours, creativity and cuteness.
          </p>
        </div>

        {/* 6 Visual Category Showcase Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <div
                key={cat.id}
                className={`group rounded-[26px] ${cat.accentBg} border border-white p-4 shadow-[0_12px_32px_-24px_rgba(64,52,71,0.3)] transition-all duration-300 hover:-translate-y-1 flex flex-col`}
              >
                <div className="relative overflow-hidden rounded-[20px] aspect-[4/3] bg-white">
                  <img
                    src={cat.coverImage}
                    alt={cat.coverAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-ivory/92 px-3 py-1 text-[11px] font-medium text-plum shadow-xs">
                    {count} {count === 1 ? 'creation' : 'creations'}
                  </span>
                </div>
                <div className="pt-4 px-1 pb-1 flex flex-1 flex-col">
                  <p className="font-script text-xl text-turquoise leading-none">{cat.eyebrow}</p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-plum">{cat.title}</h3>
                  <p className="mt-1.5 text-sm text-plum-soft leading-relaxed flex-1">
                    {cat.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleJumpToCategory(cat.id)}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-violet hover:text-turquoise transition-colors cursor-pointer w-fit"
                  >
                    <span>{cat.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sticky-feeling Category Filter Bar */}
        <div id="category-products" className="scroll-mt-24 mt-16 sm:mt-20">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-dashed border-lavender/30">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-plum">
                Our Handmade Catalogue
              </h3>
              <p className="text-sm text-plum-muted mt-0.5">
                All pieces are photographed directly from our craft table. Prices shown are actual prices.
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-violet text-white shadow-sm'
                    : 'bg-white text-plum-soft border border-lilac/60 hover:bg-lilac-soft hover:text-violet'
                }`}
              >
                All ({products.length})
              </button>
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat.id).length;
                const active = activeFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveFilter(cat.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-violet text-white shadow-sm'
                        : 'bg-white text-plum-soft border border-lilac/60 hover:bg-lilac-soft hover:text-violet'
                    }`}
                  >
                    {cat.shortTitle} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dedicated Category Sections */}
          <div className="mt-12 space-y-16 sm:space-y-20">
            {visibleCategories.map((cat) => {
              const catProducts = products.filter((p) => p.category === cat.id);
              return (
                <div key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-28">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
                    <div>
                      <span className="font-script text-2xl text-turquoise leading-none">
                        {cat.eyebrow}
                      </span>
                      <h4 className="font-serif text-3xl sm:text-[2.2rem] font-semibold text-plum leading-tight mt-0.5">
                        {cat.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-plum-muted">
                        {catProducts.length} Handmade {catProducts.length === 1 ? 'Item' : 'Items'}
                      </span>
                      {activeFilter !== 'all' && (
                        <button
                          type="button"
                          onClick={() => setActiveFilter('all')}
                          className="text-xs font-semibold text-violet underline underline-offset-4 hover:text-turquoise cursor-pointer"
                        >
                          View All
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                    {catProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onEnquire={onEnquireProduct}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
