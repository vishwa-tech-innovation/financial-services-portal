import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { AddServiceModal } from './components/AddServiceModal';
import { FinancialProduct, ProductCategory } from './types';
import { ProductDetailView } from './components/ProductDetailView';
import { CategoryFilters } from './components/CategoryFilters';
import { PromotedProducts } from './components/PromotedProducts';

const INITIAL_PRODUCTS: FinancialProduct[] = [
  {
    id: 1,
    name: 'Platinum Rewards Card',
    institution: 'Global Bank',
    description: 'Earn 3x points on travel and dining. Enjoy premium benefits and a low introductory APR. Your passport to a world of rewards.',
    category: 'Credit Cards',
    imageUrl: 'https://picsum.photos/seed/globalbank/400',
    promoted: true,
    applyUrl: '#',
    keyFeatures: ['3x Points on Travel & Dining', 'Low Introductory APR', 'Premium Travel Benefits', 'No Foreign Transaction Fees'],
    annualFee: 95,
    rewardRate: '3x Points',
  },
  {
    id: 4,
    name: 'Easy-Apply Personal Loan',
    institution: 'QuickCredit Corp',
    description: 'Get funds for your personal needs quickly. Fast approval process with competitive interest rates and no hidden fees.',
    category: 'Personal Loans',
    imageUrl: 'https://picsum.photos/seed/quickcredit/400',
    promoted: false,
    applyUrl: '#',
    keyFeatures: ['Fast Approval', 'Competitive Rates', 'No Hidden Fees', 'Flexible Repayment'],
    interestRate: '5.99%',
    maxLoanAmount: 50000,
    tenure: 'Up to 60 months'
  },
  {
    id: 3,
    name: 'Future Growth Fund',
    institution: 'Vanguard Investments',
    description: 'Invest in a diversified portfolio of high-growth stocks. A smart choice for long-term capital appreciation and building wealth.',
    category: 'Investments',
    imageUrl: 'https://picsum.photos/seed/vanguard/400',
    promoted: false,
    applyUrl: '#',
    keyFeatures: ['Diversified Portfolio', 'High-Growth Stocks Focus', 'Long-Term Capital Appreciation', 'Professionally Managed'],
    expectedReturn: '8-12% p.a.',
    riskLevel: 'Medium',
    minInvestment: 500,
  },
  {
    id: 2,
    name: 'Home Advantage Mortgage',
    institution: 'Summit Financial',
    description: 'Secure your dream home with our competitive fixed-rate mortgages. Flexible terms and expert guidance to help you every step of the way.',
    category: 'Mortgages',
    imageUrl: 'https://picsum.photos/seed/summit/400',
    promoted: false,
    applyUrl: '#',
    keyFeatures: [],
    interestRate: '4.25%',
    maxLoanAmount: 750000,
    tenure: '15 or 30 years'
  },
  {
    id: 6,
    name: 'Student Saver Card',
    institution: 'Campus Bank',
    description: 'Build your credit history while enjoying cashback on books and supplies. Designed specifically for students.',
    category: 'Credit Cards',
    imageUrl: 'https://picsum.photos/seed/campusbank/400',
    promoted: false,
    applyUrl: '#',
    keyFeatures: [],
    annualFee: 0,
    rewardRate: '1.5% Cashback'
  },
  {
    id: 5,
    name: 'LifeGuard Term Insurance',
    institution: 'SecureLife Assurance',
    description: 'Protect your family\'s future with our affordable term life insurance plans. Peace of mind for you and your loved ones.',
    category: 'Insurance',
    imageUrl: 'https://picsum.photos/seed/securelife/400',
    promoted: true,
    applyUrl: '#',
    keyFeatures: ['Affordable Premiums', 'Flexible Term Lengths', 'Guaranteed Payout', 'Quick Online Quotes'],
  },
];

const APP_CATEGORIES = ['All', ...Array.from(new Set(INITIAL_PRODUCTS.map(p => p.category)))] as (ProductCategory | 'All')[];

function App() {
  const [products, setProducts] = useState<FinancialProduct[]>(INITIAL_PRODUCTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<FinancialProduct | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All'>('All');

  const handleOpenModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleAddProduct = useCallback((newProductData: Omit<FinancialProduct, 'id' | 'applyUrl' | 'keyFeatures'>) => {
    const newProduct: FinancialProduct = {
      ...newProductData,
      id: Date.now(),
      applyUrl: '#',
      keyFeatures: [],
      // Add default values for any missing category-specific fields
      annualFee: newProductData.annualFee ?? (newProductData.category === 'Credit Cards' ? 0 : undefined),
      rewardRate: newProductData.rewardRate ?? (newProductData.category === 'Credit Cards' ? 'N/A' : undefined),
      interestRate: newProductData.interestRate ?? (['Personal Loans', 'Mortgages'].includes(newProductData.category) ? 'N/A' : undefined),
      maxLoanAmount: newProductData.maxLoanAmount ?? (['Personal Loans', 'Mortgages'].includes(newProductData.category) ? 0 : undefined),
      tenure: newProductData.tenure ?? (['Personal Loans', 'Mortgages'].includes(newProductData.category) ? 'N/A' : undefined),
      expectedReturn: newProductData.expectedReturn ?? (newProductData.category === 'Investments' ? 'N/A' : undefined),
      riskLevel: newProductData.riskLevel ?? (newProductData.category === 'Investments' ? 'Medium' : undefined),
      minInvestment: newProductData.minInvestment ?? (newProductData.category === 'Investments' ? 0 : undefined),
    };
    
    setProducts(prevProducts => [newProduct, ...prevProducts]);
    setIsModalOpen(false);
  }, []);

  const handleSelectProduct = useCallback((product: FinancialProduct) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const promotedProducts = products.filter(p => p.promoted);
  const regularProducts = products.filter(p => !p.promoted);
  const filteredProducts = activeCategory === 'All' 
    ? regularProducts 
    : regularProducts.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header onAddServiceClick={handleOpenModal} />
      <main className="container mx-auto px-6 lg:px-8 py-10">
         {selectedProduct ? (
          <ProductDetailView product={selectedProduct} onBack={handleClearSelection} />
        ) : (
          <>
            <h2 className="text-3xl font-bold text-gray-100 mb-4">Find Your Next Financial Product</h2>
            <p className="text-lg text-gray-400 mb-8">Browse curated listings from top institutions to find the service that's right for you.</p>
            
            <CategoryFilters 
              categories={APP_CATEGORIES}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
            />

            {promotedProducts.length > 0 && (
                <PromotedProducts products={promotedProducts} onProductSelect={handleSelectProduct} />
            )}

            <div className="mt-16">
                <h3 className="text-2xl font-bold text-gray-100 mb-6">{activeCategory === 'All' ? 'All Products' : activeCategory}</h3>
                {filteredProducts.length > 0 ? (
                    <ProductList products={filteredProducts} onProductSelect={handleSelectProduct} />
                ) : (
                    <div className="text-center py-16 px-6 bg-gray-800 rounded-lg">
                        <h4 className="text-xl font-semibold text-white">No products found</h4>
                        <p className="text-gray-400 mt-2">There are no products available in this category at the moment.</p>
                    </div>
                )}
            </div>
          </>
        )}
      </main>
      <AddServiceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAddProduct={handleAddProduct}
      />
       <footer className="bg-gray-800 border-t border-gray-700 text-gray-400 text-center p-8 mt-16">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} FinSarv. All rights reserved.</p>
          <p className="text-sm text-gray-500 mt-2">A modern portal for financial services.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;