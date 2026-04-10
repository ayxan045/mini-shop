import React from 'react';
import { SortOption } from '../../types';

interface FilterBarProps {
  total: number;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Best Rating' },
  { value: 'discount', label: 'Best Discount' },
];

const FilterBar: React.FC<FilterBarProps> = ({
  total,
  sortBy,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  categories,
  selectedCategory,
  onCategoryChange,
}) => (
  <div className="flex flex-wrap items-center gap-4 py-4 border-b border-gray-100 mb-6">
    <p className="text-sm text-gray-400 mr-auto">{total} products</p>

    <select
      value={selectedCategory}
      onChange={(e) => onCategoryChange(e.target.value)}
      className="text-sm border border-gray-200 rounded px-3 py-2 outline-none focus:border-primary bg-white"
    >
      <option value="all">All Categories</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
        </option>
      ))}
    </select>

    <div className="flex items-center gap-2 text-sm">
      <label className="text-gray-500 whitespace-nowrap">Max ${priceRange[1]}</label>
      <input
        type="range"
        min={0}
        max={2000}
        step={50}
        value={priceRange[1]}
        onChange={(e) => onPriceRangeChange([priceRange[0], Number(e.target.value)])}
        className="w-24 accent-primary"
      />
    </div>

    <select
      value={sortBy}
      onChange={(e) => onSortChange(e.target.value as SortOption)}
      className="text-sm border border-gray-200 rounded px-3 py-2 outline-none focus:border-primary bg-white"
    >
      {sortOptions.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  </div>
);

export default FilterBar;
