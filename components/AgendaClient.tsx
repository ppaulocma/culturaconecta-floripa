"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, CalendarX } from "lucide-react";
import type { Categoria, Evento } from "@/lib/types";
import { CATEGORIAS } from "@/lib/types";
import EventCard from "./EventCard";

type Filtro = "Todas" | Categoria;
const OPCOES: Filtro[] = ["Todas", ...CATEGORIAS];

export default function AgendaClient({ eventos }: { eventos: Evento[] }) {
  const [categoria, setCategoria] = useState<Filtro>("Todas");
  const [busca, setBusca] = useState("");

  // Lê o ?q= da Home no client (export-safe: não usa searchParams no server).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setBusca(q);
  }, []);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return eventos.filter((e) => {
      const okCat = categoria === "Todas" || e.categoria === categoria;
      const okBusca =
        !termo ||
        [e.titulo, e.local, e.fonte, e.categoria]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(termo);
      return okCat && okBusca;
    });
  }, [eventos, categoria, busca]);

  return (
    <div>
      {/* Controles: busca + filtro por categoria */}
      <div className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-grafite/5">
        <label className="relative block">
          <span className="sr-only">Buscar eventos</span>
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-grafite/40"
            aria-hidden
          />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por título, local ou fonte..."
            className="w-full rounded-xl border border-grafite/15 bg-areia/40 py-2.5 pl-10 pr-3 text-grafite placeholder:text-grafite/40 focus:border-mar focus:outline-none focus:ring-2 focus:ring-mar/30"
          />
        </label>

        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-grafite/70">
            <SlidersHorizontal size={15} aria-hidden /> Filtrar por categoria
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtro por categoria">
            {OPCOES.map((op) => {
              const ativo = categoria === op;
              return (
                <button
                  key={op}
                  type="button"
                  onClick={() => setCategoria(op)}
                  aria-pressed={ativo}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mar ${
                    ativo
                      ? "bg-mar text-white"
                      : "bg-areia/60 text-grafite hover:bg-mar/10 hover:text-mar"
                  }`}
                >
                  {op}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contador */}
      <p className="mt-6 text-sm text-grafite/60">
        {filtrados.length}{" "}
        {filtrados.length === 1 ? "evento encontrado" : "eventos encontrados"}
        {categoria !== "Todas" && ` em "${categoria}"`}
      </p>

      {/* Lista */}
      {filtrados.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((evento) => (
            <EventCard key={evento.id} evento={evento} />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl bg-white py-16 text-center shadow-card ring-1 ring-grafite/5">
          <CalendarX size={40} className="text-grafite/30" aria-hidden />
          <p className="font-display text-lg font-semibold text-grafite">
            Nenhum evento encontrado
          </p>
          <p className="max-w-sm text-sm text-grafite/60">
            Tente outra categoria ou limpe a busca para ver toda a agenda.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoria("Todas");
              setBusca("");
            }}
            className="mt-1 rounded-full bg-mar px-4 py-2 text-sm font-semibold text-white hover:bg-mar/90"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  );
}
