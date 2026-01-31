import React from 'react';
import { FinancialProduct } from '../types';

interface ProductCardProps {
  product: FinancialProduct;
  onSelect: (product: FinancialProduct) => void;
}

const categoryColors: { [key: string]: string } = {
  'Credit Cards': 'bg-red-900/50 text-red-300 border border-red-500/30',
  'Personal Loans': 'bg-blue-900/50 text-blue-300 border border-blue-500/30',
  'Mortgages': 'bg-green-900/50 text-green-300 border border-green-500/30',
  'Investments': 'bg-yellow-900/50 text-yellow-300 border border-yellow-500/30',
  'Insurance': 'bg-purple-900/50 text-purple-300 border border-purple-500/30',
};


export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-indigo-500/20 hover:ring-1 hover:ring-gray-700 flex flex-col md:flex-row items-start gap-6 p-6">
      <img className="w-24 h-24 object-cover rounded-md border-2 border-gray-700" src={product.imageUrl} alt={`${product.institution} logo`} />
      
      <div className="flex-grow flex flex-col h-full w-full">
        <div className="flex justify-between items-start mb-2 w-full">
            <div>
              <p className="text-lg font-bold text-gray-200">{product.institution}</p>
              <h3 className="font-bold text-2xl text-white hover:text-indigo-400 transition-colors cursor-pointer">{product.name}</h3>
            </div>
            {product.promoted && (
              <div className="bg-yellow-400/20 text-yellow-300 text-xs font-bold px-3 py-1 rounded-full uppercase border border-yellow-500/50 flex-shrink-0">
                Featured
              </div>
            )}
        </div>

        <div className="flex items-center gap-2 mb-4">
            <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${categoryColors[product.category] || 'bg-gray-700 text-gray-300'}`}>
                {product.category}
            </span>
        </div>
        
        <p className="text-gray-400 text-base flex-grow mb-4">{product.description}</p>
        
        <div className="mt-auto flex justify-end">
            <button
                onClick={() => onSelect(product)}
                className="bg-gray-700 hover:bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                View Details
            </button>
        </div>
      </div>
    </div>
  );
};
