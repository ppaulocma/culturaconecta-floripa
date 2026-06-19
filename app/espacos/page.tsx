import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import SpaceCard from "@/components/SpaceCard";
import { getEspacos } from "@/lib/dados";

export const metadata: Metadata = {
  title: "Espaços culturais",
  description:
    "Diretório de espaços culturais de Florianópolis: teatros, museus, centros culturais e mais, com endereço e link no Google Maps.",
};

export default function EspacosPage() {
  const espacos = getEspacos();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-turquesa/15 px-3 py-1 text-sm font-semibold text-turquesa">
          <Building2 size={15} aria-hidden /> Diretório cultural
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-grafite sm:text-4xl">
          Espaços culturais de Florianópolis
        </h1>
        <p className="mt-2 max-w-2xl text-grafite/60">
          Teatros, museus e centros culturais para visitar na Ilha da Magia.
          Clique em &ldquo;Ver no Google Maps&rdquo; para chegar até lá.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {espacos.map((espaco) => (
          <SpaceCard key={espaco.id} espaco={espaco} />
        ))}
      </div>
    </div>
  );
}
