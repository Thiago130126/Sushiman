import ButtonSalvar from "@/components/atoms/ButtonSalvar";
import { PatchNotePOSTForm, usePatchNoteForm } from "@/hooks/patch_notes/usePatchNoteForm";
import { PatchNote } from "@/types/pacth_note";
import { useRouter } from "next/navigation";

interface PatchNoteFormProps{
    onCriado: () => void;
    patchInicial: PatchNote;
}

export default function PatchNoteForm({ onCriado, patchInicial }: PatchNoteFormProps){
    const {
        title, setTitle,
        body, setBody,
        showModal, setShowModal,
        version, setVersion,
        erros, setErros,
        publishedAt, setPublishedAt
    } = usePatchNoteForm({patchInicial});
    const router = useRouter();

    const container = "w-full";
    const form = "flex flex-col gap-10";
    const campos = "flex flex-col gap-6";
    const linha_topo = "grid grid-cols-1 gap-6 sm:grid-cols-[1fr_10rem]";
    const campo = "flex flex-col gap-2";
    const texto_label = "text-sm font-medium text-branco-fontes";
    const input = "w-full rounded-md border border-salmao/20 bg-preto-principal px-4 py-3 text-base text-branco-precos placeholder:text-branco-fontes/40 transition-colors duration-200 hover:border-salmao/40 focus:border-salmao focus:outline-none focus:ring-2 focus:ring-salmao/30";
    const input_versao = `${input} font-mono`;
    const textarea = `${input} min-h-48 resize-y leading-relaxed`;
    const erro = "text-sm text-red-400";

    const toggle_label = "flex cursor-pointer items-center justify-between gap-4 rounded-md border border-salmao/20 bg-preto-principal px-4 py-3 transition-colors hover:border-salmao/40";
    const toggle_textos = "flex flex-col gap-0.5";
    const toggle_dica = "text-xs text-branco-fontes/50";
    const toggle_trilho = "relative h-6 w-11 shrink-0 rounded-full bg-branco-fontes/15 transition-colors duration-200 peer-checked:bg-salmao peer-focus-visible:ring-2 peer-focus-visible:ring-salmao/40 after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-branco-fontes after:shadow after:transition-transform after:duration-200 after:content-[''] peer-checked:after:translate-x-5";


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const patch = {
            "title": title,
            "body": body,
            "show_modal": showModal,
            "version": version,
            "published_at": publishedAt === "" ? null : publishedAt
        }

        setErros({});
        const dados = await PatchNotePOSTForm({patch, router, patchInicial});
        if(dados){
            setErros(dados);
            return;
        }

        onCriado();
    };  

    return (
        <div className={container}>
            <form className={form} onSubmit={handleSubmit}>
                <div className={campos}>
                    <div className={linha_topo}>
                        <label htmlFor="title" className={campo}>
                            <span className={texto_label}>Título</span>
                            <input type="text" id="title" name="title" placeholder="ex: Novo cardápio de temakis"
                                value={title} onChange={(e) => setTitle(e.target.value)} className={input} />
                            {erros.title && <p className={erro}>{erros.title[0]}</p>}
                        </label>

                        <label htmlFor="version" className={campo}>
                            <span className={texto_label}>Versão</span>
                            <input type="text" id="version" name="version" placeholder="1.0.0"
                                value={version} onChange={(e) => setVersion(e.target.value)} className={input_versao} />
                            {erros.version && <p className={erro}>{erros.version[0]}</p>}
                        </label>
                    </div>

                    <label htmlFor="body" className={campo}>
                        <span className={texto_label}>Texto do patch</span>
                        <textarea id="body" name="body" placeholder="Descreva o que mudou nesta versão..."
                            value={body} onChange={(e) => setBody(e.target.value)} className={textarea} />
                        {erros.body && <p className={erro}>{erros.body[0]}</p>}
                    </label>

                    <label htmlFor="published_at" className={campo}>
                        <span className={texto_label}>Data de Publicação</span>
                        <input type="date" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)}
                        name="published_at" id="published_at" className={input}/>
                    </label>

                    <label htmlFor="show_modal" className={toggle_label}>
                        <span className={toggle_textos}>
                            <span className={texto_label}>Abrir modal</span>
                            <span className={toggle_dica}>Exibe este patch para os usuários ao entrarem no site</span>
                        </span>
                        <input type="checkbox" id="show_modal" name="show_modal" className="peer sr-only"
                            checked={showModal} onChange={(e) => setShowModal(e.target.checked)} />
                        <span className={toggle_trilho} aria-hidden="true" />
                    </label>
                </div>

                <ButtonSalvar>Salvar</ButtonSalvar>
            </form>
        </div>
    );
}