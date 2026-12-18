import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { EntradaEstoque } from "@/types/entradaEstoque";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";

export function useEntradaEstoqueGetTable(versaoInventario: number) {
  const router = useRouter();
  const [entradas, setEntradas] = useState<EntradaEstoque[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [versao, setVersao] = useState(0);

  useEffect(() => {
    let ativo = true;

    async function carregarEntradas() {
      setCarregando(true);
      setErro(null);

      try {
        const response = await api.get("inventory/entradas/");

        if (await handleAuthResponse(response, router)) return;

        if (!response.ok) {
          throw new Error(`Falha ao carregar entradas: ${response.status}`);
        }

        const dados = await response.json();
        const lista = Array.isArray(dados) ? dados : dados.results;

        if (!Array.isArray(lista)) {
          throw new Error("A API retornou um formato inesperado.");
        }

        if (ativo) {
          setEntradas(lista);
        }
      } catch (error) {
        const mensagem =
          error instanceof Error ? error.message : "Erro ao carregar entradas.";

        if (ativo) {
          setErro(mensagem);
          toast.error(mensagem);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    void carregarEntradas();

    return () => {
      ativo = false;
    };
  }, [router, versao, versaoInventario]);

  return { entradas, carregando, erro, setVersao };
}