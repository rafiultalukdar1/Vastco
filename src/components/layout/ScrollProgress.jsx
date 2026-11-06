import { useRef } from 'react';
import useScrollProgress from '../../hooks/useScrollProgress';

/** Thin reading-progress bar pinned to the top of the viewport. */
export default function ScrollProgress() {
  const bar = useRef(null);
  useScrollProgress(bar);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div
        ref={bar}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-accent-500 via-accent-400 to-brand-400 will-change-transform"
      />
    </div>
  );
}
