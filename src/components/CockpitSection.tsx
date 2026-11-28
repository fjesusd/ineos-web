import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { COCKPIT_CONTENT, type CockpitHotspot } from '../data/grenadierContent';
import { ImageWithFallback } from './ImageWithFallback';

function getPopoverPositionClasses(side: CockpitHotspot['popoverSide']): string {
  switch (side) {
    case 'below':
      return 'top-full left-1/2 -translate-x-1/2 mt-3';
    case 'above-left':
      return 'bottom-full right-0 mb-3';
    case 'above-right':
      return 'bottom-full left-0 mb-3';
    case 'below-right':
      return 'top-full left-1/2 -translate-x-1/2 mt-3';
    default:
      return 'top-full left-1/2 -translate-x-1/2 mt-3';
  }
}

export function CockpitSection() {
  const [activeId, setActiveId] = useState<CockpitHotspot['id'] | null>(null);

  const activeSpot =
    COCKPIT_CONTENT.hotspots.find((spot) => spot.id === activeId) ?? null;

  const handleToggleSpot = (id: CockpitHotspot['id']) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="cabina"
      className="scroll-mt-16 bg-[#111315] text-white py-16 sm:py-20 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#E3263E] mb-3">
              {COCKPIT_CONTENT.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance leading-[1.12]">
              {COCKPIT_CONTENT.title}
            </h2>
          </div>
          <div className="max-w-md space-y-1.5">
            <p className="text-sm sm:text-base font-normal leading-relaxed text-neutral-300">
              {COCKPIT_CONTENT.subtitle}
            </p>
            <p className="text-xs font-medium text-neutral-400">
              {COCKPIT_CONTENT.hint}
            </p>
          </div>
        </div>

        {/* Interactive Cockpit Hotspot Canvas */}
        <div className="relative w-full aspect-[1532/734] bg-[#0B0C0E] border border-white/15">
          <ImageWithFallback
            src={COCKPIT_CONTENT.image}
            alt={COCKPIT_CONTENT.imageAlt}
            className="w-full h-full object-cover object-center"
            fallbackTitle="Cabina INEOS Grenadier Station Wagon"
          />

          {COCKPIT_CONTENT.hotspots.map((spot) => {
            const isOpen = activeId === spot.id;

            return (
              <div
                key={spot.id}
                style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                  isOpen ? 'z-30' : 'z-10'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggleSpot(spot.id)}
                  aria-expanded={isOpen}
                  aria-label={`${spot.title}: ver detalle`}
                  className={`relative w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border-2 transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isOpen
                      ? 'bg-[#C8102E] border-white text-white scale-110 shadow-lg'
                      : 'bg-[#42E6B5] border-[#0B0C0E] text-[#0B0C0E] hover:scale-110 shadow-md'
                  }`}
                >
                  {!isOpen && (
                    <span
                      aria-hidden="true"
                      className="absolute -inset-2 rounded-full border border-[#42E6B5]/65 pointer-events-none"
                    />
                  )}
                  {isOpen ? (
                    <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.75]" aria-hidden="true" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.75]" aria-hidden="true" />
                  )}
                </button>

                {/* Desktop / Tablet Emerging Popover Card */}
                {isOpen && (
                  <div
                    role="dialog"
                    aria-label={spot.title}
                    className={`hidden md:block absolute w-80 bg-[#111315]/95 backdrop-blur-md text-white border border-white/25 p-5 shadow-2xl ${getPopoverPositionClasses(
                      spot.popoverSide
                    )}`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-base font-bold tracking-tight text-white leading-snug">
                        {spot.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveId(null)}
                        aria-label="Cerrar detalle"
                        className="p-1 text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm font-normal leading-relaxed text-neutral-300">
                      {spot.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile Emerging Detail Card (clean non-overlapping display on small screens) */}
        {activeSpot && (
          <div
            role="region"
            aria-label={activeSpot.title}
            className="md:hidden mt-4 bg-[#181B1F] border border-white/20 p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-base font-bold text-white leading-snug">
                {activeSpot.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Cerrar detalle"
                className="p-1 text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm font-normal leading-relaxed text-neutral-300">
              {activeSpot.description}
            </p>
          </div>
        )}

        {/* Quick Hotspot Selector Bar */}
        <div
          role="group"
          aria-label="Puntos clave de la cabina"
          className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          {COCKPIT_CONTENT.hotspots.map((spot, index) => {
            const isOpen = activeId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => handleToggleSpot(spot.id)}
                aria-pressed={isOpen}
                className={`px-4 py-3 text-left border transition-colors duration-150 cursor-pointer flex items-center justify-between gap-2 ${
                  isOpen
                    ? 'bg-[#C8102E] border-[#C8102E] text-white'
                    : 'bg-[#181B1F] border-white/10 text-neutral-200 hover:border-white/35'
                }`}
              >
                <span className="text-xs font-bold tracking-wide truncate">
                  {String(index + 1).padStart(2, '0')}. {spot.label}
                </span>
                {isOpen ? (
                  <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
