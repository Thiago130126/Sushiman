"use client";

import { useEffect } from "react";
import { ImagePlus } from "lucide-react";
import ButtonSalvar from "@/components/atoms/ButtonSalvar";
import useProdutosForm from "@/hooks/produto/admin/useProdutosForm";
import useReceitas from "@/hooks/receitas/useGetReceitas";
import { ProdutoAdmin } from "@/types/produto";
import Image from "next/image";

const formClasses = "flex w-full flex-col gap-5 text-branco-fontes";

const topoClasses = "grid gap-4 sm:grid-cols-[10rem_1fr]";

const fotoLabelClasses =
    "group relative flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-dashed border-salmao/40 bg-preto-principal text-branco-fontes/50 transition hover:border-salmao hover:text-salmao focus-within:ring-2 focus-within:ring-salmao/30";

const fotoImgClasses = "absolute inset-0 h-full w-full object-cover";

const fotoOverlayClasses = 
    "absolute inset-0 flex items-center justify-center bg-black/60 text-sm font-medium text-branco-fontes opacity-0 transition group-hover:opacity-100";

const camposTopoClasses = "flex flex-col gap-4";

const campoClasses = "flex flex-col gap-2";

const labelClasses = "text-sm font-medium text-branco-precos";

const inputClasses =
    "w-full rounded-lg border border-white/10 bg-preto-principal px-3 py-2.5 text-branco-fontes placeholder:text-branco-fontes/40 outline-none transition focus:border-salmao focus:ring-2 focus:ring-salmao/30";

const textareaClasses = `${inputClasses} min-h-28 resize-y`;

const precoWrapperClasses = "relative";

const precoPrefixoClasses = "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-branco-fontes/50";

const toggleLinhaClasses = "flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-preto-principal/60 px-4 py-3";

const toggleTextoClasses = "flex flex-col";

const toggleDescricaoClasses = "text-xs text-branco-fontes/50";

const toggleClasses =
    "relative h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full bg-white/15 transition checked:bg-salmao before:absolute before:left-0.5 before:top-0.5 before:h-5 before:w-5 before:rounded-full before:bg-branco-fontes before:transition checked:before:translate-x-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salmao/40";

const erroClasses = "rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400";

const acoesClasses = "flex justify-end";

interface ProdutoFormProps {
    produtoInicial?: ProdutoAdmin | null;
    versaoInventario: number;
    onSalvo: () => void;
}

export default function ProdutoForm({ produtoInicial, versaoInventario, onSalvo }: ProdutoFormProps) {
    const {
        nome, setNome,
        preco, setPreco,
        descricao, setDescricao,
        disponivel, setDisponivel,
        receita, setReceita,
        foto, setFoto,
        preview, setPreview,
        erro, salvando, Form,
    } = useProdutosForm(produtoInicial as ProdutoAdmin);

    const { receitas } = useReceitas(versaoInventario);

    useEffect(() => {
        if (!(foto instanceof File)) return;
        const url = URL.createObjectURL(foto);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [foto]);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const ok = await Form();
        if (ok) onSalvo();
    }

    return (
        <form onSubmit={handleSubmit} className={formClasses}>
            <div className={topoClasses}>
                <label htmlFor="foto" className={fotoLabelClasses}>
                    {preview ? (
                        <>
                        <Image src={preview} alt="Prévia da foto do produto" fill className={fotoImgClasses} unoptimized />
                        <span className={fotoOverlayClasses}>Trocar foto</span>
                        </>
                    ) : (
                        <>
                        <ImagePlus size={28} aria-hidden="true" />
                        <span className="text-xs">Adicionar foto</span>
                        </>
                    )}
                    <input
                        id="foto"
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                            const arquivo = e.target.files?.[0];
                            if(arquivo) setFoto(arquivo);
                        }}
                    />
                </label>

                <div className={camposTopoClasses}>
                    <div className={campoClasses}>
                        <label htmlFor="nome" className={labelClasses}>Nome do produto</label>
                        <input
                        id="nome"
                        type="text"
                        placeholder="Ex.: Combo salmão 20 peças"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        className={inputClasses}
                        required
                        />
                    </div>

                    <div className={campoClasses}>
                        <label htmlFor="preco" className={labelClasses}>Preço</label>
                        <div className={precoWrapperClasses}>
                            <span className={precoPrefixoClasses}>R$</span>
                            <input
                                id="preco"
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="0,00"
                                value={preco}
                                onChange={(e) => setPreco(e.target.value)}
                                className={`${inputClasses} pl-10`}
                                required
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className={campoClasses}>
                <label htmlFor="descricao" className={labelClasses}>Descrição</label>
                <textarea
                    id="descricao"
                    placeholder="Ingredientes, acompanhamentos, observações..."
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    className={textareaClasses}
                />
            </div>

            <div className={campoClasses}>
                <label htmlFor="receita" className={labelClasses}>Receita</label>
                <select
                    id="receita"
                    value={receita}
                    onChange={(e) => setReceita(e.target.value)}
                    className={inputClasses}
                    >
                    <option value="">Sem receita</option>
                    {receitas?.map((r) => (
                        <option value={r.id} key={r.id}>{r.nome}</option>
                    ))}
                </select>
            </div>

            <label htmlFor="disponivel" className={toggleLinhaClasses}>
                <span className={toggleTextoClasses}>
                    <span className="text-sm font-medium">Disponível</span>
                    <span className={toggleDescricaoClasses}>Aparece no cardápio para os clientes</span>
                </span>
                <input
                    id="disponivel"
                    type="checkbox"
                    checked={disponivel}
                    onChange={(e) => setDisponivel(e.target.checked)}
                    className={toggleClasses}
                />
            </label>

            {erro && <p className={erroClasses} role="alert">{erro}</p>}

            <div className={acoesClasses}>
                <ButtonSalvar disabled={salvando}>
                    {salvando ? "Salvando..." : "Salvar"}
                </ButtonSalvar>
            </div>
        </form>
    );
}
