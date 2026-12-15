import React, { useEffect, useRef } from 'react';

const Background: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty('--mouse-x', `${e.clientX}px`);
        el.style.setProperty('--mouse-y', `${e.clientY}px`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 overflow-hidden pointer-events-none bg-[#07080a]"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 80% 520px at 50% 0%, rgba(255, 99, 99, 0.16) 0%, rgba(255, 126, 95, 0.05) 45%, transparent 75%)',
          'radial-gradient(circle 420px at 88% 35%, rgba(86, 194, 255, 0.08) 0%, transparent 70%)',
          'radial-gradient(circle 420px at 12% 80%, rgba(255, 99, 99, 0.08) 0%, transparent 70%)',
        ].join(', '),
      }}
    >
      {/* Subtle hairline grid confined to the top hero area */}
      <div
        className="absolute inset-x-0 top-0 h-[760px] opacity-55"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[760px]"
        style={{
          background:
            'radial-gradient(ellipse 75% 85% at 50% 25%, transparent 35%, #07080a 100%)',
        }}
      />

      {/* Subtle dot texture across the canvas */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Interactive cursor radial spotlight (updated via CSS vars, zero React re-renders) */}
      <div
        ref={glowRef}
        className="fixed inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(560px circle at var(--mouse-x, -999px) var(--mouse-y, -999px), rgba(255, 99, 99, 0.075), rgba(86, 194, 255, 0.025) 35%, transparent 65%)',
        }}
      />
    </div>
  );
};

export default Background;
