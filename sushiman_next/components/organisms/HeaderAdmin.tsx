"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    {href: "/admin/inventory", label: "Inventario"},
    {href: "/admin/finance", label: "Financeiro"},
    {href: "/admin", label: "Home"},
    {href: "/admin/users", label: "Usuario"},
    {href: "/admin/patch_notes", label: "Patch Notes"},
];

export default function HeaderAdmin(){
    const header = "sticky top-0 z-50 w-full bg-preto-principal border-b border-salmao/60 shadow-lg shadow-black/40";
    const nav = "mx-auto max-w-6xl px-4 py-3";
    const section = "flex flex-wrap items-center justify-center gap-1 sm:gap-3 md:gap-6";
    const link_style = "rounded-md px-3 py-1.5 text-sm sm:text-base font-medium text-branco-fontes transition-colors duration-200 hover:bg-salmao/10 hover:text-salmao focus-visible:outline focus-visible:outline-1 focus-visible:outline-salmao"
    const link_atual_highlight = "text-salmao focus-visible:outline focus-visible:outline-1 focus-visible:outline-salmao"

    const path_name = usePathname();


    return(
        <header className={header}>
            <nav className={nav}>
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
            </nav>
        </header>
    );
}