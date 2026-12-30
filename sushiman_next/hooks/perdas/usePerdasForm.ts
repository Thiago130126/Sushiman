import { Perdas } from "@/types/perdaEstoque";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function usePerdasForm(perdaInicial?: Perdas){
    const router = useRouter();
    const [ingrediente, setIngrediente] = useState(perdaInicial?.ingrediente ?? "");
    const [quantidade, setQuantidade] = useState(perdaInicial?.quantidade ?? "");
    const [motivo, setMotivo] = useState(perdaInicial?.motivo ?? "");
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function Form() {
        if(!ingrediente){
            setErro("Selecione um ingrediente");
            return false;
        }

        const payload = {
            "ingrediente": ingrediente,
            "motivo": motivo,
            "quantidade": quantidade
        }

        setSalvando(true);

        try{
            let response;

            if(perdaInicial){
                response = await api.patch(
                    `inventory/perdas/${perdaInicial.id}/`,
                    {
                        body: JSON.stringify(payload),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    }
                )
            }else{
                response = await api.post(
                    "inventory/perdas/",
                    {
                        body: JSON.stringify(payload),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    }
                )
            }

            if(await handleAuthResponse(response, router, "acao")) return false;
            if(!response.ok){
                const request_data = await response.json().catch(() => null);

                toast.error(extrairMensagem(request_data) ?? " Falha na requisição");
                return false;
            }

            if(perdaInicial) toast.success("Perda de Estoque atualizada com sucesso")
            else toast.success("Perda de Estoque criada com sucesso");
            
            return true;
        }catch(e: unknown){
            console.log(e instanceof Error ? e.message : "Falha ao salvar entrada.");
            setErro(e instanceof Error ? e.message : "Falha ao salvar entrada.");
            return false;
        }finally{
            setSalvando(false);
        }
    }

    return {
        ingrediente,
        setIngrediente,
        quantidade,
        setQuantidade,
        motivo,
        setMotivo,
        erro,
        salvando,
        Form
    }
}