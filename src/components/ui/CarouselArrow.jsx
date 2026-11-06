import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

const VARIANTS = {
  // Sits inline next to a slider (category / recommended rows)
  inline:
    'h-9 w-9 text-stone-600 hover:bg-brand-700 hover:text-white focus-visible:bg-brand-700 focus-visible:text-white',
  // Floats over the content (plate sliders)
  floating:
    'h-11 w-11 bg-white text-brand-800 shadow-float hover:bg-brand-700 hover:text-white hover:scale-105',
  // Frosted glass over imagery (banner)
  glass:
    'h-10 w-10 sm:h-12 sm:w-12 bg-white/70 text-brand-900 backdrop-blur-md shadow-soft hover:bg-white hover:scale-110',
};

/** Round previous/next button used by every slider. */
export default function CarouselArrow({ direction = 'next', variant = 'inline', onClick, className = '' }) {
  const Icon = direction === 'next' ? LuChevronRight : LuChevronLeft;
  const label = direction === 'next' ? 'Next slide' : 'Previous slide';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`group/arrow flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-out-expo active:scale-95 ${VARIANTS[variant]} ${className}`}
    >
      <Icon
        className={`h-5 w-5 transition-transform duration-300 ${
          direction === 'next' ? 'group-hover/arrow:translate-x-0.5' : 'group-hover/arrow:-translate-x-0.5'
        }`}
      />
    </button>
  );
}
