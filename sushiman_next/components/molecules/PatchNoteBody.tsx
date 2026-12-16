interface PatchNoteBodyProps {
    children: React.ReactNode;
}

export default function PatchNoteBody({ children }: PatchNoteBodyProps) {
    const bloco_texto = "rounded-md border border-salmao/20 border-l-2 border-l-salmao/60 bg-preto-principal/40 px-4 py-3 sm:px-5 sm:py-4 text-sm sm:text-base leading-relaxed text-branco-fontes/80 whitespace-pre-line break-words";

    return (
        <div className={bloco_texto}>
            {children}
        </div>
    );
}
