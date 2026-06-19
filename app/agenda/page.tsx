import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import AgendaClient from "@/components/AgendaClient";
import { getEventos } from "@/lib/dados";

export const metadata: Metadata = {
  title: "Agenda de eventos",
  description:
    "Agenda cultural completa de Florianópolis: música, teatro, exposições, feiras, cinema e mais. Filtre por categoria e busque por texto.",
};

export default function AgendaPage() {
  const eventos = getEventos();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mar/10 px-3 py-1 text-sm font-semibold text-mar">
          <CalendarDays size={15} aria-hidden /> Agenda cultural
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-grafite sm:text-4xl">
          O que fazer em Floripa
        </h1>
        <p className="mt-2 max-w-2xl text-grafite/60">
          Eventos agregados de fontes públicas da cidade. Cada card traz o
          crédito e o link para a fonte original.
        </p>
      </header>

      <AgendaClient eventos={eventos} />
    </div>
  );
}
