import { useRef } from 'react';
import Carousel from './Carousel';
import CarouselArrow from '../ui/CarouselArrow';

const BREAKPOINTS = {
  0: { slidesPerView: 1, spaceBetween: 16 },
  768: { slidesPerView: 2, spaceBetween: 20 },
  992: { slidesPerView: 4, spaceBetween: 20 },
};

/** Image slider with floating arrows – used by "靈感調色板" and "色彩故事｜色彩". */
export default function PlateSlider({ images, label }) {
  const carousel = useRef(null);

  return (
    <div className="relative">
      <Carousel
        ref={carousel}
        items={images}
        breakpoints={BREAKPOINTS}
        label={label}
        className="!px-3 !py-2"
        renderItem={(src) => (
          <div className="group overflow-hidden rounded-[1.75rem] bg-stone-200 shadow-soft transition-shadow duration-500 hover:shadow-lift">
            <img
              src={src}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
            />
          </div>
        )}
      />

      <CarouselArrow
        direction="prev"
        variant="floating"
        onClick={() => carousel.current?.prev()}
        className="absolute -left-2 top-1/2 z-10 -translate-y-1/2"
      />
      <CarouselArrow
        direction="next"
        variant="floating"
        onClick={() => carousel.current?.next()}
        className="absolute -right-2 top-1/2 z-10 -translate-y-1/2"
      />
    </div>
  );
}
