import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/contexts/ThemeContext.jsx';
import { LanguageProvider } from '@/contexts/LanguageContext.jsx';
import Layout from '@/components/Layout.jsx';
import ClassicGenerator from '@/pages/ClassicGenerator.jsx';
import QuantumGenerator from '@/pages/QuantumGenerator.jsx';
import LegalNotice from '@/pages/LegalNotice.jsx';
import BiometricKeys from '@/pages/BiometricKeys.jsx';
import DataLeaks from '@/pages/DataLeaks.jsx';
import ApiDocs from '@/pages/ApiDocs.jsx';
import Calculations from '@/pages/Calculations.jsx';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <Helmet>
            <html lang="fr" />
            <meta name="description" content="Générateur de mots de passe sécurisé avec protection anti-quantique. Créez des mots de passe robustes pour protéger vos comptes en ligne." />
            <meta property="og:title" content="Générateur de Mots de Passe Sécurisé" />
            <meta property="og:description" content="Générateur de mots de passe sécurisé avec protection anti-quantique. Créez des mots de passe robustes pour protéger vos comptes en ligne." />
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="Générateur de Mots de Passe Sécurisé" />
            <meta name="twitter:description" content="Générateur de mots de passe sécurisé avec protection anti-quantique. Créez des mots de passe robustes pour protéger vos comptes en ligne." />
          </Helmet>
          <Layout>
            <Routes>
              <Route path="/" element={<ClassicGenerator />} />
              <Route path="/generateur" element={<ClassicGenerator />} />
              <Route path="/quantique" element={<QuantumGenerator />} />
              <Route path="/api" element={<ApiDocs />} />
              <Route path="/calculs" element={<Calculations />} />
              <Route path="/mentions-legales" element={<LegalNotice />} />
              <Route path="/cles-biometriques" element={<BiometricKeys />} />
              <Route path="/recherche-fuites" element={<DataLeaks />} />
            </Routes>
          </Layout>
          <Toaster />
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;