"use client";

import HeaderAdmin from "@/components/organisms/HeaderAdmin";
import useAdminLayout from "@/hooks/auth/useAdminLayout";
import LoadingPage from "@/components/pages/Loading";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, carregando, erro, naoAutorizado } = useAdminLayout();
    const router = useRouter();

    useEffect(() => {
        if (naoAutorizado) {
            router.push("/");
        }
    }, [naoAutorizado, router]);

    return (
        <div>
            <HeaderAdmin />

            {children}

            {carregando && (
                <div className="fixed inset-0 z-60">
                    <LoadingPage/>
                </div>
            )}
        </div>
    );
}