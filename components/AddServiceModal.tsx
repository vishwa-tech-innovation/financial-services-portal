import React, { useState, useCallback } from 'react';
import { FinancialProduct, ProductCategory } from '../types';
import { generateDescription } from '../services/geminiService';
import { XIcon } from './icons/XIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface AddServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: Omit<FinancialProduct, 'id' | 'keyFeatures' | 'applyUrl'>) => void;
}

const CATEGORIES: ProductCategory[] = ['Credit Cards', 'Personal Loans', 'Mortgages', 'Investments', 'Insurance'];

export const AddServiceModal: React.FC<AddServiceModalProps> = ({ isOpen, onClose, onAddProduct }) => {
  const [name, setName] = useState('');
  const [institution, setInstitution] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Credit Cards');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [promoted, setPromoted] = useState(false);
  const [keywords, setKeywords] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Category specific fields
  const [annualFee, setAnnualFee] = useState('');
  const [rewardRate, setRewardRate] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [maxLoanAmount, setMaxLoanAmount] = useState('');
  const [tenure, setTenure] = useState('');
  const [expectedReturn, setExpectedReturn] = useState('');
  const [riskLevel, setRiskLevel] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [minInvestment, setMinInvestment] = useState('');

  const resetForm = () => {
    setName('');
    setInstitution('');
    setCategory('Credit Cards');
    setDescription('');
    setImageUrl('');
    setPromoted(false);
    setKeywords('');
    setAnnualFee('');
    setRewardRate('');
    setInterestRate('');
    setMaxLoanAmount('');
    setTenure('');
    setExpectedReturn('');
    setRiskLevel('Medium');
    setMinInvestment('');
  };

  const handleGenerateDescription = useCallback(async () => {
    if (!name || !institution || !keywords) {
      alert('Please enter Product Name, Institution, and some Keywords to generate a description.');
      return;
    }
    setIsGenerating(true);
    try {
      const generatedDesc = await generateDescription(name, institution, keywords);
      setDescription(generatedDesc);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  }, [name, institution, keywords]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !institution || !description) {
        alert('Please fill out all required fields.');
        return;
    }

    const productData: Omit<FinancialProduct, 'id' | 'keyFeatures' | 'applyUrl'> = {
      name,
      institution,
      category,
      description,
      imageUrl: imageUrl || `https://picsum.photos/seed/${name.replace(/\s+/g, '-')}/400`,
      promoted,
      ...(category === 'Credit Cards' && { annualFee: Number(annualFee), rewardRate }),
      ...(category === 'Personal Loans' && { interestRate, maxLoanAmount: Number(maxLoanAmount), tenure }),
      ...(category === 'Mortgages' && { interestRate, maxLoanAmount: Number(maxLoanAmount), tenure }),
      ...(category === 'Investments' && { expectedReturn, riskLevel, minInvestment: Number(minInvestment) }),
    };

    onAddProduct(productData);
    resetForm();
  };
  
  const renderCategorySpecificFields = () => {
    switch(category) {
      case 'Credit Cards':
        return (
          <>
            <div>
              <label htmlFor="annualFee" className="block text-gray-300 text-sm font-bold mb-2">Annual Fee ($)</label>
              <input type="number" id="annualFee" value={annualFee} onChange={e => setAnnualFee(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
            </div>
            <div>
              <label htmlFor="rewardRate" className="block text-gray-300 text-sm font-bold mb-2">Reward Rate</label>
              <input type="text" id="rewardRate" placeholder="e.g., 3x Points" value={rewardRate} onChange={e => setRewardRate(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
            </div>
          </>
        );
      case 'Personal Loans':
      case 'Mortgages':
        return (
          <>
            <div>
              <label htmlFor="interestRate" className="block text-gray-300 text-sm font-bold mb-2">Interest Rate</label>
              <input type="text" id="interestRate" placeholder="e.g., 5.99%" value={interestRate} onChange={e => setInterestRate(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
            </div>
            <div>
              <label htmlFor="maxLoanAmount" className="block text-gray-300 text-sm font-bold mb-2">Max Amount ($)</label>
              <input type="number" id="maxLoanAmount" value={maxLoanAmount} onChange={e => setMaxLoanAmount(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="tenure" className="block text-gray-300 text-sm font-bold mb-2">Tenure</label>
              <input type="text" id="tenure" placeholder="e.g., Up to 60 months" value={tenure} onChange={e => setTenure(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
            </div>
          </>
        )
      case 'Investments':
        return (
          <>
            <div>
              <label htmlFor="expectedReturn" className="block text-gray-300 text-sm font-bold mb-2">Expected Return</label>
              <input type="text" id="expectedReturn" placeholder="e.g., 8-12% p.a." value={expectedReturn} onChange={e => setExpectedReturn(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
            </div>
            <div>
              <label htmlFor="minInvestment" className="block text-gray-300 text-sm font-bold mb-2">Min Investment ($)</label>
              <input type="number" id="minInvestment" value={minInvestment} onChange={e => setMinInvestment(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
            </div>
            <div className="md:col-span-2">
               <label htmlFor="riskLevel" className="block text-gray-300 text-sm font-bold mb-2">Risk Level</label>
               <select id="riskLevel" value={riskLevel} onChange={e => setRiskLevel(e.target.value as 'Low'|'Medium'|'High')} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white">
                 <option value="Low">Low</option>
                 <option value="Medium">Medium</option>
                 <option value="High">High</option>
               </select>
            </div>
          </>
        )
      default:
        return null;
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 backdrop-blur-sm">
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Post New Financial Product</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <label htmlFor="name" className="block text-gray-300 text-sm font-bold mb-2">Product Name</label>
              <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" required />
            </div>
            <div>
              <label htmlFor="institution" className="block text-gray-300 text-sm font-bold mb-2">Financial Institution</label>
              <input type="text" id="institution" value={institution} onChange={e => setInstitution(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" required />
            </div>
            <div>
              <label htmlFor="category" className="block text-gray-300 text-sm font-bold mb-2">Category</label>
              <select id="category" value={category} onChange={e => setCategory(e.target.value as ProductCategory)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white">
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="imageUrl" className="block text-gray-300 text-sm font-bold mb-2">Logo URL (Optional)</label>
              <input type="text" id="imageUrl" placeholder="Uses random image if blank" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
            </div>
            
            {renderCategorySpecificFields()}
            
          </div>

          <div className="mt-6 mb-4 bg-gray-900/50 p-4 rounded-lg border border-gray-700">
             <label htmlFor="keywords" className="block text-gray-300 text-sm font-bold mb-2">Description Keywords (for AI)</label>
             <div className="flex items-center gap-3">
               <input type="text" id="keywords" placeholder="e.g. low APR, cashback, no annual fee" value={keywords} onChange={e => setKeywords(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" />
                <button type="button" onClick={handleGenerateDescription} disabled={isGenerating} className="bg-indigo-500/30 text-indigo-300 font-semibold py-2 px-4 rounded-lg flex items-center justify-center transition-colors hover:bg-indigo-500/50 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed whitespace-nowrap">
                  {isGenerating ? 'Generating...' : <><SparklesIcon className="h-5 w-5 mr-2" /> AI</>}
                </button>
             </div>
          </div>
          <div className="mb-6">
            <label htmlFor="description" className="block text-gray-300 text-sm font-bold mb-2">Product Description</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white" required></textarea>
          </div>
           <div className="mb-6">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" checked={promoted} onChange={e => setPromoted(e.target.checked)} className="form-checkbox h-5 w-5 text-indigo-500 bg-gray-600 border-gray-500 rounded" />
                <span className="ml-3 text-gray-300 font-medium">Feature this product listing</span>
              </label>
            </div>
          <div className="flex items-center justify-end gap-4">
            <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Post Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};