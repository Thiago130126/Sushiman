import { api } from "@/utils/api-client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLoginState(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    return { email, password, mostrarSenha, setEmail, setPassword, setMostrarSenha };
}

type AppRouter = ReturnType<typeof useRouter>

interface LoginPostProps{
    email: string;
    password: string;
    router: AppRouter;
}

export async function LoginPost({ email, password, router }: LoginPostProps){
    try {
        const response = await api.post(
            "accounts/login/",
            {
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            }
        );

        const data = await response.json();

        if (!response.ok){
            toast.error(`${data.erro}`, {id: 'falhao no login'});
            return;
        }

        toast.success("Login realizado com sucesso", {id: 'sucesso no login'});
        router.push('/');

    }catch(error){
        console.log("Falha interna ao fazer login: ", error);
        toast.error("Falha interna ao tentar logar", {id: 'falhao interna no login'});
    }
} 