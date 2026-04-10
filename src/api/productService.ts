import axiosInstance from './axiosInstance';
import { Product, ProductsResponse } from '../types';

export const getProducts = async (limit = 20, skip = 0): Promise<ProductsResponse> => {
  const { data } = await axiosInstance.get<ProductsResponse>(
    `/products?limit=${limit}&skip=${skip}`
  );
  return data;
};

export const getProductById = async (id: number): Promise<Product> => {
  const { data } = await axiosInstance.get<Product>(`/products/${id}`);
  return data;
};

export const searchProducts = async (query: string): Promise<ProductsResponse> => {
  const { data } = await axiosInstance.get<ProductsResponse>(
    `/products/search?q=${encodeURIComponent(query)}`
  );
  return data;
};

export const getCategoryList = async (): Promise<string[]> => {
  const { data } = await axiosInstance.get<string[]>('/products/category-list');
  return data;
};

export const getProductsByCategory = async (
  category: string,
  limit = 20,
  skip = 0
): Promise<ProductsResponse> => {
  const { data } = await axiosInstance.get<ProductsResponse>(
    `/products/category/${category}?limit=${limit}&skip=${skip}`
  );
  return data;
};
