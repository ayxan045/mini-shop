import { useState, useEffect } from 'react';
import { Product, ProductsResponse } from '../types';
import { getProducts, getProductsByCategory, searchProducts } from '../api/productService';

interface UseProductsOptions {
  category?: string;
  searchQuery?: string;
  limit?: number;
  skip?: number;
}

interface UseProductsReturn {
  products: Product[];
  total: number;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useProducts = (options: UseProductsOptions = {}): UseProductsReturn => {
  const { category, searchQuery, limit = 20, skip = 0 } = options;
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        let result: ProductsResponse;
        if (searchQuery) {
          result = await searchProducts(searchQuery);
        } else if (category) {
          result = await getProductsByCategory(category, limit, skip);
        } else {
          result = await getProducts(limit, skip);
        }
        if (!cancelled) {
          setProducts(result.products);
          setTotal(result.total);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load products');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchData();
    return () => { cancelled = true; };
  }, [category, searchQuery, limit, skip, trigger]);

  return { products, total, loading, error, refetch: () => setTrigger((t) => t + 1) };
};
