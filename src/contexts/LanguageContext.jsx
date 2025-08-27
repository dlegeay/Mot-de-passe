import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  fr: {
    // Navigation
    classicGenerator: 'Générateur Classique',
    quantumGenerator: 'Anti-Quantique',
    legalNotice: 'Mentions Légales',
    
    // Common
    generate: 'Générer',
    copy: 'Copier',
    copied: 'Copié !',
    share: 'Partager',
    regenerate: 'Régénérer',
    export: 'Exporter CSV',
    length: 'Longueur',
    quantity: 'Quantité',
    
    // Character sets
    characterSets: 'Jeux de caractères',
    digits: 'Chiffres (0-9)',
    lowercase: 'Minuscules (a-z)',
    uppercase: 'Majuscules (A-Z)',
    special: 'Spéciaux',
    uncheckAllSpecial: 'Décocher tous les spéciaux',
    excludeAmbiguous: 'Exclure caractères ambigus (o O 0 1 l I)',
    
    // Advanced constraints
    advancedConstraints: 'Contraintes avancées',
    minUppercase: 'Min. majuscules',
    minDigits: 'Min. chiffres',
    minSpecial: 'Min. spéciaux',
    blacklist: 'Liste noire',
    whitelist: 'Liste blanche',
    avoidSequences: 'Éviter séquences (1234, abcd)',
    avoidRepetitions: 'Éviter répétitions',
    
    // Strength
    strength: 'Force',
    entropy: 'Entropie',
    bits: 'bits',
    crackTime: 'Temps de cassage',
    
    // Quantum
    quantumMode: 'Mode',
    randomPassword: 'Mot de passe aléatoire',
    passphrase: 'Phrase de passe (Diceware)',
    classicEntropy: 'Entropie classique',
    quantumEntropy: 'Entropie post-quantique',
    quickPresets: 'Presets rapides',
    chars24: '24 caractères',
    chars32: '32 caractères',
    words10: '10 mots',
    words12: '12 mots',
    
    // History
    history: 'Historique',
    enableHistory: 'Activer l\'historique',
    clearHistory: 'Effacer l\'historique',
    
    // Policy tester
    policyTester: 'Testeur de politique',
    testPassword: 'Tester un mot de passe',
    enterPassword: 'Entrez un mot de passe...',
    
    // CTAs
    biometricKeys: 'Clé USB Biométrique',
    dataLeaks: 'Recherche les fuites de données sur le Darkweb',
    
    // Toasts
    featureNotImplemented: '🚧 Cette fonctionnalité n\'est pas encore implémentée—mais ne vous inquiétez pas ! Vous pouvez la demander dans votre prochaine requête ! 🚀'
  },
  en: {
    // Navigation
    classicGenerator: 'Classic Generator',
    quantumGenerator: 'Quantum-Resistant',
    legalNotice: 'Legal Notice',
    
    // Common
    generate: 'Generate',
    copy: 'Copy',
    copied: 'Copied!',
    share: 'Share',
    regenerate: 'Regenerate',
    export: 'Export CSV',
    length: 'Length',
    quantity: 'Quantity',
    
    // Character sets
    characterSets: 'Character Sets',
    digits: 'Digits (0-9)',
    lowercase: 'Lowercase (a-z)',
    uppercase: 'Uppercase (A-Z)',
    special: 'Special',
    uncheckAllSpecial: 'Uncheck all special',
    excludeAmbiguous: 'Exclude ambiguous characters (o O 0 1 l I)',
    
    // Advanced constraints
    advancedConstraints: 'Advanced Constraints',
    minUppercase: 'Min. uppercase',
    minDigits: 'Min. digits',
    minSpecial: 'Min. special',
    blacklist: 'Blacklist',
    whitelist: 'Whitelist',
    avoidSequences: 'Avoid sequences (1234, abcd)',
    avoidRepetitions: 'Avoid repetitions',
    
    // Strength
    strength: 'Strength',
    entropy: 'Entropy',
    bits: 'bits',
    crackTime: 'Crack time',
    
    // Quantum
    quantumMode: 'Mode',
    randomPassword: 'Random password',
    passphrase: 'Passphrase (Diceware)',
    classicEntropy: 'Classic entropy',
    quantumEntropy: 'Post-quantum entropy',
    quickPresets: 'Quick presets',
    chars24: '24 characters',
    chars32: '32 characters',
    words10: '10 words',
    words12: '12 words',
    
    // History
    history: 'History',
    enableHistory: 'Enable history',
    clearHistory: 'Clear history',
    
    // Policy tester
    policyTester: 'Policy Tester',
    testPassword: 'Test a password',
    enterPassword: 'Enter a password...',
    
    // CTAs
    biometricKeys: 'Biometric USB Key',
    dataLeaks: 'Search for data leaks on the Darkweb',
    
    // Toasts
    featureNotImplemented: '🚧 This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('fr');

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'fr' ? 'en' : 'fr');
  };

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};