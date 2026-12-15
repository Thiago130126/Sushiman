// A ideia desse código é tornar a verificação de 401 e 403 algo modular e reutilizável
// assim como o redirecionamento e a mensagem

import { toast } from "sonner";
import { useRouter } from "next/navigation";
import extrairMensagem from "./extrairMensagem";

type ContextoAuth = "pagina" | "acao";
type AppRouter = ReturnType<typeof useRouter>

export default async function handleAuthResponse(response: Response, router: AppRouter, contexto: ContextoAuth = "pagina"){

    if(response.status !== 401 && response.status !== 403) return false;

    if(response.status === 401){
        router.push("/login/");
        toast.error("Precisa estar logado para acessar essa página", {id: "deslogado"});
        return true;
    }

    if(contexto === "pagina"){
        router.push("/");
        toast.error("Você não tem autorização para acessar essa página", { id: "sem-autorizacao" });
        return true;
    }

    const request_data = await response.clone().json().catch(() => null);
    const mensagem = extrairMensagem(request_data);
    toast.error(mensagem ?? "Você não tem permissão para realizar essa ação", { id: "acao-negada" });

    return true
}