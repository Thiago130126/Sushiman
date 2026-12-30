import { Perdas } from "@/types/perdaEstoque";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function usePerdas(versaoInventario: number){
    const router = useRouter();
    const [perdas, setPerdas] = useState<Perdas[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [versao, setVersao] = useState(0);


    useEffect(() => {
        let ativo = true;

        async function GetPerdas() {
            try{
                const response = await api.get("inventory/perdas/");

                if(await handleAuthResponse(response, router)) return false;
                if(!response.ok){
                    const data = await response.json().catch(() => null);
                    toast.error(extrairMensagem(data), {id: "falha-get-perdas"});
                    return false;
                }

                const dados = await response.json().catch(() => null);

                if(ativo){
                    setPerdas(dados);
                }
            }catch(error: unknown){
                const mensagem = error instanceof Error ? error.message : "Erro ao carregar entradas.";
                if(ativo){
                    setErro(mensagem);
                    toast.error(mensagem, {id: "falha-get-perdas"});
                }
            }finally{
                if(ativo){
                    setCarregando(false);
                }
            }
        }

        GetPerdas();

        return () => {
            ativo = false;
        }
    }, [router, versao, versaoInventario]);

    return { perdas, carregando, erro, setVersao };
}