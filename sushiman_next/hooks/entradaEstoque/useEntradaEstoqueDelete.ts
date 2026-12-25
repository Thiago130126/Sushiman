import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/utils/api-client";
import handleAuthResponse from "@/utils/handleAuthResponse";

type Props = {
  id: number;
  router: ReturnType<typeof useRouter>;
};

export default async function DeleteEntradaEstoque({
  id,
  router,
}: Props): Promise<boolean> {
  try {
    const response = await api.delete(`inventory/entradas/${id}/`);

    if (await handleAuthResponse(response, router, "acao")) return false;

    if (!response.ok) {
      throw new Error(`Falha ao excluir a entrada: ${response.status}`);
    }

    toast.success("Entrada excluída com sucesso.");
    return true;
  } catch (error) {
    const mensagem =
      error instanceof Error ? error.message : "Falha ao excluir a entrada.";

    toast.error(mensagem);
    return false;
  }
}