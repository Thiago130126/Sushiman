import { useState } from "react";
import { Ingrediente, UnidadeMedida } from "@/types/ingrediente";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type AppRouter = ReturnType<typeof useRouter>

interface useIngredienteFormProps{
    ingredienteInicial: Ingrediente;
}

export function useIngredienteForm({ ingredienteInicial }: useIngredienteFormProps){
    const [nomeIngrediente, setNomeIngrediente] = useState(ingredienteInicial?.nome ?? "");
    const [options, setOptions] = useState<UnidadeMedida>(ingredienteInicial?.unidade_medida as UnidadeMedida ?? "kg");

    return {nomeIngrediente, options, setNomeIngrediente, setOptions};
}

interface registrarIngredienteProps{
    nome_ingrediente: string;
    unidade_medida: UnidadeMedida;
    router: AppRouter;
    ingredienteInicial: Ingrediente;
}

export async function registrarIngrediente({ nome_ingrediente, unidade_medida, router, ingredienteInicial }: registrarIngredienteProps){
    try{
        let response;
        if(ingredienteInicial){
            response = await api.patch(
                `inventory/ingredientes/${ingredienteInicial.id}/`,
                {
                    body: JSON.stringify({'nome': nome_ingrediente, unidade_medida}),
                    headers: {"Content-Type":"application/json"}
                }
            );
        }else{
            response = await api.post(
                "inventory/ingredientes/",
                {
                    body: JSON.stringify({'nome': nome_ingrediente, unidade_medida}),
                    headers: {"Content-Type":"application/json"}
                }
            ); 
        }
        

        if(await handleAuthResponse(response, router, "acao")) return;
        if(!response.ok) throw new Error(`Falha na requisição: ${response.status}`);

        return true;

    }catch(e: unknown){
        toast.error("Falha na requisição", {id: "Falha-requisicao"});
        throw new Error(`Falha na requisição: ${e}`);
    }
}