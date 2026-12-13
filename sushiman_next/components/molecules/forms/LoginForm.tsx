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
        await LoginPost({ email, password, router });
    };

    const form = "mx-auto flex w-full max-w-sm flex-col gap-6 rounded-xl border border-salmao/30 bg-preto-destaque p-6 sm:p-8 shadow-2xl shadow-black/50";
    const campo = "flex flex-col gap-2";
    const texto_label = "text-sm font-medium text-branco-fontes";
    const input = "w-full rounded-md border border-salmao/20 bg-preto-principal px-4 py-3 text-base text-branco-precos placeholder:text-branco-fontes/40 transition-colors duration-200 hover:border-salmao/40 focus:border-salmao focus:outline-none focus:ring-2 focus:ring-salmao/30";
    const senha_wrapper = "relative";
    const input_senha = `${input} pr-12`;
    const botao_olho = "absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-branco-fontes/50 transition-colors duration-200 hover:text-salmao focus-visible:outline focus-visible:outline-1 focus-visible:outline-salmao";
    const botao_login = "mt-2 w-full rounded-md bg-salmao py-3 text-base font-semibold text-preto-principal transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salmao";

    return (
        <form onSubmit={handleSubmit} className={form}>
            <label htmlFor="email_input" className={campo}>
                <span className={texto_label}>Digite seu email:</span>
                <input
                    type="email"
                    id="email_input"
                    name="email"
                    placeholder="exemplo@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={input}
                />
            </label>

            <div className={campo}>
                <label htmlFor="password_input" className={texto_label}>Senha:</label>
                <div className={senha_wrapper}>
                    <input
                        type={mostrarSenha ? "text" : "password"}
                        id="password_input"
                        name="password"
                        placeholder="sua senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={input_senha}
                    />
                    <button
                        type="button"
                        onClick={() => setMostrarSenha((v) => !v)}
                        aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                        className={botao_olho}
                    >
                        {mostrarSenha ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>
            </div>

            <button type="submit" id="submit" className={botao_login}>
                Login
            </button>
        </form>
    );
}

