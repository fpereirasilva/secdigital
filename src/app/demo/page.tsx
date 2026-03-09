"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const screenshots = [
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/bf29b44a-a924-4c65-845c-6282a4b91861",
    title: "Processamento",
    desc: "Painel de processamento com estatísticas em tempo real, tempos por tarefa, parsers ativos e workers paralelos.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/5fca2b65-6763-4bc1-9284-604c8b325d54",
    title: "Análise e Busca",
    desc: "Interface completa com árvore de categorias, tabela de resultados, visualizador hex/texto/metadados e preview de documentos.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/4d908fe5-6cb1-443b-96fa-d937fa1d2e2d",
    title: "Galeria e Data Carving",
    desc: "Visualização em galeria de arquivos recuperados por data carving com thumbnails de vídeo e filtros por tipo.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/db34adc7-d7b9-4b56-8a35-99e095380d0b",
    title: "Expressões Regulares",
    desc: "Resultados de busca por regex com detecção de e-mails, CPF, cartões de crédito, criptomoedas e mais.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/279b9280-3a72-484a-8aed-e4d015df196f",
    title: "Mapa Georreferenciado",
    desc: "Localização de evidências no mapa mundial com dados GPS extraídos de fotos e metadados.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/8b164948-fa36-47b8-a249-f64547a36b28",
    title: "Links de Comunicação",
    desc: "Análise de vínculos entre contatos, chamadas telefônicas, e-mails e mensagens instantâneas.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/d9b37060-afa4-4e9b-ae55-a9d8413ac43a",
    title: "Reconhecimento Facial",
    desc: "Busca por faces com score de similaridade, agrupamento automático e detecção otimizada sem GPU.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/ebded2ad-f88d-43c8-9699-66e498c9939c",
    title: "Transcrição de Áudio",
    desc: "Transcrição automática de áudios usando Whisper com suporte a mais de 70 idiomas.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/011657e3-8ff2-4105-b3c2-116980772fc0",
    title: "Linha do Tempo",
    desc: "Visualização cronológica unificada de todos os eventos detectados com filtragem por tipo e período.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/81df1c18-361d-49f1-b755-36520437803a",
    title: "Gráfico Temporal",
    desc: "Distribuição temporal de eventos para identificar padrões e períodos de atividade.",
  },
  {
    img: "https://github.com/sepinf-inc/IPED/assets/7276994/e1f47b15-ba89-4436-9291-7ec354ef2b57",
    title: "Correlação de Eventos",
    desc: "Correlação temporal das ações de múltiplos suspeitos e atividades ilícitas.",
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
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      <Header />

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt="IPED Screenshot"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}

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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {screenshots.map((screen) => (
              <div
                key={screen.title}
                className="group p-4 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-blue-500/30 transition-all duration-300"
              >
                {/* Real screenshot */}
                <div
                  className="rounded-xl overflow-hidden mb-4 cursor-pointer border border-slate-700/50 hover:border-blue-500/50 transition-colors"
                  onClick={() => setLightbox(screen.img)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={screen.img}
                    alt={screen.title}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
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
