import HeaderAdmin from "@/components/organisms/HeaderAdmin";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return(
        <div>
            <HeaderAdmin/>
            {children}
        </div>
    );
}