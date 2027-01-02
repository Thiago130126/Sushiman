export function formatarData(data: string){
    return data.split("-").reverse().join("/");
}

export function formatarPreco(preco: string){
    return Number(preco).toLocaleString("pt-BR", {style: "currency", currency:"BRL"});
}

export function formatarQuantidade(quantidade: string | number){
    return Number(quantidade).toLocaleString("pt-BR", { maximumFractionDigits: 3 });
}