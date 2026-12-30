import useReceitas from "@/hooks/receitas/useGetReceitas";
import ReceitasCard from "../molecules/ReceitasCard";
import ModalMoldura from "../molecules/ModalMoldura";
import { useState } from "react";
import { Receita } from "@/types/receitas";
import ReceitasForm from "../molecules/forms/ReceitasForm";
import ConfirmarAlteracoes from "../molecules/ConfirmarAlteracoes";
import { Plus } from "lucide-react";
import DeletarReceita from "@/hooks/receitas/useDeleteReceita";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useIngredienteGetTable } from "@/hooks/ingrediente/useIngredienteGetTable";
import { contadorClasses } from "@/styles/tabela";


interface ReceitasPanelProps{
    versaoInventario: number;
    onMudou: () => void;
}

const painelClasses = "flex w-full flex-col gap-6";

const cabecalhoClasses = "flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between";

const tituloWrapperClasses = "flex items-baseline gap-3";

const tituloClasses = "text-2xl font-semibold text-branco-fontes";

const botaoAdicionarClasses = "inline-flex items-center justify-center gap-2 rounded-lg bg-salmao px-4 py-2 hover:cursor-pointer text-sm font-semibold text-preto-principal transition hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salmao/50 sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed";

const destaque_nome = "rounded bg-salmao/10 px-1.5 py-0.5 font-semibold text-salmao";

export default function ReceitasPanel({ versaoInventario, onMudou }: ReceitasPanelProps) {
    const { receitas, carregando, erro, setVersao } = useReceitas(versaoInventario);
    const [modoModal, setModoModal] = useState<"form" | "excluir" | null>(null);
    const [receitaSelecionada, setReceitaSelecionada] = useState<Receita | null>(null);
    const router = useRouter();

    const { ingredientes, carregando: carregandoIngredientes } = useIngredienteGetTable(versaoInventario);

    const abrirCriar = () => {
        setReceitaSelecionada(null);
        setModoModal("form");
    };

    const abrirEditar = (receita: Receita) => {
        setReceitaSelecionada(receita);
        setModoModal("form");
    };

    const abrirExcluir = (receita: Receita) => {
        setReceitaSelecionada(receita);
        setModoModal("excluir");
    };

    const handleDeletar = async () => {

        const ok = await DeletarReceita({receita: receitaSelecionada as Receita, router})

        if(ok){
            toast.success("Patch note deletado com sucesso", {id: "sucesso"});
            setVersao((v) => v + 1);
            setModoModal(null);
            onMudou();
        }
    }

    let conteudoModal;
    if (modoModal === "form") {
        conteudoModal = <ReceitasForm 
        onCriado={() => {
            setModoModal(null);
            setVersao((v) => v + 1);
        }}
        receitaInicial={receitaSelecionada as Receita}
        key={receitaSelecionada?.id ?? "nova"}
        />;
    } else if (modoModal === "excluir" && receitaSelecionada) {
        conteudoModal = (
            <ConfirmarAlteracoes 
            onCancelar={() => setModoModal(null)} 
            is_exclusao={true}
            onConfirmar={handleDeletar}
            >
                <p>
                    Tem certeza que deseja deletar essa a receita de <span className={destaque_nome}>{receitaSelecionada.nome}</span>
                </p>
            </ConfirmarAlteracoes>
        );
    }

    return (
        <section className={painelClasses}>
            <header className={cabecalhoClasses}>
                <div className={tituloWrapperClasses}>
                    <h2 className={tituloClasses}>Receitas</h2>
                    {!carregando && !erro && (
                        <span className={contadorClasses}>{receitas.length}</span>
                    )}
                </div>

                <button type="button" onClick={abrirCriar} className={botaoAdicionarClasses}
                    disabled={carregandoIngredientes || ingredientes.length === 0}
                >
                        <Plus size={16} aria-hidden="true" />
                        Adicionar receita
                </button>
            </header>

            <ReceitasCard
                receitas={receitas}
                carregando={carregando}
                erro={erro !== null}
                onEditar={abrirEditar}
                onExcluir={abrirExcluir}
            />

            <ModalMoldura aberto={modoModal !== null} onFechar={() => setModoModal(null)}>
                {conteudoModal}
            </ModalMoldura>
        </section>
    );
}
