import { Produto } from '@/types/produto';
import { Preco } from '../atoms/Preco';

export function ProdutoItem({ produto }: { produto: Produto }) {
    return (
        <li>
            <strong>{produto.nome}</strong>
            {produto.preco != null && <> - <Preco valor={produto.preco} /></>}
            {produto.descricao && <p>{produto.descricao}</p>}
        </li>
    );
}
