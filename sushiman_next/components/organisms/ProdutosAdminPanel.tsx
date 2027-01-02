"use client";

import { Plus } from "lucide-react";
import useProdutosAdmin from "@/hooks/produto/admin/useGetProduto";
import ModalMoldura from "../molecules/ModalMoldura";
import ProdutosCard from "../molecules/produtos/ProdutoCard";
import { useState } from "react";
import { ProdutoAdmin } from "@/types/produto";
import { useRouter } from "next/navigation";
import ConfirmarAlteracoes from "../molecules/ConfirmarAlteracoes";
import ProdutoForm from "../molecules/forms/ProdutoForm";
import toggleStatusProduto from "@/hooks/produto/admin/toggleStatusProduto";
import DeleteProduto from "@/hooks/produto/admin/useDeleteProduto";

const painelClasses = "flex w-full flex-col gap-6";

const cabecalhoClasses =
    "flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between";

const tituloWrapperClasses = "flex flex-col gap-2";

const tituloLinhaClasses = "flex items-baseline gap-3";

const tituloClasses = "text-2xl font-semibold text-branco-fontes sm:text-3xl";

const contadorClasses =
    "rounded-full bg-salmao/10 px-2.5 py-0.5 text-xs font-medium text-salmao";

const subtituloClasses = "text-sm text-branco-fontes/50";

const botaoAdicionarClasses =
    "inline-flex items-center justify-center gap-2 rounded-lg bg-salmao px-4 py-2.5 text-sm font-semibold text-preto-principal transition hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-salmao/50";

const confirmarTextoClasses = "text-lg font-medium text-branco-fontes";

const destaqueClasses = "font-semibold text-salmao";

interface ProdutosPainelProps {
    versaoInventario: number;
    onMudou: () => void;
}

export default function ProdutosAdminPanel({ versaoInventario, onMudou }: ProdutosPainelProps) {
    const { produtos, carregando, erro, setVersao } = useProdutosAdmin(versaoInventario);
    const [modoModal, setModoModal] = useState<"form" | "excluir" | null>(null);
    const [produtoSelecionado, setProdutoSelecionado] = useState<ProdutoAdmin | null>(null);
    const router = useRouter();

    const totalAtivos = produtos.filter((p) => p.disponivel).length;

    const fecharModal = () => {
        setModoModal(null);
        setProdutoSelecionado(null);
    };

    const recarregar = () => {
        setVersao((v) => v + 1);
        onMudou();
    };

    const abrirCriar = () => {
        setProdutoSelecionado(null);
        setModoModal("form");
    };

    const abrirEditar = (produto: ProdutoAdmin) => {
        setProdutoSelecionado(produto);
        setModoModal("form");
    };

    const abrirExcluir = (produto: ProdutoAdmin) => {
        setProdutoSelecionado(produto);
        setModoModal("excluir");
    };

    async function handleToggleStatus(produto: ProdutoAdmin) {
        const ok = await toggleStatusProduto(produto, router);
        if (ok) recarregar();
    }

    async function handleDeleteProduto() {
        if (!produtoSelecionado) return;
        const ok = await DeleteProduto(produtoSelecionado, router);
        if (ok) {
            recarregar();
            fecharModal();
        }
    }

    let conteudoModal;
    if (modoModal === "excluir" && produtoSelecionado) {
        conteudoModal = (
        <ConfirmarAlteracoes onCancelar={fecharModal} is_exclusao={true} onConfirmar={handleDeleteProduto}>
            <h2 className={confirmarTextoClasses}>
                Tem certeza que deseja excluir <span className={destaqueClasses}>{produtoSelecionado.nome}</span>?
            </h2>
        </ConfirmarAlteracoes>
        );
    } else if (modoModal === "form") {
        conteudoModal = (
            <ProdutoForm
                key={produtoSelecionado?.id ?? "novo"}
                produtoInicial={produtoSelecionado}
                versaoInventario={versaoInventario}
                onSalvo={() => {
                fecharModal();
                recarregar();
                }}
            />
        );
    }

    return (
        <section className={painelClasses}>
            <header className={cabecalhoClasses}>
                <div className={tituloWrapperClasses}>
                    <div className={tituloLinhaClasses}>
                        <h2 className={tituloClasses}>Produtos</h2>
                        {!carregando && !erro && <span className={contadorClasses}>{produtos.length}</span>}
                    </div>
                    {!carregando && !erro && produtos.length > 0 && (
                        <p className={subtituloClasses}>
                        {totalAtivos} {totalAtivos === 1 ? "ativo" : "ativos"} no cardápio
                        </p>
                    )}
                </div>

                <button type="button" onClick={abrirCriar} className={botaoAdicionarClasses}>
                    <Plus size={16} aria-hidden="true" />
                    Adicionar produto
                </button>
            </header>

            <ProdutosCard
                carregando={carregando}
                erro={erro !== null}
                produtos={produtos}
                onEditar={abrirEditar}
                onExcluir={abrirExcluir}
                onToggleDisponivel={handleToggleStatus}
            />

            <ModalMoldura onFechar={fecharModal} aberto={modoModal !== null}>
                {conteudoModal}
            </ModalMoldura>
        </section>
    );
}
