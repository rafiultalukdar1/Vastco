import Reveal from '../ui/Reveal';
import ProductCard from './ProductCard';

/**
 * Responsive grid of ProductCards with a staggered reveal.
 * `className` controls the column layout so each page can choose its own density.
 */
export default function ProductGrid({ products, className = '' }) {
  return (
    <div className={`grid gap-3 sm:gap-4 ${className}`}>
      {products.map((product, i) => (
        <Reveal key={product.id} delay={(i % 6) * 70} className="h-full">
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  );
}
