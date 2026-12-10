import { X } from "lucide-react";

interface ModalMolduraProps{
    aberto: boolean;
    onFechar?: () => void;
    children: React.ReactNode;
}

export default function ModalMoldura({aberto, onFechar, children}: ModalMolduraProps){
    if (!aberto) return null;

    const overlay = "fixed inset-0 z-50 flex items-center justify-center bg-preto-principal/60 backdrop-blur-xs p-4";
    const modal = "relative w-full max-w-lg max-h-[90vh] min-h-150 overflow-y-auto rounded-xl border border-salmao/60 bg-preto-destaque/70 backdrop-blur-md p-6 shadow-2xl shadow-salmao/10 text-branco-fontes";
    const botao_fechar = "absolute right-3 top-3 rounded-md p-1.5 text-branco-fontes/60 transition-colors duration-200 hover:bg-salmao/10 hover:text-salmao focus-visible:outline focus-visible:outline-1 focus-visible:outline-salmao";

    return (
        <div className={overlay}>
            <div className={modal}>
                <button onClick={onFechar} className={botao_fechar}>
                    <X size={20}/>
                </button>
                {children}
            </div>
        </div>
    );
}