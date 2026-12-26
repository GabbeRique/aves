import { Star, Quote } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const depoimentos = [
  {
    nome: 'Ana Paula S.',
    nota: 5,
    texto: 'Atendimento excelente, rápido e sempre muito atencioso. A equipe conhece bem os produtos e ajuda a escolher o melhor para cada pet.',
    data: 'há 2 semanas',
  },
  {
    nome: 'Carlos M.',
    nota: 5,
    texto: 'Preços justos e variedade enorme! Encontro tudo que preciso para meus cãezinhos em um só lugar. Recomendo demais!',
    data: 'há 1 mês',
  },
  {
    nome: 'Fernanda L.',
    nota: 5,
    texto: 'Entrega a domicílio super rápida! Pedi pela manhã e já recebi à tarde. Com certeza vou pedir sempre aqui.',
    data: 'há 3 semanas',
  },
  {
    nome: 'Ricardo A.',
    nota: 5,
    texto: 'Loja muito bem organizada com rações de excelente qualidade. Meu cachorro adora a ração a granel que compro aqui.',
    data: 'há 1 semana',
  },
  {
    nome: 'Mariana C.',
    nota: 5,
    texto: 'Sempre encontro areia higiênica e ração para meus gatos. Atendimento via WhatsApp é super prático e ágil!',
    data: 'há 2 meses',
  },
  {
    nome: 'Thiago B.',
    nota: 5,
    texto: 'Muito satisfeito com a qualidade dos produtos e a atenção dos vendedores. É minha pet shop favorita da região!',
    data: 'há 5 dias',
  },
];

export default function DepoimentosSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section
      id="depoimentos"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 bg-green-800 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
            Avaliações
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            O que nossos clientes dizem
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={20} fill={i <= 4 ? '#fbbf24' : 'none'} className="text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-extrabold text-white">4,9</span>
            <span className="text-green-200 text-sm">· 44 avaliações no Google</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {depoimentos.map((dep, i) => (
            <div
              key={dep.nome}
              className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex">
                  {Array.from({ length: dep.nota }).map((_, j) => (
                    <Star key={j} size={14} fill="#fbbf24" className="text-yellow-400" />
                  ))}
                </div>
                <Quote size={20} className="text-white/30" />
              </div>
              <p className="text-green-50 text-sm leading-relaxed mb-5 italic">
                "{dep.texto}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {dep.nome[0]}
                  </div>
                  <span className="text-white font-semibold text-sm">{dep.nome}</span>
                </div>
                <span className="text-green-300 text-xs">{dep.data}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
