import { Check, Minus } from 'lucide-react';
import { PACKAGES, PLATFORMS } from '../data/services';
import { Reveal } from './Reveal';

interface PriceComparisonProps {
  onSelectPackage: (packageId: string) => void;
}

export function PriceComparison({ onSelectPackage }: PriceComparisonProps) {
  return (
    <section id="pricing" className="bg-[#F4F8FF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold tracking-wide text-[#0A7CFF] uppercase">
            Price Comparison
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#12131C] sm:text-4xl">
            Compare Packages Side by Side
          </h2>
          <p className="mt-3 text-base text-[#334155]">
            See which promotion platforms are included in each package.
          </p>
        </Reveal>

        {/* Mobile stacked cards */}
        <div className="mt-10 space-y-4 md:hidden">
          {PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delayMs={idx * 60}>
              <article
                className={`rounded-3xl bg-white p-5 ${
                  pkg.popular
                    ? 'border-2 border-[#0A7CFF] shadow-[0_18px_40px_-18px_rgba(10,124,255,0.28)]'
                    : 'border border-[#DBEAFE] shadow-[0_10px_28px_-16px_rgba(18,19,28,0.1)]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#12131C]">
                      {pkg.name}
                    </h3>
                    <p className="mt-1 font-heading text-xl font-bold text-[#0A7CFF] tabular-nums">
                      {pkg.price}{' '}
                      <span className="font-body text-xs font-medium text-[#334155]">
                        {pkg.unit}
                      </span>
                    </p>
                  </div>
                  {pkg.popular && (
                    <span className="rounded-full bg-[#DBEAFE] px-3 py-1 font-heading text-[11px] font-semibold text-[#1D4ED8] whitespace-nowrap shrink-0">
                      Most Popular
                    </span>
                  )}
                </div>

                <ul className="mt-4 divide-y divide-[#EFF6FF] border-t border-[#EFF6FF]">
                  {PLATFORMS.map((platform) => {
                    const included = pkg.platforms[platform.key as keyof typeof pkg.platforms];
                    return (
                      <li
                        key={platform.key}
                        className="flex min-h-[44px] items-center justify-between py-2 text-sm"
                      >
                        <span className="font-medium text-[#334155]">{platform.label}</span>
                        {included ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8]">
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Included</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-slate-400">
                            <Minus className="h-4 w-4" aria-hidden="true" />
                            <span className="sr-only">Not included</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.id)}
                  className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#0A7CFF] bg-[#F4F8FF] px-5 font-heading text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#0A7CFF] hover:text-white"
                >
                  Select {pkg.shortName}
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Desktop comparison table */}
        <Reveal className="mt-10 hidden overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white shadow-[0_18px_45px_-20px_rgba(10,124,255,0.2)] md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DBEAFE] bg-[#12131C] text-white">
                  <th scope="col" className="px-6 py-4 font-heading text-sm font-semibold">
                    Package
                  </th>
                  <th scope="col" className="px-5 py-4 font-heading text-sm font-semibold">
                    Price
                  </th>
                  {PLATFORMS.map((platform) => (
                    <th
                      key={platform.key}
                      scope="col"
                      className="px-4 py-4 text-center font-heading text-sm font-semibold whitespace-nowrap"
                    >
                      {platform.label}
                    </th>
                  ))}
                  <th scope="col" className="px-6 py-4 text-right font-heading text-sm font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF6FF]">
                {PACKAGES.map((pkg) => (
                  <tr
                    key={pkg.id}
                    className={pkg.popular ? 'bg-[#F4F8FF]/80' : 'bg-white'}
                  >
                    <td className="px-6 py-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-heading text-base font-semibold text-[#12131C]">
                          {pkg.name}
                        </span>
                        {pkg.popular && (
                          <span className="rounded-full bg-[#DBEAFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8] whitespace-nowrap">
                            Most Popular
                          </span>
                        )}
                      </div>
                      {pkg.note && (
                        <p className="mt-1 text-xs text-[#334155]">{pkg.note}</p>
                      )}
                    </td>
                    <td className="px-5 py-5 whitespace-nowrap">
                      <span className="font-heading text-lg font-bold text-[#0A7CFF] tabular-nums">
                        {pkg.price}
                      </span>
                      <span className="block text-xs text-[#334155]">{pkg.unit}</span>
                    </td>
                    {PLATFORMS.map((platform) => {
                      const included = pkg.platforms[platform.key as keyof typeof pkg.platforms];
                      return (
                        <td key={platform.key} className="px-4 py-5 text-center">
                          {included ? (
                            <span
                              className="mx-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#DBEAFE] text-[#1D4ED8]"
                              title={`${platform.label} included`}
                            >
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span className="sr-only">Included</span>
                            </span>
                          ) : (
                            <span
                              className="mx-auto inline-flex h-8 w-8 items-center justify-center text-slate-400"
                              title={`${platform.label} not included`}
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                              <span className="sr-only">Not included</span>
                            </span>
                          )}
                        </td>
                      );
                    })}
                    <td className="px-6 py-5 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectPackage(pkg.id)}
                        className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-5 font-heading text-sm font-semibold whitespace-nowrap transition-colors ${
                          pkg.popular
                            ? 'bg-[#0A7CFF] text-white hover:bg-[#1D4ED8]'
                            : 'bg-[#12131C] text-white hover:bg-[#0A7CFF]'
                        }`}
                      >
                        Choose
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
