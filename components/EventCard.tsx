import { Calendar, MapPin, ExternalLink } from "lucide-react";
import type { Evento } from "@/lib/types";
import { CATEGORIA_BADGE } from "@/lib/categorias";
import { formatarData } from "@/lib/datas";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1507992781348-310259076fe0?auto=format&fit=crop&w=1200&q=70";

export default function EventCard({ evento }: { evento: Evento }) {
  const dataLegivel = formatarData(evento.dataISO, evento.dataTexto);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-grafite/5 transition-transform duration-200 hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden bg-areia">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={evento.imagem || FALLBACK_IMG}
          alt={`Imagem do evento: ${evento.titulo}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur ${CATEGORIA_BADGE[evento.categoria]}`}
        >
          {evento.categoria}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-base font-bold leading-snug text-grafite line-clamp-2">
          {evento.titulo}
        </h3>

        <dl className="mt-3 space-y-1.5 text-sm text-grafite/70">
          <div className="flex items-center gap-2">
            <Calendar size={15} className="shrink-0 text-mar" aria-hidden />
            <dd>{dataLegivel}</dd>
          </div>
          {evento.local && (
            <div className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-coral" aria-hidden />
              <dd className="line-clamp-1">{evento.local}</dd>
            </div>
          )}
        </dl>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-grafite/5 pt-3">
          <span className="text-xs text-grafite/50">
            Fonte:{" "}
            <a
              href={evento.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-mar underline-offset-2 hover:underline"
            >
              {evento.fonte}
            </a>
          </span>
          <a
            href={evento.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-mar/10 px-3 py-1.5 text-xs font-semibold text-mar transition-colors hover:bg-mar hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-mar"
          >
            Saiba mais <ExternalLink size={13} aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
