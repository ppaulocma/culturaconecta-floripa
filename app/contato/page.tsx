import type { Metadata } from "next";
import { Mail } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com o CulturaConecta Floripa: dúvidas, sugestões, parcerias ou cadastro do seu evento na agenda.",
};

export default function ContatoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <header className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mar/10 px-3 py-1 text-sm font-semibold text-mar">
          <Mail size={15} aria-hidden /> Contato
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-grafite sm:text-4xl">
          Fale com a gente
        </h1>
        <p className="mt-2 text-grafite/60">
          Tem um evento para divulgar ou uma sugestão? Use o formulário abaixo.
        </p>
      </header>

      <ContactForm />
    </div>
  );
}
