"use client";

import { PatchNote } from "@/types/pacth_note";
import FalhaRequisicao from "../atoms/FalhaRequisicao";
import LoaderSection from "./LoaderSection";
import DateText from "@/components/atoms/patch_notes/Date";
import StatusText from "@/components/atoms/patch_notes/Status";
import TitleText from "@/components/atoms/patch_notes/Title";
import VersionText from "@/components/atoms/patch_notes/Version";
import PatchNoteBody from "./PatchNoteBody";
import { Pencil, Send, Trash2, User } from "lucide-react";

interface PatchNoteCardProps{
    patchNotes: PatchNote[];
    carregando: boolean;
    erro: boolean;
    onPublicar: (patch: PatchNote) => void;
    onExcluir: (patch: PatchNote) => void;
    onEditar: (patch: PatchNote) => void;
}

export default function PatchNoteCard({ patchNotes, carregando, erro, onPublicar, onExcluir, onEditar }: PatchNoteCardProps){
    const lista = "flex flex-col gap-4";
    const card = "flex flex-col gap-4 bg-preto-principal rounded-lg border border-salmao/20 bg-preto-destaque p-4 sm:p-6 shadow-lg shadow-black/40 transition-colors duration-200 hover:border-salmao/40";
    const cabecalho = "flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4";
    const badges = "flex shrink-0 flex-wrap items-center gap-2";
    const meta = "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-branco-fontes/50";
    const meta_item = "inline-flex items-center gap-1.5";
    const separador = "text-branco-fontes/20";
    const acoes = "flex flex-wrap items-center justify-end gap-2 border-t border-salmao/10 pt-4";

    const botao_base = "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
    const botao_editar = `${botao_base} border border-branco-fontes/20 text-branco-fontes hover:border-salmao/50 hover:text-salmao focus-visible:outline-salmao`;
    const botao_publicar = `${botao_base} bg-salmao text-preto-principal hover:brightness-110 focus-visible:outline-salmao`;
    const botao_excluir = `${botao_base} text-red-400 hover:bg-red-500/10 hover:text-red-300 focus-visible:outline-red-500`;

    let conteudo;

    if(erro){
        conteudo = (
            <h2>
                <FalhaRequisicao/>
            </h2>
        );
    }else if(carregando){
        conteudo = (
            <LoaderSection/>
        );
    }else if(patchNotes.length === 0){
        conteudo = (
            <h2>
                Ainda não há patch notes registrados
            </h2>
        );
    }else {
        conteudo = (
            <div className={lista}>
                {patchNotes.map((patchNote) => (
                    <article key={patchNote.id} className={card}>
                        <header className={cabecalho}>
                            <TitleText>{patchNote.title}</TitleText>
                            <div className={badges}>
                                <VersionText>{patchNote.version}</VersionText>
                                <StatusText status={patchNote.status} />
                            </div>
                        </header>

                        <div className={meta}>
                            <span className={meta_item}>
                                <User size={14} aria-hidden="true" />
                                {patchNote.author_email}
                            </span>
                            <span className={separador} aria-hidden="true">•</span>
                            <span className={meta_item}>
                                Criado em <DateText data={patchNote.created_at} />
                            </span>
                            {patchNote.published_at && (
                                <>
                                    <span className={separador} aria-hidden="true">•</span>
                                    <span className={meta_item}>
                                        {new Date(patchNote.published_at) > new Date() ? "Agendado para" : "Publicado em"} <DateText data={patchNote.published_at} />
                                    </span>
                                </>
                            )}
                        </div>

                        <PatchNoteBody>{patchNote.body}</PatchNoteBody>

                        <div className={acoes}>
                            <button type="button" className={botao_editar} onClick={() => onEditar(patchNote)}>
                                <Pencil size={16} aria-hidden="true" />
                                Editar
                            </button>

                            {patchNote.status === "DF" && (
                                <button type="button" className={botao_publicar} onClick={() => onPublicar(patchNote)}>
                                    <Send size={16} aria-hidden="true" />
                                    Publicar
                                </button>
                            )}

                            <button type="button" className={botao_excluir} onClick={() => onExcluir(patchNote)}>
                                <Trash2 size={16} aria-hidden="true" />
                                Excluir
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        );
    }

    return(
        <section>
            {conteudo}
        </section>
    );
}