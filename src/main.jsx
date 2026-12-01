import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AppStateProvider } from './context/AppStateContext.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <AppStateProvider>
        <App />
      </AppStateProvider>
    </LanguageProvider>
  </React.StrictMode>,
);
