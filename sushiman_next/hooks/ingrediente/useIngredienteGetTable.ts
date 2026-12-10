import { api } from "@/utils/api-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Ingrediente } from "@/types/ingrediente";
import { toast } from "sonner";

export function useIngredienteGetTable(){
    const router = useRouter();
    const [ingredientes, setIngrediente] = useState<Ingrediente[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [versao, setVersao] = useState(0);

    useEffect(() => {
        async function GetIngredientes() {
            let autorizado = false;
            
            try{
                const request = await api.get("inventory/ingredientes/");

                if(request.status === 401){
                    router.push("/login/");
                    toast.error("Precisa estar logado para acessar essa área",
                        {id: "sessao-expirada"}
                    );
                    return;
                }
                if(request.status === 403){
                    router.push("/");
                    toast.error("Você não tem autorização para acessar essa área",
                        {id: "sem-autorizacao"}
                    );
                    return;
                }

                if(!request.ok){
                    throw new Error(`Falha na requisição: ${request.status}`);
                }

                const request_data = await request.json();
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
    }, [versao]);

    return { ingredientes, carregando, erro, setVersao }
}