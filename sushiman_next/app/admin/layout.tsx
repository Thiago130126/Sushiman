"use client";

import HeaderAdmin from "@/components/organisms/HeaderAdmin";
import { api } from "@/utils/api-client";
import { useEffect, useState } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState();

    useEffect(() => {
        const getUser = async () => {
            const request = await api.get("accounts/profile/me/");
            const user = await request.json();
            setUser(<pre>{JSON.stringify(user, null, 2)}</pre>);
            if(request.status !== 200){
                setUser(request.status);
            }
        }
        getUser();
    }, []);

    return(
        <div>
            <HeaderAdmin/>
            {children}
            <div>
                {user}
            </div>
        </div>
    );
}