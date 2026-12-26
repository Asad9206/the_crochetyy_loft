import React from 'react';
import { ArrowDownRight, Heart, Sparkles } from 'lucide-react';
import { HeroAnimation } from './HeroAnimation';

interface HeroSectionProps {
  onCustomOrder: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onCustomOrder }) => {
  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-blush-soft border border-blush px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-violet mb-6">
              <Heart className="h-3 w-3 fill-lavender text-lavender" />
              <span>Handmade With Love</span>
            </div>

            <h1 className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.15rem] font-semibold leading-[1.06] text-plum">
              Every Stitch <span className="italic font-medium text-violet">Tells a Story.</span>
            </h1>

            <p className="mt-5 font-script text-2xl sm:text-[1.8rem] text-turquoise leading-snug">
              Little Threads, Big Love. Beautifully Handmade Just for You.
            </p>

            <p className="mt-4 max-w-lg mx-auto lg:mx-0 text-[15px] sm:text-base text-plum-soft leading-relaxed">
              Discover a world of adorable handmade crochet creations, thoughtfully crafted to make
              every moment and every gift a little more special.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href="#collections"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-violet px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_26px_-10px_rgba(150,56,184,0.65)] hover:bg-lavender transition-all duration-200"
              >
                <span>Explore Collection</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onCustomOrder}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-violet/35 bg-ivory px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-plum hover:bg-lilac-soft hover:border-violet transition-all duration-200 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-turquoise" />
                <span>Customize Your Own</span>
              </button>
            </div>

            {/* Subtle handcrafted detail strip */}
            <div className="mt-8 pt-6 border-t border-dashed border-lavender/30 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-plum-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
                Pocket-friendly gifts from ₹49
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                Pan India shipping
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-lavender" />
                Custom colours &amp; designs
              </span>
            </div>
          </div>

          {/* Right Animated Crochet Showcase */}
          <div className="lg:col-span-7">
            <HeroAnimation />
          </div>
        </div>
      </div>
    </section>
  );
};
