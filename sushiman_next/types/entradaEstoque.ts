export type EntradaEstoque = {
  id: number;
  ingrediente: number;
  ingrediente_nome: string;
  unidade_medida: string;
  quantidade: string;
  preco: string;
  validade: string | null;
  created_at: string;
};