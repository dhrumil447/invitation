import { motion } from 'framer-motion';
import {
  BaraatArt,
  CoupleArt,
  HaldiArt,
  SangeetArt,
  ShubhVivahArt,
} from './AnimatedScenes';
import { weddingConfig } from '../config';

const EASE = [0.22, 1, 0.36, 1];

export default function Events() {
  const [haldi, sangeet, baarat, shaadi, reception] = weddingConfig.events;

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
          {/* 01 — HALDI */}
          {haldi && (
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
                  {haldi.name}
                </h4>
                <p className="text-xs uppercase tracking-[0.22em] text-stone">
                  {haldi.date} &bull; {haldi.time}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-stone">
                  {haldi.venue}
                </p>
                <p className="text-sm text-ink/75 leading-relaxed pt-2">
                  Afternoon turmeric blessings, marigold petals, and joyful
                  family traditions.
                </p>
              </div>
              <div className="md:col-span-7 border border-hairline">
                <HaldiArt />
              </div>
            </motion.article>
          )}

          {/* 02 — SANGEET */}
          {sangeet && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-16 border-b border-hairline"
            >
              <div className="md:col-span-7 order-2 md:order-1 border border-ink/20 bg-ink">
                <SangeetArt />
              </div>
              <div className="md:col-span-5 order-1 md:order-2 space-y-3">
                <span className="font-serif text-5xl text-champagne/80 block">
                  02
                </span>
                <h4 className="font-serif text-3xl uppercase tracking-[0.06em] text-ink">
                  {sangeet.name}
                </h4>
                <p className="text-xs uppercase tracking-[0.22em] text-stone">
                  {sangeet.date} &bull; {sangeet.time}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-stone">
                  {sangeet.venue}
                </p>
                <p className="text-sm text-ink/75 leading-relaxed pt-2">
                  An evening of music, dance performances, and festive dhol
                  rhythms.
                </p>
              </div>
            </motion.article>
          )}

          {/* 03 — BAARAT */}
          {baarat && (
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
                  {baarat.name}
                </h4>
                <p className="text-xs uppercase tracking-[0.22em] text-stone">
                  {baarat.date} &bull; {baarat.time}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-stone">
                  {baarat.venue}
                </p>
                <p className="text-sm text-ink/75 leading-relaxed pt-2">
                  The groom&rsquo;s royal procession departs from Davad to Aroda
                  with dhol beats and celebration.
                </p>
              </div>
              <div className="md:col-span-7 border border-hairline">
                <BaraatArt />
              </div>
            </motion.article>
          )}

          {/* 04 — SHAADI */}
          {shaadi && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-16 border-b border-hairline"
            >
              <div className="md:col-span-7 order-2 md:order-1 border border-ink/20 bg-ink">
                <ShubhVivahArt />
              </div>
              <div className="md:col-span-5 order-1 md:order-2 space-y-3">
                <span className="font-serif text-5xl text-champagne/80 block">
                  04
                </span>
                <h4 className="font-serif text-3xl uppercase tracking-[0.06em] text-ink">
                  {shaadi.name}
                </h4>
                <p className="text-xs uppercase tracking-[0.22em] text-stone">
                  {shaadi.date} &bull; {shaadi.time}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-stone">
                  {shaadi.venue}
                </p>
                <p className="text-sm text-ink/75 leading-relaxed pt-2">
                  Sacred Vedic vows around the havan fire beneath a serene mandap.
                </p>
              </div>
            </motion.article>
          )}

          {/* 05 — RECEPTION */}
          {reception && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              <div className="md:col-span-5 space-y-3">
                <span className="font-serif text-5xl text-champagne/80 block">
                  05
                </span>
                <h4 className="font-serif text-3xl uppercase tracking-[0.06em] text-ink">
                  {reception.name}
                </h4>
                <p className="text-xs uppercase tracking-[0.22em] text-stone">
                  {reception.date} &bull; {reception.time}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-stone">
                  {reception.venue}
                </p>
                <p className="text-sm text-ink/75 leading-relaxed pt-2">
                  An evening of dinner, warm blessings, and celebration with family
                  and friends.
                </p>
              </div>
              <div className="md:col-span-7 border border-ink/20 bg-ink">
                <CoupleArt
                  groomName={weddingConfig.groomName}
                  brideName={weddingConfig.brideName}
                />
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </section>
  );
}
