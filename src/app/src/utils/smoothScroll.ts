/**
 * Navega suavemente até uma seção específica da página
 * Preserva o estado da aplicação (ex: chat aberto)
 *
 * @param sectionId - ID da seção alvo (ex: 'roadmap', 'solucoes')
 * @param behavior - Comportamento do scroll ('smooth' ou 'auto')
 */
export function smoothScrollToSection(
  sectionId: string,
  behavior: ScrollBehavior = 'smooth'
): void {
  const element = document.getElementById(sectionId)

  if (element) {
    element.scrollIntoView({
      behavior,
      block: 'start',
    })
  }
}

/**
 * Navega para Home e faz scroll até uma seção específica
 * Usa React Router para navegação sem recarregar a página
 *
 * @param sectionId - ID da seção alvo
 * @param navigate - Função navigate do React Router (useNavigate hook)
 */
export function navigateToHomeSection(
  sectionId: string,
  navigate?: (path: string) => void
): void {
  // Se já estamos na página home (URL é '/' ou '/#...')
  const isHomePage = window.location.pathname === '/'

  if (isHomePage) {
    // Apenas scroll suave
    smoothScrollToSection(sectionId)
  } else if (navigate) {
    // Usa React Router para navegar sem recarregar
    navigate('/')

    // Aguarda a navegação completar e então faz scroll
    setTimeout(() => {
      smoothScrollToSection(sectionId)
    }, 100)
  } else {
    // Fallback: navega com recarregamento
    window.location.href = `/#${sectionId}`
  }
}
