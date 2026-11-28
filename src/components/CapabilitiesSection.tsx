import { useState } from 'react';
import { Building2, Check, Mountain } from 'lucide-react';
import { CAPABILITIES_DATA } from '../data/grenadierContent';
import { ImageWithFallback } from './ImageWithFallback';

type CapabilityFilter = 'all' | 'ciudad' | 'offroad';

export function CapabilitiesSection() {
  const [filter, setFilter] = useState<CapabilityFilter>('all');

  const visibleBlocks =
    filter === 'all'
      ? CAPABILITIES_DATA
      : CAPABILITIES_DATA.filter((block) => block.id === filter);

  return (
    <section
      id="capacidades"
      className="scroll-mt-16 bg-white text-[#111315] py-16 sm:py-20 lg:py-24 border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#C8102E] mb-3">
              Versatilidad sin compromisos
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] text-balance">
              Diseñada para dominar el asfalto y cualquier ruta fuera de él
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filtrar capacidades por entorno"
            className="inline-flex items-center p-1 bg-neutral-100 border border-neutral-200 self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#111315] text-white'
                  : 'text-neutral-600 hover:text-[#111315]'
              }`}
            >
              Ambas
            </button>
            <button
              type="button"
              onClick={() => setFilter('ciudad')}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'ciudad'
                  ? 'bg-[#111315] text-white'
                  : 'text-neutral-600 hover:text-[#111315]'
              }`}
            >
              Ciudad
            </button>
            <button
              type="button"
              onClick={() => setFilter('offroad')}
              className={`px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'offroad'
                  ? 'bg-[#111315] text-white'
                  : 'text-neutral-600 hover:text-[#111315]'
              }`}
            >
              Off-Road
            </button>
          </div>
        </div>

        <div
          className={`grid gap-8 ${
            visibleBlocks.length === 2 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {visibleBlocks.map((block) => {
            const Icon = block.id === 'ciudad' ? Building2 : Mountain;
            const isOffroad = block.id === 'offroad';

            return (
              <div
                key={block.id}
                className="bg-[#FAF9F6] border border-neutral-200 p-7 sm:p-9 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-neutral-200">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111315]">
                        {block.title}
                      </h3>
                      <p className="text-sm font-medium text-neutral-600 mt-1">
                        {block.subtitle}
                      </p>
                    </div>
                    <div
                      className={`w-11 h-11 flex items-center justify-center shrink-0 ${
                        isOffroad ? 'bg-[#C8102E] text-white' : 'bg-[#111315] text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  <ul className="space-y-4">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-3.5">
                        <span
                          className="mt-0.5 w-5 h-5 flex items-center justify-center bg-neutral-200/80 text-[#111315] shrink-0"
                          aria-hidden="true"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                        <span className="text-sm sm:text-[15px] font-medium leading-relaxed text-neutral-800">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 aspect-square w-full overflow-hidden bg-neutral-200 border border-neutral-200">
                  <ImageWithFallback
                    src={block.image}
                    alt={block.imageAlt}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={block.title}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
