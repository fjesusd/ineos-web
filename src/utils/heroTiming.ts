export const HERO_OVERLAY_LEAD_SECONDS = 5;

export function shouldShowHeroOverlay(
  currentTime: number,
  duration: number,
  leadSeconds: number = HERO_OVERLAY_LEAD_SECONDS
): boolean {
  if (!Number.isFinite(currentTime) || !Number.isFinite(duration) || duration <= 0) {
    return false;
  }

  const clampedTime = Math.max(0, currentTime);
  const threshold = Math.max(0, duration - leadSeconds);
  return clampedTime >= threshold;
}
