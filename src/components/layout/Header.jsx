import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuPenLine, LuSearch, LuUserRound } from 'react-icons/lu';
import useScrollPast from '../../hooks/useScrollPast';
import { images } from '../../assets/images';
import { labels, routes } from '../../data/site';

export default function Header() {
  const [query, setQuery] = useState('');
  const scrolled = useScrollPast(8);

  return (
    <header
      className={`relative z-40 border-b transition-all duration-300 md:sticky md:top-0 ${
        scrolled
          ? 'border-stone-200 bg-white/85 shadow-soft backdrop-blur-xl'
          : 'border-stone-200/60 bg-white'
      }`}
    >
      <div className="page-container">
        {/* Mobile: logo + actions on row 1, search on row 2 (not sticky, to save screen space). md+: single sticky row. */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-3 md:flex-nowrap md:gap-x-6">
          <Link
            to={routes.home}
            aria-label="Vastco – home"
            className="block w-[110px] shrink-0 transition-transform duration-300 hover:scale-[1.04] sm:w-[130px] md:order-1"
          >
            <img src={images.logo} alt="Vastco" className="h-auto w-full" />
          </Link>

          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="group relative order-3 w-full md:order-2 md:w-auto md:flex-1"
          >
            <LuSearch
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-stone-400 transition-colors duration-300 group-focus-within:text-brand-700"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.search}
              aria-label={labels.search}
              className="w-full rounded-full border border-transparent bg-stone-100 py-3 pl-11 pr-6 text-stone-900 outline-none transition-all duration-300 placeholder:text-stone-500 hover:bg-stone-200/70 focus:border-brand-300 focus:bg-white focus:shadow-soft focus:ring-4 focus:ring-brand-100"
            />
          </form>

          <div className="order-2 ml-auto flex items-center gap-1.5 sm:gap-2 md:order-3 md:ml-0">
            <button
              type="button"
              className="group flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-stone-700 transition-all duration-300 hover:bg-stone-100 hover:text-brand-700 sm:px-4"
            >
              <LuPenLine
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12"
              />
              <span className="whitespace-nowrap">{labels.register}</span>
            </button>

            <button
              type="button"
              className="group flex items-center gap-2 rounded-full bg-gradient-to-br from-brand-600 to-brand-800 px-3.5 py-2 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-float sm:px-4"
            >
              <LuUserRound
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="whitespace-nowrap">{labels.login}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
