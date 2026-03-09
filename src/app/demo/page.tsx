"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import {
  Monitor, Search, Image, MapPin, BarChart3, Clock,
  FileText, FolderTree, ArrowRight, Play, ScanFace
} from "lucide-react";

const screenshots = [
  {
    icon: FolderTree,
    title: "Árvore de Evidências",
    desc: "Navegação hierárquica pelas fontes de evidência com visualização de estrutura de pastas, bookmarks e categorias.",
  },
  {
    icon: Search,
    title: "Busca Avançada",
    desc: "Interface de busca com suporte a operadores booleanos, filtros por tipo, data, tamanho e metadados.",
  },
  {
    icon: Image,
    title: "Galeria de Imagens",
    desc: "Visualização em grade de todas as imagens encontradas com filtros de similaridade e detecção de conteúdo.",
  },
  {
    icon: Monitor,
    title: "Visualizador Hexadecimal",
    desc: "Inspeção de dados brutos em nível de bytes para análise forense detalhada de qualquer arquivo.",
  },
  {
    icon: MapPin,
    title: "Mapa Georreferenciado",
    desc: "Localização de evidências no mapa com dados GPS extraídos de fotos, documentos e metadados.",
  },
  {
    icon: Clock,
    title: "Linha do Tempo",
    desc: "Visualização cronológica de todos os eventos detectados com filtragem por tipo e período.",
  },
  {
    icon: BarChart3,
    title: "Grafo de Comunicações",
    desc: "Análise visual de vínculos entre contatos, chamadas, e-mails e mensagens instantâneas.",
  },
  {
    icon: ScanFace,
    title: "Reconhecimento Facial",
    desc: "Interface de busca por faces com score de similaridade e agrupamento automático.",
  },
  {
    icon: FileText,
    title: "Visualizador de Documentos",
    desc: "Renderização de documentos, e-mails e conversas de chat com metadados completos.",
  },
];

const workflows = [
  {
    step: "01",
    title: "Aquisição",
    desc: "Copie a evidência para imagem forense (E01, DD, etc.) preservando a integridade com hash.",
  },
  {
    step: "02",
    title: "Processamento",
    desc: "Execute o IPED apontando para a imagem. O processamento é automático e paralelo.",
  },
  {
    step: "03",
    title: "Análise",
    desc: "Use a interface gráfica para buscar, filtrar e examinar as evidências encontradas.",
  },
  {
    step: "04",
    title: "Relatório",
    desc: "Exporte os achados em HTML, CSV ou caso portátil para apresentação e arquivamento.",
  },
];

export default function Demo() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            <span className="gradient-text">Demonstração</span> do IPED
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Veja como o IPED processa e apresenta evidências digitais
            em uma interface profissional e intuitiva.
          </p>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Fluxo de Trabalho
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflows.map((wf, idx) => (
              <div key={wf.step} className="relative">
                <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl h-full">
                  <div className="text-5xl font-bold text-blue-500/20 mb-4">{wf.step}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{wf.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{wf.desc}</p>
                </div>
                {idx < workflows.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-blue-500/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interface Screens */}
      <section className="py-16 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Interface do IPED
          </h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-12">
            Conheça as principais telas e ferramentas disponíveis na interface do IPED.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {screenshots.map((screen) => (
              <div
                key={screen.title}
                className="group p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-blue-500/30 transition-all duration-300"
              >
                {/* Mock screen area */}
                <div className="bg-slate-800/50 rounded-xl p-4 mb-4 aspect-video flex items-center justify-center border border-slate-700/50">
                  <screen.icon className="w-12 h-12 text-blue-400/40 group-hover:text-cyan-400/60 transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{screen.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{screen.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terminal Demo */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Processamento via Linha de Comando
          </h2>
          <p className="text-slate-400 text-center mb-8">
            O IPED pode ser executado via linha de comando para automação e integração com outros sistemas.
          </p>

          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-slate-500 text-xs ml-2">Prompt de Comando</span>
            </div>
            <div className="font-mono text-xs sm:text-sm space-y-1 overflow-x-auto">
              <p className="text-slate-500"># Processamento básico</p>
              <p className="text-cyan-300">java -jar iped.jar -d /evidencia/disco.e01 -o /saida/caso01</p>
              <p className="text-slate-600 mt-3"># Com perfil de processamento</p>
              <p className="text-cyan-300">java -jar iped.jar -d /evidencia/disco.e01 -o /saida/caso01 -profile fastmode</p>
              <p className="text-slate-600 mt-3"># Multicaso com múltiplas fontes</p>
              <p className="text-cyan-300">java -jar iped.jar \</p>
              <p className="text-cyan-300">  -d /evidencia/disco1.e01 \</p>
              <p className="text-cyan-300">  -d /evidencia/celular.ufdr \</p>
              <p className="text-cyan-300">  -d /evidencia/pendrive/ \</p>
              <p className="text-cyan-300">  -o /saida/multicaso</p>
              <p className="text-slate-600 mt-3"># Abrir interface de análise</p>
              <p className="text-cyan-300">java -jar iped-search-app.jar</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/20 rounded-3xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Quer ver ao vivo?
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              Solicite uma demonstração ao vivo e veja o IPED em ação com seus próprios dados de teste.
            </p>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-cyan-400 transition-all shadow-xl shadow-blue-500/25"
            >
              Agendar Demonstração
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
