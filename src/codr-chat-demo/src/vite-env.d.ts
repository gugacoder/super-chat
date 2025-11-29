/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BACKBONE_PREFIX: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Declaração do Web Component para TypeScript
declare namespace JSX {
  interface IntrinsicElements {
    'codr-chat': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & {
        'api-url'?: string
        theme?: 'light' | 'dark' | 'auto'
        'primary-color'?: string
      },
      HTMLElement
    >
  }
}
