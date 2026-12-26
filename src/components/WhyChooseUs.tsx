import React from 'react';
import { Gift, Hand, Heart, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const features = [
  {
    icon: Hand,
    number: '01',
    title: 'Made By Hand',
    description: 'Every creation is carefully handcrafted with attention to detail.',
    tint: 'bg-lilac-soft text-violet',
  },
  {
    icon: Heart,
    number: '02',
    title: 'Made With Love',
    description: 'Each product carries the warmth and charm of handmade craftsmanship.',
    tint: 'bg-blush-soft text-lavender',
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Made Just For You',
    description: 'Personalized designs and thoughtful customization options.',
    tint: 'bg-turquoise-soft text-turquoise',
  },
  {
    icon: Gift,
    number: '04',
    title: 'Gift-Worthy Creations',
    description: 'Beautiful handmade products for friends, loved ones and special occasions.',
    tint: 'bg-sage-soft text-plum',
  },
];

export const WhyChooseUs: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section ref={ref} className="py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-2xl mx-auto reveal ${inView ? 'is-visible' : ''}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
            Our Craft Promise
          </p>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-semibold text-plum leading-tight">
            Why Every Little <span className="italic font-medium text-violet">Stitch Matters</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`group rounded-[26px] bg-ivory border border-lilac/45 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lavender/50 hover:shadow-[0_16px_36px_-22px_rgba(150,56,184,0.25)] reveal ${
                  inView ? 'is-visible' : ''
                }`}
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${feat.tint}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-script text-2xl text-plum-muted/60">{feat.number}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-plum leading-tight">
                  {feat.title}
                </h3>
                <div className="my-3 stitch-divider-sage max-w-[70px]" aria-hidden="true" />
                <p className="text-sm text-plum-soft leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
