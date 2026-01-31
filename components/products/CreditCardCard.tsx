import React, { useState, useEffect } from 'react';
import { FinancialProduct } from '../../types';
import { generateCardBackground } from '../../services/imageGenerationService';

interface CreditCardCardProps {
  product: FinancialProduct;
  onSelect: (product: FinancialProduct) => void;
}

export const CreditCardCard: React.FC<CreditCardCardProps> = ({ product, onSelect }) => {
  const [cardBg, setCardBg] = useState<string | null>(null);
  const [isLoadingBg, setIsLoadingBg] = useState(true);

  useEffect(() => {
    // Prevent re-fetching if we already have a URL (e.g., from parent state)
    if (product.cardImageUrl) {
      setCardBg(product.cardImageUrl);
      setIsLoadingBg(false);
      return;
    }

    setIsLoadingBg(true);
    generateCardBackground(product.name).then(imageUrl => {
      if (imageUrl) {
        setCardBg(imageUrl);
      }
      setIsLoadingBg(false);
    });
  }, [product.name, product.cardImageUrl]);

  return (
    <div className="product-card bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col h-full">
      {/* Card Visual Container */}
      <div className="relative p-4">
        <div className="credit-card-visual w-full h-auto aspect-[100/63]">
          {isLoadingBg && <div className="absolute inset-0 bg-gray-700 animate-pulse z-0"></div>}
          {cardBg && <img src={cardBg} alt={`${product.name} background`} className="credit-card-bg" />}
          <div className="credit-card-content">
            <div className="flex justify-between items-start">
              <img src={product.imageUrl} alt={`${product.institution} logo`} className="h-8 w-auto bg-white/80 rounded-sm p-1" />
              <div className="credit-card-chip"></div>
            </div>
            <div>
              <p className="text-md font-semibold tracking-wider font-mono drop-shadow-md">{product.name}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Card Details */}
      <div className="p-6 pt-2 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-md font-bold text-gray-200">{product.institution}</p>
            <h3 className="font-bold text-xl text-white">{product.name}</h3>
          </div>
          {product.promoted && (
            <div className="bg-yellow-400/20 text-yellow-300 text-xs font-bold px-3 py-1 rounded-full uppercase border border-yellow-500/50 flex-shrink-0">
              Featured
            </div>
          )}
        </div>
        
        <p className="text-gray-400 text-sm flex-grow mb-4">{product.description}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700 text-center">
            <p className="text-xs text-gray-400">Annual Fee</p>
            <p className="text-lg font-bold text-white">${product.annualFee}</p>
          </div>
          <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-700 text-center">
            <p className="text-xs text-gray-400">Reward Rate</p>
            <p className="text-lg font-bold text-white">{product.rewardRate}</p>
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
    </div>
  );
};
