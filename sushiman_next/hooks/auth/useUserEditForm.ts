import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";
import { User, UserUpdate } from "@/types/user";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";

type AppRouter = ReturnType<typeof useRouter>

interface useUserEditFormProps{
    usuarioInicial: User;
}

export function useUserEditForm({ usuarioInicial }: useUserEditFormProps){
    const [nome, setNome] = useState(usuarioInicial?.first_name ?? "");
    const [sobrenome, setSobrenome] = useState(usuarioInicial?.last_name ??"");
    const [email, setEmail] = useState(usuarioInicial?.email ?? "");
    const [dataNascimento, setDataNascimento] = useState<string | null>(usuarioInicial?.data_nascimento ?? "");
    const [staff, setStaff] = useState(usuarioInicial?.is_staff ?? false);
    const [active, setActive] = useState(usuarioInicial?.is_active ?? false);
    const [superUser, setSuperUser] = useState(usuarioInicial?.is_superuser ?? false);

    return { nome, sobrenome, email, dataNascimento, staff, active, superUser, setNome, setSobrenome, setEmail, setDataNascimento, setStaff, setActive, setSuperUser }
}

type Status = "is_staff" | "is_active" | "is_superuser";
type Rota = "is-active" | "staff" | "superuser";

interface toggleStatusProps{
    userId: number;
    router: AppRouter;
    rota: Rota;
    status: Status;
}

export async function toggleStatus({ userId, router, rota, status }: toggleStatusProps){
    try{
        const response = await api.patch(`accounts/account/${userId}/change-${rota}/`);

        if(await handleAuthResponse(response, router, "acao")) return false;
        if(!response.ok){
            const dados = await response.json().catch(() => null);
            toast.error(extrairMensagem(dados) ?? "Falha ao alterar permissão");
            return false;
        }

        return true;
    }catch(e: unknown){
        toast.error(`Falha na requisição, ao alterar o status ${status}`, {id: "Falha-requisicao"});
        console.error(`Falha na requisição: ${e}`);
        return false;
    }
}

interface PatchUserFormProps{
    usuario: UserUpdate;
    router: AppRouter;
}

export async function PatchUserForm({ usuario, router }: PatchUserFormProps){
    try{
        const response = await api.patch(
            `accounts/account/${usuario.id}/`,
            {
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(usuario)
            }
        );

        if(await handleAuthResponse(response, router, "acao")) return false;
        if(!response.ok){
            const request_data = await response.json().catch(() => null);
            toast.error(extrairMensagem(request_data) ?? "Falha ao atualizar usuário");
        } 

        if(response.ok){
            toast.success("Usuario atualizado com sucesso", {id: "update-success"});
        }

        return true;
    }catch(e: unknown){
            toast.error(`Falha na requisição, ao atualizar um usuário`, {id: "Falha-requisicao"});
            console.error(`Falha na requisição: ${e}`);
            return false;
    }
}
