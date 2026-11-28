import { ArrowUpRight } from 'lucide-react';
import { NEWS_CONTENT } from '../data/grenadierContent';
import { ImageWithFallback } from './ImageWithFallback';

export function NewsSection() {
  return (
    <section
      id="noticias"
      className="scroll-mt-16 bg-[#F6F5F1] text-[#111315] py-16 sm:py-20 lg:py-24 border-b border-neutral-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-[#C8102E] mb-3">
              {NEWS_CONTENT.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111315] text-balance leading-[1.12]">
              {NEWS_CONTENT.title}
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base font-normal leading-relaxed text-neutral-700">
            {NEWS_CONTENT.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {NEWS_CONTENT.posts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-neutral-200 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="aspect-4/3 w-full overflow-hidden bg-neutral-900">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                    fallbackTitle={post.title}
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-xs font-bold tracking-wide text-[#C8102E] mb-2">
                    {post.category}
                  </p>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111315] leading-snug mb-3">
                    {post.title}
                  </h3>
                  <p className="text-sm font-normal leading-relaxed text-neutral-700">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2">
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-wide text-white bg-[#111315] hover:bg-[#C8102E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                >
                  <span>Ver más</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
