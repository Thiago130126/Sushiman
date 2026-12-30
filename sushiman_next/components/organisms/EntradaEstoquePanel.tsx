"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { EntradaEstoque } from "@/types/entradaEstoque";
import type { Ingrediente } from "@/types/ingrediente";
import { useEntradaEstoqueGetTable } from "@/hooks/entradaEstoque/useEntradaEstoqueGetTable";
import { useIngredienteGetTable } from "@/hooks/ingrediente/useIngredienteGetTable";
import DeleteEntradaEstoque from "@/hooks/entradaEstoque/useEntradaEstoqueDelete";
import EntradaEstoqueForm from "@/components/molecules/forms/EntradaEstoqueForm";
import ModalMoldura from "@/components/molecules/ModalMoldura";
import ConfirmarAlteracoes from "../molecules/ConfirmarAlteracoes";
import { Coluna } from "@/types/tables";
import UnidadeMedida from "../atoms/GenericTable/UnidadeMedida";
import GenericTable from "../molecules/table/GenericTable";
import { tdId, tdButton, contadorClasses } from "@/styles/tabela";
import { formatarPreco, formatarData, formatarQuantidade } from "@/utils/formatar";
import EditarButton from "../atoms/GenericTable/EditarButton";
import ExcluirButton from "../atoms/GenericTable/ExcluirButton";
import { marcacao } from "@/styles/tabela";


interface EntradaEstoquePanelProps{
  versaoInventario: number;
  onMudou: () => void;
}

export default function EntradaEstoquePanel({ versaoInventario, onMudou }: EntradaEstoquePanelProps) {
  const router = useRouter();

  const {
    entradas,
    carregando,
    erro,
    setVersao,
  } = useEntradaEstoqueGetTable(versaoInventario);

  const {
    ingredientes,
    carregando: carregandoIngredientes,
    setVersao: atualizarIngredientes,
  } = useIngredienteGetTable(versaoInventario);

  const [modoModal, setModoModal] = useState<"form" | "excluir" | null>(null);
  const [entradaSelecionada, setEntradaSelecionada] = useState<EntradaEstoque | null>(null);

  const novaEntrada = () => {
    atualizarIngredientes((versao) => versao + 1);
    setEntradaSelecionada(null);
    setModoModal("form");
  }

  function editarEntrada(entrada: EntradaEstoque) {
    setEntradaSelecionada(entrada);
    setModoModal("form");
  }

  function excluirEntradaClick(entrada: EntradaEstoque){
    setEntradaSelecionada(entrada);
    setModoModal("excluir");
  }

  async function excluirEntrada(entrada: EntradaEstoque) {

    const excluida = await DeleteEntradaEstoque({
      id: entrada.id,
      router,
    });

    if (excluida) {
      setVersao((valor) => valor + 1);
      onMudou();
      setModoModal(null);
    }
  }

  function entradaSalva() {
    setModoModal(null);
    setEntradaSelecionada(null);
    setVersao((valor) => valor + 1);
    onMudou();
  }

  const painel = "rounded-lg border border-salmao/20 bg-preto-principal shadow-lg shadow-black/40";
  const barraTitulo = "flex flex-wrap items-center justify-between gap-3 border-b border-salmao/20 px-4 py-4 sm:px-6";
  const botao = "rounded-md bg-salmao px-4 py-2 text-sm font-semibold text-preto-principal hover:brightness-110 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  let conteudoModal;
  
  if(modoModal === "form"){
    conteudoModal = (
      <EntradaEstoqueForm
        key={entradaSelecionada?.id ?? "nova"}
        entradaInicial={entradaSelecionada}
        ingredientes={ingredientes as Ingrediente[]}
        onSalvo={entradaSalva}
      />
    );
  }else if (modoModal === "excluir" && entradaSelecionada){
    conteudoModal = (
      <ConfirmarAlteracoes onCancelar={() => setModoModal(null)} is_exclusao={true} onConfirmar={() => {if (entradaSelecionada) excluirEntrada(entradaSelecionada)}}>
        <h2>
          Tem certeza que deseja excluir essa entrada de estoque? ID: <span className={marcacao}>{entradaSelecionada.id}</span>
        </h2>
      </ConfirmarAlteracoes>
    )
  }

  const colunas: Coluna<EntradaEstoque>[] = [
    { titulo: "ID", valor: (e) => e.id, className: tdId },
    { titulo: "Ingrediente", valor: (e) => e.ingrediente_nome },
    { titulo: "Quantidade", valor: (e) => formatarQuantidade(e.quantidade) },
    { titulo: "Unidade de Medida", valor: (e) => <UnidadeMedida valor={e.unidade_medida}/> },
    { titulo: "Preço", valor: (e) => formatarPreco(e.preco) },
    { titulo: "Validade", valor: (e) =>  e.validade ? formatarData(e.validade) : "Sem validade" },
    { titulo: "Editar", valor: (e) => <EditarButton onClick={() => editarEntrada(e)}/>, className:tdButton },
    { titulo: "Excluir", valor: (e) => <ExcluirButton onClick={() => excluirEntradaClick(e)}/>, className:tdButton }
  ];


  return (
    <section className={painel}>
      <div className={barraTitulo}>
        <h2 className="text-lg font-semibold sm:text-xl">
          Entradas de estoque
          {!carregando && !erro && (
            <span className={contadorClasses}>{entradas.length}</span>
          )}
        </h2>

        <button
          type="button"
          className={botao} onClick={() => {setModoModal("form"); novaEntrada()}}
          disabled={carregandoIngredientes || ingredientes.length === 0}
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
        itens={entradas}
        erro={erro !== null}
        carregando={carregando}
        mensagemVazia="Não há entradas cadastradas."
        />
      </div>

      <ModalMoldura
        aberto={modoModal !== null}
        onFechar={() => setModoModal(null)}
      >
        {conteudoModal}
      </ModalMoldura>
    </section>
  );
}