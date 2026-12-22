"use client";

import LoaderSection from "@/components/molecules/LoaderSection";
import ModalMoldura from "@/components/molecules/ModalMoldura";
import AdminSideBar from "@/components/organisms/AdminSideBar";
import { useState } from "react";
import useLastPatch, { ConfirmSeenPatch } from "@/hooks/patch_notes/useLastPatch";
import TitleText from "@/components/atoms/patch_notes/Title";
import VersionText from "@/components/atoms/patch_notes/Version";
import DateText from "@/components/atoms/patch_notes/Date";
import PatchNoteBody from "@/components/molecules/PatchNoteBody";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AdminHomePage(){
    const [modoModal, setModoModal] = useState<"outro" | null>(null);
    const [patchFechadoId, setPatchFechadoId] = useState<number | null>(null);

    const { patchNote, recarregar } = useLastPatch();
    const abrirPatch = patchNote !== null && patchNote.show_modal && patchFechadoId !== patchNote.id;
    const modoAtual = modoModal ?? (abrirPatch ? "patch_note" : null);
    const mostrarAlerta = patchNote !== null && modoAtual !== "patch_note";

    const router = useRouter();

    // estilos
    const artigo = "flex min-h-138 flex-col items-center gap-6 pt-4 text-center";
    const topo = "flex flex-col items-center gap-3";
    const etiqueta = "text-xs font-semibold uppercase tracking-[0.3em] text-salmao/80";
    const titulo_bloco = "flex flex-col items-center gap-2";
    const divisor = "flex w-full items-center gap-3";
    const divisor_linha = "h-px flex-1 bg-gradient-to-r from-transparent to-salmao/40";
    const divisor_linha_dir = "h-px flex-1 bg-gradient-to-l from-transparent to-salmao/40";
    const losango_wrapper = "relative flex h-2 w-2 rotate-45";
    const losango_onda = "absolute inset-0 bg-salmao opacity-75 animate-ping motion-reduce:animate-none";
    const losango = "relative h-2 w-2 bg-salmao";
    const data = "text-xs text-branco-fontes/50";
    const corpo = "w-full text-left";
    const botao_entendi = "mt-auto w-full rounded-md bg-salmao px-6 py-3 text-sm font-semibold uppercase tracking-wider text-preto-principal transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salmao";
    const selo_wrapper = "relative flex h-16 w-16 items-center justify-center";
    const selo_aura = "absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,transparent_0%,var(--color-salmao)_25%,transparent_0%)] blur-[3px] animate-spin [animation-duration:3s] motion-reduce:animate-none";
    const selo = "relative flex h-16 w-16 -rotate-6 items-center justify-center rounded-full border-2 border-salmao bg-preto-principal font-jp text-3xl font-bold text-salmao animate-brilho motion-reduce:animate-none";



    const ConfirmarLeitura = async () => {
        const ok = await ConfirmSeenPatch(router);

        if(ok && patchNote){
            setModoModal(null);
            setPatchFechadoId(patchNote.id);
            recarregar();
        }else{
            toast.error("Falha ao confirmar leitura");
        }
    }


    let conteudoModal;
    if(modoAtual === "patch_note" && patchNote){
        conteudoModal = (
            <article className={artigo}>
                <div className={topo}>
                    <div className={selo_wrapper} aria-hidden="true">
                        <span className={selo_aura} />
                        <span lang="ja" className={selo}>新</span>
                    </div>
                    
                    <span className={etiqueta}>Novidades</span>
                </div>
                
                <div className={titulo_bloco}>
                    <TitleText>{patchNote.title}</TitleText>
                    <VersionText>{patchNote.version}</VersionText>
                </div>

                <div className={divisor}>
                    <span className={divisor_linha} />
                    <span className={losango_wrapper}>
                        <span className={losango_onda} />
                        <span className={losango} />
                    </span>
                    <span className={divisor_linha_dir} />
                </div>

                <span className={data}>
                    Publicado em <DateText data={patchNote.published_at as string} />
                </span>

                <div className={corpo}>
                    <PatchNoteBody>{patchNote.body}</PatchNoteBody>
                </div>

                <button type="button" onClick={ConfirmarLeitura} className={botao_entendi}>
                    Entendi
                </button>
            </article>
        );
    }

    const pagina = "mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:flex-row lg:items-start";
    const principal = "flex min-w-0 flex-1 flex-col gap-6 rounded-lg border border-salmao/20 bg-preto-destaque p-4 sm:p-6 shadow-lg shadow-black/40 lg:min-h-[calc(100dvh-8rem)]";
    const titulo = "text-xl sm:text-2xl font-semibold text-branco-fontes";

    return(
        <div className={pagina}>
            <main className={principal}>
                <h2 className={titulo}>Acesso permitido ao painel de admin</h2>
                <LoaderSection>
                    Um trabalho em progresso...
                </LoaderSection>
            </main>

            <AdminSideBar temNovidade={mostrarAlerta}/>

            <ModalMoldura onFechar={() => {setModoModal(null); if(modoAtual === "patch_note" && patchNote) setPatchFechadoId(patchNote.id)}} 
            aberto={modoAtual !== null}
            >
                {conteudoModal}
            </ModalMoldura>
        </div>
    );
}