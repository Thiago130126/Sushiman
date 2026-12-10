export default function LoadingPage() {
    const tela = "fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-preto-principal";
    const makis = "flex items-end gap-4";
    const nori = "flex h-14 w-14 items-center justify-center rounded-full bg-nori shadow-lg shadow-black/50 animate-bounce";
    const arroz = "flex h-10 w-10 items-center justify-center rounded-full bg-branco-precos";
    const salmao = "h-5 w-5 rounded-full bg-salmao";
    const texto = "text-sm sm:text-base tracking-widest uppercase text-branco-fontes/60 animate-pulse";

    const atrasos = ["[animation-delay:0ms]", "[animation-delay:150ms]", "[animation-delay:300ms]"];

    return (
        <div className={tela} role="status" aria-label="Carregando">
            <div className={makis}>
                {atrasos.map((atraso) => (
                    <div key={atraso} className={`${nori} ${atraso}`}>
                        <div className={arroz}>
                            <div className={salmao} />
                        </div>
                    </div>
                ))}
            </div>
            <p className={texto}>Carregando</p>
        </div>
    );
}


