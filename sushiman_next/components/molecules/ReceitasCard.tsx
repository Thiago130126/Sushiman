import ListBlock from "./ListBlock";
import { Receita } from "@/types/receitas";
import { formatarQuantidade } from "@/utils/formatar";
import { Pencil, Trash2 } from "lucide-react";
import LoaderSection from "./LoaderSection";
import FalhaRequisicao from "../atoms/FalhaRequisicao";
import DateText from "@/components/atoms/patch_notes/Date";

interface ReceitasCardProps{
    receitas: Receita[];
    carregando: boolean;
    erro: boolean;
    onEditar: (receita: Receita) => void;
    onExcluir: (receita: Receita) => void;
}

const gridClasses = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3";

const estadoClasses = "flex min-h-48 items-center justify-center rounded-xl border border-dashed border-white/10 p-6 text-center";

const vazioTextoClasses = "text-sm text-branco-fontes/60";

const cardClasses = "group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-preto-secundario text-branco-fontes shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:border-salmao/40";

const cardHeaderClasses = "flex flex-col gap-1 border-b border-white/10 border-t-2 border-t-salmao px-4 py-3";

const cardTituloClasses = "text-lg font-semibold leading-tight break-words";

const cardDataClasses = "text-xs text-branco-fontes/50";

const cardBodyClasses = "flex-1 px-4 py-3";

const cardFooterClasses = "flex gap-2 border-t border-white/10 px-4 py-3";

const botaoEditarClasses = "inline-flex flex-1 hover:cursor-pointer items-center justify-center gap-2 rounded-lg border border-salmao/60 px-3 py-2 text-sm font-medium text-salmao transition hover:bg-salmao/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salmao/50";

const botaoExcluirClasses = "inline-flex flex-1 hover:cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-500/30 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40";

export default function ReceitasCard({ receitas, carregando, erro, onEditar, onExcluir }: ReceitasCardProps) {
    if (carregando) {
        return (
        <section className={estadoClasses}>
            <LoaderSection />
        </section>
        );
    }

    if (erro) {
        return (
        <section className={estadoClasses}>
            <FalhaRequisicao />
        </section>
        );
    }

    if (receitas.length === 0) {
        return (
        <section className={estadoClasses}>
            <p className={vazioTextoClasses}>Não há receitas cadastradas ainda</p>
        </section>
        );
    }

    return (
        <section className={gridClasses}>
            {receitas.map((receita) => (
                <article key={receita.id} className={cardClasses}>
                    <header className={cardHeaderClasses}>
                        <h3 className={cardTituloClasses}>{receita.nome}</h3>
                        <time dateTime={receita.created_at} className={cardDataClasses}>
                            Criada em <DateText data={receita.created_at}/>
                        </time>
                    </header>

                    <div className={cardBodyClasses}>
                        <ListBlock
                        itens={receita.itens}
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

                    <footer className={cardFooterClasses}>
                        <button type="button" onClick={() => onEditar(receita)} className={botaoEditarClasses}>
                            <Pencil size={16} aria-hidden="true" />
                            Editar
                        </button>
                        <button type="button" onClick={() => onExcluir(receita)} className={botaoExcluirClasses}>
                            <Trash2 size={16} aria-hidden="true" />
                            Excluir
                        </button>
                    </footer>
                </article>
            ))}
        </section>
    );
}
