
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 px-6 md:px-12" id="sobre">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-gray-800 pb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-gem text-white"></i>
            </div>
            <span className="text-xl font-bold tracking-tight">Affilia<span className="text-indigo-500">Luxe</span></span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Sua vitrine de curadoria premium para o melhor da tecnologia e lifestyle. Selecionamos apenas o que há de melhor no mercado global.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-all">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-all">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-indigo-600 transition-all">
              <i className="fab fa-facebook-f"></i>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Categorias</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Tecnologia</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Lifestyle</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Casa</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Moda</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Links Úteis</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Como Funcionamos</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Receba as melhores ofertas e novidades diretamente no seu email.</p>
          <form className="space-y-3">
            <input 
              type="email" 
              placeholder="Seu melhor email" 
              className="w-full bg-gray-800 border-none rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <button className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg text-sm hover:bg-indigo-700 transition-all">
              Inscrever-se
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
        <p>&copy; 2024 Affilia Luxe. Todos os direitos reservados.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span>Feito com <i className="fas fa-heart text-red-500 mx-1"></i> para você</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
