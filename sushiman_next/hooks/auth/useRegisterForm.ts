import { UserRegister } from "@/types/user";
import { api } from "@/utils/api-client";
import extrairMensagem from "@/utils/extrairMensagem";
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
    const [erros, setErros] = useState<Record<string, string[]>>({});

    return { nome, sobrenome, email, senha, confirmSenha, mostrarSenha, erros,
        setNome, setSobrenome, setEmail, setSenha, setConfirmSenha, setMostrarSenha, setErros
    };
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
            const request_data = await response.json().catch(() => null);
            
            if(response.status === 400){
                toast.error("Corrija os campos necessários");
            }else{
                toast.error(extrairMensagem(request_data) ?? "Falha ao criar conta");
            }
            return request_data;
        }

        toast.success("Conta criada com sucesso");
        router.push('/');
        return null;

    }catch(error){
        console.log("Falha interna ao criar conta: ", error);
        toast.error("Falha interna ao tentar criar conta");
        return null; 
    }
}