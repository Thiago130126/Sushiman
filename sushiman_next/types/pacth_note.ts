export type PatchNote = {
    id: number, 
    title: string, 
    body: string, 
    published_at: string | null, 
    show_modal: boolean, 
    version: string, 
    status: "DF" | "PB", 
    author_email: string, 
    created_at: string
}

export type PatchNoteRegister = Pick<PatchNote, "title" | "version" | "body" | "show_modal" | "published_at">