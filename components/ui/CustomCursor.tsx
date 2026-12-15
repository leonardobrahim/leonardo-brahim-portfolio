import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const INTERACTIVE_SELECTOR =
  'a[href], button:not([disabled]), summary, select:not([disabled]), label[for], [role="button"]:not([aria-disabled="true"]), [role="link"], [role="tab"]:not([aria-disabled="true"])';

const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

const TAU_MS = 100;
const SETTLE_PX = 0.4;

const CustomCursor: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringPosRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!finePointerMq.matches || reducedMotionMq.matches) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ringPos = ringPosRef.current;
    const ring = ringRef.current;
    const pulse = pulseRef.current;
    if (!root || !dot || !ringPos || !ring || !pulse) return;

    document.documentElement.classList.add('has-custom-cursor');

    const target = { x: 0, y: 0 };
    const here = { x: 0, y: 0 };
    let rafId = 0;
    let lastFrame = 0;
    let visible = false;
    let isHoveringInteractive = false;

    const setHoverState = (active: boolean) => {
      if (isHoveringInteractive === active) return;
      isHoveringInteractive = active;
      if (active) {
        ring.classList.add('custom-cursor__ring--active');
        dot.classList.add('custom-cursor__dot--active');
      } else {
        ring.classList.remove('custom-cursor__ring--active');
        dot.classList.remove('custom-cursor__dot--active');
      }
    };

    const paintDot = (x: number, y: number) => {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const paintRing = (x: number, y: number) => {
      ringPos.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const frame = (now: number) => {
      const dt = Math.min(now - lastFrame, 50);
      lastFrame = now;
      const k = 1 - Math.exp(-dt / TAU_MS);
      here.x += (target.x - here.x) * k;
      here.y += (target.y - here.y) * k;

      if (
        Math.abs(target.x - here.x) < SETTLE_PX &&
        Math.abs(target.y - here.y) < SETTLE_PX
      ) {
        here.x = target.x;
        here.y = target.y;
        paintRing(here.x, here.y);
        rafId = 0;
        return;
      }

      paintRing(here.x, here.y);
      rafId = window.requestAnimationFrame(frame);
    };

    const startLoop = () => {
      if (rafId) return;
      lastFrame = performance.now();
      rafId = window.requestAnimationFrame(frame);
    };

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      paintDot(target.x, target.y);

      if (!visible) {
        visible = true;
        here.x = target.x;
        here.y = target.y;
        paintRing(here.x, here.y);
        root.style.opacity = '1';
      } else {
        startLoop();
      }

      const el = e.target as Element | null;
      if (el) {
        if (el.closest(TEXT_INPUT_SELECTOR)) {
          root.style.opacity = '0';
          setHoverState(false);
          return;
        }
        root.style.opacity = '1';
        setHoverState(Boolean(el.closest(INTERACTIVE_SELECTOR)));
      }
    };

    const onMouseDown = () => {
      dot.classList.add('custom-cursor__dot--pressed');
      pulse.classList.remove('custom-cursor__pulse--animate');
      void pulse.offsetWidth;
      pulse.classList.add('custom-cursor__pulse--animate');
    };

    const onMouseUp = () => {
      dot.classList.remove('custom-cursor__dot--pressed');
    };

    const onDocumentLeave = () => {
      visible = false;
      root.style.opacity = '0';
      setHoverState(false);
    };

    const onMediaChange = () => {
      if (!finePointerMq.matches || reducedMotionMq.matches) {
        document.documentElement.classList.remove('has-custom-cursor');
        root.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onDocumentLeave);
    finePointerMq.addEventListener('change', onMediaChange);
    reducedMotionMq.addEventListener('change', onMediaChange);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onDocumentLeave);
      finePointerMq.removeEventListener('change', onMediaChange);
      reducedMotionMq.removeEventListener('change', onMediaChange);
    };
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={rootRef}
      aria-hidden="true"
      className="custom-cursor-root"
      style={{ opacity: 0 }}
    >
      {/* Trailing Ring + Click Pulse */}
      <div ref={ringPosRef} className="custom-cursor__pos">
        <div ref={ringRef} className="custom-cursor__ring" />
        <div ref={pulseRef} className="custom-cursor__pulse" />
      </div>

      {/* Instant Center Dot */}
      <div ref={dotRef} className="custom-cursor__dot" />
    </div>,
    document.body
  );
};

export default CustomCursor;
