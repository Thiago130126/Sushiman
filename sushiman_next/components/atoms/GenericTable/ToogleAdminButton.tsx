import { ShieldCheck, ShieldOff } from "lucide-react";
import { botao_icone, positivo, negativo } from "@/styles/userTable";

interface Props{
    is_admin: boolean;
    onClick: () => void;
}

export default function ToogleAdminButton({ is_admin, onClick }: Props){
    return(
        <button className={botao_icone} aria-label={is_admin ? "Desativar usuário" : "Ativar usuário"} onClick={onClick}>
            {
                is_admin
                ? <ShieldCheck size={20} className={positivo} />
                : <ShieldOff size={20} className={negativo} />
            }
        </button>
    );
}