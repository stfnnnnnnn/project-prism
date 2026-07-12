import { useLayoutEffect, useState } from 'react';

/**
 * True once the viewport matches the given min-width breakpoint.
 * Mobile and desktop render structurally different DOM (not just different
 * CSS) for the dialogue/choices layout, so we pick one branch in JS instead
 * of rendering both and hiding one with CSS.
 */
export function useIsDesktop(breakpointPx = 1024) {
  const [isDesktop, setIsDesktop] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpointPx}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpointPx]);

  return isDesktop;
}
