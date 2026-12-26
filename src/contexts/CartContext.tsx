import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ItemCarrinho, Produto } from '@/types/database';

interface CartContextType {
  itens: ItemCarrinho[];
  totalItens: number;
  subtotal: number;
  adicionarItem: (produto: Produto) => void;
  removerItem: (produtoId: string) => void;
  alterarQuantidade: (produtoId: string, quantidade: number) => void;
  limparCarrinho: () => void;
  isAberto: boolean;
  setIsAberto: (aberto: boolean) => void;
}

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = 'mundoanimais_carrinho';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      return salvo ? JSON.parse(salvo) : [];
    } catch {
      return [];
    }
  });
  const [isAberto, setIsAberto] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
  }, [itens]);

  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0);
  const subtotal = itens.reduce((acc, item) => acc + item.produto.preco * item.quantidade, 0);

  const adicionarItem = useCallback((produto: Produto) => {
    setItens(prev => {
      const existente = prev.find(i => i.produto.id === produto.id);
      if (existente) {
        return prev.map(i =>
          i.produto.id === produto.id
            ? { ...i, quantidade: i.quantidade + 1 }
            : i
        );
      }
      return [...prev, { produto, quantidade: 1 }];
    });
    setIsAberto(true);
  }, []);

  const removerItem = useCallback((produtoId: string) => {
    setItens(prev => prev.filter(i => i.produto.id !== produtoId));
  }, []);

  const alterarQuantidade = useCallback((produtoId: string, quantidade: number) => {
    if (quantidade <= 0) {
      removerItem(produtoId);
      return;
    }
    setItens(prev =>
      prev.map(i =>
        i.produto.id === produtoId ? { ...i, quantidade } : i
      )
    );
  }, [removerItem]);

  const limparCarrinho = useCallback(() => {
    setItens([]);
  }, []);

  return (
    <CartContext.Provider value={{
      itens,
      totalItens,
      subtotal,
      adicionarItem,
      removerItem,
      alterarQuantidade,
      limparCarrinho,
      isAberto,
      setIsAberto,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser usado dentro de CartProvider');
  return ctx;
}
