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

export default function EntradaEstoquePanel() {
  const router = useRouter();

  const {
    entradas,
    carregando,
    erro,
    setVersao,
  } = useEntradaEstoqueGetTable();

  const {
    ingredientes,
    carregando: carregandoIngredientes,
    setVersao:atualizarIngredientes,
  } = useIngredienteGetTable();

  const [modalAberto, setModalAberto] = useState(false);
  const [entradaSelecionada, setEntradaSelecionada] =
    useState<EntradaEstoque | null>(null);

  function novaEntrada() {
    atualizarIngredientes((versao) => versao + 1);
    setEntradaSelecionada(null);
    setModalAberto(true);
  }

  function editarEntrada(entrada: EntradaEstoque) {
    setEntradaSelecionada(entrada);
    setModalAberto(true);
  }

  async function excluirEntrada(entrada: EntradaEstoque) {
    const confirmar = window.confirm(
      `Deseja excluir a entrada de ${entrada.ingrediente_nome}?`
    );

    if (!confirmar) return;

    const excluida = await DeleteEntradaEstoque({
      id: entrada.id,
      router,
    });

    if (excluida) {
      setVersao((valor) => valor + 1);
    }
  }

  function entradaSalva() {
    setModalAberto(false);
    setEntradaSelecionada(null);
    setVersao((valor) => valor + 1);
  }

  const painel =
    "rounded-lg border border-salmao/20 bg-preto-principal shadow-lg shadow-black/40";
  const barraTitulo =
    "flex flex-wrap items-center justify-between gap-3 border-b border-salmao/20 px-4 py-4 sm:px-6";
  const botao =
    "rounded-md bg-salmao px-4 py-2 text-sm font-semibold text-preto-principal hover:brightness-110 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <section className={painel}>
      <div className={barraTitulo}>
        <h2 className="text-lg font-semibold sm:text-xl">
          Entradas de estoque
        </h2>

        <button
          type="button"
          className={botao}onClick={() => {setIngredienteSelecionado(null); setModoModal("form")}}
          onClick={novaEntrada}
          disabled={carregandoIngredientes || ingredientes.length === 0}
        >
          Adicionar
        </button>
      </div>

      {!carregandoIngredientes && ingredientes.length === 0 && (
        <p className="px-4 py-3 text-amber-300">
          Cadastre um ingrediente antes de registrar uma entrada.
        </p>
      )}

      <div className="overflow-x-auto">
        <TableEntradaEstoque
          entradas={entradas}
          erro={erro !== null}
          carregando={carregando}
          onEditar={editarEntrada}
          onExcluir={excluirEntrada}
        />
      </div>

      <ModalMoldura
        aberto={modalAberto}
        onFechar={() => setModalAberto(false)}
      >
        <EntradaEstoqueForm
          key={entradaSelecionada?.id ?? "nova"}
          entradaInicial={entradaSelecionada}
          ingredientes={ingredientes as Ingrediente[]}
          onSalvo={entradaSalva}
        />
      </ModalMoldura>
    </section>
  );
}