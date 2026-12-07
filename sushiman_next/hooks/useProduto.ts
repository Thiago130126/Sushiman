import { useEffect, useState } from "react";
import { api } from "@/utils/api-client";

export function useProdutos(){
    const [produtos, setProdutos] = useState([]);
    const [erro, setErro] = useState(null);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        async function load() {
            try{
                const response = await api.get("products/");
                if (!response.ok){
                    throw new Error(`Falha ao carregar os produtos: ${response.status}`)
                }

                const data = await response.json()
                setProdutos(Array.isArray(data) ? data: data.results ?? []);
            }catch(e: unknown){
                setErro(e.message);
            }finally{
                setCarregando(false)
            }
        }
        load();
    }, []);

    return { produtos, erro, carregando }
}