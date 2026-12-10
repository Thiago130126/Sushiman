import { useState } from "react";
import { UnidadeMedida } from "@/types/ingrediente";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/if_401_403";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type AppRouter = ReturnType<typeof useRouter>

export function useIngredienteForm(){
    const [nomeIngrediente, setNomeIngrediente] = useState("");
    const [options, setOptions] = useState<UnidadeMedida>("kg");

    return {nomeIngrediente, options, setNomeIngrediente, setOptions};
}

interface registrarIngredienteProps{
    nome_ingrediente: string;
    unidade_medida: UnidadeMedida;
    router: AppRouter;
}

export async function registrarIngrediente({ nome_ingrediente, unidade_medida, router }: registrarIngredienteProps){
    try{

        const response = await api.post(
            "inventory/ingredientes/",
            {
                body: JSON.stringify({'nome': nome_ingrediente, unidade_medida}),
                headers: {"Content-Type":"application/json"}
            }
        );

        if(handleAuthResponse(response, router)) return;
        if(!response.ok) throw new Error(`Falha na requisição: ${response.status}`);

        return true;

    }catch(e: unknown){
        toast.error("Falha na requisição", {id: "Falha-requisicao"});
        throw new Error(`Falha na requisição: ${e}`);
    }
}