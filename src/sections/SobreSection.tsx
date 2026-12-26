import { MapPin, Clock, Star, CheckCircle, AlertCircle } from 'lucide-react';
import { useHorarioLoja } from '@/hooks/useHorarioLoja';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

export default function SobreSection() {
  const { aberto, horarioHoje } = useHorarioLoja();
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      id="sobre"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Fotos */}
          <div className={`grid grid-cols-2 gap-3 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <img
              src="/image.png"
              alt="Interior da loja - rações a granel"
              className="rounded-2xl object-cover h-56 w-full shadow-md hover:scale-[1.02] transition-transform duration-300"
            />
            <img
              src="/image copy 2.png"
              alt="Interior da loja - produtos variados"
              className="rounded-2xl object-cover h-56 w-full shadow-md hover:scale-[1.02] transition-transform duration-300"
            />
            <img
              src="/image copy 3.png"
              alt="Fachada da loja Mundo dos Animais"
              className="col-span-2 rounded-2xl object-cover h-48 w-full shadow-md hover:scale-[1.02] transition-transform duration-300"
            />
          </div>

          {/* Texto */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Sobre a Loja
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Mundo dos Animais<br />
              <span className="text-green-700">há anos cuidando dos seus pets</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Somos uma pet shop especializada em rações, acessórios e produtos para animais de estimação. 
              Com um amplo estoque de rações em saco e a granel, areia higiênica, produtos de higiene e alimentos 
              para pássaros, garantimos tudo que seu pet precisa com qualidade e preço justo.
            </p>

            {/* Avaliação */}
            <div className="flex items-center gap-3 mb-6 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={18} fill={i <= 4 ? '#22c55e' : 'none'} className="text-green-500" />
                ))}
              </div>
              <div>
                <span className="text-2xl font-extrabold text-gray-900">4,9</span>
                <span className="text-gray-500 text-sm ml-2">· 44 avaliações no Google</span>
              </div>
            </div>

            {/* Diferenciais */}
            <ul className="space-y-2.5 mb-6">
              {[
                'Rações em saco e a granel das melhores marcas',
                'Atendimento especializado e personalizado',
                'Entrega rápida a domicílio',
                'Preços competitivos',
                'Grande variedade de produtos',
              ].map(item => (
                <li key={item} className="flex items-center gap-2.5 text-gray-700 text-sm">
                  <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Status + horário */}
            <div className="flex items-center gap-3 mb-4">
              {aberto ? (
                <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                  Aberto agora — {horarioHoje}
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm font-semibold">
                  <span className="w-2.5 h-2.5 bg-gray-400 rounded-full" />
                  Fechado agora — abre às 07:30
                </span>
              )}
            </div>

            <p className="flex items-start gap-2 text-xs text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-100">
              <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
              Os horários podem ser alterados em feriados como Natal e Ano Novo. Confirme pelo WhatsApp.
            </p>
          </div>
        </div>

        {/* Horários completos */}
        <div className={`mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-start transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Tabela de horários */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
              <Clock size={20} className="text-green-600" />
              Horários de Funcionamento
            </h3>
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['Segunda-feira', '07:30 – 19:00'],
                  ['Terça-feira', '07:30 – 19:00'],
                  ['Quarta-feira', '07:30 – 19:00'],
                  ['Quinta-feira', '07:30 – 19:00'],
                  ['Sexta-feira', '07:30 – 19:00'],
                  ['Sábado', '07:30 – 19:00'],
                  ['Domingo', '07:30 – 12:00'],
                ].map(([dia, hora]) => (
                  <tr key={dia} className="border-b border-gray-50 last:border-0">
                    <td className="py-2.5 text-gray-600">{dia}</td>
                    <td className="py-2.5 text-right font-semibold text-gray-900">{hora}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Endereço + mapa */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-green-600" />
              Localização
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              R. Estr. da Luz, 2420 — Lj 4-5-6<br />
              Santo Aleixo, Jaboatão dos Guararapes — PE<br />
              CEP: 54120-445
            </p>
            <div className="rounded-xl overflow-hidden border border-gray-100 h-52">
              <iframe
                title="Localização Mundo dos Animais"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.5!2d-34.9558!3d-8.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sR.+Estr.+da+Luz%2C+2420+-+Santo+Aleixo%2C+Jabotao+dos+Guararapes!5e0!3m2!1spt!2sbr!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
