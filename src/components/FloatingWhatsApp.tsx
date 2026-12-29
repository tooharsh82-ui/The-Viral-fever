import { useEffect, useState, type RefObject } from 'react';
import { SITE } from '../data/site';
import { WhatsAppIcon } from './Icons';

interface FloatingWhatsAppProps {
  avoidRef: RefObject<HTMLDivElement | null>;
}

export function FloatingWhatsApp({ avoidRef }: FloatingWhatsAppProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = avoidRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHidden(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05, rootMargin: '80px 0px 80px 0px' },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [avoidRef]);

  return (
    <a
      href={SITE.whatsappBaseUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SITE.name} on WhatsApp`}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : 0}
      className={`fixed right-5 bottom-5 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.6)] transition-all duration-200 hover:scale-105 hover:bg-[#1FB858] active:scale-95 sm:right-6 sm:bottom-6 ${
        hidden
          ? 'pointer-events-none translate-y-4 opacity-0'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
