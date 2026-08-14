import { useRef, useEffect } from 'react';

const DEFAULT_GLOW_COLOR = '132, 0, 255';

interface MagicCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  enableSpotlight?: boolean;
}

export default function MagicCard({
  children,
  className = '',
  glowColor = DEFAULT_GLOW_COLOR,
  enableSpotlight = true
}: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current || !enableSpotlight) return;

    const element = cardRef.current;
    const proximity = 300 * 0.5;
    const fadeDistance = 300 * 0.75;
    const radius = 300;

    const handleMouseMove = (e: MouseEvent) => {
      const cardRect = element.getBoundingClientRect();
      const centerX = cardRect.left + cardRect.width / 2;
      const centerY = cardRect.top + cardRect.height / 2;
      const distance =
        Math.hypot(e.clientX - centerX, e.clientY - centerY) -
        Math.max(cardRect.width, cardRect.height) / 2;
      const effectiveDistance = Math.max(0, distance);

      let glowIntensity = 0;
      if (effectiveDistance <= proximity) {
        glowIntensity = 1;
      } else if (effectiveDistance <= fadeDistance) {
        glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
      }

      const relativeX = ((e.clientX - cardRect.left) / cardRect.width) * 100;
      const relativeY = ((e.clientY - cardRect.top) / cardRect.height) * 100;

      element.style.setProperty('--glow-x', `${relativeX}%`);
      element.style.setProperty('--glow-y', `${relativeY}%`);
      element.style.setProperty('--glow-intensity', glowIntensity.toString());
      element.style.setProperty('--glow-radius', `${radius}px`);
    };

    const handleMouseLeave = () => {
      element.style.setProperty('--glow-intensity', '0');
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enableSpotlight]);

  return (
    <div
      ref={cardRef}
      className={`${className} magic-bento-card magic-bento-card--border-glow`}
      style={{
        '--glow-color': glowColor
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}