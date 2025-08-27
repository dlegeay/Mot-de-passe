import React, { useState, useMemo, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { Fingerprint, ShieldAlert, RefreshCw, Copy, Download, Lock, Unlock, BrainCircuit } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePasswordGenerator } from '@/hooks/usePasswordGenerator';
import { useToast } from '@/components/ui/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import PasswordStrength from '@/components/PasswordStrength';
import PolicyTester from '@/components/PolicyTester';
import { motion, AnimatePresence } from 'framer-motion';
import { Switch } from '@/components/ui/switch';

const ClassicGenerator = () => {
    const { t } = useLanguage();
    const { toast } = useToast();
    const { generatePassword, calculateEntropy, getStrength, estimateCrackTime, CHARSETS } = usePasswordGenerator();

    const [length, setLength] = useState(14);
    const [quantity, setQuantity] = useState(1);
    const [options, setOptions] = useState({
        useDigits: true,
        useLowercase: true,
        useUppercase: true,
        useSpecial: true,
        specialChars: CHARSETS.special,
        excludeAmbiguous: true,
        pronounceable: {
          enabled: false,
          language: 'fr',
          syllables: 4,
          hardening: {
            addDigits: 2,
            addSymbols: 1,
            randomCaps: true,
          }
        }
    });
    const [passwords, setPasswords] = useState([]);
    const [lockedPasswords, setLockedPasswords] = useState({});

    const charsetSize = useMemo(() => {
        let size = 0;
        let currentAlphabet = '';
        if (options.useDigits) currentAlphabet += CHARSETS.digits;
        if (options.useLowercase) currentAlphabet += CHARSETS.lowercase;
        if (options.useUppercase) currentAlphabet += CHARSETS.uppercase;
        if (options.useSpecial) currentAlphabet += options.specialChars;
        
        if (options.excludeAmbiguous) {
            const ambiguous = new Set(['o', 'O', '0', '1', 'l', 'I']);
            currentAlphabet = [...currentAlphabet].filter(char => !ambiguous.has(char)).join('');
        }
        
        return new Set(currentAlphabet.split('')).size;
    }, [options, CHARSETS]);

    const effectiveLength = useMemo(() => {
        if(options.pronounceable.enabled) {
             const { syllables = 4, hardening = {} } = options.pronounceable;
             const avgSyllableLength = 2.5;
             return Math.ceil(syllables * avgSyllableLength + (hardening.addDigits || 0) + (hardening.addSymbols || 0));
        }
        return length;
    }, [options.pronounceable, length]);
    
    const entropy = useMemo(() => calculateEntropy(effectiveLength, charsetSize, options), [effectiveLength, charsetSize, calculateEntropy, options]);
    const strength = useMemo(() => getStrength(entropy), [entropy, getStrength]);
    const crackTime = useMemo(() => estimateCrackTime(entropy), [entropy, estimateCrackTime]);

    const handleGenerate = useCallback(() => {
        if (!options.pronounceable.enabled && charsetSize === 0) {
            toast({ variant: 'destructive', title: 'Erreur', description: 'Veuillez sélectionner au moins un jeu de caractères.' });
            return;
        }
        if (!options.pronounceable.enabled && length < 12) {
            toast({ variant: 'destructive', title: 'Avertissement', description: 'Un mot de passe de moins de 12 caractères est déconseillé.' });
        }

        const newPasswords = Array.from({ length: quantity }).map((_, index) => {
            if (lockedPasswords[index]) {
                return lockedPasswords[index];
            }
            const result = generatePassword({ ...options, length });
            return result.password || "Erreur";
        });

        setPasswords(newPasswords);

        if (quantity === 1 && newPasswords[0] !== "Erreur") {
            navigator.clipboard.writeText(newPasswords[0]);
            toast({ title: '✅ Copié !', description: 'Le mot de passe a été copié dans le presse-papiers.' });
        }
    }, [length, quantity, options, charsetSize, generatePassword, toast, lockedPasswords]);

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        toast({ title: '✅ Copié !' });
    };

    const handleRegenerateOne = (index) => {
        const result = generatePassword({ ...options, length });
        if (result.password) {
            const updatedPasswords = [...passwords];
            updatedPasswords[index] = result.password;
            setPasswords(updatedPasswords);
        }
    };

    const toggleLock = (index) => {
        const newLocked = { ...lockedPasswords };
        if (newLocked[index]) {
            delete newLocked[index];
        } else {
            newLocked[index] = passwords[index];
        }
        setLockedPasswords(newLocked);
    };

    const exportCSV = () => {
        const header = 'password\n';
        const csvContent = passwords.join('\n');
        const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
        const blob = new Blob([bom, header, csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", "mots_de_passe.csv");
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };
    
    const handlePronounceableChange = (checked) => {
        setOptions(o => ({...o, pronounceable: {...o.pronounceable, enabled: checked}}));
    }
    
    const handleSyllablesChange = (val) => {
        setOptions(o => ({...o, pronounceable: {...o.pronounceable, syllables: val[0]}}));
    }
    
    const handleDigitsChange = (val) => {
        setOptions(o => ({...o, pronounceable: {...o.pronounceable, hardening: {...o.pronounceable.hardening, addDigits: val[0]}}}));
    }

    const handleSymbolsChange = (val) => {
        setOptions(o => ({...o, pronounceable: {...o.pronounceable, hardening: {...o.pronounceable.hardening, addSymbols: val[0]}}}));
    }

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <Helmet>
                <title>Générateur de Mot de Passe Classique - mot-de-passe.xyz</title>
                <meta name="description" content="Créez des mots de passe sécurisés, personnalisés et même prononçables avec notre générateur classique." />
            </Helmet>
            <div className="text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">{t('classicGenerator')}</h1>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">Générez des mots de passe robustes pour une sécurité optimale.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <Card className="lg:col-span-2">
                    <CardHeader><CardTitle>Options de Génération</CardTitle></CardHeader>
                    <CardContent className="space-y-8">
                        <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                          <BrainCircuit className="h-5 w-5 text-red-500" />
                          <Label htmlFor="pronounceable-switch" className="text-base font-semibold">Mots de passe prononçables</Label>
                          <Switch id="pronounceable-switch" checked={options.pronounceable.enabled} onCheckedChange={handlePronounceableChange} />
                        </div>
                        
                        <AnimatePresence>
                        {options.pronounceable.enabled ? (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-4 overflow-hidden">
                            <div className="space-y-2">
                                <Label>Syllabes: <span className="font-bold text-red-600">{options.pronounceable.syllables}</span></Label>
                                <Slider value={[options.pronounceable.syllables]} onValueChange={handleSyllablesChange} min={2} max={6} step={1} />
                            </div>
                            <div className="space-y-2">
                                <Label>Chiffres ajoutés: <span className="font-bold text-red-600">{options.pronounceable.hardening.addDigits}</span></Label>
                                <Slider value={[options.pronounceable.hardening.addDigits]} onValueChange={handleDigitsChange} min={0} max={4} step={1} />
                            </div>
                            <div className="space-y-2">
                                <Label>Symboles ajoutés: <span className="font-bold text-red-600">{options.pronounceable.hardening.addSymbols}</span></Label>
                                <Slider value={[options.pronounceable.hardening.addSymbols]} onValueChange={handleSymbolsChange} min={0} max={4} step={1} />
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="randomCaps" checked={options.pronounceable.hardening.randomCaps} onCheckedChange={(c) => setOptions(o => ({...o, pronounceable: {...o.pronounceable, hardening: {...o.pronounceable.hardening, randomCaps: c}}}))} />
                                <Label htmlFor="randomCaps">Majuscules aléatoires</Label>
                            </div>
                          </motion.div>
                        ) : (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-6 overflow-hidden">
                            <div className="space-y-2">
                                <Label>{t('length')}: <span className="font-bold text-red-600">{length}</span></Label>
                                <Slider value={[length]} onValueChange={(val) => setLength(val[0])} min={4} max={64} step={1} />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">{t('characterSets')}</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-center space-x-2"><Checkbox id="uppercase" checked={options.useUppercase} onCheckedChange={(c) => setOptions(o => ({...o, useUppercase: c}))} /><Label htmlFor="uppercase">{t('uppercase')}</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="lowercase" checked={options.useLowercase} onCheckedChange={(c) => setOptions(o => ({...o, useLowercase: c}))} /><Label htmlFor="lowercase">{t('lowercase')}</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="digits" checked={options.useDigits} onCheckedChange={(c) => setOptions(o => ({...o, useDigits: c}))} /><Label htmlFor="digits">{t('digits')}</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="special" checked={options.useSpecial} onCheckedChange={(c) => setOptions(o => ({...o, useSpecial: c}))} /><Label htmlFor="special">{t('special')}</Label></div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="excludeAmbiguous" checked={options.excludeAmbiguous} onCheckedChange={(c) => setOptions(o => ({...o, excludeAmbiguous: c}))} />
                                    <Label htmlFor="excludeAmbiguous">{t('excludeAmbiguous')}</Label>
                                </div>
                                {options.useSpecial && (
                                    <div className="space-y-2">
                                        <Label htmlFor="specialChars">Caractères spéciaux personnalisés</Label>
                                        <Input id="specialChars" value={options.specialChars} onChange={(e) => setOptions(o => ({...o, specialChars: e.target.value}))} />
                                    </div>
                                )}
                            </div>
                          </motion.div>
                        )}
                        </AnimatePresence>

                        <div className="space-y-2">
                            <Label>{t('quantity')}: <span className="font-bold text-red-600">{quantity}</span></Label>
                            <Slider value={[quantity]} onValueChange={(val) => setQuantity(val[0])} min={1} max={100} step={1} />
                        </div>
                        <Button onClick={handleGenerate} className="w-full" size="lg">{t('generate')}</Button>
                    </CardContent>
                </Card>

                <div className="space-y-8">
                    <Card>
                        <CardHeader><CardTitle>Analyse de Sécurité</CardTitle></CardHeader>
                        <CardContent>
                            <PasswordStrength strength={strength} entropy={entropy} crackTime={crackTime} />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <PolicyTester options={{...options, length: effectiveLength}} charsets={CHARSETS} />
                        </CardContent>
                    </Card>
                </div>
            </div>

            <AnimatePresence>
            {passwords.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="mt-12">
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle>Résultats</CardTitle>
                                {quantity > 1 && <Button variant="outline" size="sm" onClick={exportCSV}><Download className="h-4 w-4 mr-2" />{t('export')}</Button>}
                            </div>
                        </CardHeader>
                        <CardContent>
                            {quantity === 1 ? (
                                <div className="flex items-center justify-between bg-muted p-4 rounded-lg">
                                    <code className="text-lg font-mono break-all">{passwords[0]}</code>
                                    <div className="flex items-center space-x-2">
                                        <Button variant="ghost" size="icon" onClick={() => handleCopy(passwords[0])}><Copy className="h-5 w-5" /></Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                                    {passwords.map((p, i) => (
                                        <div key={i} className="flex items-center justify-between bg-muted p-2 rounded-lg">
                                            <code className="font-mono break-all">{p}</code>
                                            <div className="flex items-center space-x-1">
                                                <Button variant="ghost" size="icon" onClick={() => toggleLock(i)}>{lockedPasswords[i] ? <Lock className="h-4 w-4 text-red-500" /> : <Unlock className="h-4 w-4" />}</Button>
                                                <Button variant="ghost" size="icon" onClick={() => handleRegenerateOne(i)} disabled={!!lockedPasswords[i]}><RefreshCw className="h-4 w-4" /></Button>
                                                <Button variant="ghost" size="icon" onClick={() => handleCopy(p)}><Copy className="h-4 w-4" /></Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            )}
            </AnimatePresence>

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

export default ClassicGenerator;