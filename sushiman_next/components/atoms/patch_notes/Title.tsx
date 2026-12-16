interface TitleTextProps{
    children: React.ReactNode;
}

export default function TitleText({ children }: TitleTextProps){
    const titulo = "text-lg sm:text-xl font-semibold leading-snug text-branco-fontes";

    return (
        <h3 className={titulo}>
            {children}
        </h3>
    );
}