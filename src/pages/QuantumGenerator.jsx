import React, { useState, useMemo, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from "@/components/ui/button";
import { Fingerprint, ShieldAlert, RefreshCw, Copy, Download, Lock, Unlock, Zap, Info } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useQuantumPasswordGenerator } from '@/hooks/useQuantumPasswordGenerator';
import { useToast } from '@/components/ui/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import QuantumStrengthGauge from '@/components/QuantumStrengthGauge';
import { motion, AnimatePresence } from 'framer-motion';

const QuantumGenerator = () => {
    const { t } = useLanguage();
    const { toast } = useToast();
    const { 
        generatePassword,
        generatePassphrase, 
        calculateEntropy,
        quantumBits, 
        calculatePassphraseEntropy,
        suggestLengthForQuantum,
        CHARSETS
    } = useQuantumPasswordGenerator();

    const [mode, setMode] = useState('password');
    const [quantity, setQuantity] = useState(1);
    const [results, setResults] = useState([]);
    const [locked, setLocked] = useState({});

    // Password state
    const [pwdLength, setPwdLength] = useState(24);
    const [pwdOptions, setPwdOptions] = useState({
        useDigits: true, useLowercase: true, useUppercase: true, useSpecial: true,
        specialChars: CHARSETS.special, excludeAmbiguous: true,
    });
    
    // Passphrase state
    const [ppOptions, setPpOptions] = useState({
        wordCount: 12, separator: '-', capitalize: true, addDigit: false, addSymbol: false
    });

    const alphabetSize = useMemo(() => {
        let currentAlphabet = '';
        if (pwdOptions.useDigits) currentAlphabet += CHARSETS.digits;
        if (pwdOptions.useLowercase) currentAlphabet += CHARSETS.lowercase;
        if (pwdOptions.useUppercase) currentAlphabet += CHARSETS.uppercase;
        if (pwdOptions.useSpecial) currentAlphabet += pwdOptions.specialChars;
        
        if (pwdOptions.excludeAmbiguous) {
            const ambiguous = new Set(['o', 'O', '0', '1', 'l', 'I']);
            currentAlphabet = [...currentAlphabet].filter(char => !ambiguous.has(char)).join('');
        }
        
        return new Set(currentAlphabet.split('')).size;
    }, [pwdOptions, CHARSETS]);

    const classicEntropy = useMemo(() => {
        if (mode === 'password') {
            return calculateEntropy(pwdLength, alphabetSize);
        }
        return calculatePassphraseEntropy(ppOptions);
    }, [mode, pwdLength, alphabetSize, ppOptions, calculateEntropy, calculatePassphraseEntropy]);

    const qBits = useMemo(() => quantumBits(classicEntropy), [classicEntropy, quantumBits]);

    const handleGenerate = useCallback(() => {
        try {
            let newResults = [];
            const generatorOptions = {
                length: pwdLength,
                ...pwdOptions,
            };

            if (mode === 'password') {
                if (alphabetSize === 0) {
                    toast({ variant: 'destructive', title: 'Erreur', description: 'Veuillez sélectionner au moins un jeu de caractères.' });
                    return;
                }
                newResults = Array.from({ length: quantity }).map((_, i) => 
                    locked[i] ? {password: locked[i]} : generatePassword(generatorOptions)
                ).map(r => r.password);
            } else { // passphrase
                newResults = Array.from({ length: quantity }).map((_, i) =>
                    locked[i] ? {password: locked[i]} : generatePassphrase({ ...ppOptions, quantity: 1 })
                ).map(r => r.password);
            }
            setResults(newResults);
            if (quantity === 1 && newResults.length > 0) {
                navigator.clipboard.writeText(newResults[0]);
                toast({ title: '✅ Copié !', description: 'Copié dans le presse-papiers.' });
            }
        } catch (error) {
            toast({ variant: 'destructive', title: 'Erreur', description: error.message });
        }
    }, [mode, quantity, pwdLength, pwdOptions, ppOptions, alphabetSize, locked, generatePassword, generatePassphrase, toast]);

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        toast({ title: '✅ Copié !' });
    };

    const handleRegenerateOne = (index) => {
        try {
            let newValue;
             const generatorOptions = {
                length: pwdLength,
                ...pwdOptions,
            };
            if (mode === 'password') {
                newValue = generatePassword(generatorOptions).password;
            } else {
                newValue = generatePassphrase({ ...ppOptions, quantity: 1 }).password;
            }
            const updatedResults = [...results];
            updatedResults[index] = newValue;
            setResults(updatedResults);
        } catch (error) {
            toast({ variant: 'destructive', title: 'Erreur', description: error.message });
        }
    };
    
    const toggleLock = (index) => {
        const newLocked = { ...locked };
        if (newLocked[index]) delete newLocked[index];
        else newLocked[index] = results[index];
        setLocked(newLocked);
    };

    const exportCSV = () => {
        const header = 'password\n';
        const csvContent = results.join('\n');
        const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
        const blob = new Blob([bom, header, csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        link.setAttribute("href", URL.createObjectURL(blob));
        link.setAttribute("download", "mots_de_passe_quantiques.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const setPreset = (targetQuantumBits) => {
        if(mode === 'password') {
            setPwdLength(suggestLengthForQuantum(targetQuantumBits, alphabetSize > 0 ? alphabetSize : 70));
        } else {
            if(targetQuantumBits <= 64) setPpOptions(o => ({...o, wordsCount: 10}));
            else if(targetQuantumBits <= 80) setPpOptions(o => ({...o, wordsCount: 12}));
            else setPpOptions(o => ({...o, wordsCount: 14}));
        }
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <Helmet>
                <title>{t('quantumGenerator')} - SecureGen</title>
                <meta name="description" content="Générez des mots de passe et phrases de passe ultra-sécurisés, conçus pour résister aux futures attaques quantiques. Estimez la sécurité post-quantique (PQ)." />
                <meta property="og:title" content={`${t('quantumGenerator')} - SecureGen`} />
                <meta property="og:description" content="Générez des mots de passe et phrases de passe ultra-sécurisés, conçus pour résister aux futures attaques quantiques." />
                <meta name="keywords" content="générateur mot de passe, anti-quantique, post-quantique, sécurité, passphrase, diceware, entropie" />
            </Helmet>
            <div className="text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center justify-center gap-2">
                    <Zap className="h-8 w-8 text-purple-500" />
                    {t('quantumGenerator')}
                </h1>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Préparez-vous à la prochaine ère de la sécurité numérique.</p>
            </div>

            <Tabs value={mode} onValueChange={setMode} className="w-full mb-12">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="password">{t('randomPassword')}</TabsTrigger>
                    <TabsTrigger value="passphrase">{t('passphrase')}</TabsTrigger>
                </TabsList>
                <TabsContent value="password" className="mt-8">
                    <Card>
                        <CardHeader><CardTitle>Options du Mot de Passe</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label>{t('length')}: <span className="font-bold text-red-600">{pwdLength}</span></Label>
                                <Slider value={[pwdLength]} onValueChange={(v) => setPwdLength(v[0])} min={8} max={128} step={1} />
                            </div>
                            <div className="space-y-4">
                               <h3 className="text-md font-semibold">{t('characterSets')}</h3>
                               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-center space-x-2"><Checkbox id="p_uc" checked={pwdOptions.useUppercase} onCheckedChange={(c) => setPwdOptions(o => ({...o, useUppercase: c}))} /><Label htmlFor="p_uc">{t('uppercase')}</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="p_lc" checked={pwdOptions.useLowercase} onCheckedChange={(c) => setPwdOptions(o => ({...o, useLowercase: c}))} /><Label htmlFor="p_lc">{t('lowercase')}</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="p_di" checked={pwdOptions.useDigits} onCheckedChange={(c) => setPwdOptions(o => ({...o, useDigits: c}))} /><Label htmlFor="p_di">{t('digits')}</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="p_sp" checked={pwdOptions.useSpecial} onCheckedChange={(c) => setPwdOptions(o => ({...o, useSpecial: c}))} /><Label htmlFor="p_sp">{t('special')}</Label></div>
                                </div>
                                <div className="flex items-center space-x-2"><Checkbox id="p_amb" checked={pwdOptions.excludeAmbiguous} onCheckedChange={(c) => setPwdOptions(o => ({...o, excludeAmbiguous: c}))} /><Label htmlFor="p_amb">{t('excludeAmbiguous')}</Label></div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="passphrase" className="mt-8">
                    <Card>
                        <CardHeader><CardTitle>Options de la Phrase de Passe</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label>Nombre de mots: <span className="font-bold text-red-600">{ppOptions.wordCount}</span></Label>
                                <Slider value={[ppOptions.wordCount]} onValueChange={(v) => setPpOptions(o=>({...o, wordCount: v[0]}))} min={4} max={20} step={1} />
                            </div>
                            <div className="space-y-2">
                               <Label>Séparateur</Label>
                               <Input value={ppOptions.separator} onChange={(e) => setPpOptions(o => ({...o, separator: e.target.value}))} />
                            </div>
                             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="flex items-center space-x-2"><Checkbox id="pp_cap" checked={ppOptions.capitalize} onCheckedChange={(c) => setPpOptions(o=>({...o, capitalize: c}))} /><Label htmlFor="pp_cap">Majuscules</Label></div>
                                <div className="flex items-center space-x-2"><Checkbox id="pp_dig" checked={ppOptions.addDigit} onCheckedChange={(c) => setPpOptions(o=>({...o, addDigit: c}))} /><Label htmlFor="pp_dig">Ajouter chiffre</Label></div>
                                <div className="flex items-center space-x-2"><Checkbox id="pp_sym" checked={ppOptions.addSymbol} onCheckedChange={(c) => setPpOptions(o=>({...o, addSymbol: c}))} /><Label htmlFor="pp_sym">Ajouter symbole</Label></div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader><CardTitle>Génération</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>{t('quantity')}: <span className="font-bold text-red-600">{quantity}</span></Label>
                                <Slider value={[quantity]} onValueChange={(val) => setQuantity(val[0])} min={1} max={100} step={1} />
                            </div>
                            <Button onClick={handleGenerate} className="w-full" size="lg"><Zap className="mr-2 h-4 w-4"/> {t('generate')}</Button>
                        </CardContent>
                    </Card>
                     <AnimatePresence>
                    {results.length > 0 && (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                            <Card>
                                <CardHeader><div className="flex justify-between items-center"><CardTitle>Résultats</CardTitle>{quantity > 1 && <Button variant="outline" size="sm" onClick={exportCSV}><Download className="h-4 w-4 mr-2" />{t('export')}</Button>}</div></CardHeader>
                                <CardContent>
                                    <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                                        {results.map((p, i) => (
                                            <div key={i} className="flex items-center justify-between bg-muted p-2 rounded-lg">
                                                <code className="font-mono break-all text-sm">{p}</code>
                                                <div className="flex items-center space-x-1">
                                                    <Button variant="ghost" size="icon" onClick={() => toggleLock(i)}>{locked[i] ? <Lock className="h-4 w-4 text-red-500" /> : <Unlock className="h-4 w-4" />}</Button>
                                                    <Button variant="ghost" size="icon" onClick={() => handleRegenerateOne(i)} disabled={!!locked[i]}><RefreshCw className="h-4 w-4" /></Button>
                                                    <Button variant="ghost" size="icon" onClick={() => handleCopy(p)}><Copy className="h-4 w-4" /></Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}
                    </AnimatePresence>
                </div>

                <div className="space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Analyse de Sécurité Quantique</CardTitle>
                            <CardDescription>Estimation de la résistance face aux ordinateurs classiques et quantiques.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <QuantumStrengthGauge classicEntropy={classicEntropy} quantumEntropy={qBits} />
                             <div className="mt-4 space-y-2">
                                <Label>Presets de sécurité PQ</Label>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={() => setPreset(64)}>~64 bits</Button>
                                    <Button variant="outline" size="sm" onClick={() => setPreset(80)}>~80 bits</Button>
                                    <Button variant="outline" size="sm" onClick={() => setPreset(100)}>~100 bits</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            <Card className="mt-16 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Info className="text-blue-500"/>Bonnes Pratiques Post-Quantiques</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                    <p>Les "mots de passe anti-quantiques" n'existent pas. La stratégie est d'augmenter massivement l'entropie pour que même avec l'accélération de l'algorithme de Grover, le cassage par force brute reste infaisable.</p>
                    <ul>
                        <li><strong>Stockage Côté Serveur:</strong> Utilisez des algorithmes de hachage résistants comme Argon2id (avec ≥256 MiB de mémoire, 2-3 itérations), un sel unique par mot de passe, et un "pepper" global.</li>
                        <li><strong>Authentification Multi-Facteurs (MFA):</strong> Le MFA reste votre meilleure défense. Combinez votre mot de passe robuste avec une clé de sécurité FIDO2 ou une application d'authentification.</li>
                        <li><strong>Transmission:</strong> À l'avenir, la transition vers des protocoles TLS hybrides (classique + PQC comme Kyber) protégera les données en transit.</li>
                    </ul>
                </CardContent>
            </Card>

            <section className="mt-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 text-center">
                        <Fingerprint className="mx-auto h-12 w-12 text-red-600" />
                        <h2 className="mt-4 text-xl font-bold">{t('biometricKeys')}</h2>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">Passez au niveau supérieur de la sécurité avec les clés biométriques FIDO2.</p>
                        <Button asChild className="mt-4"><a href="https://sylink.fr/sylink-safekey" target="_blank" rel="noopener noreferrer">En savoir plus</a></Button>
                    </div>
                    <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 text-center">
                        <ShieldAlert className="mx-auto h-12 w-12 text-red-600" />
                        <h2 className="mt-4 text-xl font-bold">{t('dataLeaks')}</h2>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">Vérifiez si vos informations ont été exposées dans des fuites de données.</p>
                        <Button asChild className="mt-4"><a href="https://sylink.fr/sylink-leaks#basic" target="_blank" rel="noopener noreferrer">Vérifier maintenant</a></Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default QuantumGenerator;