"use client";

import { useState } from "react";
import { Send, CheckCircle2, CalendarPlus, Mail, User, MessageSquare } from "lucide-react";

const MENSAGEM_EVENTO =
  "Olá! Gostaria de cadastrar um evento na agenda do CulturaConecta Floripa.\n\n" +
  "• Nome do evento:\n• Data e horário:\n• Local:\n• Categoria:\n• Link com mais informações:\n";

export default function ContactForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [toast, setToast] = useState(false);

  function preencherEvento() {
    setMensagem(MENSAGEM_EVENTO);
    // leva o foco para o formulário no mobile
    document.getElementById("campo-mensagem")?.focus();
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Somente front: não há envio real.
    setToast(true);
    setNome("");
    setEmail("");
    setMensagem("");
    window.setTimeout(() => setToast(false), 4000);
  }

  return (
    <div className="relative">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-grafite/70">
          Dúvidas, sugestões ou parcerias? Fale com a gente.
        </p>
        <button
          type="button"
          onClick={preencherEvento}
          className="inline-flex items-center gap-1.5 rounded-full bg-coral px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-coral/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral"
        >
          <CalendarPlus size={16} aria-hidden /> Cadastrar meu evento
        </button>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl bg-white p-6 shadow-card ring-1 ring-grafite/5"
        noValidate
      >
        <div>
          <label htmlFor="campo-nome" className="mb-1 block text-sm font-medium text-grafite">
            Nome
          </label>
          <div className="relative">
            <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-grafite/40" aria-hidden />
            <input
              id="campo-nome"
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Seu nome"
              className="w-full rounded-xl border border-grafite/15 bg-areia/40 py-2.5 pl-9 pr-3 text-grafite placeholder:text-grafite/40 focus:border-mar focus:outline-none focus:ring-2 focus:ring-mar/30"
            />
          </div>
        </div>

        <div>
          <label htmlFor="campo-email" className="mb-1 block text-sm font-medium text-grafite">
            E-mail
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-grafite/40" aria-hidden />
            <input
              id="campo-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              className="w-full rounded-xl border border-grafite/15 bg-areia/40 py-2.5 pl-9 pr-3 text-grafite placeholder:text-grafite/40 focus:border-mar focus:outline-none focus:ring-2 focus:ring-mar/30"
            />
          </div>
        </div>

        <div>
          <label htmlFor="campo-mensagem" className="mb-1 block text-sm font-medium text-grafite">
            Mensagem
          </label>
          <div className="relative">
            <MessageSquare size={16} className="absolute left-3 top-3 text-grafite/40" aria-hidden />
            <textarea
              id="campo-mensagem"
              required
              rows={6}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Escreva sua mensagem..."
              className="w-full rounded-xl border border-grafite/15 bg-areia/40 py-2.5 pl-9 pr-3 text-grafite placeholder:text-grafite/40 focus:border-mar focus:outline-none focus:ring-2 focus:ring-mar/30"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-mar px-5 py-3 font-semibold text-white transition-colors hover:bg-mar/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mar sm:w-auto"
        >
          <Send size={16} aria-hidden /> Enviar mensagem
        </button>
      </form>

      {/* Toast de confirmação (somente front) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-grafite px-5 py-3 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 size={18} className="text-turquesa" aria-hidden />
          Mensagem registrada — em breve entraremos em contato.
        </div>
      )}
    </div>
  );
}
