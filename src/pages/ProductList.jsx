import { Link } from 'react-router-dom';
import PageTitle from '../components/ui/PageTitle';
import Reveal from '../components/ui/Reveal';
import ProductGrid from '../components/product/ProductGrid';
import { listProducts } from '../data/products';
import { routes, sidebarCategories } from '../data/site';

const ACTIVE_CATEGORY = '磁磚';
// Filter groups from the original design; they have no options yet.
const FILTER_GROUPS = ['品牌', '尺寸', '最低數量'];

function CategorySidebar() {
  return (
    <aside
      aria-label="Filters"
      className="flex flex-col gap-3 rounded-3xl border border-stone-200/70 bg-white p-5 shadow-soft lg:sticky lg:top-28 lg:w-60 lg:shrink-0 lg:gap-4 lg:p-7 lg:self-start"
    >
      <h2 className="text-lg font-semibold text-stone-900 lg:text-xl">類別</h2>

      {/* Mobile/tablet: scrolling chips (the original hid the list here). Desktop: vertical list. */}
      <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
        {sidebarCategories.map((name) => {
          const active = name === ACTIVE_CATEGORY;
          return (
            <li key={name} className="shrink-0">
              <Link
                to={routes.products}
                aria-current={active ? 'page' : undefined}
                className={`block rounded-full px-4 py-2 text-sm transition-all duration-300 lg:rounded-xl lg:py-2 lg:hover:translate-x-1 ${
                  active
                    ? 'bg-brand-700 font-medium text-white shadow-soft'
                    : 'bg-stone-100 text-stone-600 hover:bg-brand-50 hover:text-brand-700 lg:bg-transparent'
                }`}
              >
                {name}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-stone-200 pt-4 lg:flex-col lg:gap-3">
        {FILTER_GROUPS.map((name) => (
          <h2 key={name} className="text-lg font-semibold text-stone-900 lg:text-xl">
            {name}
          </h2>
        ))}
      </div>
    </aside>
  );
}

export default function ProductList() {
  return (
    <div className="mx-auto w-[90%] max-w-[1720px] py-10">
      <Reveal>
        <PageTitle current="磁磚" />
      </Reveal>

      <div className="flex flex-col gap-6 pt-5 lg:flex-row lg:gap-8">
        <Reveal direction="right">
          <CategorySidebar />
        </Reveal>

        <section aria-label="Products" className="min-w-0 flex-1">
          <ProductGrid
            products={listProducts}
            className="grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6"
          />
        </section>
      </div>
    </div>
  );
}
