"use client";

import { useCallback, useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export type Imagem = { src: string; legenda: string };

export default function GalleryClient({ imagens }: { imagens: Imagem[] }) {
  const [aberta, setAberta] = useState<number | null>(null);

  const fechar = useCallback(() => setAberta(null), []);
  const anterior = useCallback(
    () => setAberta((i) => (i === null ? i : (i - 1 + imagens.length) % imagens.length)),
    [imagens.length],
  );
  const proxima = useCallback(
    () => setAberta((i) => (i === null ? i : (i + 1) % imagens.length)),
    [imagens.length],
  );

  // Navegação por teclado no lightbox (Esc, ← →) — acessibilidade.
  useEffect(() => {
    if (aberta === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      else if (e.key === "ArrowLeft") anterior();
      else if (e.key === "ArrowRight") proxima();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // trava o scroll de fundo
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [aberta, fechar, anterior, proxima]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {imagens.map((img, i) => (
          <button
            key={`${img.src}-${i}`}
            type="button"
            onClick={() => setAberta(i)}
            className="group relative aspect-square overflow-hidden rounded-2xl bg-areia shadow-card ring-1 ring-grafite/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mar"
            aria-label={`Ampliar imagem: ${img.legenda}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.legenda}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-grafite/80 to-transparent p-2 text-left text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
              {img.legenda}
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox (CSS/estado, sem libs pesadas) */}
      {aberta !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-grafite/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={imagens[aberta].legenda}
          onClick={fechar}
        >
          <button
            type="button"
            onClick={fechar}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            aria-label="Fechar (Esc)"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              anterior();
            }}
            className="absolute left-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-6"
            aria-label="Imagem anterior (seta esquerda)"
          >
            <ChevronLeft size={28} />
          </button>

          <figure className="max-h-[85vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagens[aberta].src}
              alt={imagens[aberta].legenda}
              className="mx-auto max-h-[80vh] w-auto rounded-2xl object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {imagens[aberta].legenda} · {aberta + 1}/{imagens.length}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              proxima();
            }}
            className="absolute right-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-6"
            aria-label="Próxima imagem (seta direita)"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </>
  );
}
