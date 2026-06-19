import Link from "next/link";
import { Waves, Heart } from "lucide-react";
import { SITE_NAME } from "@/lib/config";

export default function Footer() {
  const ano = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-grafite/10 bg-grafite text-areia">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <Waves size={20} className="text-turquesa" aria-hidden />
            {SITE_NAME}
          </div>
          <p className="mt-2 text-sm text-areia/70">
            Agenda, espaços e galeria cultural de Florianópolis, reunidos em um
            só lugar — de graça.
          </p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-turquesa">
            Navegue
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-areia/80">
            <li><Link className="hover:text-white" href="/agenda">Agenda de eventos</Link></li>
            <li><Link className="hover:text-white" href="/espacos">Espaços culturais</Link></li>
            <li><Link className="hover:text-white" href="/galeria">Galeria de imagens</Link></li>
            <li><Link className="hover:text-white" href="/sobre">Sobre o projeto</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-turquesa">
            Sobre
          </h2>
          <p className="mt-3 text-sm text-areia/80">
            Projeto de extensão universitária — difusão cultural.
          </p>
          <p className="mt-2 text-xs text-areia/60">
            Os eventos são agregados de fontes públicas, com crédito e link para
            o site original.
          </p>
        </div>
      </div>

      <div className="border-t border-areia/10">
        <p className="mx-auto flex max-w-6xl items-center justify-center gap-1.5 px-4 py-4 text-center text-xs text-areia/60">
          © {ano} {SITE_NAME}. Feito com
          <Heart size={12} className="text-coral" aria-label="amor" />
          em Floripa — Projeto de extensão universitária.
        </p>
      </div>
    </footer>
  );
}
