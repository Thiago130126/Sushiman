"use client";

import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLoginState } from "@/hooks/auth/useLogin";
import { LoginPost } from "@/hooks/auth/useLogin";


export default function LoginForm() {
    const { email, password, mostrarSenha, setEmail, setPassword, setMostrarSenha } = useLoginState();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        await LoginPost({
            email, password, router
        });
        
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="email_input">
                <p>Digite seu email:</p>
                <input type="email" id="email_input" name="email" placeholder="exemplo@gmail.com" onChange={(e) => setEmail(e.target.value)} />
            </label>

            <label htmlFor="password_input">
                <p>Senha:</p>
                <input
                type={mostrarSenha ? "text" : "password"}
                id="password_input"
                placeholder="sua senha"
                name="password"
                onChange={(e) => setPassword(e.target.value)}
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
