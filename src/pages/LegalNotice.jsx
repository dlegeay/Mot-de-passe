import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/contexts/LanguageContext';

const LegalNotice = () => {
    const { t } = useLanguage();

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <Helmet>
                <title>{t('legalNotice')} - mot-de-passe.xyz</title>
                <meta name="description" content="Consultez les mentions légales de notre application de génération de mots de passe." />
                 <meta property="og:title" content={`${t('legalNotice')} - mot-de-passe.xyz`} />
                <meta property="og:description" content="Consultez les mentions légales de notre application de génération de mots de passe." />
            </Helmet>
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800/50 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">
                    Mentions légales — mot-de-passe.xyz
                </h1>
                <div className="prose dark:prose-invert max-w-none">
                    <section>
                        <h2>1) Éditeur du site</h2>
                        <p>mot-de-passe.xyz est édité par SYLINK TECHNOLOGIE (SAS), immatriculée au RCS Clermont-Ferrand n° 829 104 595.</p>
                        <p>Siège social : 35 Rue Blatin, 63000 Clermont-Ferrand, France.</p>
                        <p>Téléphone : +33 (0) 4 15 54 00 00.</p>
                        <p>SIREN : 829 104 595 — SIRET (siège) : 829 104 595 00022.</p>
                        <p>Directeur de la publication : M. David Legeay, Président.</p>
                    </section>
                    <section>
                        <h2>2) Hébergeur du site</h2>
                        <p>Hostinger International Ltd.</p>
                        <p>Adresse : 61 Lordou Vironos str., 6023 Larnaca, Chypre.</p>
                        <p>Contact général : <a href="https://www.hostinger.com/fr/contact" target="_blank" rel="noopener noreferrer">https://www.hostinger.com/fr/contact</a>.</p>
                        <p>Contact RGPD / DPO : gdpr@hostinger.com.</p>
                        <p>(Adresse officielle publiée dans les pages légales Hostinger.)</p>
                    </section>
                    <section>
                        <h2>3) Accès et utilisation</h2>
                        <p>L’accès au site et son utilisation impliquent l’acceptation pleine et entière des présentes mentions. L’éditeur se réserve le droit de modifier le site et/ou ces mentions à tout moment, sans préavis.</p>
                    </section>
                    <section>
                        <h2>4) Propriété intellectuelle</h2>
                        <p>L’ensemble des contenus présents sur le site (textes, visuels, logos, marques, éléments graphiques et logiciels) est protégé par le droit de la propriété intellectuelle. Toute reproduction, représentation, modification, diffusion ou exploitation, totale ou partielle, sans autorisation écrite préalable est interdite. Toute utilisation illicite pourra donner lieu à des poursuites.</p>
                    </section>
                    <section>
                        <h2>5) Responsabilités</h2>
                        <p>Le site est fourni « en l’état ». L’éditeur ne garantit ni l’absence d’erreurs, ni l’accès continu, ni l’absence de virus. L’utilisation du site se fait sous la seule responsabilité de l’utilisateur. L’éditeur ne saurait être tenu responsable des dommages directs ou indirects (perte de données, de profits, d’exploitation, etc.) résultant de l’utilisation ou de l’impossibilité d’utiliser le site, ni des contenus des sites tiers accessibles via des liens.</p>
                    </section>
                    <section>
                        <h2>6) Données personnelles & Cookies (RGPD)</h2>
                        <ul>
                            <li><strong>Aucune collecte via le site :</strong> nous ne collectons aucune donnée personnelle lors de la simple navigation.</li>
                            <li><strong>Aucun cookie n’est déposé</strong> (y compris mesure d’audience).</li>
                            <li><strong>Aucun traceur</strong> (publicitaire, fingerprinting, pixels) n’est utilisé.</li>
                            <li><strong>Aucun transfert de données à des tiers</strong> et aucun profilage.</li>
                        </ul>
                        <p>En conséquence, aucun bandeau cookies n’est affiché.</p>
                        <p>Si vous nous contactez spontanément (e-mail/téléphone), vos données ne servent qu’au traitement de votre demande puis sont supprimées dès clôture du suivi (au plus tard dans un délai raisonnable).</p>
                        <h3>Hébergement & journaux techniques</h3>
                        <p>L’hébergeur peut générer des logs techniques (ex. IP, horodatage, user-agent) strictement nécessaires à la sécurité et à l’exploitation du service. Ces journaux ne sont pas utilisés par SYLINK à des fins marketing.</p>
                        <h3>Exercer vos droits</h3>
                        <p>Conformément au RGPD, vous disposez des droits d’accès, de rectification, d’effacement, de limitation et d’opposition.</p>
                        <p>Contact : contact@sylink.fr ou SYLINK TECHNOLOGIE, 35 Rue Blatin, 63000 Clermont-Ferrand.</p>
                        <p>(Le DPO de l’hébergeur : gdpr@hostinger.com.)</p>
                    </section>
                    <section>
                        <h2>7) Sécurité</h2>
                        <p>Nous mettons en œuvre des mesures raisonnables pour assurer la sécurité et l’intégrité du site. L’utilisateur demeure responsable de la protection de ses équipements et de ses données.</p>
                    </section>
                    <section>
                        <h2>8) Suspension / Maintenance</h2>
                        <p>SYLINK TECHNOLOGIE se réserve le droit de suspendre, limiter ou interrompre temporairement le site pour des raisons techniques (maintenance, sécurité, mises à jour) sans préavis ni indemnité.</p>
                    </section>
                    <section>
                        <h2>9) Droit applicable – Litiges</h2>
                        <p>Les présentes sont régies par le droit français. En cas de litige et à défaut d’accord amiable, compétence exclusive des tribunaux français.</p>
                    </section>
                    <section>
                        <h2>10) Contact</h2>
                        <p>Pour toute question relative au site ou aux présentes mentions : contact@sylink.fr.</p>
                    </section>
                    <p><em>Dernière mise à jour : 11 août 2025.</em></p>
                </div>
            </div>
        </div>
    );
};

export default LegalNotice;