import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import { ArrowRight, Play, GraduationCap } from "lucide-react";

const videos = [
  {
    title: "Curso IPED",
    desc: "Curso completo sobre o IPED — do básico ao avançado. Aprenda a processar e analisar evidências digitais com a ferramenta forense de referência.",
    videoId: "GHGrIh2L2jc",
  },
  {
    title: "Instalação do IPED",
    desc: "Guia passo a passo para instalar e configurar o IPED no seu ambiente. Inclui configuração de Java, plugins e perfis de processamento.",
    videoId: "w3SMXA5K8OU",
  },
  {
    title: "Análise Avançada com IPED: Ferramentas Poderosas para Decisões Inteligentes",
    desc: "Explore as funcionalidades avançadas do IPED para análise de evidências — filtros, expressões regulares, timeline, grafos de comunicação e muito mais.",
    videoId: "k9eO7uh4kOE",
  },
  {
    title: "Simplificando o IPED com IPEd Tools",
    desc: "Conheça o IPEd Tools e veja como simplificar o uso do IPED com uma interface amigável para configuração e execução de processamentos.",
    videoId: "HqRap1M0Vpw",
  },
];

export default function Curso() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <GraduationCap className="w-8 h-8 text-cyan-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="gradient-text">Curso</span> & Treinamento
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Aprenda a utilizar o IPED com vídeos práticos — da instalação
            à análise avançada de evidências digitais.
          </p>
        </div>
      </section>

      {/* Videos */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {videos.map((video, idx) => (
            <div
              key={video.videoId}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/20 transition-all"
            >
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.videoId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-medium">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Play className="w-4 h-4 text-cyan-400" />
                </div>
                <h2 className="text-xl font-semibold text-white mb-2">{video.title}</h2>
                <p className="text-slate-400 text-sm leading-relaxed">{video.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/20 rounded-3xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Precisa de treinamento personalizado?
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              Oferecemos treinamentos presenciais e remotos para equipes de perícia,
              investigação e segurança da informação.
            </p>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-cyan-400 transition-all shadow-xl shadow-blue-500/25"
            >
              Solicitar Treinamento
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
