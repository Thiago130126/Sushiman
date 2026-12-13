"use client";

import { Ingrediente } from "@/types/ingrediente";
import DeleteIngrediente from "@/hooks/ingrediente/useIngredienteDelete";
import { useRouter } from "next/navigation";

interface ConfirmarExclusaoProps{
    ingrediente: Ingrediente;
    onExcluido: () => void;
}

export default function ConfirmarExclusao({ ingrediente, onExcluido }: ConfirmarExclusaoProps) {
    const router = useRouter();

    const handleDeletar = async () => {
        const response = await DeleteIngrediente({ id: ingrediente.id, router });
        if (response) {
            onExcluido();
        }
    };

    const container = "flex flex-col gap-8 pt-4";
    const titulo = "text-lg sm:text-xl font-medium leading-relaxed text-branco-fontes";
    const nome = "font-semibold text-salmao";
    const acoes = "flex flex-col-reverse gap-3 sm:flex-row sm:justify-end";
    const botao_base = "w-full sm:w-auto rounded-md px-6 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
    const botao_nao = `${botao_base} border border-branco-fontes/20 text-branco-fontes hover:border-branco-fontes/40 hover:bg-branco-fontes/5 focus-visible:outline-branco-fontes`;
    const botao_sim = `${botao_base} bg-red-600 text-branco-fontes hover:bg-red-500 focus-visible:outline-red-500`;

    return (
        <section className={container}>
            <div>
                <h2 className={titulo}>
                    Tem certeza de que deseja excluir o ingrediente <span className={nome}>{ingrediente.nome}</span>?
                </h2>
            </div>
            <div className={acoes}>
                <button className={botao_nao} onClick={onExcluido}>
                    Não
                </button>
                <button className={botao_sim} onClick={handleDeletar}>
                    Sim, excluir
                </button>
            </div>
        </section>
    );
}
