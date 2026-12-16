interface DateTextProps {
    data: string;
}

const formatador = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});

export default function DateText({ data }: DateTextProps) {
    const estilo = "text-xs sm:text-sm text-branco-fontes/50";

    return (
        <time className={estilo} dateTime={data}>
            {formatador.format(new Date(data))}
        </time>
    );
}
