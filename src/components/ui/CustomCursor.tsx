import { useEffect, useState, useRef } from 'react';
import { useStore } from '../../store/useStore';

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const hoveredPart = useStore((state) => state.hoveredPart);
  const activeHover = isHovered || !!hoveredPart;

  const cursorRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const activeHoverRef = useRef(activeHover);
  const isTouchActiveRef = useRef(false);
  const hasMovedRef = useRef(false);

  useEffect(() => {
    activeHoverRef.current = activeHover;
  }, [activeHover]);

  useEffect(() => {
    let animationFrameId: number;

    const showAt = (x: number, y: number, snap: boolean) => {
      if (snap || !hasMovedRef.current) {
        currentPos.current = { x, y };
        hasMovedRef.current = true;
      }
      targetPos.current = { x, y };
      setIsVisible(true);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Ignore synthetic mousemove events fired right after touch on mobile browsers/WebViews
      if (isTouchActiveRef.current) return;
      showAt(e.clientX, e.clientY, false);
    };

    const handleMouseLeave = () => {
      if (!isTouchActiveRef.current) {
        setIsVisible(false);
        hasMovedRef.current = false;
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        isTouchActiveRef.current = true;
        const t = e.touches[0];
        showAt(t.clientX, t.clientY, true);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        isTouchActiveRef.current = true;
        const t = e.touches[0];
        showAt(t.clientX, t.clientY, false);
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        isTouchActiveRef.current = false;
        hasMovedRef.current = false;
        setIsVisible(false);
      } else {
        const t = e.touches[0];
        showAt(t.clientX, t.clientY, false);
      }
    };

    const render = () => {
      const ease = isTouchActiveRef.current ? 0.35 : 0.15;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      if (cursorRef.current) {
        const scale = activeHoverRef.current ? 1.4 : 1;
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) scale(${scale})`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true, capture: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true, capture: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true, capture: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true, capture: true });

    animationFrameId = requestAnimationFrame(render);

    const onEnter = () => setIsHovered(true);
    const onLeave = () => setIsHovered(false);

    const addHoverListeners = () => {
      const clickables = document.querySelectorAll(
        'button, [role="button"], a, input, select, textarea, .cursor-pointer, [onclick]'
      );
      clickables.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove, { capture: true });
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart, { capture: true });
      window.removeEventListener('touchmove', handleTouchMove, { capture: true });
      window.removeEventListener('touchend', handleTouchEnd, { capture: true });
      window.removeEventListener('touchcancel', handleTouchEnd, { capture: true });
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          body, 
          button, 
          a, 
          [role="button"], 
          input, 
          select, 
          textarea, 
          .cursor-pointer {
            cursor: none !important;
          }
        }
      `}</style>

      {/* Central precision glowing white dot for mouse and active touch */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-4 h-4 -ml-2 -mt-2 bg-white rounded-full pointer-events-none z-[10000] transition-shadow duration-300"
        style={{
          boxShadow: activeHover
            ? '0 0 16px 5px rgba(255, 255, 255, 0.95)'
            : '0 0 10px 3px rgba(255, 255, 255, 0.92)'
        }}
      />
    </>
  );
}
