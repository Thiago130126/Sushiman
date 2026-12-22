import { api } from "@/utils/api-client";

export default async function Logout(){
    
    try{
        const response = await api.post("accounts/logout/");

        if(!response.ok){
            return false;
        }

        return true;
    }catch(e: unknown){
        console.error(e);
        return false;
    }
}