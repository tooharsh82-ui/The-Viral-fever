import { CheckCircle2, Clapperboard, MessageCircle, Rocket } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';
import { Reveal } from './Reveal';

const STEP_ICONS = [MessageCircle, CheckCircle2, Clapperboard, Rocket];

export function HowItWorks() {
  return (
    <section id="process" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="font-heading text-sm font-semibold tracking-wide text-[#0A7CFF] uppercase">
            Simple Steps
          </p>
          <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#12131C] sm:text-3xl">
            How Booking Works
          </h2>
        </Reveal>

        <Reveal delayMs={60} className="mt-10 sm:mt-12">
          <ol className="relative grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-6">
            {/* Horizontal dashed connector line on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-9 right-[12.5%] left-[12.5%] hidden border-t-2 border-dashed border-[#93C5FD] md:block"
            />

            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? Rocket;
              return (
                <li
                  key={item.step}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Circular vector node with step number badge */}
                  <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full border-4 border-[#F4F8FF] bg-gradient-to-br from-[#0A7CFF] to-[#1D4ED8] text-white shadow-[0_12px_26px_-10px_rgba(10,124,255,0.5)] sm:h-[76px] sm:w-[76px]">
                    <Icon className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                    <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#12131C] font-mono text-xs font-bold text-white tabular-nums">
                      {item.step}
                    </span>
                  </div>

                  <p className="mt-3 font-heading text-[11px] font-semibold tracking-wider text-[#0A7CFF] uppercase">
                    Step {item.step}
                  </p>
                  <h3 className="mt-0.5 font-heading text-sm font-bold text-[#12131C] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#334155] sm:text-sm">
                    {item.subtitle}
                  </p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
