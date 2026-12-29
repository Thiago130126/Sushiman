import { api } from "@/utils/api-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Ingrediente } from "@/types/ingrediente";
import { toast } from "sonner";
import handleAuthResponse from "@/utils/handleAuthResponse";

export function useIngredienteGetTable(versaoInventario?: number){
    const router = useRouter();
    const [ingredientes, setIngrediente] = useState<Ingrediente[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [versao, setVersao] = useState(0);

    useEffect(() => {
        async function GetIngredientes() {
            let autorizado = false;
            
            try{
                const response = await api.get("inventory/ingredientes/");

                if (await handleAuthResponse(response, router)) return;
                if(!response.ok){
                    throw new Error(`Falha na requisição: ${response.status}`);
                }

                const request_data = await response.json();
                setIngrediente(request_data);
                autorizado = true;

            }catch(e: unknown){
                setErro(e instanceof Error ? e.message : "Erro desconhecido");
                toast.error("Falha interna ao carregar os ingredientes", {
                    id: "falha-interna"
                });
            }finally{
                if (autorizado){
                    setCarregando(false);
                } 
            }
        }
        GetIngredientes();
    }, [versao, versaoInventario, router]);

    return { ingredientes, carregando, erro, setVersao }
}