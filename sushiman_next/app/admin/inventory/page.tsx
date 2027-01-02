"use client";

import IngredientePanel from "@/components/organisms/IngredientePanel";
import EntradaEstoquePanel from "@/components/organisms/EntradaEstoquePanel";
import { useState } from "react";
import ReceitasPanel from "@/components/organisms/ReceitasPanel";
import PerdasPanel from "@/components/organisms/PerdasPanel";
import ProdutosAdminPanel from "@/components/organisms/ProdutosAdminPanel";

export default function InventoryPainelAdmin() {
  const painel = "mx-auto max-w-6xl px-4 py-6 sm:py-8 flex flex-col gap-6";

  const [versaoInventario, setVersaoInventario] = useState(0);

  return (
    <div className={painel}>
      <IngredientePanel versaoInventario={versaoInventario} onMudou={() => setVersaoInventario((v) => v + 1)}/>
      <EntradaEstoquePanel versaoInventario={versaoInventario} onMudou={() => setVersaoInventario((v) => v + 1)}/>
      <PerdasPanel versaoInventario={versaoInventario} onMudou={() => setVersaoInventario((v) => v + 1)}/>
      <ReceitasPanel versaoInventario={versaoInventario} onMudou={() => setVersaoInventario((v) => v + 1)}/>
      <ProdutosAdminPanel versaoInventario={versaoInventario} onMudou={() => setVersaoInventario((v) => v + 1)}/>
    </div>
  );
}