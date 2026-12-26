import React from 'react';
import { Check, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { useInView } from '../hooks/useInView';

interface CustomOrderSectionProps {
  onCustomOrder: () => void;
}

const customHighlights = [
  'Customized product enquiries from your reference photos',
  'Personalized colour combinations to match any vibe',
  'Special gift requests wrapped with care',
  'Name-based & initial customizations',
  'Occasion-based gifting (birthdays, anniversaries & more)',
  'Unique one-of-a-kind crochet ideas brought to life',
];

export const CustomOrderSection: React.FC<CustomOrderSectionProps> = ({ onCustomOrder }) => {
  const { ref, inView } = useInView<HTMLElement>();

  const customMessage =
    "Hi The Crochetyy Loft! ♡\nI'd love to create a custom handmade crochet order. Here's what I have in mind:\n• Item / Idea:\n• Preferred Colours:\n• Occasion / Deadline:\nLet's discuss!";
  const directWaUrl = buildWhatsAppUrl(customMessage);

  return (
    <section id="custom-orders" ref={ref} className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`rounded-[34px] bg-gradient-to-br from-blush-soft via-cream to-lilac-soft/70 border border-dashed border-lavender/40 p-6 sm:p-10 lg:p-14 shadow-[0_20px_50px_-28px_rgba(64,52,71,0.22)] reveal ${
            inView ? 'is-visible' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-turquoise shadow-xs mb-5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Personalized Orders</span>
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-plum leading-[1.08]">
                Dream It. <span className="italic font-medium text-violet">We&apos;ll Crochet It.</span>
              </h2>

              <p className="mt-4 text-base sm:text-[17px] text-plum-soft leading-relaxed">
                Have something special in mind? Let&apos;s turn your imagination into a handmade creation.
                Share your favourite shades, a tiny reference picture, or the person you&apos;re gifting
                for — and we&apos;ll craft it stitch by stitch.
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {customHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-plum">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-plum">
                      <Check className="h-3 w-3 text-turquoise stroke-[2.5]" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                {directWaUrl ? (
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-violet px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_-10px_rgba(150,56,184,0.6)] hover:bg-lavender transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Create Your Custom Order</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onCustomOrder}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-violet px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_24px_-10px_rgba(150,56,184,0.6)] hover:bg-lavender transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Create Your Custom Order</span>
                  </button>
                )}

                <span className="font-script text-xl text-plum-soft">
                  Even curious about prices? Say hello!
                </span>
              </div>
            </div>

            {/* Right Craft Visual */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-[26px] bg-white p-2.5 shadow-lg ring-1 ring-lilac/50">
                  <img
                    src="/images/crochet-world-flatlay.webp"
                    alt="Colourful handmade crochet flowers, purple hearts, bows, yarn balls, and a teddy bear"
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-[20px] object-cover"
                  />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3.5">
                  <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-lilac/40">
                    <img
                      src="/images/products/purple-bow-phone-case.webp"
                      alt="Custom purple and cream bow crochet phone cover"
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-lilac/40">
                    <img
                      src="/images/products/butterfly-crochet-handbag.webp"
                      alt="Custom cream crochet handbag with pink butterfly"
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
