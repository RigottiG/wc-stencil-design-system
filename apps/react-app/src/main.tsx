import '@repo/tokens/dist/tokens.css';
import { defineCustomElements } from '@repo/stencil-library/loader';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

defineCustomElements();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
