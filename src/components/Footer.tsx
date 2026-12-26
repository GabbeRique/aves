import { MapPin, Phone, Clock, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { useHorarioLoja } from '@/hooks/useHorarioLoja';

const linksRapidos = [
  { href: '#inicio', label: 'Início' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#sobre', label: 'Sobre a Loja' },
  { href: '#entrega', label: 'Entrega' },
  { href: '#contato', label: 'Contato' },
];

export default function Footer() {
  const { aberto } = useHorarioLoja();

  const handleLink = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo e descrição */}
          <div className="lg:col-span-1">
            <img
              src="/image copy.png"
              alt="Mundo dos Animais"
              className="h-14 w-auto object-contain mb-4"
            />
            <p className="text-green-200 text-sm leading-relaxed">
              Sua pet shop de confiança em Jaboatão dos Guararapes. Rações, acessórios e muito mais para o seu pet.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${aberto ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-200'}`}>
                <span className={`w-2 h-2 rounded-full ${aberto ? 'bg-white animate-pulse' : 'bg-gray-400'}`} />
                {aberto ? 'Aberto agora' : 'Fechado agora'}
              </span>
            </div>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Contato</h3>
            <ul className="space-y-3 text-sm text-green-200">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                <span>R. Estr. da Luz, 2420 — Lj 4-5-6<br />Santo Aleixo, Jaboatão dos Guararapes — PE</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-green-400 flex-shrink-0" />
                <a
                  href="https://wa.me/5581988143185"
                  className="hover:text-white transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  (81) 98814-3185
                </a>
              </li>
            </ul>

            {/* Redes sociais */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://www.instagram.com/mundodosanimaispe"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-green-800 hover:bg-green-700 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-green-800 hover:bg-green-700 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://wa.me/5581988143185"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-green-800 hover:bg-green-700 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Horários */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">
              <Clock size={16} className="inline mr-1.5 text-green-400" />
              Horários
            </h3>
            <ul className="space-y-2 text-sm text-green-200">
              <li className="flex justify-between">
                <span>Segunda a Sábado</span>
                <span className="text-white font-medium">07:30 – 19:00</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span className="text-white font-medium">07:30 – 12:00</span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-green-400 italic">
              * Os horários podem ser alterados em feriados (Natal, Ano Novo, etc.).
            </p>
          </div>

          {/* Links rápidos */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {linksRapidos.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => handleLink(link.href)}
                    className="text-sm text-green-200 hover:text-white transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="/admin"
                  className="text-sm text-green-400 hover:text-green-300 transition-colors duration-200"
                >
                  Área Administrativa
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-green-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-green-400 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Mundo dos Animais. Todos os direitos reservados.
          </p>
          <a
            href="https://wa.me/5581988143185"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105"
          >
            <MessageCircle size={16} />
            Fale Conosco
          </a>
        </div>
      </div>
    </footer>
  );
}
