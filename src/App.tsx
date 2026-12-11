import { useEffect, useState } from 'react';
import { AmbientParticles } from './components/AmbientParticles';
import { ClosingSection } from './components/ClosingSection';
import { ContactSection } from './components/ContactSection';
import { Countdown } from './components/Countdown';
import { DuaLanternSection } from './components/DuaLanternSection';
import { EventsSection } from './components/EventsSection';
import { FamilySection } from './components/FamilySection';
import { HeroInvitation } from './components/HeroInvitation';
import { MusicControl } from './components/MusicControl';
import { OpeningGate } from './components/OpeningGate';
import { VenueSection } from './components/VenueSection';
import { ambientMusic } from './utils/ambientMusic';

export function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Lock page scroll until the invitation gate is opened
  useEffect(() => {
    document.body.classList.toggle('scroll-locked', !isOpened);
    return () => {
      document.body.classList.remove('scroll-locked');
    };
  }, [isOpened]);

  // Smooth scroll reveal for sections
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('.reveal');
    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Stop audio cleanly if the component unmounts
  useEffect(() => {
    return () => {
      ambientMusic.stop();
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    const started = ambientMusic.start();
    setIsMusicPlaying(started);
  };

  const handleToggleMusic = () => {
    const playing = ambientMusic.toggle();
    setIsMusicPlaying(playing);
  };

  return (
    <div className="page-shell">
      <OpeningGate isOpen={isOpened} onOpen={handleOpenInvitation} />
      <AmbientParticles />

      <main>
        <HeroInvitation />
        <Countdown />
        <EventsSection />
        <VenueSection />
        <FamilySection />
        <ContactSection />
        <DuaLanternSection />
      </main>

      <ClosingSection />

      {isOpened && (
        <MusicControl isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
      )}
    </div>
  );
}

export default App;
