import { MapPin, Navigation } from "lucide-react";
import type { Espaco } from "@/lib/types";

export default function SpaceCard({ espaco }: { espaco: Espaco }) {
  return (
    <article className="flex flex-col rounded-2xl bg-white p-5 shadow-card ring-1 ring-grafite/5 transition-transform duration-200 hover:-translate-y-1">
      <span className="w-fit rounded-full bg-turquesa/15 px-2.5 py-1 text-xs font-semibold text-turquesa ring-1 ring-turquesa/30">
        {espaco.tipo}
      </span>

      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-grafite">
        {espaco.nome}
      </h3>

      <p className="mt-2 flex-1 text-sm text-grafite/70">{espaco.descricao}</p>

      <p className="mt-3 flex items-start gap-2 text-sm text-grafite/60">
        <MapPin size={15} className="mt-0.5 shrink-0 text-coral" aria-hidden />
        {espaco.endereco}
      </p>

      <a
        href={espaco.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-mar px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-mar/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mar"
      >
        <Navigation size={15} aria-hidden /> Ver no Google Maps
      </a>
    </article>
  );
}
