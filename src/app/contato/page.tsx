"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useState } from "react";
import {
  Mail, MapPin, Phone, Send, MessageSquare, Building2, Clock
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "E-mail",
    value: "contato@secdigital.com.br",
    desc: "Respondemos em até 24 horas úteis",
  },
  {
    icon: MapPin,
    title: "Localização",
    value: "São Paulo, SP — Brasil",
    desc: "Atendimento presencial e remoto em todo o território nacional",
  },
  {
    icon: Clock,
    title: "Horário",
    value: "Seg - Sex, 8h às 18h",
    desc: "Horário de Brasília (UTC-3)",
  },
];

const services = [
  "Implantação e configuração do IPED",
  "Treinamento para equipes de perícia",
  "Suporte técnico especializado",
  "Consultoria em forense digital",
  "Desenvolvimento de extensões e plugins",
  "Integração com sistemas existentes",
];

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    organizacao: "",
    telefone: "",
    assunto: "",
    mensagem: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Entre em <span className="gradient-text">Contato</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Solicite uma demonstração, tire suas dúvidas ou saiba mais sobre
            nossos serviços de consultoria em forense digital.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((info) => (
              <div key={info.title} className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <info.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{info.title}</h3>
                <p className="text-cyan-400 text-sm mb-1">{info.value}</p>
                <p className="text-slate-500 text-xs">{info.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-cyan-400" />
                  Envie sua Mensagem
                </h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Mensagem Enviada!
                    </h3>
                    <p className="text-slate-400">
                      Obrigado pelo contato. Retornaremos em breve.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ nome: "", email: "", organizacao: "", telefone: "", assunto: "", mensagem: "" });
                      }}
                      className="mt-6 px-6 py-2 border border-slate-600 text-slate-300 rounded-lg hover:bg-slate-800 transition-all text-sm"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="nome" className="block text-sm font-medium text-slate-300 mb-1.5">
                          Nome completo *
                        </label>
                        <input
                          type="text"
                          id="nome"
                          name="nome"
                          required
                          value={formData.nome}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                          placeholder="Seu nome"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">
                          E-mail *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                          placeholder="seu@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="organizacao" className="block text-sm font-medium text-slate-300 mb-1.5">
                          Organização
                        </label>
                        <input
                          type="text"
                          id="organizacao"
                          name="organizacao"
                          value={formData.organizacao}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                          placeholder="Nome da empresa/órgão"
                        />
                      </div>
                      <div>
                        <label htmlFor="telefone" className="block text-sm font-medium text-slate-300 mb-1.5">
                          Telefone
                        </label>
                        <input
                          type="tel"
                          id="telefone"
                          name="telefone"
                          value={formData.telefone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                          placeholder="(00) 00000-0000"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="assunto" className="block text-sm font-medium text-slate-300 mb-1.5">
                        Assunto *
                      </label>
                      <select
                        id="assunto"
                        name="assunto"
                        required
                        value={formData.assunto}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="">Selecione o assunto</option>
                        <option value="demo">Solicitar Demonstração</option>
                        <option value="implantacao">Implantação do IPED</option>
                        <option value="treinamento">Treinamento</option>
                        <option value="suporte">Suporte Técnico</option>
                        <option value="consultoria">Consultoria em Forense</option>
                        <option value="outro">Outro assunto</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="mensagem" className="block text-sm font-medium text-slate-300 mb-1.5">
                        Mensagem *
                      </label>
                      <textarea
                        id="mensagem"
                        name="mensagem"
                        required
                        rows={5}
                        value={formData.mensagem}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                        placeholder="Descreva sua necessidade..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-xl hover:from-blue-500 hover:to-cyan-400 transition-all shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      Enviar Mensagem
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Services */}
            <div className="lg:col-span-2">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 sticky top-24">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Building2 className="w-6 h-6 text-cyan-400" />
                  Nossos Serviços
                </h2>
                <ul className="space-y-4">
                  {services.map((service) => (
                    <li key={service} className="flex items-start gap-3 p-3 bg-slate-800/30 rounded-xl">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2 shrink-0" />
                      <span className="text-slate-300 text-sm">{service}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                  <p className="text-blue-300 text-sm leading-relaxed">
                    <strong>Atendemos todo o Brasil</strong> — oferecemos serviços
                    presenciais e remotos para órgãos públicos, forças policiais e
                    empresas privadas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
