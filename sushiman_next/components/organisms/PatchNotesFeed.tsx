"use  client";

import { usePatchNotes } from "@/hooks/patch_notes/useGETPatchNote";
import PatchNoteCard from "../molecules/PatchNoteCard";
import ModalMoldura from "../molecules/ModalMoldura";
import { useState } from "react";
import PatchNoteForm from "../molecules/forms/PatchNoteForm";
import { Plus } from "lucide-react";
import ConfirmarAlteracoes from "@/components/molecules/ConfirmarAlteracoes";
import { PatchNote } from "@/types/pacth_note";
import { useRouter } from "next/navigation";
import { Publicar } from "@/hooks/patch_notes/usePublicar";
import { toast } from "sonner";
import { Deletar } from "@/hooks/patch_notes/useDelete";

export default function PatchNotesFeed() {
    const { patchNotes, carregando, erro, setVersao } = usePatchNotes();
    const [modoModal, setModoModal] = useState<"form" | "confirmar_excluir" | "confirmar_publicar" | null>(null);
    const [patchSelecionado, setPatchSelecionado] = useState<PatchNote | null>(null);
    const router = useRouter()

    const feed = "flex flex-col gap-6";
    const cabecalho = "flex flex-wrap items-end justify-between gap-4 border-b border-salmao/20 pb-4";
    const textos_cabecalho = "flex flex-col gap-1";
    const titulo = "text-2xl sm:text-3xl font-bold text-branco-fontes";
    const subtitulo = "text-sm text-branco-fontes/50";
    const botao_adicionar = "inline-flex items-center gap-2 rounded-md bg-salmao px-4 py-2 text-sm font-semibold text-preto-principal transition-all duration-200 hover:brightness-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salmao";
    const destaque_nome = "rounded bg-salmao/10 px-1.5 py-0.5 font-semibold text-salmao";

    let conteudoModal;

    const handlePublicar = async () => {;

        const ok = await Publicar({patch:patchSelecionado as PatchNote, router});

        if(ok){
            toast.success("Patch note publicado com sucesso");
            setVersao((v) => v + 1);
            setModoModal(null);
        }
    }

    const handleDeletar = async () => {

        const ok = await Deletar({patch:patchSelecionado as PatchNote, router});

        if(ok){
            toast.success("Patch note deletado com sucesso", {id: "sucesso"});
            setVersao((v) => v + 1);
            setModoModal(null);
        }
    }

    if (modoModal === "form") {
        conteudoModal = (
            <PatchNoteForm
                patchInicial={patchSelecionado as PatchNote}
                key={patchSelecionado?.id ?? "novo"}
                onCriado={() => { setModoModal(null); setVersao((v) => v + 1); }}
            />
        );
    }else if (modoModal === "confirmar_publicar"){
        conteudoModal = (
            <ConfirmarAlteracoes
            onCancelar={() => {setModoModal(null)}}
            onConfirmar={handlePublicar}
            >
                <p>
                    Tem certeza que quer publicar o patch note <span className={destaque_nome}>{patchSelecionado?.version}</span>?
                </p>
            </ConfirmarAlteracoes>
        );
    }else if (modoModal === "confirmar_excluir"){
        conteudoModal = (
            <ConfirmarAlteracoes
            is_exclusao={true}
            onCancelar={() => setModoModal(null)}
            onConfirmar={handleDeletar}
            >
                <p>
                    Tem certeza que deseja excluir esse patch Note?
                    Essa alteração não pode ser desfeita.
                </p>
            </ConfirmarAlteracoes>
        )
    }

    return (
        <section className={feed}>
            <header className={cabecalho}>
                <div className={textos_cabecalho}>
                    <h2 className={titulo}>Patch Notes</h2>
                    <p className={subtitulo}>
                        {carregando ? "Carregando..." : `${patchNotes.length} ${patchNotes.length === 1 ? "atualização" : "atualizações"}`}
                    </p>
                </div>

                <button type="button" className={botao_adicionar} onClick={() => {setModoModal("form"); setPatchSelecionado(null)}}>
                    <Plus size={18} aria-hidden="true" />
                    Adicionar
                </button>
            </header>

            <PatchNoteCard
                patchNotes={patchNotes}
                carregando={carregando}
                erro={erro !== null}
                onPublicar={(patch) => {setModoModal("confirmar_publicar"); setPatchSelecionado(patch)}}
                onExcluir={(patch) => {setModoModal("confirmar_excluir"); setPatchSelecionado(patch)}}
                onEditar={(patch) => {setModoModal("form"); setPatchSelecionado(patch)}}
            />

            <ModalMoldura aberto={modoModal !== null} onFechar={() => setModoModal(null)}>
                {conteudoModal}
            </ModalMoldura>
        </section>
    );
}
