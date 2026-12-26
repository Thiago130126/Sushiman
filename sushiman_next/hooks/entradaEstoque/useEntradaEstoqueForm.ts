import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { EntradaEstoque } from "@/types/entradaEstoque";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";

type Props = {
  entradaInicial: EntradaEstoque | null;
};

function extrairErro(dados: unknown): string {
  if (dados && typeof dados === "object") {
    const campos = Object.entries(dados as Record<string, unknown>)
      .map(([campo, erro]) => {
        const texto = Array.isArray(erro) ? erro.join(", ") : String(erro);
        return `${campo}: ${texto}`;
      })
      .join(" | ");

    if (campos) return campos;
  }

  return "Confira os campos e tente novamente.";
}

export function useEntradaEstoqueForm({ entradaInicial }: Props) {
  const router = useRouter();

  const [ingredienteId, setIngredienteId] = useState(
    entradaInicial ? String(entradaInicial.ingrediente) : ""
  );
  const [quantidade, setQuantidade] = useState(
    entradaInicial ? String(Number(entradaInicial.quantidade)) : ""
  );
  const [preco, setPreco] = useState(entradaInicial?.preco ?? "");
  const [validade, setValidade] = useState(entradaInicial?.validade ?? "");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function salvar(): Promise<boolean> {
    setErro(null);

    if (!ingredienteId) {
      setErro("Selecione um ingrediente.");
      return false;
    }

    const dados = {
      ingrediente: Number(ingredienteId),
      quantidade,
      preco,
      validade: validade || null,
    };

    setSalvando(true);

    try {
      const response = entradaInicial
        ? await api.patch(`inventory/entradas/${entradaInicial.id}/`, {
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados),
          })
        : await api.post("inventory/entradas/", {
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados),
          });

      if (await handleAuthResponse(response, router, "acao")) return false;

      if (!response.ok) {
        const resposta = await response.json().catch(() => null);

        if (resposta?.detail) {
          throw new Error(resposta.detail);
        }

        throw new Error(extrairErro(resposta));
      }

      toast.success(
        entradaInicial
          ? "Entrada atualizada com sucesso."
          : "Entrada registrada com sucesso."
      );

      return true;
    } catch (error) {
      const mensagem =
        error instanceof Error ? error.message : "Falha ao salvar entrada.";

      setErro(mensagem);
      toast.error(mensagem);
      return false;
    } finally {
      setSalvando(false);
    }
  }

  return {
    ingredienteId,
    setIngredienteId,
    quantidade,
    setQuantidade,
    preco,
    setPreco,
    validade,
    setValidade,
    salvando,
    erro,
    salvar,
  };
}