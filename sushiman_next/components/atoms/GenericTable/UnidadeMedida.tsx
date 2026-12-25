interface UnidadeMedidaProps{
    valor: string;
}

export default function UnidadeMedida({ valor }: UnidadeMedidaProps){
    const badge = "inline-block rounded-full bg-branco-precos/10 px-2.5 py-0.5 text-xs text-branco-precos";

    return(
        <span className={badge}>
            { valor }
        </span>
    );
}