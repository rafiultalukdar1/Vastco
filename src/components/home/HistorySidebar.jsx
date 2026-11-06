import { Link } from 'react-router-dom';
import { LuHistory } from 'react-icons/lu';
import { historyImages } from '../../data/products';
import { labels, routes } from '../../data/site';

/** Sticky "recently viewed" rail on the right of the home page (desktop only). */
export default function HistorySidebar() {
  return (
    <aside
      aria-label={labels.history}
      className="sticky top-28 mt-3 hidden w-[84px] shrink-0 rounded-3xl border border-stone-200/70 bg-white/80 p-3 shadow-soft backdrop-blur lg:block"
    >
      <h2 className="flex flex-col items-center gap-1 text-center text-[13px] font-normal text-stone-400">
        <LuHistory aria-hidden="true" className="h-4 w-4" />
        {labels.history}
      </h2>
      <ul className="flex flex-col gap-2.5 pt-3">
        {historyImages.map((src, i) => (
          <li key={i}>
            <Link
              to={routes.product(i + 1)}
              className="block overflow-hidden rounded-xl bg-stone-100 ring-1 ring-stone-200 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-float hover:ring-2 hover:ring-accent-500"
            >
              <img src={src} alt="" loading="lazy" className="aspect-square w-full object-cover" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
