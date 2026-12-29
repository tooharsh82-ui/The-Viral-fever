import { useState } from 'react';
import { ArrowRight, Play, Sparkles, Video } from 'lucide-react';
import { SITE } from '../data/site';

type PhotoSourceState = 'png' | 'jpg' | 'fallback';

export function Hero() {
  const [photoState, setPhotoState] = useState<PhotoSourceState>('png');

  const handlePhotoError = () => {
    setPhotoState((current) => (current === 'png' ? 'jpg' : 'fallback'));
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F4F8FF] py-12 sm:py-16 lg:py-24"
    >
      {/* Top-right soft light-blue sweeping gradient wave (matches banner reference) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 500"
        fill="none"
        className="pointer-events-none absolute -top-12 right-0 h-[280px] w-[420px] sm:h-[380px] sm:w-[620px] lg:h-[500px] lg:w-[820px]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="heroWaveTop" x1="150" y1="300" x2="780" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        <path
          d="M120 260C280 180 420 250 560 155C655 90 725 35 760 -20H820V55C775 145 695 225 565 275C410 335 280 285 155 360L120 260Z"
          fill="url(#heroWaveTop)"
        />
        <path
          d="M210 190C340 120 490 155 615 70C680 26 720 -15 740 -50H820V10C770 85 690 160 580 205C445 260 320 220 210 280V190Z"
          fill="#DBEAFE"
          fillOpacity="0.45"
        />
      </svg>

      {/* Bottom-left soft light-blue sweeping gradient wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 300"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 h-[150px] w-[260px] sm:h-[220px] sm:w-[420px] lg:h-[260px] lg:w-[540px]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="heroWaveBottom" x1="0" y1="300" x2="480" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.58" />
            <stop offset="65%" stopColor="#BFDBFE" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0 90C115 110 215 170 335 245C385 276 445 292 520 300H0V90Z"
          fill="url(#heroWaveBottom)"
        />
        <path
          d="M0 155C95 170 185 220 285 280C310 295 335 300 365 300H0V155Z"
          fill="#3B82F6"
          fillOpacity="0.2"
        />
      </svg>

      {/* Small dot grids in top-left and bottom-right corners */}
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute top-6 left-4 h-20 w-24 opacity-80 sm:top-10 sm:left-8 sm:h-24 sm:w-28"
      />
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute right-4 bottom-6 h-20 w-24 opacity-80 sm:right-10 sm:bottom-10 sm:h-24 sm:w-28"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column (first on mobile): Circular blue portrait with floating badges */}
          <div className="flex justify-center lg:col-span-6 lg:justify-start">
            <div className="relative mx-auto w-full max-w-[300px] px-2 pt-8 pb-10 sm:max-w-[390px] sm:pt-6 sm:pb-8 lg:mx-0 lg:max-w-[440px]">
              {/* Main solid-blue circle with thick white ring */}
              <div className="relative aspect-square w-full overflow-hidden rounded-full border-[10px] border-white bg-[#0A7CFF] shadow-[0_26px_60px_-18px_rgba(10,124,255,0.42)] sm:border-[12px]">
                {photoState === 'png' && (
                  <img
                    src="./profile.png"
                    alt={`${SITE.name}, Reel Creator and Influencer`}
                    onError={handlePhotoError}
                    className="h-full w-full origin-[64%_14%] scale-[1.34] object-cover object-top"
                  />
                )}
                {photoState === 'jpg' && (
                  <img
                    src="./profile.jpg"
                    alt={`${SITE.name}, Reel Creator and Influencer`}
                    onError={handlePhotoError}
                    className="h-full w-full object-cover object-[35%_20%] scale-[1.06]"
                  />
                )}
                {photoState === 'fallback' && (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A7CFF] via-[#1D4ED8] to-[#0A7CFF] px-6 text-center text-white">
                    <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/40 bg-white/15 shadow-inner sm:h-24 sm:w-24">
                      <Video className="h-9 w-9 text-white sm:h-11 sm:w-11" aria-hidden="true" />
                    </div>
                    <p className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      RSZ
                    </p>
                    <p className="mt-1 text-xs font-medium text-white/90 sm:text-sm">
                      {SITE.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/75 sm:text-xs">
                      Add profile.png in public/
                    </p>
                  </div>
                )}
              </div>

              {/* Floating dark card at the circle's top left */}
              <div className="hero-float-slow absolute top-1 left-0 z-20 rounded-2xl bg-[#12131C] px-4 py-3 text-left text-white shadow-[0_18px_36px_-12px_rgba(18,19,28,0.45)] sm:top-6 sm:-left-3 sm:px-5 sm:py-3.5">
                <p className="font-heading text-2xl leading-none font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                  {SITE.instagram.followers}
                </p>
                <p className="mt-1 text-[11px] font-medium text-slate-200 whitespace-nowrap sm:text-xs">
                  Instagram Followers
                </p>
              </div>

              {/* Floating white pill with blue border at the circle's bottom right */}
              <div className="hero-float-delayed absolute right-0 bottom-1 z-20 inline-flex max-w-[calc(100%-0.5rem)] items-center gap-2 rounded-full border-2 border-[#0A7CFF] bg-white px-3.5 py-2 text-[#12131C] shadow-[0_14px_30px_-10px_rgba(10,124,255,0.3)] sm:right-[-4px] sm:bottom-5 sm:px-5 sm:py-2.5">
                <Sparkles
                  className="h-4 w-4 shrink-0 text-[#0A7CFF]"
                  aria-hidden="true"
                />
                <span className="truncate font-heading text-xs font-semibold sm:text-sm">
                  {SITE.secondaryTagline}
                </span>
              </div>
            </div>
          </div>

          {/* Right column (second on mobile, centered on mobile): Intro text & CTAs */}
          <div className="text-center lg:col-span-6 lg:text-left">
            {/* Availability pill with blue dot */}
            <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#0A7CFF] bg-white px-4 py-1.5 shadow-[0_6px_20px_-8px_rgba(10,124,255,0.28)] sm:px-5 sm:py-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0A7CFF]"
              />
              <span className="font-heading text-xs font-semibold text-[#12131C] whitespace-nowrap sm:text-sm">
                {SITE.availabilityLabel}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-[2.35rem] leading-[1.12] font-bold tracking-tight text-[#12131C] sm:text-5xl lg:text-[3.75rem]">
              Hi, I&apos;m{' '}
              <span className="text-[#0A7CFF]">{SITE.shortName}</span>
            </h1>

            <p className="mt-3 font-heading text-base font-semibold text-[#12131C] sm:text-xl">
              {SITE.name} <span className="text-[#0A7CFF]">|</span> {SITE.role}
            </p>

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg lg:mx-0">
              {SITE.tagline}
            </p>

            {/* Primary & secondary CTAs */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
              <a
                href="#book"
                className="group inline-flex min-h-[52px] w-full max-w-[280px] items-center justify-between gap-4 rounded-full bg-[#12131C] py-2 pr-2 pl-6 font-heading text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(18,19,28,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e2030] active:translate-y-0 sm:w-auto sm:max-w-none sm:text-base"
              >
                <span className="whitespace-nowrap">Book Promotion</span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0A7CFF] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#reels"
                className="inline-flex min-h-[52px] w-full max-w-[280px] items-center justify-center gap-2 rounded-full border-2 border-[#0A7CFF] bg-white px-6 font-heading text-sm font-semibold text-[#12131C] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DBEAFE]/60 active:translate-y-0 sm:w-auto sm:max-w-none sm:text-base"
              >
                <Play className="h-4 w-4 shrink-0 text-[#0A7CFF]" aria-hidden="true" />
                <span className="whitespace-nowrap">Watch Reels</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
