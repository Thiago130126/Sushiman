"use client";

import HeaderAdmin from "@/components/organisms/HeaderAdmin";
import { api } from "@/utils/api-client";
import { useEffect, useState } from "react";
import { User } from "@/types/user";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [http, setHttp] = useState(0);

    useEffect(() => {
        const getUser = async () => {
            const request = await api.get("accounts/profile/me/");
            const user = await request.json();
            setUser(user);
            setHttp(request.status);

        }
        getUser();
    }, []);

    return(
        <div>
            <HeaderAdmin/>
            {children}
        </div>
    );
}