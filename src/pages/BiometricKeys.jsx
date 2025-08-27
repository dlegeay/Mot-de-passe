import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from "@/components/ui/button";
import { Lock, Fingerprint, ShieldCheck } from 'lucide-react';

const BiometricKeys = () => {
    const { t } = useLanguage();

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <Helmet>
                <title>{t('biometricKeys')} - SecureGen</title>
                <meta name="description" content="Découvrez la sécurité renforcée avec les clés USB biométriques FIDO2." />
                <meta property="og:title" content={`${t('biometricKeys')} - SecureGen`} />
                <meta property="og:description" content="Découvrez la sécurité renforcée avec les clés USB biométriques FIDO2." />
            </Helmet>
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800/50 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="text-center mb-8">
                    <Fingerprint className="mx-auto h-16 w-16 text-red-600" />
                    <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">
                        {t('biometricKeys')}
                    </h1>
                    <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                        La nouvelle génération d'authentification sécurisée.
                    </p>
                </div>
                
                <div className="prose dark:prose-invert max-w-none">
                    <p>
                        Les clés de sécurité FIDO2, comme les clés USB biométriques, offrent une protection inégalée pour vos comptes en ligne. Elles remplacent les mots de passe par une authentification forte et résistante au phishing.
                    </p>
                    
                    <h3>Comment ça marche ?</h3>
                    <ul className="space-y-4">
                        <li className="flex items-start">
                            <Lock className="h-5 w-5 text-red-500 mt-1 mr-3 flex-shrink-0" />
                            <span><strong>Sécurité matérielle :</strong> Vos informations d'identification sont stockées en toute sécurité dans un élément matériel dédié, à l'abri des logiciels malveillants.</span>
                        </li>
                        <li className="flex items-start">
                            <Fingerprint className="h-5 w-5 text-red-500 mt-1 mr-3 flex-shrink-0" />
                            <span><strong>Authentification biométrique :</strong> Utilisez votre empreinte digitale pour une connexion rapide et sécurisée. Personne d'autre ne peut utiliser votre clé.</span>
                        </li>
                        <li className="flex items-start">
                            <ShieldCheck className="h-5 w-5 text-red-500 mt-1 mr-3 flex-shrink-0" />
                            <span><strong>Protection anti-phishing :</strong> La clé ne fonctionne que sur les sites web légitimes que vous avez enregistrés, vous protégeant ainsi des tentatives d'hameçonnage.</span>
                        </li>
                    </ul>

                    <h3>Cas d'usage</h3>
                    <p>
                        Idéal pour sécuriser vos e-mails, réseaux sociaux, comptes bancaires, et tout service en ligne compatible FIDO2/WebAuthn.
                    </p>
                </div>

                <div className="text-center mt-8">
                    <Button asChild size="lg">
                        <a href="https://sylink.fr/sylink-safekey" target="_blank" rel="noopener noreferrer">
                            Voir les clés compatibles
                        </a>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default BiometricKeys;