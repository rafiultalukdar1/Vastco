import { Link } from 'react-router-dom';
import { quickNav, routes } from '../../data/site';

/** Sticky icon rail on the left of the home page (desktop only). */
export default function QuickNavSidebar() {
  return (
    <aside
      aria-label="Quick navigation"
      className="sticky top-28 mt-24 hidden w-[76px] shrink-0 rounded-3xl border border-stone-200/70 bg-white/80 py-3 shadow-soft backdrop-blur lg:block"
    >
      <ul className="flex flex-col items-center gap-1.5">
        {quickNav.map(({ label, icon: Icon }) => (
          <li key={label} className="w-full px-2">
            <Link
              to={routes.products}
              className="group flex flex-col items-center gap-1 rounded-2xl py-2 text-center text-[13px] text-stone-600 transition-all duration-300 hover:bg-brand-700 hover:text-white hover:shadow-float"
            >
              <Icon
                aria-hidden="true"
                className="h-[26px] w-[26px] text-brand-700 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:text-accent-400"
              />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
