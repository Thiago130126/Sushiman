import FalhaRequisicao from "@/components/atoms/FalhaRequisicao";
import LoaderSection from "@/components/molecules/LoaderSection";
import { Coluna } from "@/types/tables";

type GenericTableProps<T> = {
    itens: T[];
    colunas: Coluna<T>[];
    carregando: boolean;
    mensagemVazia: string;
    erro: boolean;
};

export default function GenericTable<T extends { id: number }>({ itens, colunas, carregando, erro, mensagemVazia}: GenericTableProps<T>){

    // estilos css
    const tabela = "w-full min-w-[480px] text-left text-sm sm:text-base";
    const cabecalho = "bg-salmao/10 text-salmao uppercase text-xs tracking-wider";
    const th = "px-4 py-3 font-semibold";
    const linha = "border-t border-salmao/10 transition-colors duration-150 hover:bg-salmao/5";
    const td = "px-4 py-3 text-branco-fontes";
    const vazio = "px-4 py-10 text-center text-branco-fontes/50 italic";

    let conteudoTabela;

    if(carregando){
        conteudoTabela = (
            <tr>
                <td colSpan={colunas.length}>
                    <LoaderSection/>
                </td>
            </tr>
        );
    } else if(erro){
        conteudoTabela = (
            <tr>
                <td colSpan={colunas.length}>
                    <FalhaRequisicao/>
                </td>
            </tr>
        );
    } else if(itens.length === 0){
        conteudoTabela = (
            <tr>
                <td colSpan={colunas.length} className={vazio}>
                    {mensagemVazia}
                </td>
            </tr>
        );
    } else{
        conteudoTabela = (
            itens.map((item) => (
                <tr key={item.id} className={linha}>
                    {colunas.map((coluna) => (
                        <td key={coluna.titulo} className={coluna.className ?? td} >
                            {coluna.valor(item)}
                        </td>
                    ))}
                </tr>
            ))
        );
    }

    return(
        <table className={tabela}>
            <thead className={cabecalho}>
                <tr>
                    {colunas.map((coluna) => (
                        <th key={coluna.titulo} className={th}>{coluna.titulo}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {conteudoTabela}
            </tbody>
        </table>
    );
}


// Esse componente é uma tabela genérica capaz de exibir os dados de qualquer tabela do banco de dados
// Eu a criei porque estava reescrevendo o mesmo código, eu fazia a tabela para exibir os usuários, fiz o mesmo código da tabela
// para exibir os ingredientes, e repeti o código para exibir as entradas de estoque. Agora, basta chamar essa tabela genérica.

// Para usar ela, é preciso passar as props que ela espera, definir o tipo de dado que ela vai usar.
// Aqui está um exemplo de como configurar as colunas:
//    const colunas: Coluna<EntradaEstoque>[] = [
//        { titulo: "Ingrediente", valor: (e) => e.ingrediente_nome },
//        { titulo: "Editar", valor: (e) => <EditarButton onClick={() => editarEntrada(e)}/>, className:tdButton },             -> botões nas colunas
//        { titulo: "Excluir", valor: (e) => <ExcluirButton onClick={() => excluirEntradaClick(e)}/>, className:tdButton }      -> botoões nas colunas
//    ];

// A propriedade className, é para o caso de você querer uma classe específica para a linha
// Eu criei algumas funções utilitarias para formatação, que podem ser usados nessa tabela
// Essas funções estão em /utils/formatar.ts

// Para usa-las basta fazer isso:
// { titulo: "Preço", valor: (e) => formatarPreco(e.preco) }

// E ainda dá para combinar isso com um operador ternário assim:
// { titulo: "Validade", valor: (e) =>  e.validade ? formatarData(e.validade) : "Sem validade"},