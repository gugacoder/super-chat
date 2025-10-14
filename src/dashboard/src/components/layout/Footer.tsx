import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const lastUpdated = new Date().toLocaleDateString('pt-BR')

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold mb-4">Cia Cuidadores</h3>
            <p className="text-sm text-gray-400">
              Projeto de transformação digital com IA para otimizar recrutamento,
              operações e comunicação.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/projeto" className="text-sm hover:text-blue-400 transition-colors">
                  Projeto
                </Link>
              </li>
              <li>
                <Link to="/dores" className="text-sm hover:text-blue-400 transition-colors">
                  Dores e Necessidades
                </Link>
              </li>
              <li>
                <Link to="/solucoes" className="text-sm hover:text-blue-400 transition-colors">
                  Soluções Propostas
                </Link>
              </li>
              <li>
                <Link to="/arquitetura" className="text-sm hover:text-blue-400 transition-colors">
                  Arquitetura Técnica
                </Link>
              </li>
            </ul>
          </div>

          {/* Demos */}
          <div>
            <h4 className="text-white font-semibold mb-4">Demos Interativos</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/demos/humanizacao-relatorios"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  Humanização de Relatórios
                </Link>
              </li>
              <li>
                <Link
                  to="/demos/dashboard"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  Dashboard Analítico
                </Link>
              </li>
              <li>
                <Link
                  to="/demos/matching"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  Matching Inteligente
                </Link>
              </li>
              <li>
                <Link
                  to="/demos/recrutamento"
                  className="text-sm hover:text-blue-400 transition-colors"
                >
                  Recrutamento Automatizado
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Credits */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contato</h4>
            <p className="text-sm text-gray-400 mb-2">
              📍 Juiz de Fora, MG
            </p>
            <p className="text-sm text-gray-400 mb-2">
              📧 contato@ciacuidadores.com.br
            </p>
            <p className="text-sm text-gray-400">
              📞 (32) 3000-0000
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="text-gray-400">
            © {currentYear} Cia Cuidadores. Todos os direitos reservados.
          </div>
          <div className="text-gray-500 mt-2 md:mt-0">
            Última atualização: {lastUpdated}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-4 pt-4 border-t border-gray-800 text-center">
          <p className="text-xs text-gray-500">
            ⚠️ <strong>PoC - Proof of Concept</strong> - Sistema demonstrativo não
            destinado a uso em produção. Dados são mockados e sintéticos.
          </p>
        </div>
      </div>
    </footer>
  )
}
