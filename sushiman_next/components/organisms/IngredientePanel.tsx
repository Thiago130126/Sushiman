"use client";

import TableIngrediente from "@/components/molecules/table/TableIngrediente";
import { useIngredienteGetTable } from "@/hooks/ingrediente/useIngredienteGetTable";
import ModalMoldura from "../molecules/ModalMoldura";
import { useState } from "react";
import IngredienteForm from "../molecules/forms/IngredienteForm";
import { Ingrediente } from "@/types/ingrediente";
import ConfirmarExclusao from "../molecules/ConfirmarExclusao";

interface IngredientePanelProps{
    versaoInventario: number;
    onMudou: () => void;
}

export default function IngredientePanel({ versaoInventario, onMudou }: IngredientePanelProps){
    const { ingredientes, erro, carregando, setVersao } = useIngredienteGetTable(versaoInventario=versaoInventario);
    const [modoModal, setModoModal] = useState<"form" | "excluir" | null>(null);
    const [ingredienteSelecionado, setIngredienteSelecionado] = useState<Ingrediente | null>(null);

    const painel = "rounded-lg border border-salmao/20 bg-preto-principal shadow-lg shadow-black/40";
    const barra_titulo = "flex flex-wrap items-center justify-between gap-3 border-b border-salmao/20 px-4 py-4 sm:px-6";
    const titulo = "text-lg sm:text-xl font-semibold text-branco-fontes";
    const botao = "rounded-md bg-salmao px-4 py-2 text-sm font-semibold text-preto-principal transition-all duration-200 hover:brightness-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salmao hover:cursor-pointer";
    const tabela_wrapper = "overflow-x-auto";

    let conteudoModal;
    if(modoModal === "form"){
        conteudoModal = (
            <IngredienteForm ingredienteInicial={ingredienteSelecionado as Ingrediente}
                key={ingredienteSelecionado?.id ?? "novo"}
                onCriado={() => {setModoModal(null); setVersao(v => v + 1); onMudou()}}
            />
        );
    }else if(modoModal === "excluir"){
        conteudoModal = (
            <ConfirmarExclusao ingrediente={ingredienteSelecionado as Ingrediente} onExcluido={() => {setModoModal(null); setVersao(v => v + 1); onMudou()}}/>
        );
    }

    return(
        <section className={painel}>
            <div className={barra_titulo}>
                <h2 className={titulo}>Ingredientes {ingredientes.length}</h2>
                <button className={botao} onClick={() => {setIngredienteSelecionado(null); setModoModal("form")}}>
                    Adicionar
                </button>
            </div>

            <div className={tabela_wrapper}>
                <TableIngrediente 
                    lista_ingredientes={ingredientes} 
                    erro={erro !== null} 
                    carregando={carregando} 
                    onEditar={(ingrediente) => {setIngredienteSelecionado(ingrediente); setModoModal("form")}}
                    onExcluir={(ingrediente) => {setIngredienteSelecionado(ingrediente); setModoModal("excluir")}}
                />
            </div>

            <ModalMoldura aberto={modoModal !== null} onFechar={() => setModoModal(null)}>
                {conteudoModal}
            </ModalMoldura>

        </section>
    );
}