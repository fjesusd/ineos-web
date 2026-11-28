import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CockpitSection } from './components/CockpitSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { HeritageSection, SiteFooter } from './components/HeritageFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NewsSection } from './components/NewsSection';
import { VersionsSection } from './components/VersionsSection';
import type { VehicleVersion } from './utils/booking';

export default function App() {
  const [selectedVersion, setSelectedVersion] = useState<VehicleVersion>('fieldmaster');

  const scrollToBooking = () => {
    const target = document.getElementById('agenda');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectVersionAndScroll = (version: VehicleVersion) => {
    setSelectedVersion(version);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#111315]">
      <Navbar onScheduleClick={scrollToBooking} />
      <main>
        <HeroSection onScheduleClick={scrollToBooking} />
        <BookingSection
          selectedVersion={selectedVersion}
          onVersionChange={setSelectedVersion}
        />
        <CapabilitiesSection />
        <ExperienceSection />
        <CockpitSection />
        <VersionsSection
          selectedVersion={selectedVersion}
          onSelectVersion={handleSelectVersionAndScroll}
        />
        <NewsSection />
        <HeritageSection />
        <FaqSection onScheduleClick={scrollToBooking} />
      </main>
      <SiteFooter />
    </div>
  );
}
