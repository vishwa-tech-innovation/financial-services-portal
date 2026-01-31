import React, { useState, useEffect } from 'react';
import { FinancialProduct } from '../types';
import { generateKeyFeatures } from '../services/geminiService';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { CheckIcon } from './icons/CheckIcon';

interface ProductDetailViewProps {
  product: FinancialProduct;
  onBack: () => void;
}

const categoryColors: { [key: string]: string } = {
    'Credit Cards': 'bg-red-900/50 text-red-300 border border-red-500/30',
    'Personal Loans': 'bg-blue-900/50 text-blue-300 border border-blue-500/30',
    'Mortgages': 'bg-green-900/50 text-green-300 border border-green-500/30',
    'Investments': 'bg-yellow-900/50 text-yellow-300 border border-yellow-500/30',
    'Insurance': 'bg-purple-900/50 text-purple-300 border border-purple-500/30',
};

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product, onBack }) => {
    const [features, setFeatures] = useState<string[]>(product.keyFeatures || []);
    const [isLoadingFeatures, setIsLoadingFeatures] = useState(false);

    useEffect(() => {
        if (!product.keyFeatures || product.keyFeatures.length === 0) {
            setIsLoadingFeatures(true);
            generateKeyFeatures(product.description)
                .then(generatedFeatures => {
                    setFeatures(generatedFeatures);
                })
                .finally(() => {
                    setIsLoadingFeatures(false);
                });
        } else {
           setFeatures(product.keyFeatures);
        }
    }, [product]);

    return (
        <div>
            <button 
                onClick={onBack} 
                aria-label="Back to listings"
                className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold mb-6 transition-colors"
            >
                <ArrowLeftIcon className="h-5 w-5" />
                Back to Listings
            </button>
            <article className="bg-gray-800 rounded-lg shadow-2xl p-6 md:p-10 border border-gray-700">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left">
                        <img 
                            className="w-48 h-48 object-cover rounded-lg border-2 border-gray-600 mb-6" 
                            src={product.imageUrl} 
                            alt={`${product.institution} logo`} 
                        />
                        <p className="text-xl font-bold text-gray-300">{product.institution}</p>
                        <h2 className="text-4xl font-extrabold text-white mb-3">{product.name}</h2>
                        <div 
                            className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-6 ${categoryColors[product.category] || 'bg-gray-700 text-gray-300'}`}
                        >
                            {product.category}
                        </div>
                        <a 
                            href={product.applyUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-full text-center bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                        >
                            Apply Now
                        </a>
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-2">
                        <section className="mb-8" aria-labelledby="product-overview-heading">
                            <h3 id="product-overview-heading" className="text-2xl font-bold text-white border-b-2 border-indigo-500 pb-2 mb-4">
                                Product Overview
                            </h3>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                {product.description}
                            </p>
                        </section>
                        <section aria-labelledby="key-features-heading">
                            <h3 id="key-features-heading" className="text-2xl font-bold text-white border-b-2 border-indigo-500 pb-2 mb-4">
                                Key Features
                            </h3>
                            {isLoadingFeatures ? (
                                <p className="text-gray-400 animate-pulse">Generating features with AI...</p>
                            ) : (
                                <ul className="space-y-3">
                                    {features.map((feature, index) => (
                                        <li key={index} className="flex items-start">
                                            <CheckIcon className="h-6 w-6 text-green-400 mr-3 flex-shrink-0 mt-1" />
                                            <span className="text-gray-300 text-lg">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    </div>
                </div>
            </article>
        </div>
    );
};
