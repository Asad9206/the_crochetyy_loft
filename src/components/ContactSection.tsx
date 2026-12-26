import React from 'react';
import { ExternalLink, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { useInView } from '../hooks/useInView';

interface ContactSectionProps {
  onChatWithUs: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onChatWithUs }) => {
  const { ref, inView } = useInView<HTMLElement>();

  const chatMessage =
    "Hi The Crochetyy Loft! ♡ I just visited your website and I'd love to enquire about your handmade crochet creations.";
  const directWaUrl = buildWhatsAppUrl(chatMessage);

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center max-w-2xl mx-auto reveal ${inView ? 'is-visible' : ''}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
            Get In Touch
          </p>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl font-semibold text-plum leading-tight">
            Let&apos;s Create Something{' '}
            <span className="italic font-medium text-violet">Beautiful Together.</span>
          </h2>
          <p className="mt-3 text-base text-plum-soft leading-relaxed">
            Have a question, a special request or an idea for your next handmade gift? We&apos;d love
            to hear from you!
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Three Contact Options */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Instagram */}
            <div
              className={`rounded-[26px] bg-blush-soft/75 border border-blush p-6 flex flex-col justify-between text-center reveal ${
                inView ? 'is-visible' : ''
              }`}
            >
              <div>
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-violet shadow-xs">
                  <Instagram className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-plum">Instagram</h3>
                <p className="mt-1 text-xs font-medium text-violet break-all">
                  {siteConfig.instagramHandle}
                </p>
                <p className="mt-2.5 text-xs text-plum-soft leading-relaxed">
                  Daily reels, new drops, order packaging &amp; instant DM enquiries.
                </p>
              </div>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-violet px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white hover:bg-lavender transition-colors"
              >
                <span>Visit Our Instagram</span>
              </a>
            </div>

            {/* WhatsApp */}
            <div
              className={`rounded-[26px] bg-turquoise-soft/80 border border-turquoise/20 p-6 flex flex-col justify-between text-center reveal reveal-delay-1 ${
                inView ? 'is-visible' : ''
              }`}
            >
              <div>
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-turquoise shadow-xs">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-plum">WhatsApp</h3>
                <p className="mt-1 text-xs font-medium text-turquoise">
                  {directWaUrl ? 'Direct Chat Ready' : 'Order Enquiry'}
                </p>
                <p className="mt-2.5 text-xs text-plum-soft leading-relaxed">
                  Share product names, colour wishes, or custom gift ideas with us.
                </p>
              </div>
              {directWaUrl ? (
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-plum px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-ivory hover:bg-turquoise transition-colors"
                >
                  <span>Chat With Us</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onChatWithUs}
                  className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-plum px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-ivory hover:bg-turquoise transition-colors cursor-pointer"
                >
                  <span>Chat With Us</span>
                </button>
              )}
            </div>

            {/* Google */}
            <div
              className={`rounded-[26px] bg-sage-soft/80 border border-sage/60 p-6 flex flex-col justify-between text-center reveal reveal-delay-2 ${
                inView ? 'is-visible' : ''
              }`}
            >
              <div>
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-plum shadow-xs">
                  <MapPin className="h-5 w-5 text-violet" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-plum">Google</h3>
                <p className="mt-1 text-xs font-medium text-plum-soft">{siteConfig.location}</p>
                <p className="mt-2.5 text-xs text-plum-soft leading-relaxed">
                  Find {siteConfig.brandName} online and explore our presence.
                </p>
              </div>
              <a
                href={siteConfig.googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-plum/30 bg-white px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-plum hover:bg-plum hover:text-ivory transition-colors"
              >
                <span>Find Us on Google</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Official Scannable Instagram QR Code */}
          <div className={`lg:col-span-5 reveal reveal-delay-2 ${inView ? 'is-visible' : ''}`}>
            <div className="mx-auto max-w-sm rounded-[32px] bg-white p-6 sm:p-7 border-2 border-lavender/45 shadow-[0_22px_50px_-24px_rgba(150,56,184,0.28)] text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-violet mb-3">
                <Instagram className="h-3.5 w-3.5" />
                <span>Official Instagram</span>
              </div>

              <div className="mx-auto overflow-hidden rounded-2xl bg-white p-2 ring-1 ring-lilac/60">
                <img
                  src={siteConfig.assets.instagramQr}
                  alt="Scannable QR code for @the_crochetyy_loft Instagram profile"
                  loading="lazy"
                  className="mx-auto w-full max-w-[230px] aspect-square object-contain"
                />
              </div>

              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-plum">
                Scan to Follow Our Journey
              </p>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-script text-xl text-turquoise hover:text-violet transition-colors"
              >
                {siteConfig.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
