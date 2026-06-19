"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Waves } from "lucide-react";
import { SITE_NAME } from "@/lib/config";

const LINKS = [
  { href: "/", label: "Início" },
  { href: "/agenda", label: "Agenda" },
  { href: "/espacos", label: "Espaços" },
  { href: "/galeria", label: "Galeria" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export default function Navbar() {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();

  const isAtivo = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-grafite/10 bg-areia/90 backdrop-blur supports-[backdrop-filter]:bg-areia/75">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo textual */}
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg font-bold text-grafite"
          onClick={() => setAberto(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-mar text-white">
            <Waves size={20} aria-hidden />
          </span>
          <span>
            Cultura<span className="text-mar">Conecta</span>{" "}
            <span className="text-turquesa">Floripa</span>
          </span>
        </Link>

        {/* Links desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  isAtivo(l.href)
                    ? "bg-mar text-white"
                    : "text-grafite hover:bg-mar/10 hover:text-mar"
                }`}
                aria-current={isAtivo(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Botão hambúrguer mobile */}
        <button
          type="button"
          className="rounded-lg p-2 text-grafite hover:bg-mar/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-mar md:hidden"
          onClick={() => setAberto((v) => !v)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
        >
          {aberto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Menu mobile */}
      {aberto && (
        <ul className="space-y-1 border-t border-grafite/10 bg-areia px-4 pb-4 pt-2 md:hidden">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setAberto(false)}
                className={`block rounded-lg px-3 py-2 text-base font-medium ${
                  isAtivo(l.href)
                    ? "bg-mar text-white"
                    : "text-grafite hover:bg-mar/10 hover:text-mar"
                }`}
                aria-current={isAtivo(l.href) ? "page" : undefined}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
