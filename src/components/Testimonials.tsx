import React from 'react';
import { ExternalLink, Heart, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { siteConfig } from '../data/siteConfig';
import { useInView } from '../hooks/useInView';

export const Testimonials: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      id="reviews"
      ref={ref}
      className="py-16 sm:py-24 bg-ivory/80 border-y border-dashed border-lavender/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-2xl mx-auto reveal ${inView ? 'is-visible' : ''}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
            Real Customer Notes
          </p>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-semibold text-plum leading-tight">
            Little Words, <span className="italic font-medium text-violet">Big Smiles ♡</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-plum-soft">
            Genuine messages shared by our customers on Instagram after receiving their handmade orders.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <figure
              key={item.id}
              className={`flex flex-col rounded-[26px] bg-white border border-lilac/45 p-6 sm:p-7 shadow-[0_12px_30px_-24px_rgba(64,52,71,0.25)] reveal ${
                inView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 65}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <Quote className="h-6 w-6 text-lavender/45 fill-lilac/40" />
                <span className="inline-flex items-center gap-1 rounded-full bg-blush-soft px-3 py-1 text-[10.5px] font-medium text-violet">
                  <Heart className="h-2.5 w-2.5 fill-lavender text-lavender" />
                  {item.product}
                </span>
              </div>

              <blockquote className="flex-1 text-[14.5px] text-plum leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-5 pt-4 border-t border-dashed border-lavender/25 flex items-center justify-between text-xs text-plum-muted">
                <span>{item.tag}</span>
                <span className="font-script text-lg text-turquoise">happy customer</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-11 text-center">
          <a
            href={siteConfig.googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-violet/35 bg-ivory px-7 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-plum hover:bg-lilac-soft hover:border-violet transition-colors"
          >
            <span>Read More Reviews</span>
            <ExternalLink className="h-3.5 w-3.5 text-turquoise" />
          </a>
        </div>
      </div>
    </section>
  );
};
