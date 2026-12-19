import { SquarePen, Trash2 } from "lucide-react";
import type { EntradaEstoque } from "@/types/entradaEstoque";
import FalhaRequisicao from "@/components/atoms/FalhaRequisicao";
import LoaderSection from "@/components/molecules/LoaderSection";

type Props = {
  entradas: EntradaEstoque[];
  erro: boolean;
  carregando: boolean;
  onEditar: (entrada: EntradaEstoque) => void;
  onExcluir: (entrada: EntradaEstoque) => void;
};

export default function TableEntradaEstoque({
  entradas,
  erro,
  carregando,
  onEditar,
  onExcluir,
}: Props) {
  const tabela = "w-full min-w-[480px] text-left text-sm sm:text-base";
  const cabecalho = "bg-salmao/10 text-salmao uppercase text-xs tracking-wider";
  const th = "px-4 py-3 font-semibold";
  const linha = "border-t border-salmao/10 transition-colors duration-150 hover:bg-salmao/5";
  const td = "px-4 py-3 text-branco-fontes";
  const tdId = "px-4 py-3 text-branco-fontes/50 font-mono w-16";
  const badge = "inline-block rounded-full bg-branco-precos/10 px-2.5 py-0.5 text-xs text-branco-precos";
  const vazio = "px-4 py-10 text-center text-branco-fontes/50 italic";
  const action = "hover:bg-salmao/10 hover:cursor-pointer"
  let conteudo;

  if (erro) {
    conteudo = (
      <tr>
        <td colSpan={8} className={vazio}>
          <FalhaRequisicao />
        </td>
      </tr>
    );
  } else if (carregando) {
    conteudo = (
      <tr>
        <td colSpan={8}>
          <LoaderSection />
        </td>
      </tr>
    );
  } else if (entradas.length === 0) {
    conteudo = (
      <tr>
        <td colSpan={8} className={vazio}>
          Ainda não há entradas cadastradas.
        </td>
      </tr>
    );
  } else {
    conteudo = entradas.map((entrada) => (
      <tr key={entrada.id} className={linha}>
        <td className={tdId}>{entrada.id}</td>
        <td className={td}>{entrada.ingrediente_nome}</td>
        <td className={td}>{Number(entrada.quantidade).toLocaleString("pt-BR", { maximumFractionDigits: 3 })}</td>
        <td className={td}>
          <span className={badge}>{entrada.unidade_medida}</span>
        </td>
        <td className={td}>{Number(entrada.preco).toLocaleString("pt-BR", {style: "currency", currency:"BRL"})}</td>
        <td className={td}>
          {entrada.validade
            ? entrada.validade.split("-").reverse().join("/")
            : "Não informada"}
        </td>
        <td className={td}>
          <button
            type="button"
            className={action}
            aria-label={`Editar entrada ${entrada.id}`}
            onClick={() => onEditar(entrada)}
          >
            <SquarePen size={18} />
          </button>
        </td>
        <td className={td}>
          <button
            type="button"
            className={action}
            aria-label={`Excluir entrada ${entrada.id}`}
            onClick={() => onExcluir(entrada)}
          >
            <Trash2 size={18} />
          </button>
        </td>
      </tr>
    ));
  }

  return (
    <table className={tabela}>
      <thead className={cabecalho}>
        <tr>
          <th className={th}>ID</th>
          <th className={th}>Nome</th>
          <th className={th}>Quantidade</th>
          <th className={th}>Unidade de medida</th>
          <th className={th}>Preço</th>
          <th className={th}>Validade</th>
          <th className={th}>Editar</th>
          <th className={th}>Excluir</th>
        </tr>
      </thead>

      <tbody>
        {conteudo}
      </tbody>
    </table>
  );
}