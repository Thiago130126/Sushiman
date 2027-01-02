import { useEffect, useState } from "react";
import { api } from "@/utils/api-client";

interface ProdutoProps{
    id: number;
    nome: string;
    preco: number;
    descricao?: string;
}

export function useProdutos(){
    const [produtos, setProdutos] = useState<ProdutoProps[]>([]);
    const [erro, setErro] = useState<string | null>(null);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        async function load() {
            try{
                const response = await api.get("products/cardapio/produtos/");
                if (!response.ok){
                    throw new Error(`Falha ao carregar os produtos: ${response.status}`);
                }

                const data = await response.json()
                setProdutos(Array.isArray(data) ? data: data.results ?? []);
            }catch(e: unknown){
                setErro(e instanceof Error ? e.message : "Erro desconhecido");
            }finally{
                setCarregando(false);
            }
        }
        load();
    }, []);

    return { produtos, erro, carregando }
}