import React from 'react';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calculator, BrainCircuit, ShieldCheck } from 'lucide-react';

const Calculations = () => {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <Helmet>
        <title>Comment sont faits les calculs - mot-de-passe.xyz</title>
        <meta name="description" content="Découvrez les méthodes de calcul de l'entropie et de la sécurité (classique et post-quantique) utilisées par notre générateur de mots de passe." />
        <meta property="og:title" content="Comment sont faits les calculs - mot-de-passe.xyz" />
        <meta property="og:description" content="Explications détaillées sur le calcul de l'entropie, la résistance à la force brute et l'impact des ordinateurs quantiques." />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Calculator className="mx-auto h-16 w-16 text-red-600 mb-4" />
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Comment sont faits les calculs ?
          </h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
            La transparence est clé en sécurité. Voici comment nous évaluons la force de vos mots de passe.
          </p>
        </div>

        <div className="space-y-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <BrainCircuit className="h-8 w-8 text-blue-500" />
                L'Entropie : Mesurer le Chaos
              </CardTitle>
              <CardDescription>
                L'entropie, mesurée en bits, quantifie le niveau d'incertitude et d'imprévisibilité d'un mot de passe. Plus l'entropie est élevée, plus il est difficile à deviner ou à casser par force brute.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 prose dark:prose-invert max-w-none">
              <p>
                La formule de base pour l'entropie (H) d'un mot de passe est :
              </p>
              <div className="bg-muted p-4 rounded-lg text-center font-mono">
                H = L × log₂(N)
              </div>
              <ul>
                <li><strong>H</strong> : L'entropie totale en bits.</li>
                <li><strong>L</strong> : La longueur du mot de passe (nombre de caractères).</li>
                <li><strong>N</strong> : La taille de l'alphabet utilisé (le nombre de caractères possibles pour chaque position).</li>
              </ul>
              <p>
                Par exemple, un mot de passe de 12 caractères utilisant des majuscules, des minuscules et des chiffres (N = 26 + 26 + 10 = 62) a une entropie de :
                <br />
                12 × log₂(62) ≈ 12 × 5.95 ≈ 71.4 bits.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <ShieldCheck className="h-8 w-8 text-purple-500" />
                L'Impact Quantique : L'Algorithme de Grover
              </CardTitle>
              <CardDescription>
                Les ordinateurs quantiques futurs pourraient utiliser l'algorithme de Grover pour accélérer les attaques par force brute.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 prose dark:prose-invert max-w-none">
              <p>
                L'algorithme de Grover ne casse pas les mots de passe instantanément, mais il réduit considérablement le nombre d'essais nécessaires. En théorie, il peut trouver une entrée dans une base de données non triée en un temps proportionnel à la racine carrée du nombre d'éléments (√N), alors qu'un ordinateur classique aurait besoin de N/2 essais en moyenne.
              </p>
              <p>
                Cet effet divise par deux la sécurité effective en bits de votre mot de passe. La formule de l'entropie post-quantique (H_pq) devient donc :
              </p>
              <div className="bg-muted p-4 rounded-lg text-center font-mono">
                H_pq ≈ H / 2
              </div>
              <p>
                Un mot de passe avec 128 bits d'entropie classique offre une sécurité équivalente à environ 64 bits face à une attaque quantique. C'est pourquoi notre générateur "Anti-Quantique" vous recommande des mots de passe avec une entropie classique beaucoup plus élevée, visant une sécurité post-quantique d'au moins 64, 80, voire 100 bits.
              </p>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Calculator className="h-8 w-8 text-green-500" />
                Cas des Phrases de Passe (Diceware)
              </CardTitle>
              <CardDescription>
                Pour les phrases de passe, le calcul est similaire mais se base sur le nombre de mots.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 prose dark:prose-invert max-w-none">
              <p>
                La formule est adaptée comme suit :
              </p>
              <div className="bg-muted p-4 rounded-lg text-center font-mono">
                H = W × log₂(D)
              </div>
              <ul>
                <li><strong>H</strong> : L'entropie totale en bits.</li>
                <li><strong>W</strong> : Le nombre de mots dans la phrase de passe.</li>
                <li><strong>D</strong> : La taille du dictionnaire de mots (le nombre de mots possibles).</li>
              </ul>
              <p>
                Notre générateur utilise la liste de mots Diceware standard, qui contient 7776 mots. L'entropie pour chaque mot est donc :
                <br />
                log₂(7776) ≈ 12.925 bits.
              </p>
              <p>
                Une phrase de passe de 10 mots aura donc une entropie d'environ 10 × 12.925 ≈ 129 bits, offrant une sécurité post-quantique d'environ 64.5 bits.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Calculations;