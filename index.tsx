import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Busca o elemento <div> com id "root" no index.html
const rootElement = document.getElementById('root');

// Verificação de segurança: Se o HTML não tiver a div root, lança erro (evita crash silencioso)
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Cria a raiz do React e renderiza o componente principal <App />
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);