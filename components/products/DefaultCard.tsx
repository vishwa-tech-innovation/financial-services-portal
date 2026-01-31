import React from 'react';
import { FinancialProduct } from '../../types';

interface DefaultCardProps {
  product: FinancialProduct;
  onSelect: (product: FinancialProduct) => void;
}

const categoryColors: { [key: string]: string } = {
    'Insurance': 'bg-purple-900/50 text-purple-300 border border-purple-500/30',
};

export const DefaultCard: React.FC<DefaultCardProps> = ({ product, onSelect }) => (
    <div className="product-card bg-gray-800 rounded-lg shadow-lg overflow-hidden p-6 flex flex-col h-full">
       <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          <img className="w-14 h-14 object-contain bg-white p-1 rounded-full border-2 border-gray-700" src={product.imageUrl} alt={`${product.institution} logo`} />
          <div>
            <p className="text-md font-bold text-gray-200">{product.institution}</p>
            <h3 className="font-bold text-xl text-white">{product.name}</h3>
          </div>
        </div>
        {product.promoted && (
          <div className="bg-yellow-400/20 text-yellow-300 text-xs font-bold px-3 py-1 rounded-full uppercase border border-yellow-500/50 flex-shrink-0">
            Featured
          </div>
        )}
      </div>

       <span className={`inline-block w-fit px-3 py-1 text-xs font-semibold rounded-full mb-4 ${categoryColors[product.category] || 'bg-gray-700 text-gray-300'}`}>
          {product.category}
      </span>

      <p className="text-gray-400 text-sm flex-grow mb-4">{product.description}</p>
      
      <div className="mt-auto">
          <button
              onClick={() => onSelect(product)}
              className="w-full bg-gray-700 hover:bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300">
              View Details
          </button>
      </div>
    </div>
);