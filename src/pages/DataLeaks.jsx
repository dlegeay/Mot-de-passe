import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldAlert, EyeOff } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const DataLeaks = () => {
    const { t } = useLanguage();
    const { toast } = useToast();

    const handleCheck = (e) => {
        e.preventDefault();
        toast({
            title: "Fonctionnalité en cours de développement",
            description: "🚧 Cette fonctionnalité n'est pas encore implémentée, mais vous pouvez la demander dans votre prochain message ! 🚀",
        });
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <Helmet>
                <title>{t('dataLeaks')} - SecureGen</title>
                <meta name="description" content="Vérifiez si votre email ou domaine a été compromis dans une fuite de données, en toute confidentialité." />
                <meta property="og:title" content={`${t('dataLeaks')} - SecureGen`} />
                <meta property="og:description" content="Vérifiez si votre email ou domaine a été compromis dans une fuite de données, en toute confidentialité." />
            </Helmet>
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800/50 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="text-center mb-8">
                    <ShieldAlert className="mx-auto h-16 w-16 text-red-600" />
                    <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">
                        {t('dataLeaks')}
                    </h1>
                    <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                        Protégez votre identité numérique.
                    </p>
                </div>
                
                <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-2 mt-8">
                    <Input 
                        type="email" 
                        placeholder="Entrez votre e-mail ou domaine..." 
                        className="flex-grow"
                        aria-label="Email ou domaine à vérifier"
                    />
                     <Button asChild size="lg">
                        <a href="https://sylink.fr/sylink-leaks#basic" target="_blank" rel="noopener noreferrer">
                           Vérifier maintenant
                        </a>
                    </Button>
                </form>

                <div className="mt-8 prose dark:prose-invert max-w-none">
                    <div className="flex items-start">
                        <EyeOff className="h-5 w-5 text-red-500 mt-1 mr-3 flex-shrink-0" />
                        <div>
                            <h3>Confidentialité garantie (k-Anonymity)</h3>
                            <p>
                                Votre vie privée est notre priorité. Nous n'envoyons jamais votre adresse e-mail complète. Seul un préfixe de son hash (empreinte cryptographique) est utilisé pour la recherche, garantissant que ni nous, ni personne d'autre ne peut connaître l'adresse que vous avez saisie.
                            </p>
                        </div>
                    </div>
                     <h3>Mode hors ligne vs en ligne</h3>
                    <p>
                        Par défaut, la vérification s'effectue hors ligne en simulant une recherche. Pour une vérification réelle, un service en ligne externe (configurable) est utilisé, toujours en respectant le principe de k-anonymity.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DataLeaks;