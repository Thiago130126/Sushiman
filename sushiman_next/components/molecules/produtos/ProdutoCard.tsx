import ListBlock from "../ListBlock";
import { formatarPreco, formatarQuantidade } from "@/utils/formatar";
import { ChefHat, ImageOff, Pencil, Trash2 } from "lucide-react";
import LoaderSection from "../LoaderSection";
import FalhaRequisicao from "../../atoms/FalhaRequisicao";
import DateText from "@/components/atoms/patch_notes/Date";
import { ProdutoAdmin } from "@/types/produto";
import Image from "next/image";



const gridClasses = "grid gap-6 md:grid-cols-2 2xl:grid-cols-3";

const estadoClasses =
    "flex min-h-48 items-center justify-center rounded-xl border border-dashed border-white/10 p-6 text-center";

const cardClasses =
    "group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-preto-secundario text-branco-fontes shadow-lg shadow-black/40 transition hover:-translate-y-1 hover:border-salmao/40";

const fotoWrapperClasses =
    "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-preto-principal";

const fotoClasses =
    "h-full w-full object-cover object-center transition duration-500 group-hover:scale-105";

const semFotoClasses =
    "flex flex-col items-center gap-2 text-sm text-branco-fontes/40";

const gradienteClasses =
    "pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent";

const precoClasses =
    "absolute bottom-3 left-4 text-2xl font-bold text-branco-precos drop-shadow";

const badgeBaseClasses = "absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-sm";

const badgeDisponivelClasses = `${badgeBaseClasses} bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40`;

const badgeIndisponivelClasses = `${badgeBaseClasses} bg-black/60 text-branco-fontes/70 ring-1 ring-white/20`;

const corpoClasses = "flex flex-1 flex-col gap-4 p-5";

const cabecalhoClasses = "flex flex-col gap-1";

const tituloClasses = "text-xl font-semibold leading-tight break-words";

const dataClasses = "text-xs text-branco-fontes/50";

const descricaoClasses = "line-clamp-3 text-sm leading-relaxed text-branco-fontes/75 whitespace-pre-line";

const receitaClasses = "rounded-lg border border-white/10 bg-preto-principal/60 px-4 py-3";

const receitaSummaryClasses =
    "flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-branco-precos marker:hidden hover:text-salmao";

const semReceitaClasses = "text-sm italic text-branco-fontes/40";

const rodapeClasses = "flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4";

const switchLabelClasses = "flex cursor-pointer items-center gap-3 text-sm text-branco-fontes/80";

const switchTrilhoBase =
    "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salmao/50";

const switchBolinhaBase = "inline-block h-5 w-5 rounded-full bg-branco-fontes shadow transition-transform";

const acoesClasses = "flex gap-2";

const botaoEditarClasses =
    "inline-flex items-center gap-2 rounded-lg border border-salmao/60 px-3 py-2 text-sm font-medium text-salmao transition hover:bg-salmao/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salmao/50";

const botaoExcluirClasses =
    "inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-red-500/30 text-red-400 transition hover:bg-red-500/10 hover:text-red-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40";

interface ProdutosCardProps {
    produtos: ProdutoAdmin[];
    carregando: boolean;
    erro: boolean;
    onEditar: (produto: ProdutoAdmin) => void;
    onExcluir: (produto: ProdutoAdmin) => void;
    onToggleDisponivel: (produto: ProdutoAdmin) => void;
}

export default function ProdutosCard({ produtos, carregando, erro, onEditar, onExcluir, onToggleDisponivel }: ProdutosCardProps) {
    if (carregando) {
        return <section className={estadoClasses}><LoaderSection /></section>;
    }

    if (erro) {
        return <section className={estadoClasses}><FalhaRequisicao /></section>;
    }

    if (produtos.length === 0) {
        return (
            <section className={estadoClasses}>
                <p className="text-sm text-branco-fontes/60">Não há produtos cadastrados ainda</p>
            </section>
        );
    }

    return (
        <section className={gridClasses}>
            {produtos.map((produto) => (
                <article key={produto.id} className={cardClasses}>
                    <div className={fotoWrapperClasses}>
                        {produto.foto ? (
                        <Image
                            src={produto.foto}
                            alt={produto.nome}
                            className={`${fotoClasses} ${produto.disponivel ? "" : "grayscale opacity-60"}`}
                            fill
                            unoptimized

                        />
                        ) : (
                        <div className={semFotoClasses}>
                            <ImageOff size={32} aria-hidden="true" />
                            Sem foto
                        </div>
                        )}

                        <div className={gradienteClasses} />

                        <span className={precoClasses}>{formatarPreco(String(produto.preco))}</span>

                        <span className={produto.disponivel ? badgeDisponivelClasses : badgeIndisponivelClasses}>
                            {produto.disponivel ? "Disponível" : "Indisponível"}
                        </span>
                    </div>

                    <div className={corpoClasses}>
                        <header className={cabecalhoClasses}>
                        <h3 className={tituloClasses}>{produto.nome}</h3>
                        <span className={dataClasses}>
                            Criado em <DateText data={produto.created_at} />
                        </span>
                        </header>

                        {produto.descricao && (
                        <p className={descricaoClasses}>{produto.descricao}</p>
                        )}

                        {produto.receita_detalhes ? (
                        <details className={receitaClasses}>
                            <summary className={receitaSummaryClasses}>
                                <ChefHat size={16} aria-hidden="true" />
                                {produto.receita_detalhes.nome}
                                <span className="ml-auto text-xs text-branco-fontes/40">
                                    {produto.receita_detalhes.itens.length} ingredientes
                                </span>
                            </summary>
                            <div className="mt-3">
                                <ListBlock
                                    itens={produto.receita_detalhes.itens}
                                    mensagemVazia="Receita sem ingredientes"
                                    renderItem={(item) => (
                                    <>
                                        <span className="truncate">{item.ingrediente_nome}</span>
                                        <span className="shrink-0 font-medium text-branco-precos">
                                            {formatarQuantidade(item.quantidade)} {item.unidade_medida}
                                        </span>
                                    </>
                                    )}
                                />
                            </div>
                        </details>
                        ) : (
                        <p className={semReceitaClasses}>Sem receita vinculada</p>
                        )}
                    </div>

                    <footer className={rodapeClasses}>
                        <label className={switchLabelClasses}>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={produto.disponivel}
                                aria-label={`Disponibilidade de ${produto.nome}`}
                                onClick={() => onToggleDisponivel(produto)}
                                className={`${switchTrilhoBase} ${produto.disponivel ? "bg-salmao" : "bg-white/15"}`}
                            >
                                <span
                                className={`${switchBolinhaBase} ${produto.disponivel ? "translate-x-5" : "translate-x-0.5"}`}
                                />
                            </button>
                            {produto.disponivel ? "Ativo" : "Inativo"}
                        </label>

                        <div className={acoesClasses}>
                            <button type="button" onClick={() => onEditar(produto)} className={botaoEditarClasses}>
                                <Pencil size={16} aria-hidden="true" />
                                Editar
                            </button>
                            <button
                                type="button"
                                onClick={() => onExcluir(produto)}
                                aria-label={`Excluir ${produto.nome}`}
                                className={botaoExcluirClasses}
                            >
                                <Trash2 size={16} aria-hidden="true" />
                            </button>
                        </div>
                    </footer>
                </article>
            ))}
        </section>
    );
}
