import { api } from "@/utils/api-client";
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
        if(!response.ok) throw new Error(`Falha na requisição: ${response.status}`);

        return true;

    }catch(e: unknown){
        toast.error("Falha na requisição", {id: "Falha-requisicao"});
        throw new Error(`Falha na requisição: ${e}`);
    }
}