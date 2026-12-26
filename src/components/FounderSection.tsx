import React from 'react';
import { Heart, Instagram } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useInView } from '../hooks/useInView';

export const FounderSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();
  const story = siteConfig.founderStory;

  return (
    <section
      id="our-story"
      ref={ref}
      className="py-16 sm:py-24 bg-gradient-to-b from-ivory/70 via-blush-soft/35 to-ivory border-y border-dashed border-lavender/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className={`text-center max-w-2xl mx-auto mb-12 sm:mb-16 reveal ${inView ? 'is-visible' : ''}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
            Meet the Founder of {siteConfig.brandName}
          </p>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-semibold text-plum leading-tight">
            Behind Every Stitch,{' '}
            <span className="italic font-medium text-violet">There&apos;s a Story.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Genuine Founder Photo */}
          <div className={`lg:col-span-5 lg:sticky lg:top-28 reveal ${inView ? 'is-visible' : ''}`}>
            <div className="relative mx-auto max-w-md">
              <div className="stitch-frame rounded-[34px] bg-gradient-to-br from-lilac-soft via-blush-soft to-cream p-3.5 shadow-[0_24px_54px_-28px_rgba(64,52,71,0.28)]">
                <div className="overflow-hidden rounded-[26px] bg-cream">
                  <img
                    src={siteConfig.assets.founderPhoto}
                    alt="Iqra, founder of The Crochetyy Loft, holding a handmade forever flower bouquet"
                    loading="lazy"
                    className="w-full h-auto object-cover object-top"
                  />
                </div>
              </div>

              {/* Subtle name tag */}
              <div className="mt-6 flex items-center justify-between px-2">
                <div>
                  <p className="font-serif text-2xl font-semibold text-plum leading-none">
                    {siteConfig.founderName}
                  </p>
                  <p className="text-xs text-plum-muted mt-1">
                    Founder · Est. {siteConfig.established} · {siteConfig.location}
                  </p>
                </div>
                <a
                  href={siteConfig.founderInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-medium text-violet ring-1 ring-lilac/60 hover:bg-lilac-soft transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>{siteConfig.founderHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Complete Verbatim Original Founder Story */}
          <div
            className={`lg:col-span-7 rounded-[30px] bg-white/90 border border-lilac/45 p-6 sm:p-10 shadow-[0_18px_46px_-28px_rgba(64,52,71,0.2)] reveal reveal-delay-1 ${
              inView ? 'is-visible' : ''
            }`}
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-violet mb-3">
              <Heart className="h-3.5 w-3.5 fill-lavender text-lavender" />
              <span>A Note from the Founder – {siteConfig.founderName} ♡</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-plum leading-tight">
              Hi, I&apos;m {siteConfig.founderName}!
            </h3>

            <div className="my-5 stitch-divider max-w-[140px]" aria-hidden="true" />

            {/* Intro paragraphs (complete verbatim) */}
            <div className="space-y-4 text-[15px] sm:text-[15.5px] text-plum-soft leading-relaxed">
              {story.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Special list (complete verbatim) */}
            <div className="mt-8 rounded-2xl bg-cream border border-dashed border-lavender/35 p-5 sm:p-6">
              <h4 className="font-serif text-2xl font-semibold text-plum mb-4">
                {story.specialHeading}
              </h4>
              <ul className="space-y-2.5 text-[14.5px] text-plum-soft leading-relaxed">
                {story.specialPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>

            {/* Closing message (complete verbatim) */}
            <div className="mt-8">
              <h4 className="font-serif text-2xl font-semibold text-plum mb-3">
                {story.closingHeading}
              </h4>
              <div className="space-y-3.5 text-[15px] text-plum-soft leading-relaxed">
                {story.closingParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Signature */}
            <div className="mt-8 pt-6 border-t border-dashed border-lavender/30">
              <p className="text-sm text-plum-muted">{story.signOff}</p>
              <p className="font-script text-4xl text-violet leading-tight mt-1">
                With Love, {siteConfig.founderName} ♡
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-plum-soft mt-1">
                Founder — {siteConfig.brandName}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
