import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Images, Sparkles } from "lucide-react";
import HomeSearch from "@/components/HomeSearch";
import EventCard from "@/components/EventCard";
import SpaceCard from "@/components/SpaceCard";
import { getProximosEventos, getEspacos } from "@/lib/dados";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/config";

export default function Home() {
  const proximos = getProximosEventos(6);
  const destaques = getEspacos().slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-mar via-mar to-turquesa text-white">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_0,transparent_40%),radial-gradient(circle_at_80%_0,white_0,transparent_35%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-medium backdrop-blur">
            <Sparkles size={14} aria-hidden /> Cultura de Floripa, de graça
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-balance sm:text-5xl md:text-6xl">
            {SITE_NAME}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 text-balance">
            {SITE_TAGLINE}. Agenda de eventos, espaços culturais e galeria de
            imagens da Ilha da Magia — tudo reunido em um só lugar.
          </p>

          <div className="mt-8">
            <HomeSearch />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
            <Link
              href="/agenda"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-semibold text-mar transition-transform hover:scale-105"
            >
              <CalendarDays size={16} aria-hidden /> Ver agenda completa
            </Link>
            <Link
              href="/espacos"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-4 py-2 font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MapPin size={16} aria-hidden /> Espaços culturais
            </Link>
          </div>
        </div>

        {/* Onda decorativa */}
        <svg
          className="block w-full text-areia"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M0,32L48,37.3C96,43,192,53,288,53.3C384,53,480,43,576,37.3C672,32,768,32,864,40C960,48,1056,64,1152,64C1248,64,1344,48,1392,40L1440,32L1440,80L0,80Z"
          />
        </svg>
      </section>

      {/* PRÓXIMOS EVENTOS */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-grafite sm:text-3xl">
              Próximos eventos
            </h2>
            <p className="mt-1 text-grafite/60">
              O que está rolando de cultura na Ilha nas próximas datas.
            </p>
          </div>
          <Link
            href="/agenda"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-mar hover:underline sm:inline-flex"
          >
            Ver tudo <ArrowRight size={15} aria-hidden />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {proximos.map((evento) => (
            <EventCard key={evento.id} evento={evento} />
          ))}
        </div>

        <Link
          href="/agenda"
          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-mar hover:underline sm:hidden"
        >
          Ver agenda completa <ArrowRight size={15} aria-hidden />
        </Link>
      </section>

      {/* ESPAÇOS EM DESTAQUE */}
      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-grafite sm:text-3xl">
                Espaços culturais em destaque
              </h2>
              <p className="mt-1 text-grafite/60">
                Teatros, museus e centros culturais para conhecer em Floripa.
              </p>
            </div>
            <Link
              href="/espacos"
              className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-mar hover:underline sm:inline-flex"
            >
              Ver todos <ArrowRight size={15} aria-hidden />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destaques.map((espaco) => (
              <SpaceCard key={espaco.id} espaco={espaco} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA GALERIA */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <Link
          href="/galeria"
          className="group flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-grafite to-mar p-8 text-white shadow-card"
        >
          <div>
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
              <Images size={24} aria-hidden /> Galeria de imagens
            </h2>
            <p className="mt-1 text-white/80">
              Explore registros da cena cultural de Florianópolis.
            </p>
          </div>
          <ArrowRight
            size={28}
            className="shrink-0 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </Link>
      </section>
    </>
  );
}
