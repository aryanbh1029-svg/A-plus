import { useRef, MouseEvent } from 'react';

/**
 * Custom hook to apply a premium 3D perspective tilt effect (3-5 degrees)
 * based on mouse movement relative to the element.
 */
export function useMouseTilt(maxTilt = 4.5) {
  const elementRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = elementRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left; // cursor x relative to card
    const y = e.clientY - rect.top;  // cursor y relative to card

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation angles based on position from center
    // rotateX is driven by vertical movement (y)
    // rotateY is driven by horizontal movement (x)
    const rotateX = ((centerY - y) / centerY) * maxTilt;
    const rotateY = -((centerX - x) / centerX) * maxTilt;

    // Apply the combined perspective, tilt, and hover transformations
    el.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const el = elementRef.current;
    if (!el) return;
    // Smooth transition back to neutral state
    el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
  };

  return {
    ref: elementRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: {
      transformStyle: 'preserve-3d' as const,
      willChange: 'transform',
      transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    }
  };
}
