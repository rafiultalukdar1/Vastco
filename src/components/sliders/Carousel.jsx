import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, EffectFade, Pagination } from 'swiper/modules';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

/**
 * Thin wrapper around Swiper shared by every slider on the site.
 * - Exposes imperative `prev()` / `next()` so arrow buttons need no CSS-class wiring.
 * - Autoplays (looping) but pauses on hover, and is disabled for reduced-motion users.
 */
const Carousel = forwardRef(function Carousel(
  {
    items,
    renderItem,
    breakpoints,
    spaceBetween = 20,
    slidesPerView = 1,
    autoplayDelay = 3000,
    speed = 600,
    fade = false,
    pagination = false,
    className = '',
    slideClassName = '',
    label,
  },
  ref,
) {
  const swiperRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useImperativeHandle(
    ref,
    () => ({
      prev: () => swiperRef.current?.slidePrev(),
      next: () => swiperRef.current?.slideNext(),
    }),
    [],
  );

  return (
    <Swiper
      modules={[A11y, Autoplay, EffectFade, Pagination]}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
      }}
      loop
      speed={speed}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      breakpoints={breakpoints}
      effect={fade ? 'fade' : 'slide'}
      fadeEffect={fade ? { crossFade: true } : undefined}
      pagination={pagination ? { clickable: true } : false}
      autoplay={
        reducedMotion ? false : { delay: autoplayDelay, disableOnInteraction: false, pauseOnMouseEnter: true }
      }
      a11y={{ containerMessage: label }}
      className={className}
    >
      {items.map((item, index) => (
        // Index keys are intentional: some lists (e.g. categories) legitimately repeat entries.
        <SwiperSlide key={index} className={slideClassName}>
          {renderItem(item, index)}
        </SwiperSlide>
      ))}
    </Swiper>
  );
});

export default Carousel;
