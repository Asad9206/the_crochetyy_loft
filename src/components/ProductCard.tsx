import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import type { Product } from '../data/products';
import { buildWhatsAppUrl } from '../data/siteConfig';

interface ProductCardProps {
  product: Product;
  onEnquire: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEnquire }) => {
  const prefilledMessage = `Hi The Crochetyy Loft! ♡\nI would love to order / enquire about: ${product.name}${
    product.price ? ` (${product.price}${product.priceNote ? ` ${product.priceNote}` : ''})` : ''
  }.\nPlease share availability and customization options!`;

  const directWaUrl = buildWhatsAppUrl(prefilledMessage);

  return (
    <article className="group flex flex-col h-full rounded-[24px] bg-white border border-lilac/40 shadow-[0_10px_30px_-22px_rgba(64,52,71,0.28)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(150,56,184,0.22)] hover:border-lavender/45">
      {/* Product Photo */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />

        {product.customizable && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-ivory/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-violet shadow-xs ring-1 ring-lilac/50">
            <Sparkles className="h-2.5 w-2.5 text-turquoise" />
            Customizable
          </span>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-[1.32rem] sm:text-[1.42rem] font-semibold leading-tight text-plum group-hover:text-violet transition-colors">
            {product.name}
          </h3>
        </div>

        <div className="mt-1.5 flex items-baseline gap-1.5">
          {product.price ? (
            <>
              <span className="text-base font-semibold text-violet">{product.price}</span>
              {product.priceNote && (
                <span className="text-xs text-plum-muted">{product.priceNote}</span>
              )}
            </>
          ) : (
            <span className="text-xs font-medium uppercase tracking-[0.08em] text-turquoise">
              Enquire for Price
            </span>
          )}
        </div>

        <p className="mt-2.5 text-[13.5px] text-plum-soft leading-relaxed line-clamp-3">
          {product.description}
        </p>

        {/* Available Colours */}
        {product.colors && product.colors.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                className="rounded-full bg-cream border border-lilac/40 px-2.5 py-0.5 text-[10.5px] font-medium text-plum-soft"
              >
                {color}
              </span>
            ))}
            {product.colors.length > 4 && (
              <span className="rounded-full bg-cream border border-lilac/40 px-2 py-0.5 text-[10.5px] font-medium text-plum-muted">
                +{product.colors.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* Order Button */}
        <div className="mt-auto pt-4">
          {directWaUrl ? (
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory hover:bg-violet transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-turquoise-soft" />
              <span>Order on WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onEnquire(product)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory hover:bg-violet transition-colors cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5 text-turquoise-soft" />
              <span>Order on WhatsApp</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
