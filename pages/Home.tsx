
import React, { useState, useMemo } from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data';
import { Category } from '../types';

const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');

  const categories: Category[] = ['Todos', 'Tecnologia', 'Casa', 'Lifestyle', 'Moda'];

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Todos') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen">
      <Hero />

      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto" id="produtos">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Produtos em Destaque</h2>
            <p className="text-gray-500">Explore nossa curadoria de produtos premium.</p>
          </div>
          
          <div className="flex flex-wrap gap-2" id="categorias">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                  : 'bg-white text-gray-600 border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
            <i className="fas fa-box-open text-4xl text-gray-300 mb-4"></i>
            <h3 className="text-lg font-bold text-gray-400">Nenhum produto encontrado nesta categoria.</h3>
          </div>
        )}
      </section>

      {/* Feature Section */}
      <section className="bg-indigo-600 py-20 px-6 md:px-12 mb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-white">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-check-circle text-2xl"></i>
            </div>
            <h4 className="text-xl font-bold mb-3">Qualidade Garantida</h4>
            <p className="text-indigo-100/80 text-sm leading-relaxed">Selecionamos apenas fornecedores com as melhores avaliações do mercado.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-shipping-fast text-2xl"></i>
            </div>
            <h4 className="text-xl font-bold mb-3">Melhores Preços</h4>
            <p className="text-indigo-100/80 text-sm leading-relaxed">Monitoramos os preços diariamente para garantir o melhor custo-benefício.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-shield-alt text-2xl"></i>
            </div>
            <h4 className="text-xl font-bold mb-3">Compra Segura</h4>
            <p className="text-indigo-100/80 text-sm leading-relaxed">Todos os links de afiliados redirecionam para plataformas oficiais e seguras.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
