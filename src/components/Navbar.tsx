import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE } from '../data/site';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? 'border-b border-[#DBEAFE] shadow-[0_6px_24px_-12px_rgba(10,124,255,0.18)]'
          : 'border-b border-[#EFF6FF]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Brand logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-heading text-base font-bold tracking-tight text-[#12131C] whitespace-nowrap shrink-0 sm:text-lg"
        >
          {SITE.name}
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex lg:items-center lg:gap-1 xl:gap-2"
        >
          {SITE.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-2.5 py-2 text-sm font-medium text-[#334155] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F4F8FF] hover:text-[#0A7CFF] xl:px-3"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#book"
            onClick={handleLinkClick}
            className="hidden lg:inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0A7CFF] px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_20px_-8px_rgba(10,124,255,0.6)] transition-all duration-200 hover:bg-[#1D4ED8] active:scale-[0.98]"
          >
            Book Now
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DBEAFE] bg-[#F4F8FF] text-[#12131C] transition-colors hover:bg-[#DBEAFE] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-nav-menu"
        className={`overflow-hidden border-t border-[#DBEAFE] bg-white transition-all duration-200 lg:hidden ${
          menuOpen ? 'max-h-[560px] opacity-100' : 'max-h-0 border-t-transparent opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <ul className="grid grid-cols-1 gap-1">
            {SITE.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium text-[#12131C] transition-colors hover:bg-[#F4F8FF] hover:text-[#0A7CFF]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[#EFF6FF] pt-3 pb-1">
            <a
              href="#book"
              onClick={handleLinkClick}
              className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#0A7CFF] px-6 text-base font-semibold text-white shadow-[0_10px_24px_-10px_rgba(10,124,255,0.65)] transition-colors hover:bg-[#1D4ED8] active:scale-[0.99]"
            >
              Book Now
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
