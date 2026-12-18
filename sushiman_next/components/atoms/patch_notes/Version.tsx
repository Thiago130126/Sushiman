interface VersionTextProps{
    children: React.ReactNode;
}

export default function VersionText({ children }: VersionTextProps){
    const versao = "inline-flex w-fit items-center rounded-md border border-salmao/30 bg-salmao/10 px-2 py-0.5 font-mono text-xs font-semibold text-salmao";

    return (
        
        <span className={versao}>
            {children}
        </span>
    );
}