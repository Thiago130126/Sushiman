"use client";

import { PatchUserForm, toggleStatus, useUserEditForm } from "@/hooks/auth/useUserEditForm";
import { User } from "@/types/user";
import { CircleCheck, CircleX, ShieldCheck, ShieldOff, Zap, ZapOff } from "lucide-react";
import ButtonSalvar from "@/components/atoms/ButtonSalvar";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface UserEditFormProps {
    onAtualizado: () => void;
    usuarioIniical: User;
    onToggleStatus: () => void;
    onConfirmarExcluir: () => void;
}

export default function UserEditForm({ onAtualizado, usuarioIniical, onToggleStatus, onConfirmarExcluir }: UserEditFormProps) {
    const { nome, sobrenome, email, dataNascimento, staff, active, superUser, setNome, setSobrenome, setEmail, setDataNascimento, setStaff, setActive, setSuperUser } = useUserEditForm({ usuarioInicial:usuarioIniical });
    const router = useRouter();

    const container = "w-full pt-4";
    const form = "flex flex-col gap-8";
    const titulo_secao = "text-xs font-semibold uppercase tracking-wider text-salmao";
    const secao = "flex flex-col gap-4";
    const campos = "grid grid-cols-1 gap-5 sm:grid-cols-2";
    const campo = "flex flex-col gap-2";
    const campo_largo = `${campo} sm:col-span-2`;
    const texto_label = "text-sm font-medium text-branco-fontes";
    const input = "w-full rounded-md border border-salmao/20 bg-preto-principal px-4 py-3 text-base text-branco-precos placeholder:text-branco-fontes/40 transition-colors duration-200 hover:border-salmao/40 focus:border-salmao focus:outline-none focus:ring-2 focus:ring-salmao/30";
    const input_data = `${input} scheme-dark`;
    const toggles = "grid grid-cols-1 gap-3 sm:grid-cols-3";
    const toggle = "flex items-center justify-between gap-3 rounded-lg border border-branco-fontes/10 bg-preto-principal px-4 py-3 text-sm font-medium text-branco-fontes/60 cursor-pointer transition-all duration-200 hover:border-salmao/40 active:scale-[0.98] aria-pressed:border-green-400/40 aria-pressed:bg-green-400/5 aria-pressed:text-branco-fontes focus-visible:outline focus-visible:outline-2 focus-visible:outline-salmao";
    const positivo = "text-green-400";
    const negativo = "text-branco-fontes/30";
    const acoes = "border-t border-salmao/20 pt-6 flex justify-between";

    const handleToggleActive = async () => {
        const ok = await toggleStatus({userId:usuarioIniical.id as number, router, rota:"is-active", status:"is_active"});

        if(ok){
            onToggleStatus();
            setActive((v) => !v);
        }
    }

    const handleToggleStaff = async () => {
        const ok = await toggleStatus({userId:usuarioIniical.id as number, router, rota:"staff", status:"is_staff"});

        if(ok){
            onToggleStatus();
            setStaff((v) => !v);
        }
    }

    const handleToggleSuperUser = async () => {
        const ok = await toggleStatus({userId:usuarioIniical.id as number, router, rota:"superuser", status:"is_superuser"});

        if(ok){
            onToggleStatus();
            setSuperUser((v) => !v);
            toast.success("Permissão alterada com sucesso");
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const usuario = {
            "id": usuarioIniical.id,
            "first_name": nome,
            "last_name": sobrenome,
            "email": email,
            "data_nascimento": dataNascimento
        }

        const ok = await PatchUserForm({ usuario:usuario, router:router });

        if(ok){
            onAtualizado();
        }
    }

    return (
        <div className={container}>
            <form className={form} onSubmit={handleSubmit}>
                <div className={secao}>
                    <h3 className={titulo_secao}>Dados pessoais</h3>
                    <div className={campos}>
                        <label htmlFor="first_name" className={campo}>
                            <span className={texto_label}>Nome:</span>
                            <input type="text" name="first_name" id="first_name" className={input}
                                onChange={(e) => setNome(e.target.value)} value={nome} />
                        </label>

                        <label htmlFor="last_name" className={campo}>
                            <span className={texto_label}>Sobrenome:</span>
                            <input type="text" name="last_name" id="last_name" className={input}
                                onChange={(e) => setSobrenome(e.target.value)} value={sobrenome} />
                        </label>

                        <label htmlFor="email" className={campo_largo}>
                            <span className={texto_label}>Email:</span>
                            <input type="email" name="email" id="email" className={input}
                                onChange={(e) => setEmail(e.target.value)} value={email} />
                        </label>

                        <label htmlFor="data_nascimento" className={campo}>
                            <span className={texto_label}>Data de Nascimento:</span>
                            <input type="date" name="data_nascimento" id="data_nascimento" className={input_data}
                                onChange={(e) => setDataNascimento(e.target.value)} value={dataNascimento ?? ""} />
                        </label>
                    </div>
                </div>

                <div className={secao}>
                    <h3 className={titulo_secao}>Permissões</h3>
                    <div className={toggles}>
                        <button type="button" aria-pressed={active} className={toggle} onClick={handleToggleActive}>
                            Ativo
                            {active ? <CircleCheck size={20} className={positivo} /> : <CircleX size={20} className={negativo} />}
                        </button>

                        <button type="button" aria-pressed={staff} className={toggle} onClick={handleToggleStaff}>
                            Admin
                            {staff ? <ShieldCheck size={20} className={positivo} /> : <ShieldOff size={20} className={negativo} />}
                        </button>

                        <button type="button" aria-pressed={superUser} className={toggle} onClick={handleToggleSuperUser}>
                            Super Usuário
                            {superUser ? <Zap size={20} className={positivo} /> : <ZapOff size={20} className={negativo} />}
                        </button>
                    </div>
                </div>

                <div className={acoes}>
                    <ButtonSalvar>Salvar alterações</ButtonSalvar>
                    <ButtonSalvar is_exclusao={true} buttonType="button" onClick={onConfirmarExcluir}>
                        Deletar Usuario
                    </ButtonSalvar>
                </div>
            </form>
        </div>
    );
}
