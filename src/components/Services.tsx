import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES } from '../data/services';
import { Reveal } from './Reveal';

interface ServicesProps {
  onSelectPackage: (packageId: string) => void;
}

export function Services({ onSelectPackage }: ServicesProps) {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold tracking-wide text-[#0A7CFF] uppercase">
            Services &amp; Packages
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#12131C] sm:text-4xl">
            Clear Promotion Packages
          </h2>
          <p className="mt-3 text-base text-[#334155]">
            Choose the video format that fits your business goal, then book directly on
            WhatsApp.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {PACKAGES.map((pkg, index) => (
            <Reveal key={pkg.id} delayMs={index * 70} className="flex">
              <article
                className={`relative flex w-full flex-col rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-8 ${
                  pkg.popular
                    ? 'border-2 border-[#0A7CFF] bg-[#F4F8FF] shadow-[0_22px_50px_-18px_rgba(10,124,255,0.32)]'
                    : 'border border-[#DBEAFE] bg-white shadow-[0_14px_34px_-18px_rgba(18,19,28,0.12)]'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 left-6 rounded-full bg-[#0A7CFF] px-4 py-1 font-heading text-xs font-semibold text-white shadow-[0_8px_20px_-8px_rgba(10,124,255,0.65)] sm:left-8">
                    Most Popular
                  </span>
                )}

                <h3 className="font-heading text-xl font-bold text-[#12131C] sm:text-2xl">
                  {pkg.name}
                </h3>

                <div className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span className="font-heading text-3xl font-bold tracking-tight text-[#0A7CFF] tabular-nums sm:text-[2.15rem]">
                    {pkg.price}
                  </span>
                  <span className="text-sm font-medium text-[#334155]">{pkg.unit}</span>
                </div>

                <p className="mt-4 text-sm font-medium text-[#12131C] sm:text-[15px]">
                  {pkg.summary}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#334155]">{pkg.bestFor}</p>

                <ul className="mt-6 space-y-3 border-t border-[#DBEAFE] pt-5 text-sm text-[#334155]">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[#1D4ED8]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {pkg.note && (
                  <p className="mt-5 rounded-2xl bg-[#F4F8FF] px-4 py-3 text-xs leading-relaxed font-medium text-[#1D4ED8] border border-[#DBEAFE]">
                    {pkg.note}
                  </p>
                )}

                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id)}
                    className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 font-heading text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${
                      pkg.popular
                        ? 'bg-[#0A7CFF] text-white shadow-[0_12px_26px_-10px_rgba(10,124,255,0.6)] hover:bg-[#1D4ED8]'
                        : 'bg-[#12131C] text-white hover:bg-[#0A7CFF]'
                    }`}
                  >
                    <span className="whitespace-nowrap">Choose this package</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
