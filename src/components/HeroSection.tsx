import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { ASSETS, HERO_CONTENT } from '../data/grenadierContent';
import { shouldShowHeroOverlay } from '../utils/heroTiming';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

export function HeroSection({ onScheduleClick }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cleanupGestureListenersRef = useRef<(() => void) | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    video.playsInline = true;

    const syncOverlayVisibility = () => {
      if (cancelled) return;
      const visible = shouldShowHeroOverlay(video.currentTime, video.duration);
      setIsOverlayVisible(visible);
    };

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', unlockAudioOnFirstGesture);
      window.removeEventListener('keydown', unlockAudioOnFirstGesture);
    };

    const unlockAudioOnFirstGesture = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('[data-sound-toggle="true"]')) {
        return;
      }
      const el = videoRef.current;
      if (!el) return;
      el.muted = false;
      el.defaultMuted = false;
      setIsMuted(false);
      if (el.paused) {
        void el.play().catch(() => {});
      }
      removeGestureListeners();
    };

    cleanupGestureListenersRef.current = removeGestureListeners;

    const startPlayback = async () => {
      try {
        video.defaultMuted = false;
        video.muted = false;
        await video.play();
        if (!cancelled) {
          setIsMuted(false);
        }
      } catch {
        // Fallback to muted autoplay when browser blocks unmuted playback before user gesture
        video.defaultMuted = true;
        video.muted = true;
        if (!cancelled) {
          setIsMuted(true);
        }
        try {
          await video.play();
        } catch {
          // Ignore if strict policy blocks all playback
        }
        window.addEventListener('pointerdown', unlockAudioOnFirstGesture);
        window.addEventListener('keydown', unlockAudioOnFirstGesture);
      }
    };

    video.addEventListener('timeupdate', syncOverlayVisibility);
    video.addEventListener('loadedmetadata', syncOverlayVisibility);
    video.addEventListener('seeked', syncOverlayVisibility);
    void startPlayback();

    return () => {
      cancelled = true;
      video.removeEventListener('timeupdate', syncOverlayVisibility);
      video.removeEventListener('loadedmetadata', syncOverlayVisibility);
      video.removeEventListener('seeked', syncOverlayVisibility);
      removeGestureListeners();
      cleanupGestureListenersRef.current = null;
    };
  }, []);

  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    cleanupGestureListenersRef.current?.();
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    video.defaultMuted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      void video.play().catch(() => {});
    }
  };

  return (
    <>
      <section
        id="inicio"
        className="relative overflow-hidden scroll-mt-16 bg-[#111315] text-white min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex items-center py-16 sm:py-20"
      >
        {/* Background Video (sin velo oscuro) */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center"
          >
            <source src={ASSETS.heroVideoMp4} type="video/mp4" />
          </video>
        </div>

        {/* Foreground Copy & Primary CTA (appears smoothly during last 5s of video) */}
        <div
          data-testid="hero-overlay-copy"
          data-visible={isOverlayVisible ? 'true' : 'false'}
          className={`relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 ${
            isOverlayVisible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="max-w-2xl">
            <h1
              className={`text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold leading-[1.02] tracking-tight text-white text-balance mb-3 [text-shadow:0_2px_16px_rgba(0,0,0,0.85)] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOverlayVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-5'
              }`}
            >
              {HERO_CONTENT.title}
            </h1>

            <div
              className={`mb-6 space-y-0.5 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] delay-100 ${
                isOverlayVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-5'
              }`}
            >
              <p className="text-base sm:text-lg font-bold leading-tight tracking-wide text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                {HERO_CONTENT.modelLabel}
              </p>
              <p className="text-base sm:text-lg font-normal leading-tight tracking-wide text-white tabular-nums [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
                {HERO_CONTENT.priceLead}{' '}
                <span className="font-normal text-[#FF3B56] [text-shadow:0_1px_3px_rgba(0,0,0,0.98),0_2px_12px_rgba(0,0,0,0.95)]">
                  {HERO_CONTENT.priceHighlight}
                </span>
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] delay-200 ${
                isOverlayVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-5'
              }`}
            >
              <button
                type="button"
                tabIndex={isOverlayVisible ? 0 : -1}
                onClick={onScheduleClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold tracking-wide text-white bg-[#C8102E] hover:bg-[#A60D26] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{HERO_CONTENT.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#versiones"
                tabIndex={isOverlayVisible ? 0 : -1}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 text-sm font-semibold text-white bg-[#111315]/75 border border-white/50 hover:border-white hover:bg-[#111315]/90 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Ver Versiones
              </a>
            </div>
          </div>
        </div>

        {/* Sound control */}
        <button
          type="button"
          data-sound-toggle="true"
          onClick={handleToggleSound}
          aria-pressed={!isMuted}
          aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar sonido del video'}
          className="absolute bottom-5 right-4 sm:right-6 lg:right-8 z-20 inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[#111315]/80 border border-white/40 hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4" aria-hidden="true" />
              <span>Activar sonido</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Sonido activo</span>
            </>
          )}
        </button>
      </section>

      {/* Dedicated black specifications strip below the hero */}
      <section
        aria-label="Especificaciones principales"
        className="bg-[#0B0C0E] text-white border-t border-b border-white/15"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
          {HERO_CONTENT.metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`px-5 py-8 sm:px-8 sm:py-10 text-center flex flex-col items-center justify-center ${
                index % 2 === 1 ? 'border-l border-white/15 lg:border-l-0' : ''
              } ${index >= 2 ? 'border-t border-white/15 lg:border-t-0' : ''}`}
            >
              <span
                aria-hidden="true"
                className="w-8 h-0.5 bg-[#C8102E] mb-3.5"
              />
              <p className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-white tabular-nums leading-none mb-2">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-neutral-200 tracking-wide">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
