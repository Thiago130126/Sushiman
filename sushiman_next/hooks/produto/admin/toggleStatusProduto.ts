import { ProdutoAdmin } from "@/types/produto";
import { AppRouter } from "@/types/router_type";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { toast } from "sonner";

export default async function toggleStatusProduto(produto: ProdutoAdmin, router: AppRouter){
    try{
        const response = await api.patch(
            `products/admin/produtos/${produto.id}/`,
            {
                body: JSON.stringify({'disponivel': !produto.disponivel}),
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        if(await handleAuthResponse(response, router, "acao")) return false;
        if(!response.ok){
            const data = await response.json().catch(() => null);

            toast.error(extrairMensagem(data) ?? "Falha ao trocar o status do produto", {id: "status-produto-fail"});
            return false;
        }

        toast.success("Status alterado com sucesso.", {id: "sucess"});
        return true;
    }catch(e: unknown){
        console.error(e instanceof Error ? e.message : "Erro desconhecido");
        toast.error("Falha interna ao alterar o status do produto", {
            id: "falha-interna"
        });
        return false;
    }
}