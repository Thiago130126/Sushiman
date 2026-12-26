export type Coluna<T> = {
    titulo: string;
    valor: (item: T) => React.ReactNode;
    className?: string;
};