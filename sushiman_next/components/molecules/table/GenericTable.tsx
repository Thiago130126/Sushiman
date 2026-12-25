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