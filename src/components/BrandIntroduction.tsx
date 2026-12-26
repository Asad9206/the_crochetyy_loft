import React from 'react';
import { Heart } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useInView } from '../hooks/useInView';

export const BrandIntroduction: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      id="shop"
      ref={ref}
      className="py-16 sm:py-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Photo Collage */}
          <div className={`lg:col-span-6 reveal ${inView ? 'is-visible' : ''}`}>
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-start">
              <div className="col-span-7">
                <div className="overflow-hidden rounded-3xl shadow-md ring-1 ring-lilac/40 bg-white">
                  <img
                    src="/images/products/blush-blossom-bouquet.webp"
                    alt="Hand-wrapped Blush Blossom crochet bouquet of lilies, roses, and daisies"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4 pt-6 sm:pt-10">
                <div className="overflow-hidden rounded-2xl shadow-md ring-1 ring-lilac/40 bg-white">
                  <img
                    src="/images/products/lily-of-valley-charm.webp"
                    alt="Lavender Lily of the Valley handmade crochet bag charm"
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-md ring-1 ring-lilac/40 bg-white">
                  <img
                    src="/images/products/tulip-headbands.webp"
                    alt="Row of colourful handmade tulip crochet headbands"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl shadow-sm ring-1 ring-blush bg-white">
              <img
                src={siteConfig.assets.crochetFlatlay}
                alt="Soft pastel crochet hearts, flowers, yarn balls, and a tiny crochet teddy bear"
                loading="lazy"
                className="aspect-[21/9] w-full object-cover"
              />
            </div>
          </div>

          {/* Editorial Copy */}
          <div className={`lg:col-span-6 reveal reveal-delay-1 ${inView ? 'is-visible' : ''}`}>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-turquoise">
              <Heart className="h-3.5 w-3.5 fill-turquoise/20 text-turquoise" />
              <span>Crafted With Patience &amp; Heart</span>
            </p>

            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-plum leading-[1.1]">
              More Than Just <span className="italic font-medium text-violet">Yarn &amp; Threads</span>
            </h2>

            <div className="my-5 stitch-divider max-w-[180px]" aria-hidden="true" />

            <p className="text-base sm:text-[17px] text-plum-soft leading-relaxed">
              At The Crochetyy Loft, every creation begins with a little imagination and a lot of love.
              We believe that handmade gifts carry emotions that ordinary gifts simply cannot express.
            </p>
            <p className="mt-4 text-base sm:text-[17px] text-plum-soft leading-relaxed">
              From adorable little accessories to personalized crochet creations, each piece is
              thoughtfully crafted to bring smiles, warmth and happiness.
            </p>

            {/* Warm note card echoing founder's personalized invite */}
            <div className="mt-7 rounded-2xl bg-blush-soft/75 border border-blush px-6 py-5">
              <p className="font-script text-2xl text-violet leading-snug">
                {siteConfig.founderInvite.heading}
              </p>
              <p className="mt-2 text-sm text-plum-soft leading-relaxed">
                {siteConfig.founderInvite.paragraphs[0]} {siteConfig.founderInvite.paragraphs[2]}
              </p>
              <p className="mt-2 text-sm font-medium text-plum">
                {siteConfig.founderInvite.paragraphs[5]}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#collections"
                className="inline-flex items-center justify-center rounded-full bg-plum px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ivory hover:bg-violet transition-colors"
              >
                Browse Handmade Shop
              </a>
              <span className="font-script text-xl text-plum-soft">
                made in {siteConfig.location} ♡
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
