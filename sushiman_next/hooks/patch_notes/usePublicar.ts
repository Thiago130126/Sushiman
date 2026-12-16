import { PatchNote } from "@/types/pacth_note";
import { AppRouter } from "@/types/router_type";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { toast } from "sonner";

interface PublicarProps{
    patch: PatchNote;
    router: AppRouter;
}

export async function Publicar({ patch, router }: PublicarProps){
    try{
        const response = await api.post(
            `patch_notes/patch_notes/${patch.id}/publicar/`,
        );

        if(await handleAuthResponse(response, router, "acao")) return false;
        if(!response.ok){
            const dados = await response.json().catch(() => null);
            toast.error(extrairMensagem(dados) ?? "Falha ao publicar o patch note");
            return false;
        }

        return true

    }catch(error: unknown){
        console.log("Falha interna ao publicar o patch note: ", error);
        toast.error("Falha interna ao publicar o patch note");
        return null;
    }
} 