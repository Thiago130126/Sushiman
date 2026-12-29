import { useState } from "react";
import { useIngredienteGetTable } from "../ingrediente/useIngredienteGetTable";
import { ItemForm, Receita } from "@/types/receitas";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import extrairMensagem from "@/utils/extrairMensagem";

export function useReceitasForm(receitaInicial: Receita){
    const { ingredientes } = useIngredienteGetTable();
    const [itens, setItens] = useState<ItemForm[]>(() => 
    receitaInicial?.itens.map((item) => (
        {
            ingrediente: String(item.ingrediente),
            quantidade: item.quantidade
        }
    )) ?? []
    );
    const [receita, setReceita] = useState(receitaInicial?.nome ?? "");


    return { ingredientes, itens, setItens, receita, setReceita };
}

export function useCriarReceita(){
    const router = useRouter();

    async function criarReceita(nomeReceita: string, itens: ItemForm[], receitaInicial?: Receita){
        try{
            const receita = {
                "nome": nomeReceita,
                "itens": itens
            }

            let response;

            if(receitaInicial){
                response = await api.patch(
                    `inventory/receitas/${receitaInicial.id}/`,
                    {
                        body: JSON.stringify(receita),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    }
                )
            }else{
                response = await api.post(
                    "inventory/receitas/",
                    {
                        body: JSON.stringify(receita),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    }
                )
            }

            if(await handleAuthResponse(response, router, "acao")) return false;
            if(!response.ok){
                const resquest_data = await response.json().catch(() => null);

                toast.error(extrairMensagem(resquest_data) ?? "Falha na requisição");
                return false;
            }

            if(receitaInicial) toast.success("Receita editada com sucesso");
            else toast.success("Receita criada com sucesso");

            return true;
        }catch(e: unknown){
            console.log("Falha ao criar ou editar receita: ", e);
            toast.error("Falha na requisição");
            return false;
        }
    }

    return { criarReceita }
}
