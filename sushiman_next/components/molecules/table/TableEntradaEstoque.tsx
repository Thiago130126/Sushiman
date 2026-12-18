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
  const tabela = "w-full min-w-[700px] text-left text-sm sm:text-base";
  const cabecalho = "bg-salmao/10 text-salmao uppercase text-xs tracking-wider";
  const th = "px-4 py-3 font-semibold";
  const linha = "border-t border-salmao/10 hover:bg-salmao/5";
  const td = "px-4 py-3 text-branco-fontes";
  const vazio = "px-4 py-10 text-center text-branco-fontes/50";
  const acao = "rounded p-2 hover:bg-salmao/10";

  let conteudo;

  if (erro) {
    conteudo = (
      <tr>
        <td colSpan={6} className={vazio}>
          <FalhaRequisicao />
        </td>
      </tr>
    );
  } else if (carregando) {
    conteudo = (
      <tr>
        <td colSpan={6}>
          <LoaderSection />
        </td>
      </tr>
    );
  } else if (entradas.length === 0) {
    conteudo = (
      <tr>
        <td colSpan={6} className={vazio}>
          Ainda não há entradas cadastradas.
        </td>
      </tr>
    );
  } else {
    conteudo = entradas.map((entrada) => (
      <tr key={entrada.id} className={linha}>
        <td className={td}>{entrada.id}</td>
        <td className={td}>{entrada.ingrediente_nome}</td>
        <td className={td}>{entrada.quantidade}</td>
        <td className={td}>{entrada.unidade_medida}</td>
        <td className={td}>R$ {entrada.preco}</td>
        <td className={td}>
          {entrada.validade
            ? entrada.validade.split("-").reverse().join("/")
            : "Não informada"}
        </td>
        <td className={td}>
          <button
            type="button"
            className={acao}
            aria-label={`Editar entrada ${entrada.id}`}
            onClick={() => onEditar(entrada)}
          >
            <SquarePen size={18} />
          </button>

          <button
            type="button"
            className={acao}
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
          <th className={th}>Ações</th>
        </tr>
      </thead>

      <tbody>{conteudo}</tbody>
    </table>
  );
}