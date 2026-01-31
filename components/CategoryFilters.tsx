import React from 'react';
import { ProductCategory } from '../types';

interface CategoryFiltersProps {
  categories: (ProductCategory | 'All')[];
  activeCategory: ProductCategory | 'All';
  onSelectCategory: (category: ProductCategory | 'All') => void;
}

export const CategoryFilters: React.FC<CategoryFiltersProps> = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {categories.map(category => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 transform hover:scale-105 ${
            activeCategory === category
              ? 'bg-indigo-600 text-white shadow-lg'
              : 'bg-gray-700/80 text-gray-300 hover:bg-gray-700'
          }`}
          aria-pressed={activeCategory === category}
        >
          {category}
        </button>
      ))}
    </div>
  );
};
