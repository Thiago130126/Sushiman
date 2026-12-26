import { SquarePen } from "lucide-react";
import { action } from "@/styles/tabela";

interface EditarButtonProps{
    onClick: () => void;
}

export default function EditarButton({ onClick }: EditarButtonProps){

    return (
        <button className={action} onClick={onClick} type="button">
            <SquarePen size={18} />
        </button>
    );
}