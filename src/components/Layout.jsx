import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Shield, Lock, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/' || path === '/generateur') {
      return location.pathname === '/' || location.pathname === '/generateur';
    }
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-200">
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-red-600" />
                <span className="font-bold text-xl text-gray-900 dark:text-white">
                  mot-de-passe.xyz
                </span>
              </Link>
            </div>

            <div className="hidden md:flex items-center justify-center flex-1 space-x-2">
              <Link
                to="/generateur"
                className={`px-4 py-2 rounded-md text-base font-semibold transition-colors ${
                  isActive('/generateur')
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                }`}
              >
                {t('classicGenerator')}
              </Link>
              <Link
                to="/quantique"
                className={`px-4 py-2 rounded-md text-base font-semibold transition-colors flex items-center gap-2 ${
                  isActive('/quantique')
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                }`}
              >
                <Lock className="h-4 w-4" />
                {t('quantumGenerator')}
              </Link>
              <Link
                to="/api"
                className={`px-4 py-2 rounded-md text-base font-semibold transition-colors flex items-center gap-2 ${
                  isActive('/api')
                    ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                }`}
              >
                <Code className="h-4 w-4" />
                API
              </Link>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="h-9 w-9"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="border-t bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-600 dark:text-gray-400 space-y-2">
            <p>
              © 2025 mot-de-passe.xyz. Générateur de mots de passe sécurisé.
            </p>
            <div className="flex justify-center items-center space-x-4">
               <Link
                to="/mentions-legales"
                className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              >
                {t('legalNotice')}
              </Link>
              <span>•</span>
              <Link
                to="/calculs"
                className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
              >
                Comment sont faits les calculs ?
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;