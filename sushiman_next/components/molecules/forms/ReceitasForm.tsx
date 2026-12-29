"use client";

import { Plus, Trash2 } from "lucide-react";
import { useCriarReceita, useReceitasForm } from "@/hooks/receitas/useReceitasForm";
import { Receita } from "@/types/receitas";

type ItemForm = { ingrediente: string; quantidade: string };

const formClasses = "mx-auto flex w-full max-w-2xl flex-col gap-6 rounded-xl bg-preto-secundario p-5 text-branco-fontes shadow-lg shadow-black/40 sm:p-8";

const tituloClasses = "text-xl font-semibold text-branco-fontes sm:text-2xl";

const campoClasses = "flex flex-col gap-2";

const labelClasses = "text-sm font-medium text-branco-precos";

const inputClasses = "w-full rounded-lg border border-white/10 bg-preto-principal px-3 py-2.5 text-branco-fontes placeholder:text-branco-fontes/40 outline-none transition focus:border-salmao focus:ring-2 focus:ring-salmao/30";

const fieldsetClasses = "flex flex-col gap-3 rounded-lg border border-white/10 p-4";

const legendClasses = "px-2 text-sm font-medium text-branco-precos";

const cabecalhoListaClasses = "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between";

const botaoAdicionarClasses = "inline-flex items-center justify-center gap-2 rounded-lg border border-salmao/60 px-3 py-2 text-sm font-medium text-salmao transition hover:bg-salmao/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salmao/50";

const vazioClasses = "rounded-lg border border-dashed border-white/10 py-6 text-center text-sm text-branco-fontes/50";

const linhaClasses = "grid grid-cols-[1fr_auto] items-end gap-3 rounded-lg bg-preto-principal/60 p-3 sm:grid-cols-[1fr_9rem_auto]";

const selectWrapperClasses = "col-span-2 flex flex-col gap-1 sm:col-span-1";

const miniLabelClasses = "text-xs text-branco-fontes/60";

const quantidadeWrapperClasses = "flex flex-col gap-1";

const botaoRemoverClasses = "inline-flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-red-500/30 text-red-400 transition hover:bg-red-500/10 hover:text-red-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40";

const botaoSubmitClasses = "w-full rounded-lg bg-salmao px-4 py-3 font-semibold text-preto-principal transition hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salmao/50 sm:w-auto sm:self-end";

interface ReceitasFormProps{
    onCriado: () => void;
    receitaInicial: Receita;
}

export default function ReceitasForm({ onCriado, receitaInicial }: ReceitasFormProps) {
    const { criarReceita } = useCriarReceita();

    const {
        ingredientes,
        itens,
        receita,
        setItens,
        setReceita
    } = useReceitasForm(receitaInicial);

    const options = ingredientes.map((ingrediente) => (
        <option key={ingrediente.id} value={ingrediente.id}>
        {ingrediente.nome}
        </option>
    ));

    const atualizarItem = (index: number, campo: keyof ItemForm, valor: string) => {
        setItens((atual) =>
        atual.map((item, i) => (i === index ? { ...item, [campo]: valor } : item))
        );
    };

    const adicionarItem = () => {
        setItens((atual) => [...atual, { ingrediente: "", quantidade: "" }]);
    };

    const TirarDaLista = (indexRemover: number) => {
        setItens((atual) => atual.filter((_, index) => index !== indexRemover));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const ok = await criarReceita(receita, itens, receitaInicial);

        if(ok){
            setItens([]);
            setReceita("");
            onCriado();
        }
    }

    return (
        <form className={formClasses} onSubmit={handleSubmit}>
            <h2 className={tituloClasses}>Nova Receita</h2>

            <div className={campoClasses}>
                <label htmlFor="nome" className={labelClasses}>
                    Nome da receita
                </label>
                <input
                    type="text"
                    id="nome"
                    name="nome"
                    placeholder="Ex.: Uramaki de salmão"
                    value={receita}
                    onChange={(e) => setReceita(e.target.value)}
                    className={inputClasses}
                />
            </div>

            <fieldset className={fieldsetClasses}>
                <legend className={legendClasses}>Ingredientes</legend>

                <div className={cabecalhoListaClasses}>
                    <span className="text-sm text-branco-fontes/60">
                        {itens.length} {itens.length === 1 ? "item" : "itens"}
                    </span>
                    <button type="button" onClick={adicionarItem} className={botaoAdicionarClasses}>
                        <Plus size={16} aria-hidden="true" />
                        Adicionar ingrediente
                    </button>
                </div>

                {itens.length === 0 && (
                    <p className={vazioClasses}>Nenhum ingrediente adicionado ainda.</p>
                )}

                {itens.map((item, index) => (
                    <div key={index} className={linhaClasses}>
                        <div className={selectWrapperClasses}>
                            <label htmlFor={`ingrediente-${index}`} className={miniLabelClasses}>
                                Ingrediente
                            </label>
                            <select
                                id={`ingrediente-${index}`}
                                value={item.ingrediente}
                                onChange={(e) => atualizarItem(index, "ingrediente", e.target.value)}
                                className={inputClasses}
                            >
                                <option value="">Selecionar</option>
                                {options}
                            </select>
                        </div>

                        <div className={quantidadeWrapperClasses}>
                            <label htmlFor={`quantidade-${index}`} className={miniLabelClasses}>
                                Quantidade
                            </label>
                            <input
                                id={`quantidade-${index}`}
                                type="number"
                                step="any"
                                min="0"
                                value={item.quantidade}
                                onChange={(e) => atualizarItem(index, "quantidade", e.target.value)}
                                className={inputClasses}
                            />
                        </div>

                        <button
                            type="button"
                            onClick={() => TirarDaLista(index)}
                            aria-label={`Remover ingrediente ${index + 1}`}
                            className={botaoRemoverClasses}
                        >
                            <Trash2 size={18} aria-hidden="true" />
                        </button>
                    </div>
                ))}
            </fieldset>

            <button type="submit" className={botaoSubmitClasses}>
                Registrar receita
            </button>
        </form>
    );
}
