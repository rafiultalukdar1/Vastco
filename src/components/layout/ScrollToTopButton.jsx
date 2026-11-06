import { LuArrowUp } from 'react-icons/lu';
import useScrollPast from '../../hooks/useScrollPast';

/** Floating back-to-top button – appears after 500px of scrolling, as in the original. */
export default function ScrollToTopButton() {
  const visible = useScrollPast(500);

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`group fixed bottom-6 right-5 z-40 transition-all duration-500 ease-out-expo sm:right-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      {/* pulsing halo (the original "pluse" rings) */}
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping-soft rounded-full bg-brand-600 motion-reduce:hidden"
      />
      <span className="relative flex h-12 w-12 animate-float items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-float transition-all duration-300 group-hover:from-accent-400 group-hover:to-accent-600 group-active:scale-90 motion-reduce:animate-none">
        <LuArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
