"use client";

import { useIngredienteGetTable } from "@/hooks/ingrediente/useIngredienteGetTable";
import ModalMoldura from "../molecules/ModalMoldura";
import { useState } from "react";
import IngredienteForm from "../molecules/forms/IngredienteForm";
import { Ingrediente } from "@/types/ingrediente";
import { Coluna } from "@/types/tables";
import UnidadeMedida from "../atoms/GenericTable/UnidadeMedida";
import GenericTable from "../molecules/table/GenericTable";
import { tdId, tdButton, contadorClasses } from "@/styles/tabela";
import EditarButton from "../atoms/GenericTable/EditarButton";
import ExcluirButton from "../atoms/GenericTable/ExcluirButton";
import { marcacao } from "@/styles/tabela";
import ConfirmarAlteracoes from "../molecules/ConfirmarAlteracoes";
import DeleteIngrediente from "@/hooks/ingrediente/useIngredienteDelete";
import { useRouter } from "next/navigation";
import { formatarQuantidade } from "@/utils/formatar";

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

    const router = useRouter();

    const ClickEditar = (ingrediente: Ingrediente) => {
        setIngredienteSelecionado(ingrediente);
        setModoModal("form");
    }

    const ClickExcluir = (ingrediente: Ingrediente) => {
        setIngredienteSelecionado(ingrediente);
        setModoModal("excluir");
    }

    async function handleDeletar (ingrediente: Ingrediente) {
        const excluida = await DeleteIngrediente({ id: ingrediente.id, router });
        if (excluida) {
            setVersao((valor) => valor + 1);
            onMudou();
            setModoModal(null);
        }
    };

    let conteudoModal;
    if(modoModal === "form"){
        conteudoModal = (
            <IngredienteForm ingredienteInicial={ingredienteSelecionado as Ingrediente}
                key={ingredienteSelecionado?.id ?? "novo"}
                onCriado={() => {setModoModal(null); setVersao(v => v + 1); onMudou()}}
            />
        );
    }else if(modoModal === "excluir" && ingredienteSelecionado){
        conteudoModal = (
            <ConfirmarAlteracoes onCancelar={() => setModoModal(null)} is_exclusao={true} onConfirmar={() => {if (ingredienteSelecionado) handleDeletar(ingredienteSelecionado) }}>
                <h2>
                    Tem certeza que deseja excluir <span className={marcacao}>{ingredienteSelecionado.nome}</span>
                </h2>
            </ConfirmarAlteracoes>
        );
    }

    const colunas: Coluna<Ingrediente>[] = [
        { titulo: "ID", valor: (e) => e.id, className:tdId },
        { titulo: "Nome", valor: (e) => e.nome },
        { titulo: "Quantidade em Estoque", valor: (e) => formatarQuantidade(e.quantidade_estoque) },
        { titulo: "Unidade de Medida", valor: (e) => <UnidadeMedida valor={e.unidade_medida}/>},
        { titulo: "Editar", valor: (e) => <EditarButton onClick={() => ClickEditar(e)}/>, className:tdButton },
        { titulo: "Excluir", valor: (e) => <ExcluirButton onClick={(() => ClickExcluir(e))}/>, className:tdButton}
    ];

    return(
        <section className={painel}>
            <div className={barra_titulo}>
                <h2 className={titulo}>
                    Ingredientes
                    {!carregando && !erro && (
                        <span className={contadorClasses}>{ingredientes.length}</span>
                    )}
                </h2>
                <button className={botao} onClick={() => {setIngredienteSelecionado(null); setModoModal("form")}}>
                    Adicionar
                </button>
            </div>

            <div className={tabela_wrapper}>
                <GenericTable
                colunas={colunas}
                itens={ingredientes}
                erro={erro !== null}
                carregando={carregando}
                mensagemVazia="Não há ingredientes cadastrados"
                />
            </div>

            <ModalMoldura aberto={modoModal !== null} onFechar={() => setModoModal(null)}>
                {conteudoModal}
            </ModalMoldura>

        </section>
    );
}