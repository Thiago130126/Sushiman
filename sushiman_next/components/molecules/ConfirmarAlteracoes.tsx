import { Check, X, LoaderCircle, Trash2 } from "lucide-react";

interface ConfirmarAlteracoesProps{
    children: React.ReactNode;
    onConfirmar: () => void;
    onCancelar: () => void;
    title?: string;
    textoConfirmar?: string;
    textoCancelar?: string;
    carregando?: boolean;
    is_exclusao?: boolean;
}

export default function ConfirmarAlteracoes({ children, onConfirmar, onCancelar, title, textoCancelar = "Não", textoConfirmar = "Sim", carregando = false, is_exclusao = false }: ConfirmarAlteracoesProps) {
    const container = "flex w-full max-w-md flex-col gap-6";
    const conteudo = "flex flex-col gap-3 text-branco-fontes/80";
    const titulo = "text-lg sm:text-xl font-semibold text-branco-fontes";
    const acoes = "flex flex-col-reverse gap-3 sm:flex-row sm:justify-end";

    const botao_base = "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";
    const botao_cancelar = `${botao_base} border border-branco-fontes/20 text-branco-fontes hover:border-branco-fontes/40 hover:bg-branco-fontes/5 active:scale-95 focus-visible:outline-salmao disabled:hover:border-branco-fontes/20 disabled:hover:bg-transparent`;
    const botao_confirmar = `${botao_base} bg-salmao text-preto-principal hover:brightness-110 active:scale-95 focus-visible:outline-salmao disabled:hover:brightness-100`;
    const botao_excluir = `${botao_base} bg-red-600 text-white shadow-md shadow-red-900/40 hover:bg-red-500 active:scale-95 active:bg-red-700 focus-visible:outline-red-500 disabled:hover:bg-red-600`;

    const classe_confirmar = is_exclusao ? botao_excluir : botao_confirmar;
    const IconeConfirmar = is_exclusao ? Trash2 : Check;

    return (
        <section className={container}>
            <div className={conteudo}>
                {title && <h2 className={titulo}>{title}</h2>}
                {children}
            </div>

            <div className={acoes}>
                <button onClick={() => onCancelar()} type="button" disabled={carregando} className={botao_cancelar}>
                    <X size={18} aria-hidden="true" />
                    {textoCancelar}
                </button>

                <button onClick={() => onConfirmar()} type="button" disabled={carregando} aria-busy={carregando} className={classe_confirmar}>
                    {carregando
                        ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
                        : <IconeConfirmar size={18} aria-hidden="true" />}
                    {textoConfirmar}
                </button>
            </div>
        </section>
    );
}

