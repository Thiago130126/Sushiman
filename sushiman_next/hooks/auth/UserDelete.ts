import { AppRouter } from "@/types/router_type";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { toast } from "sonner";

interface DeleteUserPros{
    userId: number;
    router: AppRouter;
}

export default async function DeleteUser({ userId, router }: DeleteUserPros){
    try{
        const response = await api.delete(
            `accounts/account/${userId}/`
        )

        if(await handleAuthResponse(response, router, "acao")) return false;
        if(!response.ok){
            const dados = await response.json().catch(() => null);
            toast.error(extrairMensagem(dados) ?? "Falha ao excluir o usuário");
            return false;
        }

        if(response.ok){
            toast.success("Usuario deletado com sucesso", {id: "update-success"});
        }

        return true;
    }catch(e: unknown){
            toast.error(`Falha na requisição, ao deletar um usuário`, {id: "Falha-requisicao"});
            console.error(`Falha na requisição: ${e}`);
            return false;
    }
}