import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { FAQ_CONTENT } from '../data/grenadierContent';

interface FaqSectionProps {
  onScheduleClick: () => void;
}

export function FaqSection({ onScheduleClick }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="dudas"
      className="scroll-mt-16 bg-[#F6F5F1] text-[#111315] py-16 sm:py-20 lg:py-24 border-b border-neutral-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left intro & conversion action */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <p className="text-xs font-bold tracking-wide text-[#C8102E] mb-3">
                {FAQ_CONTENT.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] text-balance leading-[1.12]">
                {FAQ_CONTENT.title}
              </h2>
            </div>

            <p className="text-sm sm:text-base font-normal leading-relaxed text-neutral-700">
              {FAQ_CONTENT.subtitle}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onScheduleClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold tracking-wide text-white bg-[#C8102E] hover:bg-[#A60D26] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
              >
                <span>Agenda Prueba de Manejo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right tabular collapsible FAQ rows with + toggle */}
          <div className="lg:col-span-8 bg-white border border-neutral-300 divide-y divide-neutral-200">
            {FAQ_CONTENT.items.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-trigger-${index}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-5 sm:px-7 sm:py-5 text-left hover:bg-[#FAF9F6] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111315]"
                    >
                      <span className="text-base sm:text-lg font-bold tracking-tight text-[#111315] leading-snug">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 flex items-center justify-center shrink-0 border transition-colors duration-150 ${
                          isOpen
                            ? 'bg-[#C8102E] border-[#C8102E] text-white'
                            : 'bg-[#FAF9F6] border-neutral-300 text-[#111315]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4 stroke-[2.5]" />
                        ) : (
                          <Plus className="w-4 h-4 stroke-[2.5]" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-5 pb-6 sm:px-7 sm:pb-6 pt-1 border-t border-neutral-100"
                    >
                      <p className="text-sm sm:text-[15px] font-normal leading-relaxed text-neutral-700 tabular-nums">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
