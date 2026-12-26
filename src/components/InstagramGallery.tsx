import React from 'react';
import { Instagram } from 'lucide-react';
import { featuredGalleryImages } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import { useInView } from '../hooks/useInView';

export const InstagramGallery: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section ref={ref} className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-2xl mx-auto reveal ${inView ? 'is-visible' : ''}`}>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
            <Instagram className="h-3.5 w-3.5" />
            <span>{siteConfig.instagramHandle}</span>
          </p>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-semibold text-plum leading-tight">
            A Peek Into Our Little{' '}
            <span className="italic font-medium text-violet">Crochet World</span>
          </h2>
          <p className="mt-3 text-base text-plum-soft">
            Follow our journey, discover new creations and get inspired.
          </p>
        </div>

        <div className="mt-11 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
          {featuredGalleryImages.map((img, idx) => (
            <a
              key={img.src}
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative aspect-square overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-lilac/40 reveal ${
                inView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 45}ms` }}
              aria-label={`View ${img.caption} on Instagram`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-plum/0 group-hover:bg-plum/45 transition-colors duration-300 flex flex-col items-center justify-center p-3 text-center">
                <Instagram className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300" />
                <span className="mt-2 text-xs font-medium text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-75">
                  {img.caption}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-11 text-center">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-plum px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory shadow-sm hover:bg-violet transition-colors"
          >
            <Instagram className="h-4 w-4" />
            <span>Follow Us on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
};
