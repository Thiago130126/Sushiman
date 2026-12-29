import { useEffect, useState } from "react";
import { Receita } from "@/types/receitas";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import extrairMensagem from "@/utils/extrairMensagem";

export default function useReceitas(versaoInventario: number){
    const [receitas, setReceitas] = useState<Receita[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [versao, setVersao] = useState(0);
    const router = useRouter();

    useEffect(() => {
        const GetReceitas = async () => {
            let autorizado;

            try{
                const response = await api.get("inventory/receitas/");

                if(await handleAuthResponse(response, router)) return false;
                if(!response.ok){
                    const request_data = await response.json().catch(() => null);
                    
                    toast.error(extrairMensagem(request_data) ?? "Falha ao carregar as receitas");
                    setCarregando(false);
                    return false;
                }

                const data = await response.json();
                setReceitas(data);
                autorizado = true;
            }catch(e: unknown){
                setErro(e instanceof Error ? e.message : "Erro desconhecido");
                toast.error("Falha interna ao carregar os ingredientes", {
                    id: "falha-interna"
                });
                return false;
            }finally{
                if(autorizado){
                    setCarregando(false);
                }
            }
        }
        GetReceitas();
    }, [versao, router, versaoInventario]);

    return {
        receitas,
        carregando,
        erro,
        setVersao
    }
}