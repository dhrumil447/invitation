import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CoupleSection from './components/CoupleSection';
import Families from './components/Families';
import Countdown from './components/Countdown';
import Events from './components/Events';
import Venue from './components/Venue';
import Actions from './components/Actions';
import Footer from './components/Footer';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          audio.muted = true;
          audio.play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    }

    const enableAudioOnFirstInteraction = (event) => {
      const target = event.target;
      const musicControl = target instanceof Element
        && target.closest('button[aria-label="Mute music"], button[aria-label="Play music"]');
      if (musicControl) {
        document.removeEventListener('pointerdown', enableAudioOnFirstInteraction);
        document.removeEventListener('keydown', enableAudioOnFirstInteraction);
        return;
      }

      const audio = audioRef.current;
      if (!audio) return;
      audio.muted = false;
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      document.removeEventListener('pointerdown', enableAudioOnFirstInteraction);
      document.removeEventListener('keydown', enableAudioOnFirstInteraction);
    };
    document.addEventListener('pointerdown', enableAudioOnFirstInteraction, { once: true });
    document.addEventListener('keydown', enableAudioOnFirstInteraction, { once: true });

    return () => {
      document.removeEventListener('pointerdown', enableAudioOnFirstInteraction);
      document.removeEventListener('keydown', enableAudioOnFirstInteraction);
    };
  }, []);

  const handleStartMusic = () => {
    const audio = audioRef.current;
    if (!audio || audioError) return;
    audio.muted = false;
    audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio || audioError) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.muted = false;
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <audio
        ref={audioRef}
        src="/song.m4a"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setAudioError(true)}
      />

      <Navbar
        isPlaying={isPlaying}
        hasAudioError={audioError}
        onToggleMusic={handleToggleMusic}
      />

      <main className="w-full min-h-[100dvh]">
        <Hero onExplore={handleStartMusic} />
        <CoupleSection />
        <Families />
        <Countdown />
        <Events />
        <Venue />
        <Actions />
      </main>

      <Footer />
    </MotionConfig>
  );
}
