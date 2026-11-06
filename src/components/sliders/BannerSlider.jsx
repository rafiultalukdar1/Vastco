import { useRef } from 'react';
import Carousel from './Carousel';
import CarouselArrow from '../ui/CarouselArrow';
import { images } from '../../assets/images';

export default function BannerSlider() {
  const carousel = useRef(null);

  return (
    <section aria-label="Featured banners" className="relative bg-stone-200">
      <Carousel
        ref={carousel}
        items={images.banners}
        spaceBetween={0}
        autoplayDelay={4500}
        speed={900}
        fade
        pagination
        label="Banner slider"
        // Pagination dots: outlined so they stay visible on both light and dark banners; the active one stretches into a pill
        className="[--swiper-pagination-bottom:12px] [--swiper-pagination-bullet-inactive-color:#ffffff] [--swiper-pagination-bullet-inactive-opacity:0.95] [--swiper-pagination-color:#f87f00] [--swiper-pagination-bullet-size:9px] [&_.swiper-pagination-bullet]:shadow-[0_0_0_1px_rgba(4,44,35,0.35)] [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet-active]:!w-6 [&_.swiper-pagination-bullet-active]:!rounded-full"
        slideClassName="group overflow-hidden"
        renderItem={(src, i) => (
          <div className="relative h-40 sm:h-52 md:aspect-[5/1] md:h-auto">
            <img
              src={src}
              alt={`Vastco banner ${i + 1}`}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              className="h-full w-full origin-center object-cover group-[.swiper-slide-active]:animate-kenburns motion-reduce:animate-none"
            />
          </div>
        )}
      />

      {/* soft vignette so arrows and dots stay readable on any banner */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-1/3 bg-gradient-to-t from-black/25 to-transparent" />

      <CarouselArrow
        direction="prev"
        variant="glass"
        onClick={() => carousel.current?.prev()}
        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 sm:left-5"
      />
      <CarouselArrow
        direction="next"
        variant="glass"
        onClick={() => carousel.current?.next()}
        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 sm:right-5"
      />
    </section>
  );
}
