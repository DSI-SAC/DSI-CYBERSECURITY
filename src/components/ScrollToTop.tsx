import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (!hash) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      return;
    }

    const id = hash.replace('#', '');
    const scrollToTarget = () => {
      const targetElement = document.getElementById(id);
      if (!targetElement) return false;

      if (lenis) {
        lenis.scrollTo(targetElement, { offset: -90, duration: 1.2 });
      } else {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
      return true;
    };

    if (!scrollToTarget()) {
      const timer = window.setTimeout(scrollToTarget, 250);
      return () => window.clearTimeout(timer);
    }
  }, [pathname, hash, lenis]);

  return null;
};