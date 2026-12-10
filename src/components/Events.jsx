import { motion } from 'framer-motion';
import {
  BaraatArt,
  HaldiArt,
  MehendiArt,
  SangeetArt,
  ShubhVivahArt,
} from './AnimatedScenes';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

export default function Events() {
  const mehendi = weddingConfig.events[0] || {
    name: 'Mehendi',
    date: '07 February 2027',
    time: '11:00 AM Onwards',
    venue: weddingConfig.venueAddress,
  };
  const haldiSangeet = weddingConfig.events[1] || {
    name: 'Haldi & Sangeet',
    date: '08 February 2027',
    time: '10:00 AM Onwards',
    venue: weddingConfig.venueAddress,
  };
  const vivah = weddingConfig.events[2] || {
    name: 'Baraat & Shubh Vivah',
    date: '09 February 2027',
    time: weddingConfig.eventTime,
    venue: weddingConfig.venueAddress,
  };

  return (
    <section id="events" className="ivory-paper py-20 px-5 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="text-center mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-stone mb-3">
            The Itinerary
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.06em] uppercase text-ink">
            Wedding Events
          </h3>
        </motion.div>

        <div className="space-y-20">
          {/* 01 — MEHENDI */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-16 border-b border-hairline"
          >
            <div className="md:col-span-5 space-y-3">
              <span className="font-serif text-5xl text-champagne/80 block">
                01
              </span>
              <h4 className="font-serif text-3xl uppercase tracking-[0.06em] text-ink">
                {mehendi.name}
              </h4>
              <p className="text-xs uppercase tracking-[0.22em] text-stone">
                {mehendi.date} &bull; {mehendi.time}
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-stone">
                {mehendi.venue}
              </p>
              <p className="text-sm text-ink/75 leading-relaxed pt-2">
                An intimate botanical afternoon of henna artistry, folk melodies,
                and warm hospitality.
              </p>
            </div>
            <div className="md:col-span-7 border border-hairline">
              <MehendiArt />
            </div>
          </motion.article>

          {/* 02 — HALDI & SANGEET */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="space-y-10 pb-16 border-b border-hairline"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 order-2 md:order-1 border border-hairline">
                <HaldiArt />
              </div>
              <div className="md:col-span-5 order-1 md:order-2 space-y-3">
                <span className="font-serif text-5xl text-champagne/80 block">
                  02
                </span>
                <h4 className="font-serif text-3xl uppercase tracking-[0.06em] text-ink">
                  {haldiSangeet.name}
                </h4>
                <p className="text-xs uppercase tracking-[0.22em] text-stone">
                  {haldiSangeet.date} &bull; {haldiSangeet.time}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-stone">
                  {haldiSangeet.venue}
                </p>
                <p className="text-sm text-ink/75 leading-relaxed pt-2">
                  Morning turmeric blessings in warm ivory sunlight, followed by an
                  evening of music and dance.
                </p>
              </div>
            </div>

            {/* Sangeet Stage */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pt-4">
              <div className="md:col-span-5 space-y-2">
                <p className="text-[11px] uppercase tracking-[0.24em] text-champagne">
                  Evening Celebration
                </p>
                <h5 className="font-serif text-2xl uppercase tracking-[0.06em] text-ink">
                  Sangeet Stage
                </h5>
                <p className="text-sm text-ink/75 leading-relaxed">
                  Choreographed performances, dhol rhythms, and an evening under
                  minimal architectural stage lighting.
                </p>
              </div>
              <div className="md:col-span-7 border border-ink/20 bg-ink">
                <SangeetArt />
              </div>
            </div>
          </motion.article>

          {/* 03 — BARAAT */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-16 border-b border-hairline"
          >
            <div className="md:col-span-5 space-y-3">
              <span className="font-serif text-5xl text-champagne/80 block">
                03
              </span>
              <h4 className="font-serif text-3xl uppercase tracking-[0.06em] text-ink">
                Baraat
              </h4>
              <p className="text-xs uppercase tracking-[0.22em] text-stone">
                {vivah.date} &bull; {vivah.venue}
              </p>
              <p className="text-sm text-ink/75 leading-relaxed pt-2">
                The groom&rsquo;s royal procession arrives with dhol beats,
                dancing family, and ceremonial grace.
              </p>
            </div>
            <div className="md:col-span-7 border border-hairline">
              <BaraatArt />
            </div>
          </motion.article>

          {/* 04 — SHUBH VIVAH */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-7 order-2 md:order-1 border border-ink/20 bg-ink">
              <ShubhVivahArt />
            </div>
            <div className="md:col-span-5 order-1 md:order-2 space-y-3">
              <span className="font-serif text-5xl text-champagne/80 block">
                04
              </span>
              <h4 className="font-serif text-3xl uppercase tracking-[0.06em] text-ink">
                Shubh Vivah
              </h4>
              <p className="text-xs uppercase tracking-[0.22em] text-stone">
                {vivah.date} &bull; {vivah.time}
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-stone">
                {vivah.venue}
              </p>
              <p className="text-sm text-ink/75 leading-relaxed pt-2">
                Sacred Vedic vows around the havan fire beneath a serene mandap
                adorned with white florals.
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
