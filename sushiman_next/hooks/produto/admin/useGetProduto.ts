import { useEffect, useState } from "react";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import extrairMensagem from "@/utils/extrairMensagem";
import { ProdutoAdmin } from "@/types/produto";

export default function useProdutosAdmin(versaoInventario: number){
    const [produtos, setProdutos] = useState<ProdutoAdmin[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [versao, setVersao] = useState(0);
    const router = useRouter();

    useEffect(() => {
        const GetProdutos = async () => {
            let autorizado;

            try{
                const response = await api.get("products/admin/produtos/");

                if(await handleAuthResponse(response, router)) return false;
                if(!response.ok){
                    const request_data = await response.json().catch(() => null);
                    
                    toast.error(extrairMensagem(request_data) ?? "Falha ao carregar os produtos");
                    setCarregando(false);
                    return false;
                }

                const data = await response.json();
                setProdutos(data);
                autorizado = true;
            }catch(e: unknown){
                setErro(e instanceof Error ? e.message : "Erro desconhecido");
                toast.error("Falha interna ao carregar os produtos", {
                    id: "falha-interna"
                });
                return false;
            }finally{
                if(autorizado){
                    setCarregando(false);
                }
            }
        }
        GetProdutos();
    }, [versao, router, versaoInventario]);

    return {
        produtos,
        carregando,
        erro,
        setVersao
    }
}