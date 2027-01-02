import { ProdutoAdmin } from "@/types/produto";
import { AppRouter } from "@/types/router_type";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { toast } from "sonner";

export default async function DeleteProduto(produto: ProdutoAdmin, router: AppRouter){
    try{
        produto.disponivel = !produto.disponivel;

        const response = await api.delete(
            `products/admin/produtos/${produto.id}/`
        );

        if(await handleAuthResponse(response, router, "acao")) return false;
        if(!response.ok){
            const data = await response.json().catch(() => null);

            toast.error(extrairMensagem(data) ?? "Falha ao deletar o produto", {id: "delete-produto-fail"});
            return false;
        }

        toast.success("Produto deletado com sucesso.", {id: "sucess"});
        return true;
    }catch(e: unknown){
        console.error(e instanceof Error ? e.message : "Erro desconhecido");
        toast.error("Falha interna ao deletar o produto", {
            id: "falha-interna"
        });
        return false;
    }
}