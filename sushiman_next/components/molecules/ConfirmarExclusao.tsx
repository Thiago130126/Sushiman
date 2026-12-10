"use client";

import { Ingrediente } from "@/types/ingrediente";
import DeleteIngrediente from "@/hooks/ingrediente/useIngredienteDelete";
import { useRouter } from "next/navigation";

interface ConfirmarExclusaoProps{
    ingrediente: Ingrediente;
    onExcluido: () => void;
}

export default function ConfirmarExclusao({ ingrediente, onExcluido }: ConfirmarExclusaoProps){
    const router = useRouter();

    const handleDeletar = async () => {
        const response = await DeleteIngrediente({id:ingrediente.id, router});

        if (response){
            onExcluido();
        }
    }

    return(
        <section>
            <div>
                <h2>Tem certeza de que deseja excluir o ingrediente <span>{ingrediente.nome}</span></h2>
            </div>
            <div>
                <button onClick={() => {onExcluido()}}>
                    Não
                </button>
                <button onClick={() => {onExcluido(); handleDeletar()}}>
                    Sim
                </button>
            </div>
        </section>
    );
}