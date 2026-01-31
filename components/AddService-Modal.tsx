import React, { useState, useCallback } from 'react';
import { FinancialProduct, ProductCategory } from '../types';
import { generateDescription } from '../services/geminiService';
import { XIcon } from './icons/XIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface AddServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  // FIX: Corrected the type of onAddProduct to align with the properties being passed.
  // The parent component (`App.tsx`) is responsible for adding `applyUrl` and `keyFeatures`.
  onAddProduct: (product: Omit<FinancialProduct, 'id' | 'applyUrl' | 'keyFeatures'>) => void;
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
      // Error message is set in the description state by the service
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

    onAddProduct({
      name,
      institution,
      category,
      description,
      imageUrl: imageUrl || `https://picsum.photos/seed/${name.replace(/\s+/g, '-')}/400/250`,
      promoted
    });
    // Reset form
    setName('');
    setInstitution('');
    setCategory('Credit Cards');
    setDescription('');
    setImageUrl('');
    setPromoted(false);
    setKeywords('');
  };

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-300 text-sm font-bold mb-2">Product Name</label>
              <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
            </div>
            <div className="mb-4">
              <label htmlFor="institution" className="block text-gray-300 text-sm font-bold mb-2">Financial Institution</label>
              <input type="text" id="institution" value={institution} onChange={e => setInstitution(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
            </div>
            <div className="mb-4">
              <label htmlFor="category" className="block text-gray-300 text-sm font-bold mb-2">Category</label>
              <select id="category" value={category} onChange={e => setCategory(e.target.value as ProductCategory)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500">
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="imageUrl" className="block text-gray-300 text-sm font-bold mb-2">Logo URL (Optional)</label>
              <input type="text" id="imageUrl" placeholder="Uses random image if blank" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div className="mb-4 bg-gray-900/50 p-4 rounded-lg border border-gray-700">
             <label htmlFor="keywords" className="block text-gray-300 text-sm font-bold mb-2">Description Keywords (for AI)</label>
             <div className="flex items-center gap-3">
               <input type="text" id="keywords" placeholder="e.g. low APR, cashback, no annual fee" value={keywords} onChange={e => setKeywords(e.target.value)} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <button type="button" onClick={handleGenerateDescription} disabled={isGenerating} className="bg-indigo-500/30 text-indigo-300 font-semibold py-2 px-4 rounded-lg flex items-center justify-center transition-colors hover:bg-indigo-500/50 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed whitespace-nowrap">
                  {isGenerating ? 'Generating...' : <><SparklesIcon className="h-5 w-5 mr-2" /> Generate with AI</>}
                </button>
             </div>
          </div>
          <div className="mb-6">
            <label htmlFor="description" className="block text-gray-300 text-sm font-bold mb-2">Product Description</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={4} className="bg-gray-700 border border-gray-600 rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500" required></textarea>
          </div>
           <div className="mb-6">
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" checked={promoted} onChange={e => setPromoted(e.target.checked)} className="form-checkbox h-5 w-5 text-indigo-500 bg-gray-600 border-gray-500 rounded focus:ring-indigo-500" />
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