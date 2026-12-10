import IngredientePanel from "@/components/organisms/IngredientePanel";

export default function InventoryPainelAdmin(){
    const painel = "mx-auto max-w-6xl px-4 py-6 sm:py-8 flex flex-col gap-6";
    
    return(
        <div className={painel}>
            <IngredientePanel/>
        </div>
    );
}