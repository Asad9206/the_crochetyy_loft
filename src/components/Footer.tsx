import React, { useState } from 'react';
import { ArrowUp, Instagram, MapPin, MessageCircle, X } from 'lucide-react';
import { categories } from '../data/categories';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';

interface FooterProps {
  onChatWithUs: () => void;
}

const policyLabels = [
  'Privacy Policy',
  'Terms & Conditions',
  'Shipping Policy',
  'Cancellation and Return Policy',
] as const;

export const Footer: React.FC<FooterProps> = ({ onChatWithUs }) => {
  const [selectedPolicy, setSelectedPolicy] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();
  const displayYear = currentYear < 2026 ? 2026 : currentYear;

  const directWaUrl = buildWhatsAppUrl(
    'Hi The Crochetyy Loft! ♡ I have a question about your handmade crochet products.'
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-plum text-cream/90 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-dashed border-lilac/25">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src={siteConfig.assets.logo}
                alt="The Crochetyy Loft original circular logo"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-lilac/50"
              />
              <div>
                <p className="font-serif text-2xl font-semibold text-white leading-none">
                  {siteConfig.brandName}
                </p>
                <p className="font-script text-lg text-lilac mt-0.5">{siteConfig.tagline}</p>
              </div>
            </a>

            <p className="mt-4 max-w-xs text-sm text-cream/75 leading-relaxed">
              Thoughtfully handmade, beautifully personal. Bringing a little more love to every
              stitch.
            </p>

            <div className="mt-5 space-y-1.5 text-xs text-cream/70">
              <p>Handmade crochet creations · Customized orders</p>
              <p>Pan-India delivery · Prepaid orders only</p>
              <p>Instagram &amp; WhatsApp enquiries</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-xl font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-lilac transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-xl font-semibold text-white mb-4">Shop Categories</h3>
            <ul className="space-y-2.5 text-sm text-cream/75">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#cat-${cat.id}`}
                    className="hover:text-lilac transition-colors"
                  >
                    {cat.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-xl font-semibold text-white mb-4">Connect With Us</h3>
            <ul className="space-y-3 text-sm text-cream/80">
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-lilac transition-colors"
                >
                  <Instagram className="h-4 w-4 text-lilac" />
                  <span>Instagram ({siteConfig.instagramHandle})</span>
                </a>
              </li>
              <li>
                {directWaUrl ? (
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-lilac transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-turquoise-soft" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onChatWithUs}
                    className="inline-flex items-center gap-2.5 hover:text-lilac transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-turquoise-soft" />
                    <span>WhatsApp Enquiry</span>
                  </button>
                )}
              </li>
              <li>
                <a
                  href={siteConfig.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-lilac transition-colors"
                >
                  <MapPin className="h-4 w-4 text-blush" />
                  <span>Google · {siteConfig.location}</span>
                </a>
              </li>
            </ul>

            <h4 className="font-serif text-lg font-semibold text-white mt-7 mb-2.5">
              Policies
            </h4>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-cream/65">
              {policyLabels.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => setSelectedPolicy(label)}
                    className="hover:text-lilac underline underline-offset-4 decoration-lilac/30 cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-xs text-cream/75">
              &copy; {displayYear} {siteConfig.brandName}. All Rights Reserved.
            </p>
            <p className="font-script text-lg text-lilac mt-0.5">
              Handcrafted with ♡, one stitch at a time.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-full border border-lilac/30 bg-white/8 px-4 py-2 text-xs font-medium text-cream hover:bg-violet hover:border-violet transition-colors cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>

      {/* Policy Info Dialog (never invents unapproved legal commitments) */}
      {selectedPolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum/60 backdrop-blur-[3px] p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPolicy(null)}
        >
          <div
            className="animate-modal-in relative w-full max-w-md rounded-3xl bg-ivory text-plum p-6 sm:p-8 shadow-2xl border border-lilac/60"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPolicy(null)}
              aria-label="Close policy notice"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-plum-soft hover:bg-blush-soft cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-serif text-3xl font-semibold text-plum">{selectedPolicy}</h3>
            <p className="mt-3 text-sm text-plum-soft leading-relaxed">
              The official <strong>{selectedPolicy}</strong> document for {siteConfig.brandName}{' '}
              will be published here once approved by the business owner. For any immediate
              questions about Pan-India shipping, prepaid orders, or custom creations, please reach
              out directly on Instagram ({siteConfig.instagramHandle}).
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-violet px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white hover:bg-lavender transition-colors"
              >
                Ask on Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
