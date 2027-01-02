import { ProdutoAdmin } from "@/types/produto";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function useProdutosForm(produtoInicial?: ProdutoAdmin){
    const router = useRouter();

    const [nome, setNome] = useState(produtoInicial?.nome ?? "");
    const [preco, setPreco] = useState(produtoInicial?.preco ?? "");
    const [descricao, setDescricao] = useState(produtoInicial?.descricao ?? "");
    const [receita, setReceita] = useState(String(produtoInicial?.receita ?? ""));
    const [foto, setFoto] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(produtoInicial?.foto ?? null);
    const [disponivel, setDisponivel] = useState(produtoInicial?.disponivel ?? true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function Form() {
        const formData = new FormData();
        formData.append("nome", nome);
        formData.append("preco", String(preco));
        formData.append("descricao", descricao);
        formData.append("receita", String(receita));
        formData.append("disponivel", String(disponivel));

        if(foto){
            formData.append("foto", foto);
        }

        setSalvando(true);

        try{
            let response;

            if(produtoInicial){
                response = await api.patch(
                    `products/admin/produtos/${produtoInicial.id}/`,
                    {
                        body: formData,
                    }
                )
            }else{
                response = await api.post(
                    "products/admin/produtos/",
                    {
                        body: formData,
                    }
                )
            }

            if(await handleAuthResponse(response, router, "acao")) return false;
            if(!response.ok){
                const request_data = await response.json().catch(() => null);

                toast.error(extrairMensagem(request_data) ?? " Falha na requisição");
                return false;
            }

            if(produtoInicial) toast.success("Produto atualizado com sucesso")
            else toast.success("Produto criado com sucesso");
            
            return true;
        }catch(e: unknown){
            console.log(e instanceof Error ? e.message : "Falha ao salvar produto.");
            setErro(e instanceof Error ? e.message : "Falha ao salvar produto.");
            return false;
        }finally{
            setSalvando(false);
        }
    }

    return {
        nome,
        setNome,
        preco,
        setPreco,
        descricao,
        setDescricao,
        disponivel,
        setDisponivel,
        receita,
        setReceita,
        foto,
        setFoto,
        preview,
        setPreview,
        erro,
        salvando,
        Form
    }
}