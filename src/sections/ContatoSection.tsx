import { Phone, MapPin, MessageCircle, Instagram, Clock } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useHorarioLoja } from '@/hooks/useHorarioLoja';

export default function ContatoSection() {
  const { ref, isVisible } = useIntersectionObserver();
  const { aberto } = useHorarioLoja();

  return (
    <section
      id="contato"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
            Contato
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Fale com a gente
          </h2>
          <p className="mt-3 text-gray-500">
            Estamos prontos para atender você pelo WhatsApp ou na loja.
          </p>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* WhatsApp */}
          <a
            href="https://wa.me/5581988143185"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="w-14 h-14 bg-green-100 group-hover:bg-green-600 rounded-2xl flex items-center justify-center transition-colors duration-300">
              <MessageCircle size={26} className="text-green-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <div>
              <p className="font-bold text-gray-900">WhatsApp</p>
              <p className="text-green-700 font-semibold text-sm mt-0.5">(81) 98814-3185</p>
              <p className="text-gray-500 text-xs mt-1">Resposta rápida</p>
            </div>
          </a>

          {/* Endereço */}
          <a
            href="https://maps.google.com/?q=R.+Estr.+da+Luz,+2420,+Santo+Aleixo,+Jaboatao+dos+Guararapes"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="w-14 h-14 bg-green-100 group-hover:bg-green-600 rounded-2xl flex items-center justify-center transition-colors duration-300">
              <MapPin size={26} className="text-green-700 group-hover:text-white transition-colors duration-300" />
            </div>
            <div>
              <p className="font-bold text-gray-900">Endereço</p>
              <p className="text-gray-600 text-sm mt-0.5">R. Estr. da Luz, 2420 — Lj 4-5-6</p>
              <p className="text-gray-500 text-xs">Santo Aleixo, Jaboatão — PE</p>
            </div>
          </a>

          {/* Horário */}
          <div className="flex flex-col items-center text-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
              <Clock size={26} className="text-green-700" />
            </div>
            <div>
              <p className="font-bold text-gray-900">Horários</p>
              <p className="text-gray-600 text-sm mt-0.5">Seg–Sáb: 07:30–19:00</p>
              <p className="text-gray-500 text-xs">Dom: 07:30–12:00</p>
              <span className={`inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-full text-xs font-semibold ${aberto ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${aberto ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                {aberto ? 'Aberto agora' : 'Fechado agora'}
              </span>
            </div>
          </div>
        </div>

        {/* Instagram */}
        <div className={`flex justify-center mt-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="https://www.instagram.com/mundodosanimaispe"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-200 rounded-xl hover:border-pink-300 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group"
          >
            <Instagram size={22} className="text-pink-500 group-hover:scale-110 transition-transform duration-200" />
            <div>
              <p className="text-sm font-semibold text-gray-900">@mundodosanimaispe</p>
              <p className="text-xs text-gray-500">Siga-nos no Instagram</p>
            </div>
          </a>
        </div>

        {/* Ligação direta / phone */}
        <div className={`flex justify-center mt-4 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="tel:+5581988143185"
            className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-200 rounded-xl hover:border-green-300 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group"
          >
            <Phone size={22} className="text-green-600 group-hover:scale-110 transition-transform duration-200" />
            <div>
              <p className="text-sm font-semibold text-gray-900">(81) 98814-3185</p>
              <p className="text-xs text-gray-500">Ligar para a loja</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
