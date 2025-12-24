
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden bg-white">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=2000" 
          alt="Hero Background" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <span className="inline-block py-1 px-4 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-6">
          Curadoria Premium 2024
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
          Os melhores produtos, <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">em um só lugar.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Navegue por nossa seleção exclusiva de tecnologia e lifestyle, cuidadosamente escolhida para elevar sua experiência diária.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#produtos" className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-xl hover:bg-indigo-700 hover:-translate-y-1 transition-all duration-300">
            Explorar Coleção
          </a>
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-gray-800 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300 shadow-sm">
            Ver Categorias
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
