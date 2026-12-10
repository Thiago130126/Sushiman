"use client";

import ButtonSalvar from "@/components/atoms/ButtonSalvar";
import { useIngredienteForm, registrarIngrediente } from "@/hooks/ingrediente/useIngredienteForm";
import { Ingrediente, UnidadeMedida } from "@/types/ingrediente";
import { useRouter } from "next/navigation";

interface IngredienteFormProps{
    onCriado: () => void;
    ingredienteInicial: Ingrediente;
}

export default function IngredienteForm({ onCriado, ingredienteInicial }: IngredienteFormProps){
    const container = "w-full";
    const form = "flex flex-col gap-6 gap-y-40";
    const campos = "flex flex-col gap-5 gap-y-20";
    const campo = "flex flex-col gap-2";
    const texto_label = "text-lg font-medium text-branco-fontes";
    const input = "w-full rounded-md border border-salmao/20 bg-preto-principal px-4 py-3 text-base text-branco-precos placeholder:text-branco-fontes/50 transition-colors duration-200 hover:border-salmao/40 focus:border-salmao focus:outline-none focus:ring-2 focus:ring-salmao/30";
    const select = `${input} scheme-dark cursor-pointer`;
    const opcao = "bg-preto-principal text-branco-precos";

    const {nomeIngrediente, options, setNomeIngrediente, setOptions} = useIngredienteForm({ingredienteInicial});
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const post_response = await registrarIngrediente({
            nome_ingrediente:nomeIngrediente,
            unidade_medida:options,
            router,
            ingredienteInicial
        });

        if(post_response){
            onCriado();
        }
    }

    return(
        <div className={container}>
            <form className={form} onSubmit={(e) => handleSubmit(e)}>
                <div className={campos}>
                    <label htmlFor="name" className={campo}>
                        <span className={texto_label}>Nome do Ingrediente:</span>
                        <input type="text" name="nome" placeholder="ex: Arroz Japonês" id="name" className={input} onChange={(e) => setNomeIngrediente(e.target.value)} value={nomeIngrediente}/>
                    </label>
                    <label htmlFor="unidade_medida" className={campo}>
                        <span className={texto_label}>Unidade de Medida:</span>
                        <select name="unidade_medida" id="unidade_medida" className={select} onChange={(e) => setOptions(e.target.value as UnidadeMedida)} value={options}>
                            <option value="kg" className={opcao}>Quilo</option>
                            <option value="g" className={opcao}>Grama</option>
                            <option value="l" className={opcao}>Litro</option>
                            <option value="ml" className={opcao}>Mililitro</option>
                            <option value="un" className={opcao}>Unidade</option>
                        </select>
                    </label>
                </div>

                <ButtonSalvar>
                    Salvar
                </ButtonSalvar>
            </form>
        </div>
    );
}