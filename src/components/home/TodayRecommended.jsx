import Reveal from '../ui/Reveal';
import ProductGrid from '../product/ProductGrid';
import RecommendedSlider from '../sliders/RecommendedSlider';
import { recommendedProducts } from '../../data/products';

/** "本日推薦｜NEW": category chips slider followed by the recommended product grid. */
export default function TodayRecommended() {
  return (
    <section aria-labelledby="today-recommended" className="flex flex-col gap-4 pt-5">
      <Reveal>
        <h2 id="today-recommended" className="text-lg font-medium text-stone-800">
          本日推薦｜
          <span className="ml-0.5 inline-block rounded-md bg-accent-500 px-2 py-0.5 align-middle text-xs font-bold tracking-wider text-white shadow-soft">
            NEW
          </span>
        </h2>
      </Reveal>

      <Reveal delay={80}>
        <RecommendedSlider />
      </Reveal>

      <ProductGrid
        products={recommendedProducts}
        className="grid-cols-2 pb-6 pt-2 md:grid-cols-3 2xl:grid-cols-6"
      />
    </section>
  );
}
