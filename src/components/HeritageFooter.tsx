import { HERITAGE_CONTENT } from '../data/grenadierContent';
import { BrandLogo } from './BrandLogo';
import { ImageWithFallback } from './ImageWithFallback';

export function HeritageSection() {
  return (
    <section
      id="historia"
      className="scroll-mt-16 bg-[#0E1012] text-white py-16 sm:py-20 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-4/3 w-full overflow-hidden bg-[#1A1D21] border border-white/10">
              <ImageWithFallback
                src={HERITAGE_CONTENT.image}
                alt={HERITAGE_CONTENT.imageAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle="The Grenadier · Londres"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold tracking-wide text-[#E3263E]">
              {HERITAGE_CONTENT.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance leading-[1.12]">
              {HERITAGE_CONTENT.title}
            </h2>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-neutral-300">
              {HERITAGE_CONTENT.body}
            </p>
            <p className="pt-4 border-t border-white/10 text-xs sm:text-sm font-medium text-neutral-400">
              {HERITAGE_CONTENT.subNote}
            </p>
          </div>
        </div>

        {/* Summarized History Timeline */}
        <div className="mt-14 pt-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {HERITAGE_CONTENT.milestones.map((item) => (
            <div key={item.year} className="space-y-2">
              <p className="text-sm font-extrabold tracking-wide text-[#E3263E] tabular-nums">
                {item.year}
              </p>
              <h3 className="text-base font-bold text-white">
                {item.title}
              </h3>
              <p className="text-sm font-normal leading-relaxed text-neutral-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#0E1012] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <BrandLogo className="h-[17px] sm:h-[20px] w-auto select-none" />
          <p className="text-xs text-neutral-400 mt-2">
            Station Wagon 4x4 · Construido para el uso real
          </p>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-neutral-400"
        >
          <a href="#agenda" className="hover:text-white transition-colors">
            Prueba de Manejo
          </a>
          <a href="#capacidades" className="hover:text-white transition-colors">
            Capacidades
          </a>
          <a href="#experiencia" className="hover:text-white transition-colors">
            Experiencia
          </a>
          <a href="#versiones" className="hover:text-white transition-colors">
            Versiones
          </a>
          <a href="#noticias" className="hover:text-white transition-colors">
            Noticias
          </a>
          <a href="#historia" className="hover:text-white transition-colors">
            Historia
          </a>
          <a href="#dudas" className="hover:text-white transition-colors">
            Dudas
          </a>
        </nav>
      </div>
    </footer>
  );
}
