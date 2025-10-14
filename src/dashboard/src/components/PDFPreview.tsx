import { FileText } from 'lucide-react'
import { ReactNode } from 'react'

interface PDFPreviewProps {
  title?: string
  children: ReactNode
}

export function PDFPreview({ title, children }: PDFPreviewProps) {
  return (
    <div className="bg-white rounded-lg shadow-2xl border border-gray-300 overflow-hidden max-w-4xl mx-auto">
      {/* PDF Header - simula barra de ferramentas de PDF */}
      <div className="bg-gray-100 border-b border-gray-300 px-6 py-3 flex items-center gap-3">
        <FileText className="w-5 h-5 text-red-600" />
        <span className="font-semibold text-gray-700 text-sm">
          {title || 'Documento PDF'}
        </span>
      </div>

      {/* PDF Content - com fundo característico de PDF */}
      <div className="bg-gray-200 p-8">
        <div className="bg-white shadow-lg mx-auto" style={{
          maxWidth: '210mm',
          minHeight: '297mm',
          padding: '2cm'
        }}>
          {/* Marca d'água sutil tipo PDF */}
          <div className="relative">
            <div className="absolute top-0 right-0 opacity-5 text-gray-400 text-xs rotate-45 transform translate-x-1/4 -translate-y-1/4">
              PDF
            </div>

            {/* Conteúdo do PDF */}
            <div className="prose prose-sm max-w-none pdf-content">
              {children}
            </div>
          </div>
        </div>
      </div>

      {/* PDF Footer - simula rodapé de visualizador */}
      <div className="bg-gray-100 border-t border-gray-300 px-6 py-2 text-center text-xs text-gray-600">
        Visualização de documento
      </div>
    </div>
  )
}
