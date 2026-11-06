import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu';
import { labels, routes } from '../../data/site';

/**
 * One product tile. Hover: card lifts, image zooms, the CTA fills in.
 * `product.extraImages` renders the small thumbnail strip when present.
 */
export default function ProductCard({ product }) {
  const { id, brand, name, image, extraImages = [] } = product;

  return (
    <article className="group flex h-full flex-col gap-4 rounded-3xl border border-stone-200/70 bg-white p-3 shadow-soft transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift">
      <Link
        to={routes.product(id)}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-square overflow-hidden rounded-2xl bg-stone-100"
      >
        <img
          src={image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
        />
        {/* subtle brand wash on hover */}
        <span className="absolute inset-0 bg-gradient-to-t from-brand-900/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </Link>

      {extraImages.length > 0 && (
        <div className="flex gap-1">
          {extraImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              loading="lazy"
              className="h-[30px] w-[30px] rounded-md object-cover ring-1 ring-stone-200 transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:ring-accent-500"
            />
          ))}
        </div>
      )}

      <div className="flex flex-col gap-1.5 text-center">
        <p className="text-xs font-normal tracking-wide text-stone-500">{brand}</p>
        <h3 className="text-lg font-semibold text-stone-900 transition-colors duration-300 group-hover:text-brand-700 sm:text-xl">
          {name}
        </h3>
      </div>

      <div className="mt-auto text-center">
        <Link
          to={routes.product(id)}
          className="group/cta relative inline-flex items-center overflow-hidden rounded-full border border-brand-700/40 px-5 py-1.5 text-[0.9rem] font-medium text-brand-700 transition-all duration-300 hover:border-brand-700 hover:bg-brand-700 hover:text-white focus-visible:bg-brand-700 focus-visible:text-white"
        >
          {labels.browseProduct}
          <LuArrowUpRight
            aria-hidden="true"
            className="h-4 w-0 opacity-0 transition-all duration-300 group-hover/cta:ml-1.5 group-hover/cta:w-4 group-hover/cta:opacity-100 group-focus-visible/cta:ml-1.5 group-focus-visible/cta:w-4 group-focus-visible/cta:opacity-100"
          />
        </Link>
      </div>
    </article>
  );
}
