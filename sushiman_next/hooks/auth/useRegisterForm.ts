import { UserRegister } from "@/types/user";
import { api } from "@/utils/api-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type AppRouter = ReturnType<typeof useRouter>;

export function useRegisterForm(){
    const [nome, setNome] = useState("");
    const [sobrenome, setSobrenome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmSenha, setConfirmSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    return { nome, sobrenome, email, senha, confirmSenha, mostrarSenha, setNome, setSobrenome, setEmail, setSenha, setConfirmSenha, setMostrarSenha };
}

interface RegisterPostProps{
    user: UserRegister;
    router: AppRouter;
}

export async function RegisterPost({ user, router }: RegisterPostProps){
    try{
        const response = await api.post(
            "accounts/register/",
            {
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(user)
            }
        );

        if(!response.ok){
            toast.error("Falha ao criar conta");
            return;
        }

        toast.success("Conta criada com sucesso");
        router.push('/');

    }catch(error){
        console.log("Falha interna ao criar conta: ", error);
        toast.error("Falha interna ao tentar criar conta");
    }
}