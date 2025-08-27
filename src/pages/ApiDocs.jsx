import React from 'react';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Code } from 'lucide-react';

const CodeBlock = ({ children }) => (
  <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto">
    <code className="font-mono text-sm text-red-600 dark:text-red-400">{children}</code>
  </pre>
);

const ApiDocs = () => {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <Helmet>
        <title>Documentation API - mot-de-passe.xyz</title>
        <meta name="description" content="Documentation technique de l'API pour générer des mots de passe classiques et anti-quantiques via des requêtes GET." />
      </Helmet>
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Code className="mx-auto h-16 w-16 text-red-600" />
          <h1 className="mt-4 text-4xl font-extrabold text-gray-900 dark:text-white">
            Documentation API
          </h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Intégrez notre générateur de mots de passe dans vos propres applications.
          </p>
        </div>

        <div className="space-y-12">
          <Card>
            <CardHeader>
              <CardTitle>Introduction</CardTitle>
              <CardDescription>
                Notre API RESTful vous permet de générer des mots de passe sécurisés via de simples requêtes HTTP GET. L'API est conçue pour être simple, rapide et entièrement stateless.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p><strong>Endpoint de base :</strong> <code>https://www.mot-de-passe.xyz/api/</code></p>
              <p className="mt-2">Toutes les réponses sont au format JSON. En cas d'erreur, un statut HTTP approprié (ex: 400) est retourné avec un message d'erreur dans le corps de la réponse.</p>
            </CardContent>
          </Card>

          <section id="classic">
            <h2 className="text-3xl font-bold mb-4">Générateur Classique</h2>
            <p className="mb-4">Endpoint pour générer des mots de passe standards.</p>
            <CodeBlock>GET https://www.mot-de-passe.xyz/api/classic</CodeBlock>
            
            <h3 className="text-xl font-semibold mt-6 mb-2">Paramètres (Query)</h3>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li><code>length</code> (number, 4-64, défaut: 14): Longueur du mot de passe.</li>
              <li><code>quantity</code> (number, 1-100, défaut: 1): Nombre de mots de passe à générer.</li>
              <li><code>useDigits</code> (boolean, défaut: true): Inclure les chiffres.</li>
              <li><code>useLowercase</code> (boolean, défaut: true): Inclure les minuscules.</li>
              <li><code>useUppercase</code> (boolean, défaut: true): Inclure les majuscules.</li>
              <li><code>useSpecial</code> (boolean, défaut: true): Inclure les caractères spéciaux.</li>
              <li><code>specialChars</code> (string, URL-encoded): Chaîne de caractères spéciaux personnalisés.</li>
              <li><code>excludeAmbiguous</code> (boolean, défaut: true): Exclure les caractères ambigus.</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-2">Exemple de requête</h3>
            <CodeBlock>
              {`curl "https://www.mot-de-passe.xyz/api/classic?length=16&quantity=2&useSpecial=false"`}
            </CodeBlock>

            <h3 className="text-xl font-semibold mt-6 mb-2">Exemple de réponse (Succès)</h3>
            <CodeBlock>
{`{
  "passwords": [
    "Ag8k3jH7sPqVbN2f",
    "rT9mZ4xW6kLpEaC1"
  ],
  "entropy": 84.1,
  "crackTime": "des siècles"
}`}
            </CodeBlock>
          </section>

          <section id="quantum">
            <h2 className="text-3xl font-bold mb-4">Générateur Anti-Quantique</h2>
            <p className="mb-4">Endpoint pour générer des mots de passe ou des phrases de passe avec une sécurité renforcée contre les ordinateurs quantiques.</p>
            <CodeBlock>GET https://www.mot-de-passe.xyz/api/quantum</CodeBlock>

            <h3 className="text-xl font-semibold mt-6 mb-2">Paramètres (Query)</h3>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li><code>mode</code> (string, 'password' ou 'passphrase', défaut: 'password'): Type de secret à générer.</li>
              <li><code>quantity</code> (number, 1-100, défaut: 1): Quantité à générer.</li>
            </ul>
            <p><strong>Si <code>mode=password</code>:</strong></p>
            <ul className="list-disc list-inside space-y-2 ml-6 mb-4">
              <li>Mêmes paramètres que le générateur classique, avec <code>length</code> par défaut à 24.</li>
            </ul>
            <p><strong>Si <code>mode=passphrase</code>:</strong></p>
            <ul className="list-disc list-inside space-y-2 ml-6 mb-4">
              <li><code>wordCount</code> (number, 4-20, défaut: 12): Nombre de mots.</li>
              <li><code>separator</code> (string, défaut: '-'): Séparateur entre les mots.</li>
              <li><code>capitalize</code> (boolean, défaut: true): Mettre la première lettre de chaque mot en majuscule.</li>
              <li><code>addDigit</code> (boolean, défaut: false): Ajouter un chiffre à la fin.</li>
              <li><code>addSymbol</code> (boolean, défaut: false): Ajouter un symbole à la fin.</li>
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-2">Exemple de requête (Passphrase)</h3>
            <CodeBlock>
              {`curl "https://www.mot-de-passe.xyz/api/quantum?mode=passphrase&wordCount=10&capitalize=true"`}
            </CodeBlock>

            <h3 className="text-xl font-semibold mt-6 mb-2">Exemple de réponse (Succès)</h3>
            <CodeBlock>
{`{
  "passphrases": [
    "Aback-Abacus-Abalone-Abandon-Abash-Abate-Abbas-Abbey-Abbot-Abbott"
  ],
  "classicEntropy": 129,
  "quantumEntropy": 64
}`}
            </CodeBlock>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ApiDocs;