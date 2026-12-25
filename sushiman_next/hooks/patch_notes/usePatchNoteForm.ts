import { useState } from "react";
import { PatchNote, PatchNoteRegister } from "@/types/pacth_note";
import { AppRouter } from "@/types/router_type";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { api } from "@/utils/api-client";
import { toast } from "sonner";
import extrairMensagem from "@/utils/extrairMensagem";

interface usePatchNoteFormProps{
    patchInicial: PatchNote;
}

export function usePatchNoteForm({ patchInicial }: usePatchNoteFormProps) {
    const [title, setTitle] = useState(patchInicial?.title ?? "");
    const [body, setBody] = useState(patchInicial?.body ?? "");
    const [showModal, setShowModal] = useState(patchInicial?.show_modal ?? true);
    const [version, setVersion] = useState(patchInicial?.version ?? "");
    const [erros, setErros] = useState<Record<string, string[]>>({});
    const [publishedAt, setPublishedAt] = useState<string>(patchInicial?.published_at?.slice(0, 10) ?? "");

    return{
        title, setTitle,
        body, setBody,
        showModal, setShowModal,
        version, setVersion,
        erros, setErros,
        publishedAt, setPublishedAt
    }

}

interface PatchNotePOSTFormProps{
    patch: PatchNoteRegister;
    router: AppRouter;
    patchInicial: PatchNote;
}

export async function PatchNotePOSTForm({ patch, router, patchInicial }: PatchNotePOSTFormProps){
    try{
        let response;

        if(patchInicial){
            response = await api.patch(
                `patch_notes/patch_notes/${patchInicial.id}/`,
                {
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify(patch)
                }
            );
        }else{
            response = await api.post(
                "patch_notes/patch_notes/",
                {
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify(patch)
                }
            );
        }

        if(await handleAuthResponse(response, router, "acao")) return;
        if (!response.ok){
            const request_data = await response.json().catch(() => null);
            toast.error(extrairMensagem(request_data));

            return request_data;
        }
        if(patchInicial) toast.success("Patch Note alterado com sucesso");
        else toast.success("Patch Note registrado com sucesso");
        
        return null;
    }catch(error){
        console.log("Falha interna ao criar patch note: ", error);
        toast.error("Falha interna ao tentar criar patch note");
        return null;
    }
}