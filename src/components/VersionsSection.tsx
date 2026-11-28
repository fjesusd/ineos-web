import { ArrowRight, Check } from 'lucide-react';
import { VERSIONS_DATA } from '../data/grenadierContent';
import type { VehicleVersion } from '../utils/booking';
import { ImageWithFallback } from './ImageWithFallback';

interface VersionsSectionProps {
  selectedVersion: VehicleVersion;
  onSelectVersion: (version: VehicleVersion) => void;
}

export function VersionsSection({
  selectedVersion,
  onSelectVersion,
}: VersionsSectionProps) {
  return (
    <section
      id="versiones"
      className="scroll-mt-16 bg-[#1A1D21] text-white py-16 sm:py-20 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold tracking-wide text-[#E3263E] mb-3">
            Dos configuraciones de fábrica
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            Elige tu versión
          </h2>
          <p className="text-sm sm:text-base font-normal text-neutral-300 mt-3 leading-relaxed">
            Selecciona la configuración que mejor se adapta a tu estilo de conducción y agenda tu prueba de manejo personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {VERSIONS_DATA.map((version) => {
            const isSelected = selectedVersion === version.id;

            return (
              <article
                key={version.id}
                className={`flex flex-col justify-between bg-[#111315] border transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#C8102E]'
                    : 'border-white/15 hover:border-white/35'
                }`}
              >
                <div>
                  <div className="aspect-4/3 w-full overflow-hidden bg-[#23272D] relative">
                    <ImageWithFallback
                      src={version.image}
                      alt={version.imageAlt}
                      className="w-full h-full object-cover object-center"
                      fallbackTitle={`Grenadier ${version.name}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315]/80 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-6 right-6 flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                        {version.name}
                      </h3>
                      <span className="text-xs font-semibold tracking-wide text-neutral-300">
                        {isSelected ? 'Versión seleccionada' : 'Station Wagon 4x4'}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <p className="text-base sm:text-lg font-bold text-white mb-2">
                      {version.tagline}
                    </p>
                    <p className="text-sm font-medium text-neutral-300 pb-6 mb-6 border-b border-white/10">
                      {version.highlight}
                    </p>

                    <ul className="space-y-3.5">
                      {version.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check
                            className="w-4 h-4 mt-0.5 text-[#E3263E] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-normal text-neutral-200 leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectVersion(version.id)}
                    aria-pressed={isSelected}
                    className={`w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-bold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'bg-[#C8102E] text-white hover:bg-[#A60D26]'
                        : 'bg-white text-[#111315] hover:bg-neutral-200'
                    }`}
                  >
                    <span>{version.ctaText}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
