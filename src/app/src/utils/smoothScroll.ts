/**
 * Navega suavemente até uma seção específica da página
 */
function smoothScrollToSection(sectionId: string): void {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
  const isHomePage = window.location.pathname === '/'

  if (isHomePage) {
    smoothScrollToSection(sectionId)
  } else if (navigate) {
    navigate('/')
    setTimeout(() => smoothScrollToSection(sectionId), 100)
  } else {
    window.location.href = `/#${sectionId}`
  }
}
