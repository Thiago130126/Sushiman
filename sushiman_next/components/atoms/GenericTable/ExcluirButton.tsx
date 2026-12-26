import { Trash2 } from "lucide-react";
import { action } from "@/styles/tabela";

interface ExcluirButtonProps{
    onClick: () => void;
}

export default function ExcluirButton({ onClick }: ExcluirButtonProps){

    return (
        <button onClick={onClick} className={action}>
            <Trash2 size={18}/>
        </button>
    );
}