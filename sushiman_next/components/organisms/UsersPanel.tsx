"use client";

import TableUsers from "@/components/molecules/table/TableUsers";
import GetUsers from "@/hooks/users/UsersGetTable";
import { useState } from "react";
import ModalMoldura from "@/components/molecules/ModalMoldura";
import UserEditForm from "../molecules/forms/UserEditForm";
import { User } from "@/types/user";

export default function UserPanel(){
    const { usuarios, carregando, erro, setVersao } = GetUsers();
    const [modoModal, setModoModal] = useState<"form" | null>(null);
    const [usuarioSelecionado, setUsuarioSelecionado] = useState<User | null>(null);

    const painel = "rounded-lg border border-salmao/20 bg-preto-principal shadow-lg shadow-black/40";
    const barra_titulo = "flex flex-wrap items-center justify-between gap-3 border-b border-salmao/20 px-4 py-4 sm:px-6";
    const titulo = "text-lg sm:text-xl font-semibold text-branco-fontes";
    const tabela_wrapper = "overflow-x-auto";

    let conteudoModal;

    if (modoModal === "form"){
        conteudoModal = (
            <UserEditForm
            usuarioIniical={usuarioSelecionado as User}
            key={usuarioSelecionado?.id ?? "novo"}
            onAtualizado={() => {setModoModal(null); setVersao(v => v + 1)}}
            />
        );
    }

    return(
        <section className={painel}>
            <div className={barra_titulo}>
                <h2 className={titulo}>Usuários</h2>
            </div>

            <div className={tabela_wrapper}>
                <TableUsers
                    lista_usuarios={usuarios}
                    erro={erro !== null}
                    carregando={carregando}
                    onEditar={(usuario) => {setUsuarioSelecionado(usuario); setModoModal("form")}}
                />
            </div>

            <ModalMoldura aberto={modoModal !== null} onFechar={() => setModoModal(null)}>
                {conteudoModal}
            </ModalMoldura>
        </section>
    );
}