import { useEffect, useState } from "react";
import { PatchNote } from "@/types/pacth_note";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function usePatchNotes(){
    const router = useRouter();
    const[patchNotes, setPatchNotes] = useState<PatchNote[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [versao, setVersao] = useState(0);

    useEffect(() => {
        async function GetPatchNotes(){

            let autorizado;

            try{
                const response = await api.get("patch_notes/patch_notes");

                if(await handleAuthResponse(response, router)) return;
                if(!response.ok){
                    throw new Error(`Falha na requisição: ${response.status}`);
                }

                const request_data = await response.json();
                setPatchNotes(request_data);
                autorizado = true;
            }catch(e: unknown){
                setErro(e instanceof Error ? e.message : "Erro desconhecido");
                toast.error("Falha interna ao carregar os ingredientes", {
                    id: "falha-interna"
                });
            }finally{
                if(autorizado){
                    setCarregando(false);
                }
            }

        } 
        GetPatchNotes();
    }, [versao, router]);

    return{
        patchNotes, 
        carregando,
        erro,
        versao, 
        setVersao,
    }
}
