import { X } from "lucide-react";

type Backdrop = "normal" | "medium" | "large";

interface ModalMolduraProps{
    aberto: boolean;
    onFechar?: () => void;
    children: React.ReactNode;
    back_drop?: Backdrop;
    back_drop_interno?: Backdrop;
}

export default function ModalMoldura({aberto, onFechar, children, back_drop = "normal", back_drop_interno = "normal"}: ModalMolduraProps){
    if (!aberto) return null;

    let blur_externo;

    if(back_drop === "normal"){
        blur_externo = "backdrop-blur-xs";
    }else if(back_drop === "medium"){
        blur_externo = "backdrop-blur-md";
    }else if(back_drop === "large"){
        blur_externo = "backdrop-blur-3xl";
    }

    let blur_interno;
    if(back_drop_interno === "normal"){
        blur_interno = "backdrop-blur-md";
    }else if(back_drop_interno === "medium"){
        blur_interno = "backdrop-blur-lg";
    }else if(back_drop_interno === "large"){
        blur_interno = "backdrop-blur-xl";
    }

    const overlay = `fixed inset-0 z-50 flex items-center justify-center bg-preto-principal/60 ${blur_externo} p-4`;
    const modal = `relative w-full max-w-lg max-h-[90vh] min-h-150 overflow-y-auto rounded-xl border border-salmao/60 bg-preto-destaque/70 ${blur_interno} p-6 shadow-2xl shadow-salmao/10 text-branco-fontes`;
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