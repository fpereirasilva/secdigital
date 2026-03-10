import Link from "next/link";
import { Shield, Github, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">Sec</span>
                <span className="text-lg font-bold text-cyan-400">Digital</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Soluções profissionais em forense digital e segurança da informação.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2">
              {[
                { name: "Início", href: "/" },
                { name: "Funcionalidades", href: "/funcionalidades" },
                { name: "Demonstração", href: "/demo" },
                { name: "Sobre", href: "/sobre" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-slate-400 hover:text-cyan-400 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Soluções */}
          <div>
            <h3 className="text-white font-semibold mb-4">Soluções</h3>
            <ul className="space-y-2">
              {["Forense Digital", "Análise de Evidências", "Data Carving", "Reconhecimento Facial", "Transcrição de Áudio"].map((item) => (
                <li key={item}>
                  <span className="text-slate-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <Mail className="w-4 h-4 text-cyan-400" />
                contato@secdigital.com.br
              </li>
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 text-cyan-400" />
                São Paulo, SP — Brasil
              </li>
              <li className="flex items-center gap-2 text-slate-400 text-sm">
                <Github className="w-4 h-4 text-cyan-400" />
                <a href="https://github.com/fpereirasilva" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} SecDigital. Todos os direitos reservados.
          </p>
          <p className="text-slate-600 text-xs">
            Uma iniciativa de Paulo Cruz, Fábio Silva & Glaucio Pires Pontes — Powered by IPED
          </p>
        </div>
      </div>
    </footer>
  );
}
