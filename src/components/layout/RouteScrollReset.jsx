import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Router doesn't reset scroll on navigation. Jump to the top instantly on a new page
 * (smooth-scrolling a whole page away feels broken), or to the #hash target if there is one.
 */
export default function RouteScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}
