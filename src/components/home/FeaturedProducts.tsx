import { Link } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import ProductCard from '../common/ProductCard';
import { ProductGridSkeleton } from '../common/Skeleton';
import ErrorMessage from '../common/ErrorMessage';

const FeaturedProducts: React.FC = () => {
  const { products, loading, error, refetch } = useProducts({ limit: 8 });

  return (
    <section className="container-main py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2">Handpicked</p>
          <h2 className="text-3xl">Featured Products</h2>
        </div>
        <Link to="/category/all" className="text-sm font-medium underline hover:text-accent transition-colors hidden md:block">
          View All →
        </Link>
      </div>

      {loading && <ProductGridSkeleton count={8} />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="text-center mt-10 md:hidden">
        <Link to="/category/all" className="btn-outline inline-block">View All Products</Link>
      </div>
    </section>
  );
};

export default FeaturedProducts;
