import React from 'react';
import { FinancialProduct } from '../types';
import { CreditCardCard } from './products/CreditCardCard';
import { LoanCard } from './products/LoanCard';
import { InvestmentCard } from './products/InvestmentCard';
import { DefaultCard } from './products/DefaultCard';

interface PromotedProductsProps {
  products: FinancialProduct[];
  onProductSelect: (product: FinancialProduct) => void;
}

const renderProductCard = (product: FinancialProduct, onProductSelect: (product: FinancialProduct) => void) => {
    switch (product.category) {
      case 'Credit Cards':
        return <CreditCardCard product={product} onSelect={onProductSelect} />;
      case 'Personal Loans':
      case 'Mortgages':
        return <LoanCard product={product} onSelect={onProductSelect} />;
      case 'Investments':
        return <InvestmentCard product={product} onSelect={onProductSelect} />;
      default:
        return <DefaultCard product={product} onSelect={onProductSelect} />;
    }
};

export const PromotedProducts: React.FC<PromotedProductsProps> = ({ products, onProductSelect }) => {
  return (
    <section className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
        <h3 className="text-2xl font-bold text-white mb-6 border-l-4 border-indigo-500 pl-4">Featured Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {products.map(product => (
                <div key={product.id}>
                    {renderProductCard(product, onProductSelect)}
                </div>
            ))}
        </div>
    </section>
  );
};
