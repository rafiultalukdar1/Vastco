import { useEffect, useState } from 'react';

/**
 * True once the page has scrolled beyond `offset` px.
 * State only changes when the threshold is crossed, so scrolling does not re-render every frame.
 */
export default function useScrollPast(offset = 0) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setPast(window.scrollY > offset);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [offset]);

  return past;
}
