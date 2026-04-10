import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { getCategoryList } from '../api/productService';
import FilterBar from '../components/category/FilterBar';
import ProductCard from '../components/common/ProductCard';
import { ProductGridSkeleton } from '../components/common/Skeleton';
import ErrorMessage from '../components/common/ErrorMessage';
import { SortOption } from '../types';

const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(slug === 'all' ? 'all' : (slug || 'all'));

  const categoryForFetch = selectedCategory === 'all' ? undefined : selectedCategory;
  const { products, loading, error, refetch } = useProducts({
    category: categoryForFetch,
    searchQuery: searchQuery || undefined,
    limit: 40,
  });

  useEffect(() => {
    getCategoryList().then(setCategories).catch(console.error);
  }, []);

  useEffect(() => {
    setSelectedCategory(slug === 'all' ? 'all' : (slug || 'all'));
  }, [slug]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= priceRange[1]);
    switch (sortBy) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating': list = [...list].sort((a, b) => b.rating - a.rating); break;
      case 'discount': list = [...list].sort((a, b) => b.discountPercentage - a.discountPercentage); break;
    }
    return list;
  }, [products, sortBy, priceRange]);

  const pageTitle = searchQuery
    ? `Search: "${searchQuery}"`
    : selectedCategory === 'all'
    ? 'All Products'
    : selectedCategory.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="container-main py-10">
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl">{pageTitle}</h1>
      </div>

      <FilterBar
        total={filtered.length}
        sortBy={sortBy}
        onSortChange={setSortBy}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {loading && <ProductGridSkeleton count={12} />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">No products found.</p>
        </div>
      )}
      {!loading && !error && filtered.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
