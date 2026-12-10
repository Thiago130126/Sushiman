interface LoaderSectionProps{
    children?: React.ReactNode;
}

export default function LoaderSection({children}: LoaderSectionProps){
    const container = "flex flex-col items-center justify-center gap-12 py-16";
    const texto = "text-xs tracking-widest uppercase text-branco-fontes/50 animate-pulse";

    return(
        <div className={container} role="status" aria-label="Carregando">
            <div className="honeycomb">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
            </div>
            <p className={texto}>
                {children}
            </p>
        </div>
    );
}