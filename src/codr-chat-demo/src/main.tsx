import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Importar o Web Component compilado
// Em produção via CDN: <script src="https://cdn.example.com/codr-chat.js"></script>
// Para dev local, importamos o bundle compilado
import '../../codr-chat/dist/codr-chat.js'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
