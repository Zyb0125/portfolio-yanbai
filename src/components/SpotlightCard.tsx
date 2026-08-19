import { useRef, MouseEvent, useCallback } from 'react';
import './SpotlightCard.css';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.25)'
}: SpotlightCardProps) => {
  const divRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | undefined>(undefined);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    if (rafRef.current) return; // 丢弃上一帧未执行的回调
    rafRef.current = requestAnimationFrame(() => {
      const rect = divRef.current?.getBoundingClientRect();
      if (!rect || !divRef.current) return;
      divRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      divRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      divRef.current.style.setProperty('--spotlight-color', spotlightColor);
      rafRef.current = undefined;
    });
  }, [spotlightColor]);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={`card-spotlight ${className}`}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;
