import React from 'react';
import { FinancialProduct } from '../../types';

interface LoanCardProps {
  product: FinancialProduct;
  onSelect: (product: FinancialProduct) => void;
}

export const LoanCard: React.FC<LoanCardProps> = ({ product, onSelect }) => {
  return (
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

      <span className='inline-block w-fit bg-blue-900/50 text-blue-300 border border-blue-500/30 px-3 py-1 text-xs font-semibold rounded-full mb-4'>{product.category}</span>
      <p className="text-gray-400 text-sm flex-grow mb-4">{product.description}</p>
      
      <div className="grid grid-cols-3 gap-2 text-center mb-4">
          <div className="bg-gray-900/50 p-2 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-400">Interest Rate</p>
              <p className="text-md font-bold text-indigo-400">{product.interestRate}</p>
          </div>
           <div className="bg-gray-900/50 p-2 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-400">Max Amount</p>
              <p className="text-md font-bold text-white">${product.maxLoanAmount?.toLocaleString()}</p>
          </div>
           <div className="bg-gray-900/50 p-2 rounded-lg border border-gray-700">
              <p className="text-xs text-gray-400">Tenure</p>
              <p className="text-md font-bold text-white">{product.tenure}</p>
          </div>
      </div>
      
      <div className="mt-auto">
        <button
            onClick={() => onSelect(product)}
            className="w-full bg-gray-700 hover:bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300">
            View Details
        </button>
      </div>
    </div>
  );
};