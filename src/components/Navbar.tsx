import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, MessageCircle } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useScrollDirection } from '@/hooks/useScrollDirection';

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#entrega', label: 'Entrega' },
  { href: '#contato', label: 'Contato' },
];

export default function Navbar() {
  const { totalItens, setIsAberto } = useCart();
  const { scrollDir, scrollY } = useScrollDirection();
  const [menuAberto, setMenuAberto] = useState(false);

  const navVisible = scrollDir === 'up' || scrollY < 50;
  const navSolido = scrollY > 50;

  useEffect(() => {
    if (menuAberto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuAberto]);

  const handleLinkClick = (href: string) => {
    setMenuAberto(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        navVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        navSolido
          ? 'bg-white shadow-md'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('#inicio')}
            className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-green-600 rounded-lg"
          >
            <img
              src="/image copy.png"
              alt="Mundo dos Animais"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </button>

          {/* Links desktop */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map(link => (
              <li key={link.href}>
                <button
                  onClick={() => handleLinkClick(link.href)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-600"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Ações */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Carrinho */}
            <button
              onClick={() => setIsAberto(true)}
              className="relative p-2 text-gray-700 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-600"
              aria-label={`Carrinho com ${totalItens} itens`}
            >
              <ShoppingCart size={22} />
              {totalItens > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-fade-in">
                  {totalItens > 99 ? '99+' : totalItens}
                </span>
              )}
            </button>

            {/* WhatsApp CTA - desktop */}
            <a
              href="https://wa.me/5581988143185"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
            >
              <MessageCircle size={16} />
              Pedir no WhatsApp
            </a>

            {/* Menu hambúrguer */}
            <button
              onClick={() => setMenuAberto(!menuAberto)}
              className="md:hidden p-2 text-gray-700 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-600"
              aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            >
              {menuAberto ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {menuAberto && (
          <div className="md:hidden border-t border-gray-100 py-4 animate-fade-in">
            <ul className="flex flex-col gap-1">
              {links.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="w-full text-left px-4 py-3 text-base font-medium text-gray-700 hover:text-green-700 hover:bg-green-50 rounded-lg transition-all duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="mt-2 px-4">
                <a
                  href="https://wa.me/5581988143185"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-3 rounded-lg transition-all duration-200 w-full"
                >
                  <MessageCircle size={18} />
                  Pedir no WhatsApp
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
