
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Ops! Produto não encontrado.</h2>
        <Link to="/" className="text-indigo-600 font-bold hover:underline">Voltar para o início</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20">
      <div className="mb-8">
        <Link to="/" className="text-gray-500 text-sm flex items-center gap-2 hover:text-indigo-600 transition-colors">
          <i className="fas fa-arrow-left"></i> Voltar para a loja
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl bg-white">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-4 mb-4">
            <span className="bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              {product.category}
            </span>
            <div className="flex items-center text-yellow-500 font-bold text-sm">
              <i className="fas fa-star mr-1"></i> {product.rating} (120+ avaliações)
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">{product.name}</h1>
          
          <div className="mb-8">
            <span className="text-3xl font-bold text-gray-900">
              R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
            <p className="text-gray-400 text-sm mt-1">Disponível nos parceiros oficiais</p>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed mb-10 pb-8 border-b border-gray-100">
            {product.description} Este produto foi selecionado por nossa equipe de especialistas pela sua excepcional qualidade e custo-benefício. Ao adquirir através do nosso link, você garante o melhor preço e nos ajuda a continuar trazendo as melhores curadorias.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch gap-4">
            <a 
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-grow flex items-center justify-center gap-3 bg-indigo-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all active:scale-95"
            >
              Comprar Agora <i className="fas fa-shopping-bag"></i>
            </a>
            <button className="flex items-center justify-center w-full sm:w-20 bg-white border border-gray-200 rounded-2xl text-2xl text-gray-400 hover:text-red-500 hover:border-red-100 transition-all">
              <i className="far fa-heart"></i>
            </button>
          </div>

          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-4 text-gray-600">
              <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                <i className="fas fa-shield-alt"></i>
              </div>
              <div>
                <h5 className="font-bold text-sm">Link Verificado</h5>
                <p className="text-xs">Segurança total no redirecionamento.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-gray-600">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                <i className="fas fa-undo"></i>
              </div>
              <div>
                <h5 className="font-bold text-sm">Política de Devolução</h5>
                <p className="text-xs">Conforme política do lojista parceiro.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
