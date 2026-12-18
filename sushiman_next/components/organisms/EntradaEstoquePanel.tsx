"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { EntradaEstoque } from "@/types/entradaEstoque";
import type { Ingrediente } from "@/types/ingrediente";
import { useEntradaEstoqueGetTable } from "@/hooks/entradaEstoque/useEntradaEstoqueGetTable";
import { useIngredienteGetTable } from "@/hooks/ingrediente/useIngredienteGetTable";
import DeleteEntradaEstoque from "@/hooks/entradaEstoque/useEntradaEstoqueDelete";
import EntradaEstoqueForm from "@/components/molecules/forms/EntradaEstoqueForm";
import TableEntradaEstoque from "@/components/molecules/table/TableEntradaEstoque";
import ModalMoldura from "@/components/molecules/ModalMoldura";
import ConfirmarAlteracoes from "../molecules/ConfirmarAlteracoes";
import { toast } from "sonner";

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
  const [entradaSelecionada, setEntradaSelecionada] =
    useState<EntradaEstoque | null>(null);

  const novaEntrada = () => {
    atualizarIngredientes((versao) => versao + 1);
    setEntradaSelecionada(null);
    setModoModal("form");
  }

  function editarEntrada(entrada: EntradaEstoque) {
    setEntradaSelecionada(entrada);
    setModoModal("form");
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

  const painel =
    "rounded-lg border border-salmao/20 bg-preto-principal shadow-lg shadow-black/40";
  const barraTitulo =
    "flex flex-wrap items-center justify-between gap-3 border-b border-salmao/20 px-4 py-4 sm:px-6";
  const botao =
    "rounded-md bg-salmao px-4 py-2 text-sm font-semibold text-preto-principal hover:brightness-110 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  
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
  }else if (modoModal === "excluir"){
    conteudoModal = (
      <ConfirmarAlteracoes onCancelar={() => setModoModal(null)} is_exclusao={true} onConfirmar={() => {if (entradaSelecionada) excluirEntrada(entradaSelecionada)}}>
        Tem certeza que deseja excluir essa entrada de estoque?
      </ConfirmarAlteracoes>
    )
  }

  return (
    <section className={painel}>
      <div className={barraTitulo}>
        <h2 className="text-lg font-semibold sm:text-xl">
          Entradas de estoque {entradas.length}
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
        <TableEntradaEstoque
          entradas={entradas}
          erro={erro !== null}
          carregando={carregando}
          onEditar={editarEntrada}
          onExcluir={(entrada) => {setModoModal("excluir"); setEntradaSelecionada(entrada)}}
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