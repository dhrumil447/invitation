import { weddingConfig } from '../config';

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory py-20 px-5 text-center border-t border-ivory/10">
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.3em] text-champagne mb-4">
          Thank You
        </p>

        <p className="font-serif italic text-xl sm:text-2xl text-ivory/80 max-w-md mx-auto mb-8">
          We look forward to celebrating this unforgettable chapter with you.
        </p>

        <h4 className="font-serif text-4xl sm:text-5xl tracking-[0.1em] uppercase text-ivory">
          {weddingConfig.groomName} &amp; {weddingConfig.brideName}
        </h4>

        <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-ivory/50">
          #{weddingConfig.groomName}Weds{weddingConfig.brideName} &bull; 09.02.2027
        </p>

        {weddingConfig.marketing?.enabled && (
          <div className="mt-12 pt-8 border-t border-ivory/10">
            <a
              href={`https://wa.me/${weddingConfig.marketing.whatsappNumber}?text=${encodeURIComponent(
                weddingConfig.marketing.prefillMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-[0.24em] text-ivory/45 hover:text-champagne transition-colors"
            >
              Studio Credit: {weddingConfig.marketing.brandName}
            </a>
          </div>
        )}
      </div>
    </footer>
  );
}
