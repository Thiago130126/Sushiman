interface ButtonSalvarProps{
    children: React.ReactNode;
    buttonType?: HTMLButtonElement['type'];
    onClick?: () => void;
}

export default function ButtonSalvar({ children, buttonType, onClick }: ButtonSalvarProps){
    const button = "inline-flex items-center justify-center gap-2 rounded-full bg-salmao px-5 py-2 text-sm font-semibold text-preto-principal shadow-md shadow-black/30 transition-all duration-200 hover:brightness-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salmao disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";

    return(
        <button className={button} type={buttonType} onClick={onClick}>
            {children}
        </button>
    );
}