import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type AppRouter = ReturnType<typeof useRouter>

interface useDeleteIngredienteProps{
    id: number,
    router: AppRouter
}

export default async function DeleteIngrediente({id, router}: useDeleteIngredienteProps){
    try{
        const response = await api.delete(
            `inventory/ingredientes/${id}/`
        )

        if(await handleAuthResponse(response, router, "acao")) return;
        if(!response.ok){
            const dados = await response.json().catch(() => null);
            toast.error(extrairMensagem(dados) ?? "Falha ao excluir o ingrediente");
            return false;
        } 

        return true;

    }catch(e: unknown){
        toast.error("Falha na requisição", {id: "Falha-requisicao"});
        console.log("Falha ao excluir ingrediente: ", e);
        return false;   
    }
}