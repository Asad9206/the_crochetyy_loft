import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md shadow-[0_6px_28px_-14px_rgba(64,52,71,0.22)] border-b border-lilac/45'
          : 'bg-cream/85 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Original Logo (preserved untouched) */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-turquoise rounded-full"
          aria-label="The Crochetyy Loft Home"
        >
          <img
            src={siteConfig.assets.logo}
            alt="The Crochetyy Loft original circular logo"
            className="h-12 w-12 sm:h-13 sm:w-13 rounded-full object-cover shadow-sm ring-1 ring-lilac/60 transition-transform duration-300 group-hover:scale-[1.04]"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-plum">
              {siteConfig.brandName}
            </span>
            <span className="font-script text-sm sm:text-base text-turquoise -mt-0.5">
              {siteConfig.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-[13px] font-medium uppercase tracking-[0.09em] text-plum-soft hover:text-violet transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#collections"
            className="inline-flex items-center justify-center rounded-full bg-violet px-5 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-white shadow-[0_8px_20px_-8px_rgba(150,56,184,0.55)] hover:bg-lavender transition-colors"
          >
            Explore Collection
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full text-plum hover:bg-lilac-soft transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-20 z-30 transition-all duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-plum/30 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <nav
          aria-label="Mobile navigation"
          className={`relative bg-ivory border-b border-lilac/60 shadow-xl px-6 py-7 transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <ul className="flex flex-col divide-y divide-dashed divide-lavender/20">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 text-base font-medium text-plum hover:text-violet transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="text-turquoise/70 text-sm" aria-hidden="true">
                    ♡
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href="#collections"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-violet px-6 py-3.5 text-sm font-medium uppercase tracking-[0.09em] text-white shadow-sm hover:bg-lavender transition-colors"
            >
              Explore Collection
            </a>
            <p className="text-center text-xs text-plum-muted">
              {siteConfig.location} · {siteConfig.shipping} Delivery
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
};
