import type { Metadata } from "next";
import { Target, GraduationCap, Factory, Building, Lightbulb } from "lucide-react";
import QRBlock from "@/components/QRBlock";
import { SITE_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sobre o projeto",
  description:
    "O CulturaConecta Floripa é um projeto de extensão universitária para difusão cultural, alinhado aos ODS 4, 9 e 11.",
};

const ODS = [
  {
    numero: 4,
    titulo: "Educação de Qualidade",
    texto:
      "Amplia o acesso à informação cultural e à educação não formal, aproximando a população de eventos, museus e espaços de aprendizado.",
    Icon: GraduationCap,
    cor: "bg-coral",
  },
  {
    numero: 9,
    titulo: "Indústria, Inovação e Infraestrutura",
    texto:
      "Usa tecnologia web e automação (web scraping) para criar uma infraestrutura digital gratuita de divulgação cultural.",
    Icon: Factory,
    cor: "bg-mar",
  },
  {
    numero: 11,
    titulo: "Cidades e Comunidades Sustentáveis",
    texto:
      "Fortalece o patrimônio cultural da cidade e incentiva a participação da comunidade na vida cultural de Florianópolis.",
    Icon: Building,
    cor: "bg-turquesa",
  },
];

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mar/10 px-3 py-1 text-sm font-semibold text-mar">
          <Lightbulb size={15} aria-hidden /> Sobre
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-grafite sm:text-4xl">
          Sobre o {SITE_NAME}
        </h1>
      </header>

      <div className="space-y-4 rounded-2xl bg-white p-6 text-grafite/80 shadow-card ring-1 ring-grafite/5 sm:p-8">
        <p className="flex items-start gap-2">
          <Target size={20} className="mt-1 shrink-0 text-coral" aria-hidden />
          <span>
            O <strong>{SITE_NAME}</strong> é um portal gratuito e responsivo que
            reúne, em um único lugar, a <strong>agenda de eventos</strong>, o{" "}
            <strong>diretório de espaços culturais</strong> e uma{" "}
            <strong>galeria de imagens</strong> da cena cultural de
            Florianópolis (SC).
          </span>
        </p>
        <p>
          Nossa finalidade é a <strong>difusão cultural</strong>: facilitar o
          acesso da população à programação da cidade, dar visibilidade a
          artistas e espaços, e estimular a participação na vida cultural da
          Ilha. Os eventos são <strong>agregados de fontes públicas</strong>,
          sempre com crédito e link para o site original — nunca copiamos o
          conteúdo integral.
        </p>
        <p>
          É um <strong>projeto de extensão universitária</strong>, sem fins
          lucrativos, construído com tecnologias web modernas e publicado em
          hospedagem estática gratuita.
        </p>
      </div>

      {/* ODS */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-grafite">
          Objetivos de Desenvolvimento Sustentável (ODS)
        </h2>
        <p className="mt-1 text-grafite/60">
          O projeto contribui diretamente com três ODS da Agenda 2030 da ONU:
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {ODS.map(({ numero, titulo, texto, Icon, cor }) => (
            <div
              key={numero}
              className="flex flex-col rounded-2xl bg-white p-5 shadow-card ring-1 ring-grafite/5"
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-xl ${cor} text-white`}
              >
                <Icon size={24} aria-hidden />
              </div>
              <p className="mt-3 text-sm font-bold text-grafite/50">
                ODS {numero}
              </p>
              <h3 className="font-display text-base font-bold text-grafite">
                {titulo}
              </h3>
              <p className="mt-2 text-sm text-grafite/70">{texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QR Code */}
      <section className="mt-10">
        <h2 className="mb-4 font-display text-2xl font-bold text-grafite">
          Acesse pelo celular
        </h2>
        <QRBlock />
        <p className="mt-3 text-sm text-grafite/50">
          Ideal para material impresso: cartazes, panfletos e banners do
          projeto.
        </p>
      </section>
    </div>
  );
}
