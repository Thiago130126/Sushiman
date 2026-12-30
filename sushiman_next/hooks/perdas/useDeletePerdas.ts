import { Perdas } from "@/types/perdaEstoque";
import { AppRouter } from "@/types/router_type";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { toast } from "sonner";

interface Props{
    perda: Perdas;
    router: AppRouter;
}

export default async function DeletePerdas({ perda, router }: Props){
    try{
        const response = await api.delete(`inventory/perdas/${perda.id}/`);

        if(await handleAuthResponse(response, router, "acao")) return false;

        if(!response.ok){
            const data = await response.json().catch(() => null);
            toast.error(extrairMensagem(data) ?? "Falha ao deletar Perda", {id: "fail"});
            return false;
        }

        toast.success("Perda deletada com sucesso", {id: "success"});
        return true;
    }catch(e: unknown){
        console.log(e instanceof Error ? e.message : "Falha ao excluir a entrada.");
        toast.error(e instanceof Error ? e.message : "Falha ao excluir a entrada.", {id: "fail"});
        return false;
    }
}