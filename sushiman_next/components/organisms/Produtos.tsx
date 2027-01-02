import { useProdutos } from "@/hooks/produto/useProduto";
import LoadingPage from "../pages/Loading";
import { formatarPreco } from "@/utils/formatar";

export default function ListaProdutos(){
    const { produtos, carregando, erro } = useProdutos();

    if(carregando){
        return <LoadingPage/>
    }
    if(erro){
        return <p>{erro}</p>
    }

    if(produtos.length === 0){
        return <p> Nenhum produto cadastrado ainda</p>
    }

    return(
        <ul>
            {produtos.map((produto) => (
                <li key={produto.id}>
                    <strong>{produto.nome}</strong>
                    {produto.preco !== undefined && <span> - {formatarPreco(String(produto.preco))}</span> }
                    {produto.descricao && <p>{produto.descricao}</p>}
                </li>
            ))}
        </ul>
    );
}