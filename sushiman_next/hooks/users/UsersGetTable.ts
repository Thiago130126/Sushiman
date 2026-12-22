import { useEffect, useState } from "react";
import { User } from "@/types/user";
import { api } from "@/utils/api-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import handleAuthResponse from "@/utils/handleAuthResponse";

export default function GetUsers(){
    const router = useRouter()
    const [usuarios, setUsuarios] = useState<User[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [versao, setVersao] = useState(0);

    useEffect(() => {
        async function GetUsuarios() {
            let autorizado = false;

            try{

                const response = await api.get("accounts/account/");

                if(await handleAuthResponse(response, router)) return;
                if(!response.ok){
                    throw new Error(`Falha na requisição: ${response.status}`);
                }

                const request_data = await response.json();
                setUsuarios(request_data);
                autorizado = true;
            }catch(e: unknown){
                setErro(e instanceof Error ? e.message : "Erro desconhecido");
                toast.error("Falha interna ao carregar os usuarios", {
                    id: "falha-interna"
                });
            }finally{
                if(autorizado){
                    setCarregando(false);
                }
            }
        }
        GetUsuarios();
    }, [versao, router]);

    return { usuarios, carregando, erro, setVersao };
}