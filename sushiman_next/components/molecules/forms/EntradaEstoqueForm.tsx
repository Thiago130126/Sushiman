"use client";

import type { FormEvent } from "react";
import type { Ingrediente } from "@/types/ingrediente";
import type { EntradaEstoque } from "@/types/entradaEstoque";
import { useEntradaEstoqueForm } from "@/hooks/entradaEstoque/useEntradaEstoqueForm";

type Props = {
  ingredientes: Ingrediente[];
  entradaInicial: EntradaEstoque | null;
  onSalvo: () => void;
};

export default function EntradaEstoqueForm({
  ingredientes,
  entradaInicial,
  onSalvo,
}: Props) {
  const {
    ingredienteId,
    setIngredienteId,
    quantidade,
    setQuantidade,
    preco,
    setPreco,
    validade,
    setValidade,
    salvando,
    erro,
    salvar,
  } = useEntradaEstoqueForm({ entradaInicial });

  const campo =
    "w-full rounded-md border border-salmao/20 bg-preto-principal px-4 py-3 text-base text-branco-precos focus:border-salmao focus:outline-none focus:ring-2 focus:ring-salmao/30";

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const salvou = await salvar();

    if (salvou) {
      onSalvo();
    }
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={enviar}>
      <h2 className="text-xl font-semibold">
        {entradaInicial ? "Editar entrada" : "Nova entrada"}
      </h2>

      <label className="flex flex-col gap-2">
        <span>Ingrediente</span>
        <select
          className={`${campo} scheme-dark`}
          value={ingredienteId}
          onChange={(event) => setIngredienteId(event.target.value)}
          required
        >
          <option value="">Selecione um ingrediente</option>

          {ingredientes.map((ingrediente) => (
            <option key={ingrediente.id} value={ingrediente.id}>
              {ingrediente.nome} ({ingrediente.unidade_medida})
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span>Quantidade</span>
        <input
          className={campo}
          type="number"
          min="0.001" 
          step="0.001"
          value={quantidade}
          onChange={(event) => setQuantidade(event.target.value)}
          required
        />
      </label>

      <label className="flex flex-col gap-2">
        <span>Preço</span>
        <input
          className={campo}
          type="number"
          min="0"
          step="0.01"
          value={preco}
          onChange={(event) => setPreco(event.target.value)}
          required
        />
      </label>

      <label className="flex flex-col gap-2">
        <span>Validade (opcional)</span>
        <input
          className={campo}
          type="date"
          value={validade ?? ""}
          onChange={(event) => setValidade(event.target.value)}
        />
      </label>

      {erro && (
        <p className="text-red-400" role="alert">
          {erro}
        </p>
      )}

      <button
        className="rounded-full bg-salmao px-5 py-2 font-semibold text-preto-principal disabled:cursor-not-allowed disabled:opacity-50"
        type="submit"
        disabled={salvando}
      >
        {salvando ? "Salvando..." : "Salvar"}
      </button>
    </form>
  );
}