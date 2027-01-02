import { Receita } from "./receitas";

export type Produto = { id: number; nome: string; preco?: number | string; descricao?: string };

export type ProdutoAdmin = {
    id: number;
    nome: string;
    preco: number;
    receita: number | null;
    receita_detalhes: Receita | null;
    foto: string | null;
    descricao: string | null;
    disponivel: boolean;
    created_at: string;
}