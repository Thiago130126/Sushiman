import Link from "next/link";
import { ScrollText } from "lucide-react";
import { toast } from "sonner";
import { ConfirmSeenPatch } from "@/hooks/patch_notes/useLastPatch";
import { useRouter } from "next/navigation";

interface AdminSideBarProps {
    temNovidade?: boolean;
}

export default function AdminSideBar({ temNovidade = false }: AdminSideBarProps) {
    const barra = "flex w-full flex-col gap-4 rounded-lg border border-salmao/20 bg-preto-destaque p-4 shadow-lg shadow-black/40 lg:sticky lg:top-6 lg:w-64 lg:shrink-0 lg:self-start lg:min-h-[calc(100dvh-8rem)]";
    const titulo = "px-2 text-xs font-semibold uppercase tracking-[0.2em] text-branco-fontes/50";
    const lista = "flex flex-col gap-1";
    const link = "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-branco-fontes transition-colors duration-200 hover:bg-salmao/10 hover:text-salmao focus-visible:outline focus-visible:outline-2 focus-visible:outline-salmao";
    const icone = "text-branco-fontes/50 transition-colors group-hover:text-salmao";
    const texto_link = "flex-1";

    const ponto_wrapper = "relative flex h-2.5 w-2.5";
    const ponto_onda = "absolute inset-0 rounded-full bg-salmao opacity-75 animate-ping motion-reduce:animate-none";
    const ponto = "relative h-2.5 w-2.5 rounded-full bg-salmao";

    const router = useRouter();

    const ConfirmarLeitura = async () => {
        if(temNovidade){
            const ok = await ConfirmSeenPatch(router);

            if (!ok){
                toast.error("Falha ao confirmar leitura");
            }
        }
    }

    return (
        <aside className={barra}>
            <h2 className={titulo}>Atalhos</h2>

            <nav className={lista}>
                <Link href="/admin/patch_notes" className={link} onClick={ConfirmarLeitura}>
                    <ScrollText size={18} className={icone} aria-hidden="true" />
                    <span className={texto_link}>Patch Notes</span>

                    {temNovidade && (
                        <span className={ponto_wrapper}>
                            <span className={ponto_onda} aria-hidden="true" />
                            <span className={ponto} aria-hidden="true" />
                            <span className="sr-only">(há uma novidade)</span>
                        </span>
                    )}
                </Link>
            </nav>
        </aside>
    );
}
