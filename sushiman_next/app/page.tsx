"use client";

import Produtos from "@/components/organisms/Produtos";
import Link from "next/link";

export default function Home(){

  return(
    <div>
      <h1>Sushi João</h1>

      <h2>
        Aqui será o catálogo de produtos do sushiman
      </h2>

      <p>
        <Link href={'/login/'} className="text-salmao">Fazer Login</Link>
      </p>
      <p>
        <Link href={'/cadastro/'} className="text-salmao">Criar Conta</Link>
      </p>

      <Produtos/>

    </div>
  );
}
