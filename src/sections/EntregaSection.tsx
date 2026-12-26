import { Truck, Store, Clock, MapPin, CheckCircle } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

export default function EntregaSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      id="entrega"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
            Como Receber
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Entrega e Retirada
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            Escolha a opção mais conveniente para você.
          </p>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Entrega a domicílio */}
          <div className="relative bg-gradient-to-br from-green-700 to-green-800 rounded-2xl p-8 text-white overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-5">
                <Truck size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Entrega a Domicílio</h3>
              <p className="text-green-100 text-sm leading-relaxed mb-5">
                Receba seus produtos sem sair de casa. Entregamos em Jaboatão dos Guararapes e regiões próximas.
              </p>
              <ul className="space-y-2.5">
                {[
                  'Taxa calculada por distância',
                  'Área de cobertura até 30 km',
                  'Tempo estimado informado no pedido',
                  'Combinado via WhatsApp',
                ].map(item => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-green-100">
                    <CheckCircle size={15} className="text-green-300 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-white/10 rounded-xl">
                <p className="text-xs text-green-200 font-medium mb-1">Frete calculado no carrinho</p>
                <p className="text-sm text-white font-semibold">Use o CEP para ver o valor exato antes de pedir</p>
              </div>
            </div>
          </div>

          {/* Retirada na loja */}
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-5">
              <Store size={28} className="text-green-700" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Retirada na Loja</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-5">
              Venha nos visitar! Sem taxa de entrega e você pode conferir os produtos pessoalmente.
            </p>
            <ul className="space-y-2.5 mb-6">
              {[
                'Sem taxa adicional',
                'Produtos separados na hora do pedido',
                'Estacionamento disponível',
                'Atendimento personalizado',
              ].map(item => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-gray-600">
                  <CheckCircle size={15} className="text-green-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5 p-3 bg-white rounded-xl border border-gray-100">
                <MapPin size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">
                  R. Estr. da Luz, 2420 — Lj 4-5-6<br />
                  Santo Aleixo, Jaboatão dos Guararapes
                </p>
              </div>
              <div className="flex items-start gap-2.5 p-3 bg-white rounded-xl border border-gray-100">
                <Clock size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <p>Seg – Sáb: 07:30 – 19:00</p>
                  <p>Dom: 07:30 – 12:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
