import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { LuImage } from 'react-icons/lu';
import Carousel from './Carousel';
import CarouselArrow from '../ui/CarouselArrow';
import { recommendedCategories, routes } from '../../data/site';

// Fewer chips per view than the original at mid widths: with both sidebars visible
// there isn't room for eight 4-character chips between 992px and 1400px.
const BREAKPOINTS = {
  0: { slidesPerView: 2, spaceBetween: 10 },
  576: { slidesPerView: 3, spaceBetween: 12 },
  768: { slidesPerView: 4, spaceBetween: 14 },
  992: { slidesPerView: 4, spaceBetween: 14 },
  1200: { slidesPerView: 5, spaceBetween: 16 },
  1400: { slidesPerView: 6, spaceBetween: 16 },
  1700: { slidesPerView: 8, spaceBetween: 16 },
};

export default function RecommendedSlider() {
  const carousel = useRef(null);

  return (
    <div className="flex items-center gap-2">
      <CarouselArrow direction="prev" onClick={() => carousel.current?.prev()} />

      <div className="min-w-0 flex-1 px-1">
        <Carousel
          ref={carousel}
          items={recommendedCategories}
          breakpoints={BREAKPOINTS}
          label="Recommended categories"
          renderItem={(name) => (
            <Link
              to={routes.products}
              className="group flex items-center justify-between gap-2 rounded-lg bg-gradient-to-br from-brand-700 to-brand-900 px-4 py-2.5 text-white shadow-soft transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="flex-1 truncate text-[0.95rem] font-semibold">{name}</span>
              <LuImage
                aria-hidden="true"
                className="h-[18px] w-[18px] shrink-0 text-accent-400 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125"
              />
            </Link>
          )}
        />
      </div>

      <CarouselArrow direction="next" onClick={() => carousel.current?.next()} />
    </div>
  );
}
