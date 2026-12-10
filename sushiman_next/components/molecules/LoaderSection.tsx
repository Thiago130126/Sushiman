export default function LoaderSection(){
    const container = "flex flex-col items-center justify-center gap-12 py-16";

    return(
        <div className={container} role="status" aria-label="Carregando">
            <div className="honeycomb">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
            </div>
        </div>
    );
}