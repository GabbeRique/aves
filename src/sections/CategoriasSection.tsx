import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Categoria } from '@/types/database';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const categoriasIcones: Record<string, string> = {
  'racoes-saco': '🐾',
  'racao-granel-gatos': '🐱',
  'racao-granel-gatos-castrados': '🐈',
  'racao-granel-cachorros': '🐕',
  'racao-granel-pequeno-porte': '🐩',
  'racao-granel-filhotes': '🐾',
  'areia-higienica': '🏠',
  'higiene-banho': '🛁',
  'passaros': '🐦',
};

const fotosPadrao: Record<string, string> = {
  'racoes-saco': 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400',
  'racao-granel-gatos': 'https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg?auto=compress&cs=tinysrgb&w=400',
  'racao-granel-gatos-castrados': 'https://images.pexels.com/photos/1521305/pexels-photo-1521305.jpeg?auto=compress&cs=tinysrgb&w=400',
  'racao-granel-cachorros': 'https://images.pexels.com/photos/356378/pexels-photo-356378.jpeg?auto=compress&cs=tinysrgb&w=400',
  'racao-granel-pequeno-porte': 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=400',
  'racao-granel-filhotes': 'https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg?auto=compress&cs=tinysrgb&w=400',
  'areia-higienica': 'https://images.pexels.com/photos/1543793/pexels-photo-1543793.jpeg?auto=compress&cs=tinysrgb&w=400',
  'higiene-banho': 'https://images.pexels.com/photos/4587998/pexels-photo-4587998.jpeg?auto=compress&cs=tinysrgb&w=400',
  'passaros': 'https://images.pexels.com/photos/349758/hummingbird-bird-birds-349758.jpeg?auto=compress&cs=tinysrgb&w=400',
};

interface Props {
  onCategoriaClick: (slug: string) => void;
}

export default function CategoriasSection({ onCategoriaClick }: Props) {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const { ref, isVisible } = useIntersectionObserver();

  useEffect(() => {
    supabase
      .from('categorias')
      .select('*')
      .eq('ativo', true)
      .order('ordem')
      .then(({ data }) => {
        if (data) setCategorias(data);
      });
  }, []);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
            Categorias
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            O que você precisa?
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            Encontre tudo para o seu pet organizado por categorias.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
          {categorias.map((cat, i) => {
            const foto = cat.foto_url || fotosPadrao[cat.slug] || fotosPadrao['racao-granel-cachorros'];
            const icone = cat.icone || categoriasIcones[cat.slug] || '🐾';

            return (
              <button
                key={cat.id}
                onClick={() => onCategoriaClick(cat.slug)}
                className={`group relative overflow-hidden rounded-2xl aspect-[3/4] shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {/* Foto */}
                <img
                  src={foto}
                  alt={cat.nome}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 via-green-900/20 to-transparent group-hover:from-green-800/85 transition-all duration-300" />

                {/* Ícone */}
                <div className="absolute top-3 right-3 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-lg group-hover:scale-110 transition-transform duration-200">
                  {icone}
                </div>

                {/* Texto */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-bold text-sm leading-tight group-hover:text-green-200 transition-colors duration-200">
                    {cat.nome}
                  </p>
                  {cat.descricao && (
                    <p className="text-white/70 text-xs mt-1 line-clamp-1">{cat.descricao}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
