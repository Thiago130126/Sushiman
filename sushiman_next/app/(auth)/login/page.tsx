import LoginForm from "@/components/molecules/forms/LoginForm";

export default function LoginPage() {
    const pagina = "flex min-h-screen items-center justify-center bg-preto-principal px-4 py-10";
    const container = "flex w-full max-w-sm flex-col items-center gap-8";
    const cabecalho = "flex flex-col items-center gap-2 text-center";
    const titulo = "text-3xl sm:text-4xl font-bold text-branco-fontes";
    const destaque = "h-0.5 w-12 rounded-full bg-salmao";

    return (
        <div className={pagina}>
        <div className={container}>
            <div className={cabecalho}>
            <h1 className={titulo}>Login</h1>
            <span className={destaque} />
            </div>

            <LoginForm />
        </div>
        </div>
    );
}
