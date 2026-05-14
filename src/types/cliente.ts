export interface Cliente {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  documento: string;
  endereco: string | null;
  observacoes: string | null;
  ativo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ClienteFormData {
  nome: string;
  email: string;
  telefone: string;
  documento: string;
  endereco: string | null;
  observacoes: string | null;
}

export interface PagedResult<T> {
  itens: T[];
  total: number;
  pagina: number;
  tamanhoPagina: number;
}
