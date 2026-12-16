"use client";

import PatchNotesFeed from "@/components/organisms/PatchNotesFeed";

export default function PatchNotesPainelAdmin() {
    const pagina = "mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10";

    return (
        <div className={pagina}>
            <PatchNotesFeed />
        </div>
    );
}
