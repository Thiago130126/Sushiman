"use client";

import { useRegisterForm, RegisterPost } from "@/hooks/auth/useRegisterForm";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegisterForm(){
    const { nome, sobrenome, email, senha, confirmSenha, mostrarSenha, erros,
        setNome, setSobrenome, setEmail, setSenha, setConfirmSenha, setMostrarSenha, setErros
    } = useRegisterForm();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const user = {
            "first_name": nome,
            "last_name": sobrenome,
            "email": email,
            "password": senha,
            "confirm_password": confirmSenha
        }

        setErros({});

        const dados = await RegisterPost({ user, router });
        if(dados){
            setErros(dados);
        }
    }

    const formulario = "flex w-full flex-col gap-8 rounded-lg border border-salmao/20 bg-preto-destaque p-6 shadow-lg shadow-black/40 sm:p-8";
    const grupo = "flex flex-col gap-5";
    const grupo_nomes = "grid grid-cols-1 gap-5 sm:grid-cols-2";
    const campo = "flex flex-col gap-2";
    const texto_label = "text-sm font-medium text-branco-fontes";
    const input = "w-full rounded-md border border-salmao/20 bg-preto-principal px-4 py-3 text-base text-branco-precos placeholder:text-branco-fontes/40 transition-colors duration-200 hover:border-salmao/40 focus:border-salmao focus:outline-none focus:ring-2 focus:ring-salmao/30";
    const input_senha_wrapper = "relative";
    const input_senha = `${input} pr-12`;
    const botao_olho = "absolute inset-y-0 right-0 flex items-center px-3 text-branco-fontes/50 transition-colors hover:text-salmao focus-visible:text-salmao focus-visible:outline-none";
    const botao_criar = "w-full rounded-md bg-salmao px-4 py-3 text-base font-semibold text-preto-principal transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salmao";

    return (
        <form onSubmit={handleSubmit} className={formulario}>
            <div className={grupo}>
                <div className={grupo_nomes}>
                    <label htmlFor="first_name" className={campo}>
                        <span className={texto_label}>Nome</span>
                        <input type="text" id="first_name" name="first_name"
                            autoComplete="given-name" placeholder="ex: Jorge"
                            value={nome} onChange={(e) => setNome(e.target.value)}
                            className={input}
                        />
                        {erros.first_name && <p className="text-sm text-red-400">{erros.first_name[0]}</p>}
                    </label>
                    <label htmlFor="last_name" className={campo}>
                        <span className={texto_label}>Sobrenome</span>
                        <input type="text" id="last_name" name="last_name"
                            autoComplete="family-name" placeholder="ex: Silva"
                            value={sobrenome} onChange={(e) => setSobrenome(e.target.value)}
                            className={input}
                        />
                        {erros.last_name && <p className="text-sm text-red-400">{erros.last_name[0]}</p>}
                    </label>
                </div>

                <label htmlFor="email" className={campo}>
                    <span className={texto_label}>Email</span>
                    <input type="email" id="email" name="email"
                        autoComplete="email" placeholder="seu@email.com"
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        className={input}
                    />
                    {erros.email && <p className="text-sm text-red-400">{erros.email[0]}</p>}
                </label>

                <div className={campo}>
                    <label htmlFor="password" className={texto_label}>Senha</label>
                    <div className={input_senha_wrapper}>
                        <input type={mostrarSenha ? "text" : "password"} id="password" name="password"
                            autoComplete="new-password"
                            value={senha} onChange={(e) => setSenha(e.target.value)}
                            className={input_senha}
                        />
                        {erros.password && <p className="text-sm text-red-400">{erros.password[0]}</p>}
                        <button type="button" onClick={() => setMostrarSenha((v) => !v)}
                            aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                            className={botao_olho}
                        >
                            {mostrarSenha ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                <label htmlFor="confirm_password" className={campo}>
                    <span className={texto_label}>Repita a senha</span>
                    <input type={mostrarSenha ? "text" : "password"} id="confirm_password" name="confirm_password"
                        autoComplete="new-password"
                        value={confirmSenha} onChange={(e) => setConfirmSenha(e.target.value)}
                        className={input}
                    />
                    {erros.confirm_password && <p className="text-sm text-red-400">{erros.confirm_password[0]}</p>}
                </label>
            </div>

            <button type="submit" className={botao_criar}>
                Criar Conta
            </button>
        </form>
    );
}