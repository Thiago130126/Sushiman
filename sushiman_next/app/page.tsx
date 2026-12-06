"use client";

import VersionProject from "@/components/atoms/Version";
import Link from "next/link";
import { toast } from 'sonner';

export default function Home(){

  return(
    <div>
      <h1>Projeto do Sushiman Configurado</h1>

      <h2>
        Aqui será o catálogo de produtos do sushiman
      </h2>

      {<VersionProject/>}

      <button onClick={() => toast.success("Toaster funcionando")}>
        Testar toaster
      </button>

      <h3>No momento você pode acessar as rotas:</h3>

      <p><Link href={'/login'}>Login</Link></p>
      <p><Link href={'/admin'}>Admin</Link></p>
      <p><Link href={'/cadastro'}>Cadastro</Link></p>
    </div>
  );
}
