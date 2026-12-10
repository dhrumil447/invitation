import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../config';

/**
 * Top scroll-progress bar + sleek clickable marketing/agency banner
 * that links directly to WhatsApp for lead generation.
 */
export default function MarketingBar() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();
  const { marketing } = weddingConfig;

  const waUrl = marketing?.enabled
    ? `https://wa.me/${marketing.whatsappNumber}?text=${encodeURIComponent(
        marketing.prefillMessage
      )}`
    : null;

  return (
    <>
      {/* 2px Gold Scroll Progress Indicator */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-gold-dark via-gold-light to-gold z-50 pointer-events-none"
        />
      )}

      {/* Sleek Clickable Marketing Bar */}
      {marketing?.enabled && (
        <div className="w-full flex justify-center pt-1 pb-2 px-3 relative z-30">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-[430px] rounded-full royal-card border border-gold/35 px-3.5 py-2 flex items-center justify-center gap-2 text-[11px] text-gold-pale/90 hover:border-gold transition text-center"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
            <span className="truncate">
              Crafted by{' '}
              <strong className="text-gold-light font-semibold">
                {marketing.brandName}
              </strong>{' '}
              &bull; Get Yours &rarr;
            </span>
          </a>
        </div>
      )}
    </>
  );
}
