export function Preco({ valor }: { valor: number | string }) {
    return <span>{Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>;
}