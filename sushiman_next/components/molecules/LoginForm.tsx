"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/utils/api-client";
import { redirect } from "next/dist/server/api-utils";

export default function LoginForm() {
    const [mostrarSenha, setMostrarSenha] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const response = await api.post(
                "accounts/login/",
                
            );

            if (!response.ok){
                toast.error("Email ou senha inválidos");
            }

            if (response.ok){
                redirect("/");
                toast.success("Login realizado com sucesso");
            }
        }catch(error){
            console.log("Falha interna ao fazer login: ", error);
            toast.error("Falha interna ao tentar logar");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
        <label htmlFor="email_input">
            <p>Digite seu email:</p>
            <input type="email" id="email_input" name="email" placeholder="exemplo@gmail.com" />
        </label>

        <label htmlFor="password_input">
            <p>Senha:</p>
            <input
            type={mostrarSenha ? "text" : "password"}
            id="password_input"
            placeholder="sua senha"
            name="password"
            />
            <button
            type="button"
            onClick={() => setMostrarSenha((v) => !v)}
            aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
            >
            {mostrarSenha ? <EyeOff /> : <Eye />}
            </button>
        </label>
        

        <button type="submit" id="submit">Login</button>

        </form>
    );
}
