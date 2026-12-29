import { ExternalLink, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from './Icons';

export function ContactFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#12131C] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-5">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-white">
              {SITE.name}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#60A5FA]">{SITE.role}</p>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-300">
              {SITE.tagline}
            </p>
            <p className="mt-2 text-sm text-slate-400">{SITE.secondaryTagline}</p>

            {/* Primary direct contact actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0A7CFF] px-5 font-heading text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call {SITE.phoneDisplay}</span>
              </a>

              <a
                href={SITE.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-5 font-heading text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1FB858]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Promotion platforms */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-sm font-semibold tracking-wide text-slate-200 uppercase">
              Promotion Platforms
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={SITE.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-3 text-sm text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  <InstagramIcon className="h-5 w-5 shrink-0 text-[#60A5FA]" />
                  <span>Instagram ({SITE.instagram.handle})</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-3 text-sm text-slate-200 transition-colors hover:text-[#60A5FA]"
                >
                  <YouTubeIcon className="h-5 w-5 shrink-0 text-[#60A5FA]" />
                  <span>YouTube ({SITE.youtube.handle})</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                </a>
              </li>
              <li className="flex min-h-[40px] items-center gap-3 text-sm text-slate-400">
                <FacebookIcon className="h-5 w-5 shrink-0 text-slate-500" />
                <span>
                  {SITE.facebook.profileLabel} — {SITE.facebook.note}
                </span>
              </li>
              <li className="flex min-h-[40px] items-center gap-3 text-sm text-slate-400">
                <FacebookIcon className="h-5 w-5 shrink-0 text-slate-500" />
                <span>
                  {SITE.facebook.pageLabel} — {SITE.facebook.note}
                </span>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold tracking-wide text-slate-200 uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1">
              {SITE.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left sm:text-sm">
          <p>
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
