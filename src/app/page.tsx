import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import {
  Shield, Search, HardDrive, FileSearch, Image, MapPin,
  BarChart3, Mic, ScanFace, Clock, ChevronRight, Zap,
  Lock, Globe, ArrowRight, CheckCircle2, Server, Cpu
} from "lucide-react";

const features = [
  {
    icon: HardDrive,
    title: "Processamento de Evidências",
    desc: "Suporte a RAW/DD, E01, EX01, VHD, VHDX, VMDK, AD1, UFDR e outros formatos forenses.",
  },
  {
    icon: Search,
    title: "Indexação e Busca",
    desc: "Indexação de conteúdo e metadados com busca rápida, incluindo espaço não alocado.",
  },
  {
    icon: FileSearch,
    title: "Data Carving",
    desc: "Motor eficiente de recuperação com suporte a +40 formatos, incluindo vídeos.",
  },
  {
    icon: ScanFace,
    title: "Reconhecimento Facial",
    desc: "Busca de faces similares otimizada para CPU, sem necessidade de GPU dedicada.",
  },
  {
    icon: Mic,
    title: "Transcrição de Áudio",
    desc: "Transcrição automática com Whisper, Wav2Vec2, Google Cloud e Azure.",
  },
  {
    icon: BarChart3,
    title: "Análise de Vínculos",
    desc: "Grafos de comunicação para chamadas, e-mails e mensagens instantâneas.",
  },
  {
    icon: Image,
    title: "Galeria Visual",
    desc: "Galeria de imagens e vídeos com detecção de nudez e similaridade visual.",
  },
  {
    icon: MapPin,
    title: "Georreferenciamento",
    desc: "Visualização GPS com Google Maps, Bing e OpenStreetMaps.",
  },
  {
    icon: Clock,
    title: "Timeline Unificada",
    desc: "Linha do tempo com filtragem de eventos para análise temporal completa.",
  },
];

const stats = [
  { value: "400GB/h", label: "Velocidade de Processamento" },
  { value: "135M", label: "Itens por Multicaso" },
  { value: "+40", label: "Formatos de Carving" },
  { value: "+70", label: "Idiomas Detectados" },
];

const capabilities = [
  "Hashes MD5, SHA-1, SHA-256, SHA-512 e PhotoDNA",
  "Expressões regulares para CPF, cartões, criptomoedas",
  "OCR com Tesseract 5 para imagens e PDFs",
  "Detecção de criptografia e entropia",
  "Parsers para WhatsApp, Telegram, Skype, BitTorrent",
  "Histórico de navegadores IE, Edge, Firefox, Chrome, Safari",
  "Relatórios HTML, CSV e casos portáteis",
  "API Web para pesquisa em casos remotos",
];

export default function Home() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950/30 to-slate-950" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-300 mb-8">
              <Shield className="w-4 h-4" />
              Forense Digital de Alta Performance
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="text-white">Segurança Digital</span>
              <br />
              <span className="gradient-text">com IPED</span>
            </h1>

            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              Indexador e Processador de Evidências Digitais — a ferramenta de forense digital
              desenvolvida pela Polícia Federal do Brasil, agora disponível para sua organização.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/demo"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-cyan-400 transition-all shadow-xl shadow-blue-500/25 flex items-center gap-2 text-lg"
              >
                Ver Demonstração
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/funcionalidades"
                className="px-8 py-4 border border-slate-600 text-slate-300 font-semibold rounded-xl hover:bg-slate-800 hover:text-white transition-all flex items-center gap-2 text-lg"
              >
                Funcionalidades
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Funcionalidades Poderosas
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Tudo que você precisa para processar, analisar e apresentar evidências digitais em investigações forenses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-blue-500/30 hover:bg-slate-900/80 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all">
                  <feature.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Capacidades Completas
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                O IPED oferece um conjunto abrangente de ferramentas para atender às necessidades
                mais exigentes de investigação digital.
              </p>
              <ul className="space-y-4">
                {capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
                    <span className="text-slate-300">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-slate-500 text-xs ml-2">Terminal</span>
                </div>
                <div className="font-mono text-sm space-y-2">
                  <p className="text-slate-500">$ iped -d /evidence/disk.e01 -o /output/case01</p>
                  <p className="text-cyan-400">▸ Processando evidência...</p>
                  <p className="text-slate-400">  ├─ Calculando hashes (SHA-256)...</p>
                  <p className="text-slate-400">  ├─ Indexando conteúdo...</p>
                  <p className="text-slate-400">  ├─ Expandindo contêineres...</p>
                  <p className="text-slate-400">  ├─ Carving de arquivos...</p>
                  <p className="text-slate-400">  ├─ Detecção de idiomas...</p>
                  <p className="text-slate-400">  ├─ Análise de expressões regulares...</p>
                  <p className="text-slate-400">  ├─ Reconhecimento facial...</p>
                  <p className="text-green-400">  └─ ✓ Processamento concluído em 2h 15min</p>
                  <p className="text-slate-500">  </p>
                  <p className="text-slate-500">  Itens processados: 1.247.893</p>
                  <p className="text-slate-500">  Velocidade média: 185 GB/h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Arquitetura Robusta
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Projetado para desempenho, estabilidade e escalabilidade em investigações de qualquer porte.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Cpu,
                title: "Alto Desempenho",
                desc: "Multithread otimizado com até 400GB/h de velocidade de processamento em hardware moderno."
              },
              {
                icon: Server,
                title: "Multiplataforma",
                desc: "Executa em Windows e Linux. Casos portáteis sem instalação, rodando de mídias removíveis."
              },
              {
                icon: Lock,
                title: "Processamento Estável",
                desc: "Decodificação em processos separados com retomada automática em caso de falha."
              }
            ].map((item) => (
              <div key={item.title} className="p-8 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-2xl text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/20 rounded-3xl p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Pronto para conhecer o IPED?
            </h2>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
              Entre em contato para uma demonstração personalizada e descubra como o IPED pode
              potencializar suas investigações digitais.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contato"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-cyan-400 transition-all shadow-xl shadow-blue-500/25 flex items-center gap-2"
              >
                Solicitar Demonstração
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/sobre"
                className="px-8 py-4 border border-slate-600 text-slate-300 font-semibold rounded-xl hover:bg-slate-800 hover:text-white transition-all"
              >
                Saiba Mais
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
