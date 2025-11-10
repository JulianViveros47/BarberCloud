import React from 'react';
import '../src/styles/variables.css';
import '../src/styles/global.css';

import Home from './pages/Home';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <div className="app">
      <LanguageProvider>
        <Home />
      </LanguageProvider>
    </div>
  );
}
