export interface Database {
  public: {
    Tables: {
      categorias: {
        Row: Categoria;
        Insert: Omit<Categoria, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Categoria, 'id' | 'created_at' | 'updated_at'>>;
      };
      produtos: {
        Row: Produto;
        Insert: Omit<Produto, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Produto, 'id' | 'created_at' | 'updated_at'>>;
      };
      configuracoes: {
        Row: Configuracao;
        Insert: Omit<Configuracao, 'id' | 'updated_at'>;
        Update: Partial<Omit<Configuracao, 'id' | 'updated_at'>>;
      };
    };
  };
}

export interface Categoria {
  id: string;
  nome: string;
  slug: string;
  descricao: string | null;
  foto_url: string | null;
  icone: string | null;
  ativo: boolean;
  ordem: number;
  created_at: string;
  updated_at: string;
}

export interface Produto {
  id: string;
  nome: string;
  descricao: string | null;
  marca: string | null;
  categoria_id: string | null;
  peso_volume: string | null;
  preco: number;
  estoque: number;
  foto_url: string | null;
  ativo: boolean;
  destaque: boolean;
  peso_frete: number | null;
  created_at: string;
  updated_at: string;
}

export interface Configuracao {
  id: string;
  chave: string;
  valor: string;
  descricao: string | null;
  updated_at: string;
}

export interface ProdutoComCategoria extends Produto {
  categorias: Categoria | null;
}

export interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}

export interface ResultadoFrete {
  distancia_km: number;
  tempo_estimado: string;
  valor_frete: number;
  endereco_formatado: string;
}
