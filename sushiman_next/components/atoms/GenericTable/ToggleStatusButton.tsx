import { CircleCheck, CircleX } from "lucide-react";
import { botao_icone, positivo, negativo } from "@/styles/userTable";

interface Props{
    is_active: boolean;
    onClick: () => void;
}

export default function ToggleStatusButton({ is_active, onClick }: Props){

    return(
        <button className={botao_icone} aria-label={is_active ? "Desativar usuário" : "Ativar usuário"} onClick={onClick}>
            {
                is_active
                ? <CircleCheck size={20} className={positivo} />
                : <CircleX size={20} className={negativo} />
            }
        </button>
    );
}