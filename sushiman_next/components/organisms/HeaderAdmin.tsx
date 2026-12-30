"use client";

import Logout from "@/hooks/auth/Logout";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";

const links = [
    {href: "/admin/inventory", label: "Inventario"},
    {href: "/admin/finance", label: "Financeiro"},
    {href: "/admin", label: "Home"},
    {href: "/admin/users", label: "Usuario"},
    {href: "/admin/patch_notes", label: "Patch Notes"},
];

export default function HeaderAdmin(){
    const router = useRouter();

    const header = "sticky top-0 z-50 w-full bg-preto-principal border-b border-salmao/60 shadow-lg shadow-black/40";
    const nav = "grid grid-cols-[1fr_auto_1fr] mx-auto max-w-6xl px-4 py-3";
    const section = "flex flex-wrap items-center justify-center gap-1 sm:gap-3 md:gap-6";
    const link_style = "rounded-md px-3 py-1.5 text-sm sm:text-base font-medium text-branco-fontes transition-colors duration-200 hover:bg-salmao/10 hover:text-salmao focus-visible:outline focus-visible:outline-1 focus-visible:outline-salmao"
    const link_atual_highlight = "text-salmao focus-visible:outline focus-visible:outline-1 focus-visible:outline-salmao"
    const div_button = "flex items-center";
    const botao = "inline-flex items-center gap-2 rounded-md bg-salmao px-4 py-2 text-sm font-semibold hover:cursor-pointer text-preto-principal transition-all duration-200 hover:brightness-110 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salmao";

    const path_name = usePathname();

    const handleLogout = async () => {
        const ok = await Logout();
        if(ok){
            toast.success("Usuário deslogado com sucesso");
            router.push("/");
        }else{
            toast.error("Falha ao sair da conta");
        }
    }

    return(
        <header className={header}>
            <nav className={nav}>
                <div className={`${div_button} justify-self-start`}>
                    <Link href={"/"} className={botao}>
                        Voltar ao Site
                    </Link>
                </div>
                <section className={section}>
                    {links.map((link) => {
                        let ativo = false;
                        if(link.href === path_name){
                            ativo = true
                        }
                        return(
                            <Link
                            href={link.href}
                            key={link.href}
                            className={`${link_style} ${ativo ? link_atual_highlight : ""}`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </section>
                <div className={`${div_button} justify-self-end`}>
                    <button className={botao} onClick={handleLogout}>
                        Sair
                    </button>
                </div>
            </nav>
        </header>
    );
}