interface GenericListBlockProps<T>{
    itens: T[];
    renderItem: (item: T) => React.ReactNode;
    mensagemVazia: string;
}

const listaClasses = "flex flex-col divide-y divide-white/5";

const itemClasses = "flex items-center justify-between gap-3 py-2 text-sm text-branco-fontes/90";

const vazioClasses = "py-4 text-center text-sm italic text-branco-fontes/40";

export default function ListBlock<T extends { id: number }>({ itens, renderItem, mensagemVazia }: GenericListBlockProps<T>) {
    if (itens.length === 0) {
        return <p className={vazioClasses}>{mensagemVazia}</p>;
    }

    return (
        <ul className={listaClasses}>
            {itens.map((item) => (
                <li key={item.id} className={itemClasses}>
                {renderItem(item)}
                </li>
            ))}
        </ul>
    );
}
