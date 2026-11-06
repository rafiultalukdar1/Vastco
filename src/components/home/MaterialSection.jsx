import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu';
import Reveal from '../ui/Reveal';
import ProductGrid from '../product/ProductGrid';
import { images } from '../../assets/images';
import { routes } from '../../data/site';
import { sectionProducts } from '../../data/products';

/**
 * A material section (磁磚 / 衛浴): title + sub-category links beside a tall feature image,
 * with an 8-product grid on the right. On narrow screens the layout stacks and the
 * sub-category links become a scrollable chip row (the original simply hid them).
 */
export default function MaterialSection({ title, subLinks }) {
  return (
    <section aria-label={title} className="flex flex-col gap-6 py-6 lg:flex-row lg:items-stretch">
      {/* left block */}
      <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:w-[38%] lg:shrink-0 lg:self-start 2xl:w-[36%] 2xl:flex-row">
        <Reveal direction="right" className="flex flex-col gap-4 lg:py-2 2xl:justify-between">
          <Link
            to={routes.products}
            className="group inline-flex items-center gap-1.5 text-2xl font-semibold text-brand-700 transition-colors duration-300 hover:text-accent-600"
          >
            {title}
            <LuArrowUpRight
              aria-hidden="true"
              className="h-5 w-5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </Link>

          <ul className="no-scrollbar -mx-1 flex gap-2.5 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0 2xl:flex-col 2xl:flex-nowrap 2xl:items-end 2xl:gap-4">
            {subLinks.map((label) => (
              <li key={label} className="shrink-0">
                <Link
                  to={routes.products}
                  className="block rounded-full border border-stone-300 bg-white px-5 py-2.5 text-[0.9rem] font-light text-stone-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-700 hover:bg-brand-700 hover:text-white hover:shadow-float 2xl:px-6 2xl:py-3"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal direction="up" delay={100} className="mx-auto w-full max-w-sm flex-1 lg:mx-0 lg:max-w-none">
          <div className="group relative overflow-hidden rounded-3xl bg-stone-200 shadow-soft">
            {/* natural aspect ratio: the artwork contains text, so it must never be cropped */}
            <img
              src={images.sectionTall}
              alt=""
              loading="lazy"
              className="h-auto w-full transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
            />
          </div>
        </Reveal>
      </div>

      {/* right block */}
      <ProductGrid products={sectionProducts} className="min-w-0 grid-cols-2 md:grid-cols-4 lg:flex-1 lg:grid-cols-2 2xl:grid-cols-4" />
    </section>
  );
}
