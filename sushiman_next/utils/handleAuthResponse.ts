// A ideia desse código é tornar a verificação de 401 e 403 algo modular e reutilizável
// assim como o redirecionamento e a mensagem

import { toast } from "sonner";
import { useRouter } from "next/navigation";

type AppRouter = ReturnType<typeof useRouter>

export default function handleAuthResponse(response: Response, router: AppRouter){

    if(response.status === 401){
        router.push("/login/");
        toast.error("Precisa estar logado para acessar essa página", {id: "deslogado"});
        return true;
    }

    if(response.status === 403){
        router.push("/");
        toast.error("Você não tem autorização para acessar essa página", {id: "sem-autorizacao"});
        return true;
    }

    return false;
}