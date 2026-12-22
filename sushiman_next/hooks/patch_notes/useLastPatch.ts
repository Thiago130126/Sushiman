import { PatchNote } from "@/types/pacth_note";
import { AppRouter } from "@/types/router_type";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function useLastPatch(){
    const [patchNote, setPatchNote] = useState<PatchNote | null>(null);
    const [versao, setVersao] = useState(0);

    const router = useRouter();

    useEffect(() => {

        async function GetLastPatch() {
            try{

                const response = await api.get(
                    "patch_notes/patch_notes/last-post/"
                );

                if(await handleAuthResponse(response, router)) return;

                if(response.status === 204){
                    setPatchNote(null);
                    return;
                }

                if(!response.ok){
                    return;
                }

                const response_data = await response.json();
                setPatchNote(response_data.data);
            }catch(e: unknown){
                toast.error("Falha interna ao carregar o último patch note", {
                    id: "falha-last-patch"
                });
                console.error(e);
            }
        }
        GetLastPatch();
    }, [versao, router]);

    const recarregar = () => setVersao((v) => v + 1);

    return{
        patchNote,
        recarregar
    }
}

export async function ConfirmSeenPatch(router: AppRouter){

    try{
        const response = await api.patch(
            "accounts/account/update-last-patch/"
        )

        if(await handleAuthResponse(response, router)) return false;
        if(!response.ok) return false;

        return true;
    }catch(e: unknown){
        console.log("Falha na requisição para atualizar o last_seen_patch do usuário");
        console.error(e);
        return false;
    }
}
