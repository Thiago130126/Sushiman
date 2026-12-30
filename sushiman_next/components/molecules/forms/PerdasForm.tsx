import ButtonSalvar from "@/components/atoms/ButtonSalvar";
import { useIngredienteGetTable } from "@/hooks/ingrediente/useIngredienteGetTable";
import usePerdasForm from "@/hooks/perdas/usePerdasForm";
import { Perdas } from "@/types/perdaEstoque";
import { formatarQuantidade } from "@/utils/formatar";
import type { FormEvent } from "react";

interface PerdasFormProps{
    perdaInicial: Perdas;
    onSalvo: () => void;
}

export default function PerdasForm({ perdaInicial, onSalvo }: PerdasFormProps){
    const { ingredientes } = useIngredienteGetTable();
    const {
        Form,
        erro,
        ingrediente: ingredienteID,
        motivo,
        quantidade,
        salvando,
        setIngrediente: setIngredienteID,
        setMotivo,
        setQuantidade
    } = usePerdasForm(perdaInicial);

    // estilos
    const formClasses = "flex w-full flex-col gap-5 text-branco-fontes";

    const gridClasses = "grid gap-4 sm:grid-cols-[1fr_9rem]";

    const campoClasses = "flex flex-col gap-2";

    const labelClasses = "text-sm font-medium text-branco-precos";

    const inputClasses = "w-full rounded-lg border border-white/10 bg-preto-principal px-3 py-2.5 text-branco-fontes placeholder:text-branco-fontes/40 outline-none transition focus:border-salmao focus:ring-2 focus:ring-salmao/30";

    const textareaClasses = `${inputClasses} min-h-28 resize-y`;

    const erroClasses = "rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400";

    const acoesClasses = "flex justify-end";

    async function handleSubmit(e: FormEvent<HTMLFormElement>){
        e.preventDefault();

        const ok = await Form();

        if(ok){
            onSalvo();
        }
    }

    const options = (
        ingredientes.map((ingrediente) => (
            <option value={ingrediente.id} key={ingrediente.id}>
                {ingrediente.nome}
            </option>
        ))
    );

    return (
        <form onSubmit={handleSubmit} className={formClasses}>
            <div className={gridClasses}>
                <div className={campoClasses}>
                    <label htmlFor="ingrediente" className={labelClasses}>
                        Ingrediente
                    </label>
                    <select
                        id="ingrediente"
                        value={ingredienteID}
                        onChange={(e) => setIngredienteID(e.target.value)}
                        className={inputClasses}
                        required
                        >
                        <option value="">Selecionar</option>
                        {options}
                    </select>
                </div>

                <div className={campoClasses}>
                    <label htmlFor="quantidade" className={labelClasses}>
                        Quantidade
                    </label>
                    <input
                        id="quantidade"
                        type="number"
                        step="any"
                        min="0"
                        placeholder="0"
                        value={formatarQuantidade(quantidade)}
                        onChange={(e) => setQuantidade(e.target.value)}
                        className={inputClasses}
                        required
                    />
                </div>
            </div>

            <div className={campoClasses}>
                <label htmlFor="motivo" className={labelClasses}>
                    Motivo
                </label>
                <textarea
                    id="motivo"
                    placeholder="Ex.: Reposição semanal, perda por validade..."
                    value={motivo}
                    onChange={(e) => setMotivo(e.target.value)}
                    className={textareaClasses}
                />
            </div>

            {erro && (
            <p className={erroClasses} role="alert">
                {erro}
            </p>
            )}

            <div className={acoesClasses}>
                <ButtonSalvar disabled={salvando}>
                    {salvando ? "Salvando..." : "Salvar"}
                </ButtonSalvar>
            </div>
        </form>
        );
}