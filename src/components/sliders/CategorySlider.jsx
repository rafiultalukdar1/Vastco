import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Carousel from './Carousel';
import CarouselArrow from '../ui/CarouselArrow';
import { categoryLinks, routes } from '../../data/site';

const BREAKPOINTS = {
  0: { slidesPerView: 3, spaceBetween: 8 },
  576: { slidesPerView: 4, spaceBetween: 12 },
  768: { slidesPerView: 5, spaceBetween: 16 },
  992: { slidesPerView: 8, spaceBetween: 20 },
};

/** Horizontal category strip that sits right under the header. */
export default function CategorySlider() {
  const carousel = useRef(null);

  return (
    <section aria-label="Categories" className="border-b border-stone-200/70 bg-white">
      <div className="page-container">
        <div className="mx-auto flex items-center gap-2 py-2.5 lg:w-4/5">
          <CarouselArrow direction="prev" onClick={() => carousel.current?.prev()} />

          <div className="min-w-0 flex-1">
            <Carousel
              ref={carousel}
              items={categoryLinks}
              breakpoints={BREAKPOINTS}
              label="Category slider"
              renderItem={(name) => (
                <Link
                  to={routes.products}
                  className="group relative block rounded-lg px-2 py-3 text-center text-sm font-medium text-stone-600 transition-colors duration-300 hover:text-brand-700"
                >
                  <span className="relative inline-block">
                    {name}
                    {/* underline grows from the centre on hover */}
                    <span className="absolute -bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-accent-500 transition-all duration-300 ease-out-expo group-hover:w-full" />
                  </span>
                </Link>
              )}
            />
          </div>

          <CarouselArrow direction="next" onClick={() => carousel.current?.next()} />
        </div>
      </div>
    </section>
  );
}
