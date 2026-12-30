interface ButtonSalvarProps{
    children: React.ReactNode;
    buttonType?: HTMLButtonElement['type'];
    onClick?: () => void;
    is_exclusao?: boolean;
    disabled?: boolean;
}

export default function ButtonSalvar({ children, buttonType, onClick, is_exclusao = false, disabled = false }: ButtonSalvarProps){
    const botao_base = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100";
    const button = `${botao_base} bg-salmao text-preto-principal shadow-md shadow-black/30 hover:brightness-130 active:scale-95 focus-visible:outline-salmao`;
    const botao_excluir = `${botao_base} bg-red-600 text-white shadow-md shadow-red-900/40 hover:bg-red-500 active:scale-95 active:bg-red-700 focus-visible:outline-red-500 disabled:hover:bg-red-600`;

    const classe_confirmar = is_exclusao ? botao_excluir : button;

    return(
        <button className={classe_confirmar} type={buttonType} onClick={onClick} disabled={disabled}>
            {children}
        </button>
    );
}