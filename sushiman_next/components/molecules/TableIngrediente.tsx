import { Ingrediente } from "@/types/ingrediente"; 
import FalhaRequisicao from "../atoms/FalhaRequisicao";
import LoaderSection from "../molecules/LoaderSection";
import { SquarePen } from 'lucide-react';
import { Trash2 } from 'lucide-react';
import ModalMoldura from "../molecules/ModalMoldura";
import IngredienteForm from "../molecules/forms/IngredienteForm";

interface TableContentProps{
    lista_ingredientes: Ingrediente[];
    erro: boolean;
    carregando: boolean;
    onEditar: (ingrediente: Ingrediente) => void;
    onExcluir: (ingrediente: Ingrediente) => void;
}

export default function TableIngrediente({ lista_ingredientes, erro, carregando, onEditar, onExcluir }: TableContentProps){
    const tabela = "w-full min-w-[480px] text-left text-sm sm:text-base";
    const cabecalho = "bg-salmao/10 text-salmao uppercase text-xs tracking-wider";
    const th = "px-4 py-3 font-semibold";
    const linha = "border-t border-salmao/10 transition-colors duration-150 hover:bg-salmao/5";
    const td = "px-4 py-3 text-branco-fontes";
    const tdId = "px-4 py-3 text-branco-fontes/50 font-mono w-16";
    const badge = "inline-block rounded-full bg-branco-precos/10 px-2.5 py-0.5 text-xs text-branco-precos";
    const vazio = "px-4 py-10 text-center text-branco-fontes/50 italic";
    const action = "hover:bg-salmao/10 hover:cursor-pointer"

    let conteudo;

    if(erro){
        conteudo = (
            <tr>
                <td colSpan={5} className={vazio}>
                    <FalhaRequisicao/>
                </td>
            </tr>
        );
    }else if(carregando){

        conteudo = (
            <tr>
                <td colSpan={5}>
                    <LoaderSection/>
                </td>
            </tr>
        ) 

    }else if (lista_ingredientes.length === 0){
        conteudo = (
            <tr>
                <td colSpan={3} className={vazio}>
                    Ainda não há ingredientes cadastrados
                </td>
            </tr>
        );
    }else{
        conteudo = (
            lista_ingredientes.map((ingrediente) => (
                <tr key={ingrediente.id} className={linha}>
                    <td className={tdId}>{ingrediente.id}</td>

                    <td className={td}>{ingrediente.nome}</td>
                    <td className={td}>
                        <span className={badge}> {ingrediente.unidade_medida} </span>
                    </td>

                    <td className={td}>
                        <button className={action} onClick={() => onEditar(ingrediente)}>
                            <SquarePen/>
                        </button>
                    </td>
                    <td className={td}>
                        <button className={action} onClick={() => onExcluir(ingrediente)}>
                            <Trash2/>
                        </button>
                    </td>
                </tr>
            ))
        );
    }

    return(
        <table className={tabela}>
            <thead className={cabecalho}>
                <tr>
                    <th className={th}>Id</th>
                    <th className={th}>Nome</th>
                    <th className={th}>Unidade de Medida</th>
                    <th className={th}>Editar</th>
                    <th className={th}>Excluir</th>
                </tr>
            </thead>
            <tbody>
                {conteudo}
            </tbody>
        </table>
    );
}