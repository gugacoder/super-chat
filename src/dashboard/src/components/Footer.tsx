export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#673de6] to-[#8c85ff] text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="mb-6">
          <p className="text-2xl font-bold mb-2">💜 Desenvolvido por CODR Studio</p>
          <p className="text-white/80 mb-4">Transforme sua presença digital</p>
          <a
            href="https://codr.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 font-medium backdrop-blur-sm border border-white/20 hover:scale-105"
          >
            Visite codr.studio
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="border-t border-white/20 pt-6">
          <p className="text-white/60 text-sm">
            © 2025 Cia Cuidadores • Sistema desenvolvido com ❤️
          </p>
        </div>
      </div>
    </footer>
  )
}
