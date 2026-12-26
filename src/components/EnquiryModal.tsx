import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Heart, Instagram, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';

export interface EnquiryRequest {
  title: string;
  subtitle?: string;
  message: string;
}

interface EnquiryModalProps {
  request: EnquiryRequest | null;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ request, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!request) return;
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [request, onClose]);

  if (!request) return null;

  const waUrl = buildWhatsAppUrl(request.message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(request.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = request.message;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum/45 backdrop-blur-[3px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative w-full max-w-md rounded-3xl bg-ivory border border-lilac/70 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry dialog"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-plum-soft hover:bg-blush-soft hover:text-violet transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-lilac-soft px-3 py-1 text-xs font-medium text-violet">
          <Heart className="h-3.5 w-3.5 fill-lavender text-lavender" />
          <span>Handmade Enquiry</span>
        </div>

        <h3 id="enquiry-modal-title" className="font-serif text-3xl font-semibold text-plum leading-tight">
          {request.title}
        </h3>
        {request.subtitle && <p className="mt-1.5 text-sm text-plum-soft">{request.subtitle}</p>}

        <div className="mt-5 rounded-2xl bg-cream border border-dashed border-lavender/40 p-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-plum-muted mb-2">
            Your Ready-to-Send Message
          </p>
          <p className="text-sm text-plum leading-relaxed whitespace-pre-line">{request.message}</p>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-violet px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-lavender transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Open in WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          ) : (
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-violet px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-lavender transition-colors"
            >
              <Instagram className="h-4 w-4" />
              <span>Copy &amp; DM on Instagram</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-lavender/40 bg-white px-5 py-2.5 text-sm font-medium text-plum hover:bg-lilac-soft hover:border-violet transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-turquoise" />
                <span className="text-turquoise">Message Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-violet" />
                <span>Copy Message</span>
              </>
            )}
          </button>
        </div>

        {!waUrl && (
          <p className="mt-4 text-center text-xs text-plum-muted leading-relaxed">
            Currently accepting orders directly via Instagram DM ({siteConfig.instagramHandle}). Add your WhatsApp number in{' '}
            <code className="rounded bg-lilac-soft px-1.5 py-0.5 text-[11px] text-violet">siteConfig.ts</code> to enable instant WhatsApp chat.
          </p>
        )}
      </div>
    </div>
  );
};
