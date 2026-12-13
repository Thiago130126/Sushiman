import UserPanel from "@/components/organisms/UsersPanel"

export default function UsersPainelAdmin(){
    const painel = "mx-auto max-w-7xl px-4 py-6 sm:py-8 flex flex-col gap-6";

    return(
        <div className={painel}>
            <UserPanel/>
        </div>
    );
}