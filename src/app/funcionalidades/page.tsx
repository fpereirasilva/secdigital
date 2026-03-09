import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  HardDrive, Search, FileSearch, ScanFace, Mic, BarChart3,
  Image, MapPin, Clock, Shield, Hash, Regex, Eye, Languages,
  Database, FileText, Globe, Layers, MonitorSmartphone, Cpu,
  Lock, Server, Workflow, Fingerprint
} from "lucide-react";

const categories = [
  {
    title: "Processamento de Evidências",
    icon: HardDrive,
    features: [
      {
        title: "Formatos Suportados",
        desc: "RAW/DD, E01, EX01, VHD, VHDX, VMDK, AD1, UFDR e pastas do sistema de arquivos.",
      },
      {
        title: "Processamento Multithread",
        desc: "Velocidade de até 400GB/h com paralelismo otimizado para hardware moderno.",
      },
      {
        title: "Processamento Estável",
        desc: "Decodificação de itens em processos separados com retomada automática.",
      },
      {
        title: "Expansão de Contêineres",
        desc: "Suporte recursivo a ZIP, RAR, 7Z, ISO, VMDK e arquivos compostos.",
      },
    ],
  },
  {
    title: "Indexação & Busca",
    icon: Search,
    features: [
      {
        title: "Indexação Completa",
        desc: "Conteúdo textual e metadados indexados para busca instantânea.",
      },
      {
        title: "Espaço Não Alocado",
        desc: "Busca em áreas do disco não alocadas para recuperar dados excluídos.",
      },
      {
        title: "Busca por Similaridade",
        desc: "Localização de imagens e documentos visualmente semelhantes.",
      },
      {
        title: "Campos Pesquisáveis",
        desc: "Busca avançada por metadados, datas, tipos de arquivo e propriedades.",
      },
    ],
  },
  {
    title: "Recuperação de Dados",
    icon: FileSearch,
    features: [
      {
        title: "Data Carving",
        desc: "Motor eficiente com suporte a mais de 40 formatos de arquivo.",
      },
      {
        title: "Carving de Vídeo",
        desc: "Recuperação de vídeos H264 fragmentados em espaço não alocado.",
      },
      {
        title: "Registros Deletados",
        desc: "Recuperação de registros SQLite excluídos em bases de dados.",
      },
      {
        title: "Área de Transferência",
        desc: "Análise de dados da área de transferência do sistema operacional.",
      },
    ],
  },
  {
    title: "Análise Inteligente",
    icon: ScanFace,
    features: [
      {
        title: "Reconhecimento Facial",
        desc: "Busca de faces similares otimizada para CPU, sem necessidade de GPU.",
      },
      {
        title: "Detecção de Nudez",
        desc: "Identificação automática de conteúdo adulto com classificadores AI.",
      },
      {
        title: "OCR Integrado",
        desc: "Reconhecimento de texto em imagens e PDFs com Tesseract 5.",
      },
      {
        title: "Detecção de Criptografia",
        desc: "Análise de entropia para identificar volumes e arquivos criptografados.",
      },
    ],
  },
  {
    title: "Comunicações & Mensagens",
    icon: BarChart3,
    features: [
      {
        title: "Mensageiros",
        desc: "WhatsApp, Telegram, Skype, Discord, Instagram e mais plataformas.",
      },
      {
        title: "E-mail",
        desc: "Outlook PST/OST, Thunderbird, MBOX e outros formatos de e-mail.",
      },
      {
        title: "Análise de Vínculos",
        desc: "Grafos de comunicação para chamadas, e-mails e mensagens.",
      },
      {
        title: "Transcrição de Áudio",
        desc: "Conversão automática de áudio em texto com Whisper e Wav2Vec2.",
      },
    ],
  },
  {
    title: "Visualização & Relatórios",
    icon: Globe,
    features: [
      {
        title: "Galeria Visual",
        desc: "Visualização de imagens e vídeos com filtros e agrupamentos.",
      },
      {
        title: "Georreferenciamento",
        desc: "Mapa com dados GPS via Google Maps, Bing e OpenStreetMaps.",
      },
      {
        title: "Timeline Unificada",
        desc: "Linha do tempo com filtros para análise temporal de eventos.",
      },
      {
        title: "Relatórios",
        desc: "Exportação em HTML, CSV, casos portáteis e API Web RESTful.",
      },
    ],
  },
];

const techSpecs = [
  { icon: Hash, label: "Hashes", value: "MD5, SHA-1, SHA-256, SHA-512, edonkey, PhotoDNA" },
  { icon: Regex, label: "Regex", value: "CPF, CNPJ, cartões de crédito, telefones, criptomoedas" },
  { icon: Languages, label: "Idiomas", value: "+70 idiomas detectados automaticamente" },
  { icon: Database, label: "Multicaso", value: "Até 135 milhões de itens em um único multicaso" },
  { icon: MonitorSmartphone, label: "Plataformas", value: "Windows e Linux, casos portáteis sem instalação" },
  { icon: Layers, label: "Processamento", value: "Pipeline paralelo com decodificação em processos isolados" },
];

export default function Funcionalidades() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Funcionalidades <span className="gradient-text">Completas</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Conheça em detalhes todas as capacidades do IPED para processamento
            e análise de evidências digitais.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {categories.map((category, idx) => (
            <div key={category.title}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">{category.title}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-blue-500/30 transition-all duration-300"
                  >
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Specs */}
      <section className="py-16 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Especificações Técnicas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techSpecs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-start gap-4 p-6 bg-slate-900/50 border border-slate-800 rounded-xl"
              >
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center shrink-0">
                  <spec.icon className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-cyan-400 mb-1">{spec.label}</div>
                  <div className="text-slate-300 text-sm">{spec.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
