import { useEffect, useState, useCallback } from 'react';
import { Search, Filter, ShoppingCart, X, ChevronDown, Package } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Categoria, Produto } from '@/types/database';
import { useCart } from '@/contexts/CartContext';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface Props {
  categoriaFiltro?: string;
}

export default function ProdutosSection({ categoriaFiltro }: Props) {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('');
  const [precoMax, setPrecoMax] = useState(500);
  const [filtroAberto, setFiltroAberto] = useState(false);
  const { adicionarItem } = useCart();
  const { ref, isVisible } = useIntersectionObserver();
  const [adicionados, setAdicionados] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (categoriaFiltro) {
      const cat = categorias.find(c => c.slug === categoriaFiltro);
      if (cat) setCategoriaSelecionada(cat.id);
    }
  }, [categoriaFiltro, categorias]);

  useEffect(() => {
    supabase
      .from('categorias')
      .select('*')
      .eq('ativo', true)
      .order('ordem')
      .then(({ data }) => { if (data) setCategorias(data); });
  }, []);

  useEffect(() => {
    setLoading(true);
    let query = supabase
      .from('produtos')
      .select('*')
      .eq('ativo', true)
      .order('nome');

    if (categoriaSelecionada) {
      query = query.eq('categoria_id', categoriaSelecionada);
    }

    query.then(({ data }) => {
      if (data) setProdutos(data);
      setLoading(false);
    });
  }, [categoriaSelecionada]);

  const produtosFiltrados = produtos.filter(p => {
    const matchBusca = busca
      ? p.nome.toLowerCase().includes(busca.toLowerCase()) ||
        (p.marca?.toLowerCase().includes(busca.toLowerCase()) ?? false)
      : true;
    const matchPreco = p.preco <= precoMax;
    return matchBusca && matchPreco;
  });

  const handleAdicionar = useCallback((produto: Produto) => {
    adicionarItem(produto);
    setAdicionados(prev => {
      const next = new Set(prev);
      next.add(produto.id);
      setTimeout(() => setAdicionados(s => { const n = new Set(s); n.delete(produto.id); return n; }), 1500);
      return next;
    });
  }, [adicionarItem]);

  const limparFiltros = () => {
    setBusca('');
    setCategoriaSelecionada('');
    setPrecoMax(500);
  };

  const temFiltros = busca || categoriaSelecionada || precoMax < 500;

  return (
    <section
      id="produtos"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-3">
            Catálogo
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Nossos Produtos
          </h2>
          <p className="mt-3 text-gray-500">
            Rações, acessórios e tudo para o bem-estar do seu pet.
          </p>
        </div>

        {/* Busca e filtros */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          {/* Busca */}
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={busca}
              onChange={e => setBusca(e.target.value)}
              placeholder="Buscar produto ou marca..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
            />
            {busca && (
              <button onClick={() => setBusca('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            )}
          </div>

          {/* Categorias */}
          <div className="relative">
            <select
              value={categoriaSelecionada}
              onChange={e => setCategoriaSelecionada(e.target.value)}
              className="appearance-none pl-4 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-sm bg-white min-w-[180px]"
            >
              <option value="">Todas as categorias</option>
              {categorias.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.nome}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Filtros avançados toggle */}
          <button
            onClick={() => setFiltroAberto(!filtroAberto)}
            className={`flex items-center gap-2 px-4 py-3 border rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 ${
              filtroAberto ? 'border-green-500 bg-green-50 text-green-700' : 'border-gray-200 text-gray-600 hover:border-green-300'
            }`}
          >
            <Filter size={16} />
            Filtros
          </button>

          {/* Limpar filtros */}
          {temFiltros && (
            <button
              onClick={limparFiltros}
              className="flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors duration-200 border border-red-200"
            >
              <X size={16} />
              Limpar
            </button>
          )}
        </div>

        {/* Filtro preço expandido */}
        {filtroAberto && (
          <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200 animate-fade-in">
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Preço máximo: <span className="text-green-700">R$ {precoMax}</span>
            </label>
            <input
              type="range"
              min={10}
              max={500}
              step={5}
              value={precoMax}
              onChange={e => setPrecoMax(Number(e.target.value))}
              className="w-full accent-green-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>R$ 10</span>
              <span>R$ 500</span>
            </div>
          </div>
        )}

        {/* Contador de resultados */}
        <p className="text-sm text-gray-500 mb-6">
          {loading ? 'Carregando...' : `${produtosFiltrados.length} produto${produtosFiltrados.length !== 1 ? 's' : ''} encontrado${produtosFiltrados.length !== 1 ? 's' : ''}`}
        </p>

        {/* Grid de produtos */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="rounded-2xl bg-gray-100 animate-pulse" style={{ aspectRatio: '3/4' }} />
            ))}
          </div>
        ) : produtosFiltrados.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Package size={48} className="mx-auto mb-4 opacity-30" />
            <p className="font-medium">Nenhum produto encontrado</p>
            <p className="text-sm mt-1">Tente ajustar os filtros ou buscar por outro termo</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
            {produtosFiltrados.map((produto, i) => (
              <div
                key={produto.id}
                className={`group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${Math.min(i * 30, 300)}ms` }}
              >
                {/* Foto */}
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  {produto.foto_url ? (
                    <img
                      src={produto.foto_url}
                      alt={produto.nome}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package size={40} className="text-gray-200" />
                    </div>
                  )}
                  {produto.destaque && (
                    <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      Destaque
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-3 flex flex-col flex-1">
                  {produto.marca && (
                    <p className="text-xs text-green-600 font-semibold uppercase tracking-wide mb-0.5">{produto.marca}</p>
                  )}
                  <p className="text-sm font-bold text-gray-900 leading-tight line-clamp-2 flex-1">{produto.nome}</p>
                  {produto.peso_volume && (
                    <p className="text-xs text-gray-400 mt-0.5">{produto.peso_volume}</p>
                  )}
                  <div className="flex items-center justify-between mt-2 gap-2">
                    <span className="text-base font-extrabold text-green-700">
                      {produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAdicionar(produto)}
                    className={`mt-2 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-600 ${
                      adicionados.has(produto.id)
                        ? 'bg-green-100 text-green-700'
                        : 'bg-green-600 hover:bg-green-700 active:bg-green-800 text-white hover:scale-[1.02] hover:shadow-md'
                    }`}
                  >
                    <ShoppingCart size={15} />
                    {adicionados.has(produto.id) ? 'Adicionado!' : 'Adicionar'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
