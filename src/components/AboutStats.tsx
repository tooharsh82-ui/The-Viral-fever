import { useEffect, useRef, useState } from 'react';
import { Clapperboard, ExternalLink } from 'lucide-react';
import { SITE } from '../data/site';
import { Reveal } from './Reveal';
import { FacebookIcon, InstagramIcon, YouTubeIcon } from './Icons';

export function AboutStats() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [linesVisible, setLinesVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLinesVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLinesVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* About prose */}
          <Reveal className="lg:col-span-6">
            <p className="font-heading text-sm font-semibold tracking-wide text-[#0A7CFF] uppercase">
              About {SITE.shortName}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#12131C] sm:text-4xl">
              {SITE.tagline}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
              {SITE.name} is a reel creator and influencer focused on social media content
              creation and business promotion. He helps local businesses, shops, service
              providers, and brands reach people through engaging reels and promotional videos.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#334155]">
              Whether you need a single promotional reel on Instagram or wider coverage across
              Instagram, Facebook Profile, Facebook Page, and YouTube, every package is simple
              to understand and easy to book directly on WhatsApp.
            </p>

            {/* Platform presence list (Facebook intentionally non-clickable) */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={SITE.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border border-[#DBEAFE] bg-[#F4F8FF] px-4 py-3 transition-colors hover:border-[#0A7CFF] hover:bg-[#DBEAFE]/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <InstagramIcon className="h-5 w-5 shrink-0 text-[#0A7CFF]" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#12131C]">Instagram</p>
                    <p className="truncate text-xs text-[#334155]">{SITE.instagram.handle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#0A7CFF]" aria-hidden="true" />
              </a>

              <a
                href={SITE.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border border-[#DBEAFE] bg-[#F4F8FF] px-4 py-3 transition-colors hover:border-[#0A7CFF] hover:bg-[#DBEAFE]/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <YouTubeIcon className="h-5 w-5 shrink-0 text-[#0A7CFF]" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#12131C]">YouTube</p>
                    <p className="truncate text-xs text-[#334155]">{SITE.youtube.handle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#0A7CFF]" aria-hidden="true" />
              </a>

              <div className="flex min-h-[56px] items-center gap-3 rounded-2xl border border-[#DBEAFE] bg-[#F4F8FF] px-4 py-3">
                <FacebookIcon className="h-5 w-5 shrink-0 text-[#1D4ED8]" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#12131C]">
                    {SITE.facebook.profileLabel}
                  </p>
                  <p className="text-xs text-[#334155]">{SITE.facebook.note}</p>
                </div>
              </div>

              <div className="flex min-h-[56px] items-center gap-3 rounded-2xl border border-[#DBEAFE] bg-[#F4F8FF] px-4 py-3">
                <FacebookIcon className="h-5 w-5 shrink-0 text-[#1D4ED8]" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#12131C]">
                    {SITE.facebook.pageLabel}
                  </p>
                  <p className="text-xs text-[#334155]">{SITE.facebook.note}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Royal-blue diagonal gradient Stats Card (follows reference card style) */}
          <Reveal delayMs={100} className="flex justify-center lg:col-span-6 lg:justify-end">
            <div
              ref={cardRef}
              className="relative w-full max-w-[460px] overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#0A7CFF] p-6 text-white shadow-[0_28px_60px_-18px_rgba(29,78,216,0.45)] sm:p-8"
            >
              {/* Subtle light bloom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-white/10 blur-2xl"
              />

              {/* Top row: rounded icon box left, small pill right */}
              <div className="relative flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                  <Clapperboard className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <span className="rounded-full bg-white/18 px-3.5 py-1.5 font-heading text-[11px] font-semibold tracking-wider text-white uppercase whitespace-nowrap">
                  {SITE.statsCard.badge}
                </span>
              </div>

              {/* Heading */}
              <h3 className="relative mt-6 font-heading text-2xl leading-snug font-bold text-white sm:text-[1.7rem]">
                {SITE.statsCard.heading}
              </h3>

              {/* Three rows with thin white animated decorative line (no percentages) */}
              <div className="relative mt-7 space-y-5">
                {SITE.statsCard.rows.map((row, index) => (
                  <div key={row.label}>
                    <div className="flex items-baseline justify-between gap-4 text-sm sm:text-[15px]">
                      <span className="font-medium text-blue-50">{row.label}</span>
                      <span className="font-mono text-base font-semibold text-white tabular-nums sm:text-lg">
                        {row.value}
                      </span>
                    </div>
                    <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/25">
                      <div
                        style={{
                          transitionDelay: `${index * 130}ms`,
                        }}
                        className={`stat-line-fill h-full w-full rounded-full bg-white ${
                          linesVisible ? 'is-visible' : ''
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom inner box with green dot */}
              <div className="relative mt-8 flex items-center gap-3 rounded-2xl bg-white/12 px-4 py-3.5 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#25D366]"
                />
                <p className="text-sm font-medium text-white">
                  {SITE.availabilityCardLabel}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
