import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Categoria, Produto } from '@/types/database';
import { Package, Tags, Truck, LogOut, Plus, Pencil, Trash2, X, Save, Search, CheckCircle, AlertCircle, Settings } from 'lucide-react';

interface Props {
  onLogout: () => void;
}

type Aba = 'produtos' | 'categorias' | 'frete';

type ProdutoForm = {
  nome: string;
  descricao: string;
  marca: string;
  categoria_id: string;
  peso_volume: string;
  preco: string;
  estoque: string;
  foto_url: string;
  ativo: boolean;
  destaque: boolean;
  peso_frete: string;
};

const produtoVazio: ProdutoForm = {
  nome: '', descricao: '', marca: '', categoria_id: '', peso_volume: '', preco: '', estoque: '0', foto_url: '',
  ativo: true, destaque: false, peso_frete: '',
};

const moeda = (valor: number) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function AdminDashboard({ onLogout }: Props) {
  const [aba, setAba] = useState<Aba>('produtos');
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [busca, setBusca] = useState('');
  const [produtoForm, setProdutoForm] = useState<ProdutoForm>(produtoVazio);
  const [produtoEditando, setProdutoEditando] = useState<Produto | null>(null);
  const [categoriaForm, setCategoriaForm] = useState({ nome: '', descricao: '', icone: 'P' });
  const [categoriaEditando, setCategoriaEditando] = useState<Categoria | null>(null);
  const [config, setConfig] = useState({ frete_taxa_base: '5', frete_km_base: '5', frete_preco_km_extra: '2', frete_km_maximo: '30', whatsapp: '5581988143185' });
  const [modalProduto, setModalProduto] = useState(false);
  const [modalCategoria, setModalCategoria] = useState(false);
  const [mensagem, setMensagem] = useState<{ tipo: 'sucesso' | 'erro'; texto: string } | null>(null);

  const mostrarMensagem = (tipo: 'sucesso' | 'erro', texto: string) => {
    setMensagem({ tipo, texto });
    window.setTimeout(() => setMensagem(null), 3500);
  };

  const carregarDados = async () => {
    const [{ data: produtosData }, { data: categoriasData }, { data: configsData }] = await Promise.all([
      supabase.from('produtos').select('*').order('nome'),
      supabase.from('categorias').select('*').order('ordem'),
      supabase.from('configuracoes').select('*'),
    ]);
    if (produtosData) setProdutos(produtosData);
    if (categoriasData) setCategorias(categoriasData);
    if (configsData) {
      const valores = configsData.reduce<Record<string, string>>((acc, item) => ({ ...acc, [item.chave]: item.valor }), {});
      setConfig(current => ({ ...current, ...valores }));
    }
  };

  useEffect(() => { void carregarDados(); }, []);

  const produtosFiltrados = useMemo(() => produtos.filter(produto => {
    const termo = busca.toLowerCase();
    return !termo || produto.nome.toLowerCase().includes(termo) || (produto.marca ?? '').toLowerCase().includes(termo);
  }), [produtos, busca]);

  const abrirNovoProduto = () => {
    setProdutoEditando(null);
    setProdutoForm({ ...produtoVazio, categoria_id: categorias[0]?.id ?? '' });
    setModalProduto(true);
  };

  const editarProduto = (produto: Produto) => {
    setProdutoEditando(produto);
    setProdutoForm({
      nome: produto.nome, descricao: produto.descricao ?? '', marca: produto.marca ?? '', categoria_id: produto.categoria_id ?? '',
      peso_volume: produto.peso_volume ?? '', preco: String(produto.preco), estoque: String(produto.estoque), foto_url: produto.foto_url ?? '',
      ativo: produto.ativo, destaque: produto.destaque, peso_frete: produto.peso_frete ? String(produto.peso_frete) : '',
    });
    setModalProduto(true);
  };

  const salvarProduto = async () => {
    if (!produtoForm.nome.trim() || !produtoForm.categoria_id || Number(produtoForm.preco) < 0) {
      mostrarMensagem('erro', 'Preencha nome, categoria e um preço válido.');
      return;
    }
    const payload = {
      nome: produtoForm.nome.trim(), descricao: produtoForm.descricao.trim() || null, marca: produtoForm.marca.trim() || null,
      categoria_id: produtoForm.categoria_id, peso_volume: produtoForm.peso_volume.trim() || null, preco: Number(produtoForm.preco),
      estoque: Math.max(0, Number(produtoForm.estoque) || 0), foto_url: produtoForm.foto_url.trim() || null, ativo: produtoForm.ativo,
      destaque: produtoForm.destaque, peso_frete: produtoForm.peso_frete ? Number(produtoForm.peso_frete) : null,
    };
    const result = produtoEditando
      ? await supabase.from('produtos').update(payload).eq('id', produtoEditando.id)
      : await supabase.from('produtos').insert(payload);
    if (result.error) {
      console.error('produto save failed', result.error);
      mostrarMensagem('erro', 'Não foi possível salvar o produto.');
      return;
    }
    setModalProduto(false);
    mostrarMensagem('sucesso', produtoEditando ? 'Produto atualizado com sucesso.' : 'Produto criado com sucesso.');
    await carregarDados();
  };

  const excluirProduto = async (produto: Produto) => {
    if (!window.confirm(`Excluir "${produto.nome}"? Esta ação não pode ser desfeita.`)) return;
    const { error } = await supabase.from('produtos').delete().eq('id', produto.id);
    if (error) {
      console.error('produto delete failed', error);
      mostrarMensagem('erro', 'Não foi possível excluir o produto.');
      return;
    }
    mostrarMensagem('sucesso', 'Produto excluído.');
    await carregarDados();
  };

  const abrirNovaCategoria = () => {
    setCategoriaEditando(null);
    setCategoriaForm({ nome: '', descricao: '', icone: 'P' });
    setModalCategoria(true);
  };

  const editarCategoria = (categoria: Categoria) => {
    setCategoriaEditando(categoria);
    setCategoriaForm({ nome: categoria.nome, descricao: categoria.descricao ?? '', icone: categoria.icone ?? 'P' });
    setModalCategoria(true);
  };

  const salvarCategoria = async () => {
    if (!categoriaForm.nome.trim()) {
      mostrarMensagem('erro', 'Informe o nome da categoria.');
      return;
    }
    const slugBase = categoriaForm.nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const payload = { nome: categoriaForm.nome.trim(), descricao: categoriaForm.descricao.trim() || null, icone: categoriaForm.icone.trim() || 'P', slug: categoriaEditando?.slug ?? slugBase, ativo: categoriaEditando?.ativo ?? true, ordem: categoriaEditando?.ordem ?? categorias.length + 1 };
    const result = categoriaEditando
      ? await supabase.from('categorias').update(payload).eq('id', categoriaEditando.id)
      : await supabase.from('categorias').insert(payload);
    if (result.error) {
      console.error('categoria save failed', result.error);
      mostrarMensagem('erro', 'Não foi possível salvar a categoria.');
      return;
    }
    setModalCategoria(false);
    mostrarMensagem('sucesso', categoriaEditando ? 'Categoria atualizada.' : 'Categoria criada.');
    await carregarDados();
  };

  const excluirCategoria = async (categoria: Categoria) => {
    const vinculados = produtos.filter(p => p.categoria_id === categoria.id).length;
    if (!window.confirm(`Excluir "${categoria.nome}"? ${vinculados ? `${vinculados} produto(s) ficarão sem categoria.` : ''}`)) return;
    const { error } = await supabase.from('categorias').delete().eq('id', categoria.id);
    if (error) {
      console.error('categoria delete failed', error);
      mostrarMensagem('erro', 'Não foi possível excluir a categoria.');
      return;
    }
    mostrarMensagem('sucesso', 'Categoria excluída.');
    await carregarDados();
  };

  const salvarConfiguracoes = async () => {
    const entradas = Object.entries(config);
    const resultados = await Promise.all(entradas.map(([chave, valor]) => supabase.from('configuracoes').update({ valor }).eq('chave', chave)));
    if (resultados.some(result => result.error)) {
      mostrarMensagem('erro', 'Não foi possível salvar as configurações.');
      return;
    }
    mostrarMensagem('sucesso', 'Configurações atualizadas.');
  };

  const atualizarImagem = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      mostrarMensagem('erro', 'Escolha uma imagem de até 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setProdutoForm(current => ({ ...current, foto_url: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const abas = [
    { id: 'produtos' as Aba, label: 'Produtos', icon: Package, count: produtos.length },
    { id: 'categorias' as Aba, label: 'Categorias', icon: Tags, count: categorias.length },
    { id: 'frete' as Aba, label: 'Frete e loja', icon: Truck },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-green-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <img src="/image copy.png" alt="Mundo dos Animais" className="h-10 w-auto" />
            <span className="hidden sm:block text-sm font-semibold text-green-200 border-l border-green-700 pl-3">Painel da loja</span>
          </a>
          <button onClick={onLogout} className="flex items-center gap-2 text-sm text-green-200 hover:text-white transition-colors">
            <LogOut size={16} /> Sair
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-green-700 uppercase tracking-wider">Gestão do catálogo</p>
          <h1 className="text-3xl font-extrabold text-gray-900 mt-1">Olá, administrador</h1>
          <p className="text-gray-500 mt-2">Mantenha os produtos, categorias e regras da entrega sempre atualizados.</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {abas.map(item => {
            const Icon = item.icon;
            return <button key={item.id} onClick={() => setAba(item.id)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${aba === item.id ? 'bg-green-700 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-green-300'}`}><Icon size={16} />{item.label}{item.count !== undefined && <span className={`rounded-full px-1.5 text-xs ${aba === item.id ? 'bg-white/20' : 'bg-gray-100'}`}>{item.count}</span>}</button>;
          })}
        </div>

        {mensagem && <div className={`mb-6 flex items-center gap-2 px-4 py-3 rounded-xl border text-sm ${mensagem.tipo === 'sucesso' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>{mensagem.tipo === 'sucesso' ? <CheckCircle size={17} /> : <AlertCircle size={17} />}{mensagem.texto}</div>}

        {aba === 'produtos' && <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-3 justify-between">
            <div className="relative max-w-sm w-full"><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input value={busca} onChange={event => setBusca(event.target.value)} placeholder="Buscar produto..." className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500" /></div>
            <button onClick={abrirNovoProduto} className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors"><Plus size={17} /> Novo produto</button>
          </div>
          <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-gray-50 text-gray-500"><tr><th className="px-5 py-3 font-semibold">Produto</th><th className="px-5 py-3 font-semibold">Categoria</th><th className="px-5 py-3 font-semibold">Preço</th><th className="px-5 py-3 font-semibold">Estoque</th><th className="px-5 py-3 font-semibold">Status</th><th className="px-5 py-3 font-semibold text-right">Ações</th></tr></thead><tbody className="divide-y divide-gray-100">{produtosFiltrados.map(produto => <tr key={produto.id} className="hover:bg-gray-50"><td className="px-5 py-4"><div className="flex items-center gap-3 min-w-[240px]">{produto.foto_url ? <img src={produto.foto_url} alt="" className="w-10 h-10 rounded-lg object-cover" /> : <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center"><Package size={17} className="text-green-400" /></div>}<div><p className="font-semibold text-gray-900">{produto.nome}</p><p className="text-xs text-gray-400">{produto.marca ?? 'Sem marca'} {produto.peso_volume ? `· ${produto.peso_volume}` : ''}</p></div></div></td><td className="px-5 py-4 text-gray-600">{categorias.find(c => c.id === produto.categoria_id)?.nome ?? 'Sem categoria'}</td><td className="px-5 py-4 font-semibold text-green-700">{moeda(produto.preco)}</td><td className="px-5 py-4 text-gray-600">{produto.estoque}</td><td className="px-5 py-4"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${produto.ativo ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{produto.ativo ? 'Ativo' : 'Inativo'}</span></td><td className="px-5 py-4"><div className="flex justify-end gap-1"><button onClick={() => editarProduto(produto)} className="p-2 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded-lg" aria-label="Editar produto"><Pencil size={16} /></button><button onClick={() => void excluirProduto(produto)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg" aria-label="Excluir produto"><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div>
          {produtosFiltrados.length === 0 && <div className="p-12 text-center text-gray-400">Nenhum produto encontrado.</div>}
        </section>}

        {aba === 'categorias' && <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"><div className="p-5 border-b border-gray-100 flex items-center justify-between"><div><h2 className="font-bold text-gray-900">Categorias</h2><p className="text-sm text-gray-500 mt-1">Organize as opções exibidas no catálogo.</p></div><button onClick={abrirNovaCategoria} className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-4 py-2.5 rounded-lg text-sm font-semibold"><Plus size={17} /> Nova categoria</button></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">{categorias.map(categoria => <div key={categoria.id} className="border border-gray-100 rounded-xl p-4 flex items-start justify-between"><div className="flex items-center gap-3"><span className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-lg">{categoria.icone ?? 'P'}</span><div><p className="font-semibold text-gray-900">{categoria.nome}</p><p className="text-xs text-gray-500 mt-1">{produtos.filter(p => p.categoria_id === categoria.id).length} produtos</p></div></div><div className="flex gap-1"><button onClick={() => editarCategoria(categoria)} className="p-1.5 text-gray-400 hover:text-green-700"><Pencil size={15} /></button><button onClick={() => void excluirCategoria(categoria)} className="p-1.5 text-gray-400 hover:text-red-600"><Trash2 size={15} /></button></div></div>)}</div></section>}

        {aba === 'frete' && <section className="max-w-2xl bg-white rounded-2xl border border-gray-100 shadow-sm p-6"><div className="flex items-center gap-3 mb-6"><div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center"><Settings size={21} className="text-green-700" /></div><div><h2 className="font-bold text-gray-900">Frete e contato</h2><p className="text-sm text-gray-500">Atualize os valores usados no carrinho.</p></div></div><div className="grid sm:grid-cols-2 gap-5">{([['frete_taxa_base', 'Taxa fixa (R$)'], ['frete_km_base', 'Até quantos km (km)'], ['frete_preco_km_extra', 'Valor por km extra (R$)'], ['frete_km_maximo', 'Distância máxima (km)'], ['whatsapp', 'WhatsApp com DDI'] ] as const).map(([chave, label]) => <label key={chave} className="block"><span className="text-sm font-semibold text-gray-700">{label}</span><input value={config[chave]} onChange={event => setConfig(current => ({ ...current, [chave]: event.target.value }))} className="mt-2 w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" /></label>)}</div><button onClick={() => void salvarConfiguracoes()} className="mt-6 flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-3 rounded-lg font-semibold"><Save size={17} /> Salvar configurações</button></section>}
      </main>

      {modalProduto && <div className="fixed inset-0 z-50 bg-black/50 p-4 flex items-center justify-center"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto"><div className="p-5 border-b border-gray-100 flex items-center justify-between"><h2 className="text-xl font-bold text-gray-900">{produtoEditando ? 'Editar produto' : 'Novo produto'}</h2><button onClick={() => setModalProduto(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg"><X size={20} /></button></div><div className="p-5 grid sm:grid-cols-2 gap-4">{([['nome', 'Nome do produto'], ['marca', 'Marca'], ['peso_volume', 'Peso ou volume'], ['preco', 'Preço (R$)'], ['estoque', 'Estoque'], ['peso_frete', 'Peso para frete (kg)']] as const).map(([chave, label]) => <label key={chave} className="block"><span className="text-sm font-semibold text-gray-700">{label}</span><input type={['preco', 'estoque', 'peso_frete'].includes(chave) ? 'number' : 'text'} step="0.01" value={produtoForm[chave]} onChange={event => setProdutoForm(current => ({ ...current, [chave]: event.target.value }))} className="mt-1.5 w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" /></label>)}<label className="block"><span className="text-sm font-semibold text-gray-700">Categoria</span><select value={produtoForm.categoria_id} onChange={event => setProdutoForm(current => ({ ...current, categoria_id: event.target.value }))} className="mt-1.5 w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"><option value="">Selecione</option>{categorias.map(categoria => <option key={categoria.id} value={categoria.id}>{categoria.nome}</option>)}</select></label><label className="block"><span className="text-sm font-semibold text-gray-700">Foto</span><input type="file" accept="image/*" onChange={event => atualizarImagem(event.target.files?.[0])} className="mt-1.5 w-full text-sm" /><input value={produtoForm.foto_url.startsWith('data:') ? '' : produtoForm.foto_url} onChange={event => setProdutoForm(current => ({ ...current, foto_url: event.target.value }))} placeholder="ou cole uma URL" className="mt-2 w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" />{produtoForm.foto_url && <img src={produtoForm.foto_url} alt="Pré-visualização" className="mt-2 h-16 w-16 rounded-lg object-cover" />}</label><label className="block sm:col-span-2"><span className="text-sm font-semibold text-gray-700">Descrição</span><textarea rows={3} value={produtoForm.descricao} onChange={event => setProdutoForm(current => ({ ...current, descricao: event.target.value }))} className="mt-1.5 w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" /></label><div className="sm:col-span-2 flex flex-wrap gap-5"><label className="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" checked={produtoForm.ativo} onChange={event => setProdutoForm(current => ({ ...current, ativo: event.target.checked }))} className="accent-green-700" /> Produto ativo</label><label className="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" checked={produtoForm.destaque} onChange={event => setProdutoForm(current => ({ ...current, destaque: event.target.checked }))} className="accent-green-700" /> Mostrar como destaque</label></div></div><div className="p-5 border-t border-gray-100 flex justify-end gap-3"><button onClick={() => setModalProduto(false)} className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button><button onClick={() => void salvarProduto()} className="flex items-center gap-2 px-5 py-2.5 bg-green-700 hover:bg-green-800 text-white rounded-lg text-sm font-semibold"><Save size={16} /> Salvar produto</button></div></div></div>}

      {modalCategoria && <div className="fixed inset-0 z-50 bg-black/50 p-4 flex items-center justify-center"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-md"><div className="p-5 border-b border-gray-100 flex items-center justify-between"><h2 className="text-xl font-bold text-gray-900">{categoriaEditando ? 'Editar categoria' : 'Nova categoria'}</h2><button onClick={() => setModalCategoria(false)} className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg"><X size={20} /></button></div><div className="p-5 space-y-4"><label className="block"><span className="text-sm font-semibold text-gray-700">Nome</span><input value={categoriaForm.nome} onChange={event => setCategoriaForm(current => ({ ...current, nome: event.target.value }))} className="mt-1.5 w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" /></label><label className="block"><span className="text-sm font-semibold text-gray-700">Descrição</span><input value={categoriaForm.descricao} onChange={event => setCategoriaForm(current => ({ ...current, descricao: event.target.value }))} className="mt-1.5 w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" /></label><label className="block"><span className="text-sm font-semibold text-gray-700">Ícone ou inicial</span><input maxLength={2} value={categoriaForm.icone} onChange={event => setCategoriaForm(current => ({ ...current, icone: event.target.value }))} className="mt-1.5 w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" /></label></div><div className="p-5 border-t border-gray-100 flex justify-end gap-3"><button onClick={() => setModalCategoria(false)} className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-lg">Cancelar</button><button onClick={() => void salvarCategoria()} className="flex items-center gap-2 px-5 py-2.5 bg-green-700 hover:bg-green-800 text-white rounded-lg text-sm font-semibold"><Save size={16} /> Salvar categoria</button></div></div></div>}
    </div>
  );
}
