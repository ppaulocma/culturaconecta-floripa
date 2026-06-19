import type { Metadata } from "next";
import { Images } from "lucide-react";
import GalleryClient, { type Imagem } from "@/components/GalleryClient";
import { getImagensEventos } from "@/lib/dados";

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Galeria de imagens da cena cultural de Florianópolis — eventos, espaços e paisagens da Ilha.",
};

// Imagens livres do Unsplash para enriquecer a galeria com a vibe de Floripa.
const EXTRAS: Imagem[] = [
  {
    src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=70",
    legenda: "Show ao vivo",
  },
  {
    src: "https://images.unsplash.com/photo-1499364615650-ec38552f4f34?auto=format&fit=crop&w=1200&q=70",
    legenda: "Plateia em festival",
  },
  {
    src: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=70",
    legenda: "Galeria de arte",
  },
  {
    src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=70",
    legenda: "Apresentação de dança",
  },
  {
    src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=70",
    legenda: "Público de show",
  },
  {
    src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200&q=70",
    legenda: "Feira de artesanato",
  },
  {
    src: "https://images.unsplash.com/photo-1507924538820-ede94a04019d?auto=format&fit=crop&w=1200&q=70",
    legenda: "Roda de música",
  },
  {
    src: "https://images.unsplash.com/photo-1524439230927-49532f3f57df?auto=format&fit=crop&w=1200&q=70",
    legenda: "Praia de Florianópolis",
  },
];

export default function GaleriaPage() {
  // Dedup por src: imagens dos eventos primeiro, depois as extras.
  const vistos = new Set<string>();
  const imagens: Imagem[] = [...getImagensEventos(), ...EXTRAS].filter((img) => {
    if (vistos.has(img.src)) return false;
    vistos.add(img.src);
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/10 px-3 py-1 text-sm font-semibold text-coral">
          <Images size={15} aria-hidden /> Galeria
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-grafite sm:text-4xl">
          A cultura de Floripa em imagens
        </h1>
        <p className="mt-2 max-w-2xl text-grafite/60">
          Clique em qualquer foto para ampliar. Use as setas do teclado para
          navegar e Esc para fechar.
        </p>
      </header>

      <GalleryClient imagens={imagens} />
    </div>
  );
}
