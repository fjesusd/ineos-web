import { PRACTICAL_EXAMPLES, VALUE_PROPOSITION_CONTENT } from '../data/grenadierContent';
import { ImageWithFallback } from './ImageWithFallback';

export function ExperienceSection() {
  return (
    <section
      id="experiencia"
      className="scroll-mt-16 bg-[#EAE7E1] text-[#111315] py-16 sm:py-20 lg:py-24 border-b border-neutral-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top block: Lo que obtienes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 sm:pb-16 border-b border-neutral-300/90">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-wide text-[#C8102E] mb-3">
              {VALUE_PROPOSITION_CONTENT.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] text-balance leading-[1.12]">
              {VALUE_PROPOSITION_CONTENT.title}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {VALUE_PROPOSITION_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`leading-relaxed ${
                  index === 0
                    ? 'text-base sm:text-lg font-semibold text-[#111315]'
                    : 'text-sm sm:text-base font-normal text-neutral-700'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Bottom block: Viernes y Sábado */}
        <div className="pt-12 sm:pt-14">
          <div className="mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
              De la reunión del viernes a la ruta del sábado
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PRACTICAL_EXAMPLES.map((example) => (
              <article
                key={example.id}
                className="bg-[#F6F5F1] border border-neutral-300/80 overflow-hidden flex flex-col"
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-neutral-800">
                  <ImageWithFallback
                    src={example.image}
                    alt={example.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                    fallbackTitle={example.title}
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-wide text-[#C8102E] mb-2">
                      {example.dayLabel}
                    </p>
                    <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111315] mb-3">
                      {example.title}
                    </h4>
                    <p className="text-sm sm:text-[15px] font-normal leading-relaxed text-neutral-700">
                      {example.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
