import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import GaneshaScene from '../three/GaneshaScene';
import { weddingConfig } from '../config';

/**
 * Opening Scene – Royal Ganesha Welcome:
 * - Full 3D Lord Ganesha temple entrance with diyas, pillars, petals & incense
 * - Displays "Shree Ganeshay Namah", "With the blessings of Lord Ganesha",
 *   couple names from weddingConfig, and "Open Wedding Invitation" CTA
 * - Starts background music synchronously on user click
 */
export default function Intro({ onOpen, onStartMusic, brideFirst = false }) {
  const [opening, setOpening] = useState(false);

  const first = brideFirst ? weddingConfig.brideName : weddingConfig.groomName;
  const second = brideFirst ? weddingConfig.groomName : weddingConfig.brideName;

  const handleTap = () => {
    if (opening) return;
    setOpening(true);
    onStartMusic?.();

    window.dispatchEvent(
      new CustomEvent('royal-burst', { detail: { type: 'intro' } })
    );

    setTimeout(() => {
      onOpen();
    }, 650);
  };

  return (
    <motion.div
      key="intro-ganesha"
      initial={{ opacity: 1 }}
      animate={opening ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-4 py-6 bg-gradient-to-b from-maroon via-maroon-dark to-maroon-deep min-h-[100dvh] overflow-y-auto"
    >
      <div className="w-full max-w-[400px] royal-card rounded-3xl p-4 sm:p-5 text-center border border-gold/45 shadow-2xl">
        {/* 3D Ganesha Temple Entrance */}
        <div className="rounded-2xl overflow-hidden border border-gold/30 bg-maroon-deep/75 mb-4">
          <GaneshaScene eager />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          <p className="font-script text-3xl text-gold-gradient text-gold-shimmer">
            Shree Ganeshay Namah
          </p>
          <p className="font-gujarati text-xs text-gold-light/90 mt-0.5">
            શ્રી ગણેશાય નમઃ
          </p>
          <p className="font-serif italic text-sm text-gold-pale/80 mt-2">
            With the blessings of Lord Ganesha
          </p>

          <div className="gold-divider w-24 mx-auto my-3" />

          <h1 className="font-script text-4xl sm:text-5xl text-gold-gradient text-gold-shimmer py-1">
            {first} &amp; {second}
          </h1>

          <motion.button
            type="button"
            onClick={handleTap}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            className="btn-shine mt-5 w-full min-h-[50px] px-6 py-3 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light text-maroon-deep font-semibold text-xs uppercase tracking-wider shadow-[0_0_24px_rgba(230,194,120,0.4)] flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-pale"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Wedding Invitation</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
