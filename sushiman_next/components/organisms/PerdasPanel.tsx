"use client";

import { usePerdas } from "@/hooks/perdas/useGetTable";
import ModalMoldura from "../molecules/ModalMoldura";
import { useState } from "react";
import { useIngredienteGetTable } from "@/hooks/ingrediente/useIngredienteGetTable";
import { Perdas } from "@/types/perdaEstoque";
import { Coluna } from "@/types/tables";
import { contadorClasses, marcacao, tdButton, tdId } from "@/styles/tabela";
import { formatarQuantidade } from "@/utils/formatar";
import UnidadeMedida from "../atoms/GenericTable/UnidadeMedida";
import GenericTable from "../molecules/table/GenericTable";
import PerdasForm from "../molecules/forms/PerdasForm";
import ConfirmarAlteracoes from "../molecules/ConfirmarAlteracoes";
import EditarButton from "../atoms/GenericTable/EditarButton";
import ExcluirButton from "../atoms/GenericTable/ExcluirButton";
import DeletePerdas from "@/hooks/perdas/useDeletePerdas";
import { useRouter } from "next/navigation";

interface PerdasProps{
    versaoInventario: number;
    onMudou: () => void;
}

export default function PerdasPanel({ versaoInventario, onMudou }: PerdasProps){
    const { perdas, carregando, erro, setVersao } = usePerdas(versaoInventario);
    const [modoModal, setModoModal] = useState<"form" | "excluir" | null>(null);
    const { ingredientes, carregando: carregandoIngredientes, setVersao: atualizarIngrediente } = useIngredienteGetTable(versaoInventario);
    const [ perdaSelecionada, setPerdaSelecionada ] = useState<Perdas | null>(null);
    const router = useRouter();

    // estilos
    const painel = "rounded-lg border border-salmao/20 bg-preto-principal shadow-lg shadow-black/40";
    const barraTitulo = "flex flex-wrap items-center justify-between gap-3 border-b border-salmao/20 px-4 py-4 sm:px-6";
    const botao = "rounded-md bg-salmao px-4 py-2 text-sm font-semibold text-preto-principal hover:brightness-110 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

    function editarPerda(perda: Perdas){
        setPerdaSelecionada(perda);
        setModoModal("form");
    }

    function excluirPerdaClick(perda: Perdas){
        setPerdaSelecionada(perda);
        setModoModal("excluir");
    }

    const colunas: Coluna<Perdas>[] = [
        { titulo: "ID", valor: (e) => e.id, className: tdId },
        { titulo: "Ingrediente", valor: (e) => e.ingrediente_nome },
        { titulo: "Quantidade", valor: (e) => formatarQuantidade(e.quantidade) },
        { titulo: "Unidade de Medida", valor: (e) => <UnidadeMedida valor={e.unidade_medida}/> },
        { titulo: "Editar", valor: (e) => <EditarButton onClick={() => editarPerda(e)}/>, className:tdButton },
        { titulo: "Excluir", valor: (e) => <ExcluirButton onClick={() => excluirPerdaClick(e)}/>, className:tdButton }
    ]

    const novaPerda = () => {
        setPerdaSelecionada(null);
        setModoModal("form");
        atualizarIngrediente((v) => v + 1);
        onMudou();
    }

    function perdaSalva(){
        setModoModal(null);
        setVersao((v) => v + 1);
        atualizarIngrediente((v) => v + 1);
        onMudou();
    }

    async function excluir(){
        const excluida = await DeletePerdas({perda: perdaSelecionada as Perdas, router});

        if(excluida){
            setVersao((v) => v + 1);
            onMudou();
            atualizarIngrediente((v) => v + 1);
            setModoModal(null)
        }
    }

    let conteudoModal;

    if(modoModal === "form"){
        conteudoModal = (
            <PerdasForm
                key={perdaSelecionada?.id ?? "nova"}
                perdaInicial={perdaSelecionada as Perdas}
                onSalvo={perdaSalva}
            />
        );
    }else if(modoModal === "excluir" && perdaSelecionada){
        conteudoModal = (
            <ConfirmarAlteracoes
                is_exclusao={true}
                onCancelar={() => setModoModal(null)}
                onConfirmar={excluir}
            >
                <h2>
                    Tem certeza que quer apagar essa perda de estoque?
                </h2>
                <p>
                    ID: <span className={marcacao}>{perdaSelecionada.id}</span>
                </p>
            </ConfirmarAlteracoes>
        );
    }

    return(
        <section className={painel}>
            <div className={barraTitulo}>
                <h2 className="text-lg font-semibold sm:text-xl">
                    Perdas de Estoque
                    {!carregando && !erro && (
                        <span className={contadorClasses}>{perdas.length}</span>
                    )}
                </h2>

                <button 
                    className={botao}
                    disabled={carregandoIngredientes || ingredientes.length === 0}
                    onClick={() => novaPerda()}
                >
                    Adicionar
                </button>
            </div>

            {!carregandoIngredientes && ingredientes.length === 0 && (
                <p className="px-4 py-3 text-branco-fontes/50">
                    Cadastre um ingrediente antes de registrar uma entrada.
                </p>
            )}

            <div className="overflow-x-auto">
                <GenericTable
                colunas={colunas}
                itens={perdas}
                carregando={carregando}
                erro={erro !== null}
                mensagemVazia="Não há perdas cadastradas"
                />
            </div>

            <ModalMoldura aberto={modoModal !== null} onFechar={() => setModoModal(null)}>
                {conteudoModal}
            </ModalMoldura>
        </section>
    );
}