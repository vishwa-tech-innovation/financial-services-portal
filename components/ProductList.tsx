import React from 'react';
import { FinancialProduct } from '../types';
import { CreditCardCard } from './products/CreditCardCard';
import { LoanCard } from './products/LoanCard';
import { InvestmentCard } from './products/InvestmentCard';
import { DefaultCard } from './products/DefaultCard';

const renderProductCard = (product: FinancialProduct, onSelect: (product: FinancialProduct) => void) => {
    switch (product.category) {
      case 'Credit Cards':
        return <CreditCardCard product={product} onSelect={onSelect} />;
      case 'Personal Loans':
      case 'Mortgages':
        return <LoanCard product={product} onSelect={onSelect} />;
      case 'Investments':
        return <InvestmentCard product={product} onSelect={onSelect} />;
      default:
        // Fallback for categories like 'Insurance'
        return <DefaultCard product={product} onSelect={onSelect} />;
    }
  };


interface ProductListProps {
  products: FinancialProduct[];
  onProductSelect: (product: FinancialProduct) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products, onProductSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {products.map(product => (
        <div key={product.id}>
            {renderProductCard(product, onProductSelect)}
        </div>
      ))}
    </div>
  );
};
