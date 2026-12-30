"use client";

import GetUsers from "@/hooks/users/UsersGetTable";
import { useState } from "react";
import ModalMoldura from "@/components/molecules/ModalMoldura";
import UserEditForm from "../molecules/forms/UserEditForm";
import { User } from "@/types/user";
import ConfirmarAlteracoes from "@/components/molecules/ConfirmarAlteracoes";
import { toggleStatus } from "@/hooks/auth/useUserEditForm";
import { useRouter } from "next/navigation";
import DeleteUser from "@/hooks/auth/UserDelete";
import { Coluna } from "@/types/tables";
import ToggleStatusButton from "../atoms/GenericTable/ToggleStatusButton";
import ToggleAdminButton from "../atoms/GenericTable/ToggleAdminButton";
import GenericTable from "../molecules/table/GenericTable";
import EditarButton from "../atoms/GenericTable/EditarButton";
import { editarButtonStyle } from "@/styles/userTable";
import { contadorClasses } from "@/styles/tabela";

export default function UserPanel(){
    const { usuarios, carregando, erro, setVersao } = GetUsers();
    const [modoModal, setModoModal] = useState<"form" | "alterar_staff" | "alterar_active" | "confirmar_deletar" | null>(null);
    const [usuarioSelecionado, setUsuarioSelecionado] = useState<User | null>(null);
    const [excluindo, setExcluindo] = useState(false);

    const painel = "rounded-lg border border-salmao/20 bg-preto-principal shadow-lg shadow-black/40";
    const barra_titulo = "flex flex-wrap items-center justify-between gap-3 border-b border-salmao/20 px-4 py-4 sm:px-6";
    const titulo = "text-lg sm:text-xl font-semibold text-branco-fontes";
    const tabela_wrapper = "overflow-x-auto";
    const destaque_nome = "rounded bg-salmao/10 px-1.5 py-0.5 font-semibold text-salmao";
    const router = useRouter();


    let conteudoModal;

    const handleToggleActive = async () => {
        return await toggleStatus({userId:usuarioSelecionado?.id as number, router, rota:"is-active", status:"is_active"});

    }

    const handleToggleStaff = async () => {
        return await toggleStatus({userId:usuarioSelecionado?.id as number, router, rota:"staff", status:"is_staff"});
    }

    const handleDelete = async () => {
        if (!usuarioSelecionado) return;

        setExcluindo(true);
        const ok = await DeleteUser({userId:usuarioSelecionado?.id as number, router});
        setExcluindo(false);

        if(ok){
            setVersao((v) => v + 1);
            setModoModal(null)
        }
    }

    if (modoModal === "form"){
        conteudoModal = (
            <UserEditForm
            usuarioInical={usuarioSelecionado as User}
            key={usuarioSelecionado?.id ?? "novo"}
            onAtualizado={() => {setModoModal(null); setVersao(v => v + 1)}}
            onToggleStatus={() => setVersao((v) => v + 1)}
            onConfirmarExcluir={() => setModoModal("confirmar_deletar")}
            />
        );
    }else if (modoModal === "alterar_staff"){
        conteudoModal = (
            <ConfirmarAlteracoes
            onCancelar={() => setModoModal(null)}
            onConfirmar={async () => {
                if(await handleToggleStaff()){
                    setVersao(v => v + 1);
                    setModoModal(null); 
                }
            }}
            >
                <p>Tem certeza que deseja alterar o status is_staff de <span className={destaque_nome}>{usuarioSelecionado?.first_name}</span>?</p>
            </ConfirmarAlteracoes>
        );
    }else if (modoModal === "alterar_active"){
        conteudoModal = (
            <ConfirmarAlteracoes
            onCancelar={() => setModoModal(null)}
            onConfirmar={async () => {
                if(await handleToggleActive()){
                    setVersao(v => v + 1);
                    setModoModal(null);
                }
            }}
            >
                <p>Tem certeza que deseja alterar o status is_active de <span className={destaque_nome}>{usuarioSelecionado?.first_name}</span>?</p>
            </ConfirmarAlteracoes>
        );
    }else if(modoModal === "confirmar_deletar" && usuarioSelecionado){
        conteudoModal = (
            <ConfirmarAlteracoes
            carregando={excluindo}
            onCancelar={() => setModoModal("form")}
            onConfirmar={handleDelete}
            textoConfirmar="Sim, excluir"
            is_exclusao={true}
            >
                <p>Tem certeza que deseja excluir <span className={destaque_nome}>{usuarioSelecionado.first_name}</span>?</p>
                <p>Essa ação não pdoe ser revertida.</p>
            </ConfirmarAlteracoes>
        );
    }

    const colunas: Coluna<User>[] = [
        { titulo: "ID", valor: (e) => e.id },
        { titulo: "Nome", valor: (e) => e.first_name },
        { titulo: "Sobrenome", valor: (e) => e.last_name },
        { titulo: "Email", valor: (e) => e.email },
        { titulo: "Ativo", valor: (e) => <ToggleStatusButton is_active={e.is_active} onClick={() => {setUsuarioSelecionado(e); setModoModal("alterar_active")}}/> },
        { titulo: "Admin", valor: (e) => <ToggleAdminButton is_admin={e.is_staff} onClick={() => {setUsuarioSelecionado(e); setModoModal("alterar_staff")}}/>},
        { titulo: "Editar", valor: (e) => <EditarButton onClick={() => {setUsuarioSelecionado(e); setModoModal("form")}}/>, className:editarButtonStyle }
    ];

    return(
        <section className={painel}>
            <div className={barra_titulo}>
                <h2 className={titulo}>
                    Usuários
                    {!carregando && !erro && (
                        <span className={contadorClasses}>{usuarios.length}</span>
                    )}
                </h2>
            </div>

            <div className={tabela_wrapper}>
                <GenericTable
                colunas={colunas}
                itens={usuarios}
                carregando={carregando}
                erro={erro !== null}
                mensagemVazia="Ainda não há usuários cadastrados"
                />
            </div>

            <ModalMoldura aberto={modoModal !== null} onFechar={() => setModoModal(null)}>
                {conteudoModal}
            </ModalMoldura>
        </section>
    );
}