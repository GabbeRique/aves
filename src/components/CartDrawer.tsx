import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingCart, MessageCircle, Truck, Store } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import type { ResultadoFrete } from '@/types/database';
import FreteCalculator from './FreteCalculator';

export default function CartDrawer() {
  const { itens, isAberto, setIsAberto, removerItem, alterarQuantidade, subtotal, totalItens } = useCart();
  const [tipoEntrega, setTipoEntrega] = useState<'retirada' | 'entrega'>('retirada');
  const [frete, setFrete] = useState<ResultadoFrete | null>(null);
  const [enderecoCliente, setEnderecoCliente] = useState('');

  const total = subtotal + (tipoEntrega === 'entrega' && frete ? frete.valor_frete : 0);

  useEffect(() => {
    if (isAberto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isAberto]);

  const formatarMoeda = (valor: number) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const finalizarPedido = () => {
    if (itens.length === 0) return;

    const linhaItens = itens
      .map(i => `• ${i.produto.nome}${i.produto.peso_volume ? ` (${i.produto.peso_volume})` : ''} x${i.quantidade} — ${formatarMoeda(i.produto.preco * i.quantidade)}`)
      .join('\n');

    const linhaEntrega = tipoEntrega === 'entrega'
      ? `\n🚚 *Entrega*: ${enderecoCliente || 'Endereço a confirmar'}${frete ? `\n📏 Distância: ${frete.distancia_km.toFixed(1)} km\n💰 Frete: ${formatarMoeda(frete.valor_frete)}` : ''}`
      : '\n🏪 *Retirada na loja*';

    const mensagem =
      `🛒 *Pedido - Mundo dos Animais*\n\n` +
      `${linhaItens}\n\n` +
      `💵 Subtotal: ${formatarMoeda(subtotal)}${linhaEntrega}\n` +
      `✅ *Total: ${formatarMoeda(total)}*\n\n` +
      `Aguardo confirmação! 😊`;

    const url = `https://wa.me/5581988143185?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
  };

  if (!isAberto) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
        onClick={() => setIsAberto(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right"
        role="dialog"
        aria-label="Carrinho de compras"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <ShoppingCart className="text-green-600" size={22} />
            <h2 className="text-lg font-bold text-gray-900">
              Carrinho
              {totalItens > 0 && (
                <span className="ml-2 text-sm font-normal text-gray-500">
                  ({totalItens} {totalItens === 1 ? 'item' : 'itens'})
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={() => setIsAberto(false)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-600"
            aria-label="Fechar carrinho"
          >
            <X size={20} />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {itens.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                <ShoppingCart className="text-green-300" size={36} />
              </div>
              <p className="text-gray-500 font-medium">Seu carrinho está vazio</p>
              <p className="text-gray-400 text-sm">Adicione produtos para fazer seu pedido</p>
              <button
                onClick={() => setIsAberto(false)}
                className="mt-2 px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200"
              >
                Ver Produtos
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {itens.map(item => (
                <div
                  key={item.produto.id}
                  className="flex gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100"
                >
                  {/* Foto */}
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-white border border-gray-200 flex-shrink-0">
                    {item.produto.foto_url ? (
                      <img
                        src={item.produto.foto_url}
                        alt={item.produto.nome}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-green-50">
                        <ShoppingCart className="text-green-300" size={20} />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{item.produto.nome}</p>
                    {item.produto.peso_volume && (
                      <p className="text-xs text-gray-500">{item.produto.peso_volume}</p>
                    )}
                    <p className="text-sm font-bold text-green-700 mt-1">
                      {(item.produto.preco * item.quantidade).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </p>

                    {/* Controles */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => alterarQuantidade(item.produto.id, item.quantidade - 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:border-green-400 hover:text-green-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-600"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">{item.quantidade}</span>
                      <button
                        onClick={() => alterarQuantidade(item.produto.id, item.quantidade + 1)}
                        className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:border-green-400 hover:text-green-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-600"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Remover */}
                  <button
                    onClick={() => removerItem(item.produto.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 self-start focus:outline-none focus:ring-2 focus:ring-red-400"
                    aria-label={`Remover ${item.produto.nome}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              {/* Tipo de entrega */}
              <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-100">
                <p className="text-sm font-semibold text-gray-700 mb-3">Como deseja receber?</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setTipoEntrega('retirada')}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                      tipoEntrega === 'retirada'
                        ? 'border-green-600 bg-green-600 text-white'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-green-300'
                    }`}
                  >
                    <Store size={18} />
                    Retirada
                  </button>
                  <button
                    onClick={() => setTipoEntrega('entrega')}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                      tipoEntrega === 'entrega'
                        ? 'border-green-600 bg-green-600 text-white'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-green-300'
                    }`}
                  >
                    <Truck size={18} />
                    Entrega
                  </button>
                </div>
              </div>

              {/* Cálculo de frete */}
              {tipoEntrega === 'entrega' && (
                <FreteCalculator
                  onFreteCalculado={setFrete}
                  onEnderecoChange={setEnderecoCliente}
                />
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {itens.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-4 space-y-3 bg-white">
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>{formatarMoeda(subtotal)}</span>
              </div>
              {tipoEntrega === 'entrega' && frete && (
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Frete ({frete.distancia_km.toFixed(1)} km)</span>
                  <span>{formatarMoeda(frete.valor_frete)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-gray-900 pt-1 border-t border-gray-100">
                <span>Total</span>
                <span className="text-green-700">{formatarMoeda(total)}</span>
              </div>
            </div>

            <button
              onClick={finalizarPedido}
              className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.01] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
            >
              <MessageCircle size={20} />
              Finalizar pelo WhatsApp
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
