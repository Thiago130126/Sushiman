import Link from "next/link";
import { Construction } from "lucide-react";

interface RecursoIndisponivelProps{
    rota?: string;
}

export default function RecursoIndisponivel({ rota = "/admin/" }: RecursoIndisponivelProps) {
    const container = "flex min-h-[70vh] items-center justify-center px-4";
    const card = "flex w-full max-w-md flex-col items-center gap-5 rounded-xl border border-salmao/30 bg-preto-destaque/70 p-8 text-center shadow-2xl shadow-salmao/5";
    const icone_wrapper = "relative flex h-20 w-20 items-center justify-center";
    const icone_brilho = "absolute inset-0 rounded-full bg-salmao/20 animate-ping";
    const icone_fundo = "relative flex h-20 w-20 items-center justify-center rounded-full border border-salmao/40 bg-salmao/10";
    const icone = "text-salmao animate-bounce";
    const titulo = "text-2xl sm:text-3xl font-bold text-branco-fontes";
    const texto = "text-sm sm:text-base leading-relaxed text-branco-fontes/60";
    const botao = "mt-2 rounded-md border border-salmao/60 px-5 py-2 text-sm font-medium text-salmao transition-colors duration-200 hover:bg-salmao hover:text-preto-principal";

    return (
        <div className={container}>
            <div className={card}>
                <div className={icone_wrapper}>
                    <span className={icone_brilho} />
                    <div className={icone_fundo}>
                        <Construction size={36} className={icone} />
                    </div>
                </div>

                <h1 className={titulo}>Recurso Indisponível</h1>
                <p className={texto}>
                    Sinto muito, mas esse recurso está indisponível no momento. Ainda é um trabalho em andamento...
                </p>

                <Link href={rota} className={botao}>
                    Voltar ao painel
                </Link>
            </div>
        </div>
    );
}
