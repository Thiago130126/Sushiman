export type ListProps<T> = {
    itens: T[];
    renderItem: (item: T) => React.ReactNode;
}

type Itens = {
    'id': number;
    'receita': number;
    'ingrediente': number;
    'ingrediente_nome': string;
    'unidade_medida': string;
    'quantidade': string;
}

export type Receita = {
    'id': number;
    'nome': string;
    'created_at': string;
    'itens': Itens[];
}

export type ItemForm = { ingrediente: string; quantidade: string };

//  {'id': 4, 'nome': 'Sushi Atum', 'created_at': '2026-12-26T20:12:13.510990Z', 'itens': 
// [{'id': 5, 'receita': 4, 'ingrediente': 29, 'ingrediente_nome': 'Arroz Japonês', 'unidade_medida': 'kg', 'quantidade': '0.100'}, 
// {'id': 6, 'receita': 4, 'ingrediente': 31, 'ingrediente_nome': 'Atum', 'unidade_medida': 'kg', 'quantidade': '0.250'}]}