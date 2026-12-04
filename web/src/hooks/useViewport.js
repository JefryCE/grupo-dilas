import { useState, useEffect } from 'react';

function getScreenState() {
  if (typeof window === 'undefined') {
    return {
      width: 1440,
      height: 900,
      device: 'desktop',
      isMobile: false,
      isTablet: false,
      isDesktop: true,
      isTouch: false,
    };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const isTouch =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia('(pointer: coarse)').matches;

  let device = 'desktop';
  if (width < 640) {
    device = 'mobile';
  } else if (width <= 1024) {
    device = 'tablet';
  } else if (width >= 1600) {
    device = 'ultrawide';
  }

  return {
    width,
    height,
    device,
    isMobile: width < 640,
    isTablet: width >= 640 && width <= 1024,
    isDesktop: width > 1024,
    isTouch,
  };
}

export function useViewport() {
  const [viewport, setViewport] = useState(getScreenState);

  useEffect(() => {
    const update = () => {
      const next = getScreenState();
      setViewport(next);
      document.documentElement.setAttribute('data-device', next.device);
      document.documentElement.setAttribute('data-touch', next.isTouch ? 'true' : 'false');
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return viewport;
}
