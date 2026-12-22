import { useEffect, useState } from "react";
import { User } from "@/types/user";
import { api } from "@/utils/api-client";

export default function useAdminLayout(){
    const [user, setUser] = useState<User | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [naoAutorizado, setNaoAutorizado] = useState(false);

    useEffect(() => {
        const GetUser = async () => {
            const inicio = Date.now();

            try{
                const response = await api.get("accounts/profile/me/");

                if(response.status === 401 || response.status === 403) setNaoAutorizado(true);

                if (!response.ok){
                    throw new Error(`Falha ao carregar o usuário: ${response.status}`);
                }

                const user_response = await response.json();

                setUser(user_response);
            }catch(e: unknown){
                setErro(e instanceof Error ? e.message : "Erro desconhecido");
            }finally{
                const minimo = 500;
                const restante = Math.max(0, minimo - (Date.now() - inicio));
                setTimeout(() => setCarregando(false), restante)
            }
        }
        GetUser();
    }, []);

    return{
        user,
        carregando,
        erro,
        naoAutorizado
    }
}