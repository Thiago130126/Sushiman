"use client";

import TableIngrediente from "../molecules/TableIngrediente";
import { useIngredienteGetTable } from "@/hooks/ingrediente/useIngredienteGetTable";
import LoaderSection from "../molecules/LoaderSection";
import FalhaRequisicao from "../atoms/FalhaRequisicao";

export default function IngredientePanel(){
    const { ingredientes, erro, carregando } = useIngredienteGetTable();

    const painel = "rounded-lg border border-salmao/20 bg-preto-destaque shadow-lg shadow-black/40";
    const barra_titulo = "flex flex-wrap items-center justify-between gap-3 border-b border-salmao/20 px-4 py-4 sm:px-6";
    const titulo = "text-lg sm:text-xl font-semibold text-branco-fontes";
    const botao = "rounded-md bg-salmao px-4 py-2 text-sm font-semibold text-preto-principal transition-all duration-200 hover:brightness-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salmao";
    const tabela_wrapper = "overflow-x-auto";

    if (carregando){
        return <LoaderSection/>
    }

    return(
        <section className={painel}>
            <div className={barra_titulo}>
                <h2 className={titulo}>Ingredientes</h2>
                <button className={botao}>Adicionar</button>
            </div>
            <div className={tabela_wrapper}>
                {erro ? <TableIngrediente lista_ingredientes={ingredientes} erro={true}/> : <TableIngrediente lista_ingredientes={ingredientes} erro={false}/>}
            </div>
        </section>
    );
}