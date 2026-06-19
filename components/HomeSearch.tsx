"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";

export default function HomeSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");

  function buscar(e: React.FormEvent) {
    e.preventDefault();
    const termo = q.trim();
    router.push(termo ? `/agenda?q=${encodeURIComponent(termo)}` : "/agenda");
  }

  return (
    <form
      onSubmit={buscar}
      className="mx-auto flex w-full max-w-xl flex-col gap-2 sm:flex-row"
    >
      <label className="relative flex-1">
        <span className="sr-only">Buscar eventos culturais</span>
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-grafite/40"
          aria-hidden
        />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar shows, feiras, exposições..."
          className="w-full rounded-full border border-white/40 bg-white/95 py-3 pl-11 pr-4 text-grafite shadow-card placeholder:text-grafite/40 focus:outline-none focus:ring-2 focus:ring-coral"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3 font-semibold text-white shadow-card transition-colors hover:bg-coral/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <SlidersHorizontal size={18} aria-hidden /> Ver agenda
      </button>
    </form>
  );
}
