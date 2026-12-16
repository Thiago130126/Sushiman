type StatusPatch = "PB" | "DF";

interface StatusTextProps {
    status: StatusPatch;
}

export default function StatusText({ status }: StatusTextProps) {
    const base = "inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium";
    const publicado = `${base} bg-emerald-500/10 text-emerald-400`;
    const rascunho = `${base} bg-amber-500/10 text-amber-400`;
    const bolinha = "h-1.5 w-1.5 rounded-full bg-current";

    let texto;
    let classe;

    if (status === "PB") {
        texto = "Publicado";
        classe = publicado;
    } else {
        texto = "Rascunho";
        classe = rascunho;
    }

    return (
        <span className={classe}>
            <span className={bolinha} aria-hidden="true" />
            {texto}
        </span>
    );
}
