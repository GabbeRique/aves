import { ChevronDown, MessageCircle, Star } from 'lucide-react';

export default function HeroBanner() {
  const scrollProdutos = () => {
    document.querySelector('#produtos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Imagem de fundo */}
      <div className="absolute inset-0">
        <img
          src="/image copy 3.png"
          alt="Fachada da loja Mundo dos Animais"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/85 via-green-900/60 to-transparent" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 animate-fade-in">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={12} fill={i <= 4 ? 'currentColor' : 'none'} className="text-yellow-400" />
              ))}
            </div>
            <span>4,9 no Google · 44 avaliações</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4 animate-slide-up">
            Tudo que seu<br />
            <span className="text-green-300">pet precisa</span>,<br />
            em um só lugar
          </h1>

          <p className="text-lg md:text-xl text-green-100 leading-relaxed mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Rações, acessórios, areia higiênica e muito mais. Entrega a domicílio em Jaboatão dos Guararapes e região.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <button
              onClick={scrollProdutos}
              className="flex items-center justify-center gap-2 bg-white text-green-800 font-bold px-8 py-4 rounded-xl hover:bg-green-50 transition-all duration-200 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-green-900"
            >
              Ver Produtos
              <ChevronDown size={18} />
            </button>
            <a
              href="https://wa.me/5581988143185"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-green-900"
            >
              <MessageCircle size={18} />
              Pedir no WhatsApp
            </a>
          </div>

          {/* Badges de serviço */}
          <div className="flex flex-wrap gap-3 mt-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {['Retirada na loja', 'Entrega a domicílio', 'Rações a granel', 'Pet Shop completa'].map(tag => (
              <span
                key={tag}
                className="bg-white/15 backdrop-blur-sm border border-white/25 text-white text-sm px-3 py-1.5 rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollProdutos}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 hover:text-white animate-bounce transition-colors duration-200 focus:outline-none"
        aria-label="Rolar para produtos"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
