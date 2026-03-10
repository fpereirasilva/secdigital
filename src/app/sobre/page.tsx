import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import {
  Shield, Users, Award, Globe, BookOpen, Scale,
  ArrowRight, CheckCircle2, ExternalLink, Linkedin
} from "lucide-react";

const team = [
  {
    name: "Paulo Cruz",
    role: "Fundador & Consultor de Segurança",
    site: "https://pccruz.com.br",
    linkedin: "https://www.linkedin.com/in/pccruz/",
  },
  {
    name: "Fábio Silva",
    role: "Fundador & Consultor de Segurança",
    site: "https://fabiosilva.com.br",
    linkedin: "https://www.linkedin.com/in/silvapfabio/",
  },
  {
    name: "Glaucio Pires Pontes",
    role: "Apoiador & Consultor de Segurança",
    linkedin: "https://www.linkedin.com/in/glaciuspts/",
  },
];

const timeline = [
  {
    year: "2012",
    title: "Criação do IPED",
    desc: "Desenvolvido internamente pela Polícia Federal do Brasil para processar grandes volumes de evidências digitais.",
  },
  {
    year: "2014",
    title: "Operação Lava Jato",
    desc: "Utilizado no processamento de terabytes de dados apreendidos nas fases da maior operação anticorrupção do Brasil.",
  },
  {
    year: "2019",
    title: "Open Source",
    desc: "Código-fonte liberado publicamente no GitHub sob licença GPLv3, permitindo contribuições da comunidade.",
  },
  {
    year: "2023",
    title: "Reconhecimento Facial",
    desc: "Incorporação de busca de faces similares otimizada para CPU com alta performance.",
  },
  {
    year: "2024",
    title: "IA & Transcrição",
    desc: "Integração com modelos Whisper e Wav2Vec2 para transcrição automática de áudio.",
  },
];

const principles = [
  {
    icon: Scale,
    title: "Software Livre",
    desc: "Licenciado sob GPLv3, garantindo liberdade de uso, estudo, modificação e distribuição.",
  },
  {
    icon: Shield,
    title: "Confiabilidade Forense",
    desc: "Desenvolvido por peritos federais com rigor científico para uso em procedimentos judiciais.",
  },
  {
    icon: Users,
    title: "Comunidade Ativa",
    desc: "Mantido por desenvolvedores da PF brasileira com contribuições de especialistas internacionais.",
  },
  {
    icon: Globe,
    title: "Alcance Internacional",
    desc: "Utilizado por forças policiais e peritos digitais em diversos países do mundo.",
  },
];

const useCases = [
  "Investigações de crimes cibernéticos",
  "Perícias em dispositivos apreendidos",
  "Análise de comunicações em mensageiros",
  "Recuperação de dados excluídos",
  "Investigações de fraude financeira",
  "Análise de imagens e vídeos",
  "Cruzamento de dados em operações policiais",
  "Auditoria de segurança corporativa",
];

export default function Sobre() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Sobre a <span className="gradient-text">SecDigital</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Consultoria especializada em segurança digital e forense computacional,
            sediada em São Paulo, SP.
          </p>
        </div>
      </section>

      {/* About Text */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-invert max-w-none">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 sm:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Quem somos</h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  A <strong className="text-white">SecDigital</strong> é uma iniciativa de consultores de segurança
                  especializados em forense digital, análise de evidências e proteção da informação,
                  sediada na cidade de <strong className="text-white">São Paulo, SP</strong>.
                </p>
                <p>
                  Trabalhamos com o <strong className="text-white">IPED (Indexador e Processador de Evidências Digitais)</strong>,
                  ferramenta forense open source criada pela Polícia Federal do Brasil, oferecendo
                  implantação, treinamento, suporte técnico e consultoria especializada.
                </p>
                <p>
                  Nossa equipe combina experiência prática em investigações digitais com profundo
                  conhecimento técnico da ferramenta, garantindo que nossos clientes extraiam o
                  máximo potencial do IPED em seus processos de perícia e auditoria.
                </p>
                <p>
                  Atendemos órgãos públicos, forças policiais, ministérios públicos e empresas
                  privadas em todo o território nacional, com serviços presenciais e remotos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Princípios</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((p) => (
              <div key={p.title} className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <p.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Linha do Tempo</h2>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 to-cyan-500 opacity-30" />
            <div className="space-y-8">
              {timeline.map((item) => (
                <div key={item.year} className="relative flex gap-6 items-start">
                  <div className="relative z-10 w-16 h-16 bg-slate-900 border-2 border-blue-500/30 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-cyan-400">{item.year}</span>
                  </div>
                  <div className="pb-2 pt-3">
                    <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Nossa Equipe</h2>
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-12">
            Profissionais com experiência em segurança digital e forense computacional.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl text-center hover:border-blue-500/30 transition-all">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{member.role}</p>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400 text-xs hover:bg-blue-500/20 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                  {member.site && (
                    <a
                      href={member.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-300 text-xs hover:border-cyan-500/30 hover:text-cyan-400 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Site
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Casos de Uso</h2>
              <p className="text-slate-400 text-lg mb-8">
                O IPED é utilizado em uma ampla variedade de cenários
                de investigação digital e segurança da informação.
              </p>
              <ul className="space-y-3">
                {useCases.map((uc) => (
                  <li key={uc} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
                    <span className="text-slate-300">{uc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Links Úteis</h3>
              <div className="space-y-4">
                {[
                  { label: "Repositório no GitHub", url: "https://github.com/sepinf-inc/IPED" },
                  { label: "Wiki & Documentação", url: "https://github.com/sepinf-inc/IPED/wiki" },
                  { label: "Releases & Downloads", url: "https://github.com/sepinf-inc/IPED/releases" },
                  { label: "Issues & Suporte", url: "https://github.com/sepinf-inc/IPED/issues" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 rounded-xl hover:border-blue-500/30 transition-all group"
                  >
                    <span className="text-slate-300 group-hover:text-white transition-colors">{link.label}</span>
                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/20 rounded-3xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Interessado em implementar o IPED?
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              Oferecemos consultoria especializada para implantação, treinamento e suporte técnico.
            </p>
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-cyan-400 transition-all shadow-xl shadow-blue-500/25"
            >
              Fale Conosco
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
