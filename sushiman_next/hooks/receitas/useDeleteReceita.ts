import { Receita } from "@/types/receitas";
import { AppRouter } from "@/types/router_type";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { toast } from "sonner";

interface Props{
    receita: Receita;
    router: AppRouter;
}

export default async function DeletarReceita({ receita, router }: Props){
    try{
        const response = await api.delete(`inventory/receitas/${receita.id}/`);

        if(await handleAuthResponse(response, router, "acao")) return false;
        if(!response.ok){
            const dados = await response.json().catch(() => null);
            toast.error(extrairMensagem(dados) ?? "Falha ao deletar a receita", {id: "falha-deletar-receita"});
            return false;
        }

        return true;
    }catch(error: unknown){
        console.log("Falha interna ao deletar a receita: ", error);
        toast.error("Falha interna ao deletar a receita", {id: "falha-deletar-receita"});
        return null;
    }
}