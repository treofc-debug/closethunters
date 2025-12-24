
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 glass-effect border-b border-gray-100 py-4 px-6 md:px-12 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <i className="fas fa-gem text-white"></i>
        </div>
        <span className="text-xl font-bold tracking-tight text-gray-900">Affilia<span className="text-indigo-600">Luxe</span></span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        <Link to="/" className="hover:text-indigo-600 transition-colors">Início</Link>
        <a href="#produtos" className="hover:text-indigo-600 transition-colors">Produtos</a>
        <a href="#categorias" className="hover:text-indigo-600 transition-colors">Categorias</a>
        <a href="#sobre" className="hover:text-indigo-600 transition-colors">Sobre</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-500 hover:text-indigo-600 transition-colors">
          <i className="fas fa-search"></i>
        </button>
        <button className="hidden sm:block bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md active:scale-95">
          Lista de Desejos
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
