import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutStats } from './components/AboutStats';
import { FeaturedReels } from './components/FeaturedReels';
import { Services } from './components/Services';
import { PriceComparison } from './components/PriceComparison';
import { HowItWorks } from './components/HowItWorks';
import { BookingForm } from './components/BookingForm';
import { ContactFooter } from './components/ContactFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>('short-video');
  const submitAreaRef = useRef<HTMLDivElement>(null);

  const handleSelectPackage = (packageId: string) => {
    setSelectedPackageId(packageId);
    const bookingSection = document.getElementById('book');
    if (bookingSection) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      bookingSection.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    window.setTimeout(() => {
      const packageSelect = document.getElementById('booking-package');
      if (packageSelect instanceof HTMLSelectElement) {
        packageSelect.focus({ preventScroll: true });
      }
    }, 450);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#334155]">
      <Navbar />
      <main>
        <Hero />
        <AboutStats />
        <FeaturedReels />
        <Services onSelectPackage={handleSelectPackage} />
        <PriceComparison onSelectPackage={handleSelectPackage} />
        <HowItWorks />
        <BookingForm
          selectedPackageId={selectedPackageId}
          onChangePackageId={setSelectedPackageId}
          submitAreaRef={submitAreaRef}
        />
      </main>
      <ContactFooter />
      <FloatingWhatsApp avoidRef={submitAreaRef} />
    </div>
  );
}
