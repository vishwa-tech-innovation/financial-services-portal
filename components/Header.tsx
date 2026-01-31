import React from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface HeaderProps {
  onAddServiceClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddServiceClick }) => {
  return (
    <header className="bg-gray-800/80 backdrop-blur-sm sticky top-0 z-40 border-b border-gray-700">
      <div className="container mx-auto px-6 lg:px-8 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">
          <span className="text-indigo-400">Fin</span>Sarv
        </h1>
        <button
          onClick={onAddServiceClick}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg flex items-center transition-all duration-300 transform hover:scale-105"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Post a Product
        </button>
      </div>
    </header>
  );
};