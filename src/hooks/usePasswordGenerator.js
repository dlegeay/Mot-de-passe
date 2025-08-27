import { useCallback, useMemo } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { PHONEMES } from '@/lib/phonemes';

export const usePasswordGenerator = () => {
    const { toast } = useToast();

    const CHARSETS = useMemo(() => ({
        digits: '0123456789',
        lowercase: 'abcdefghijklmnopqrstuvwxyz',
        uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        special: '~!@#$%^&*()-_=+[]{}|;:,.<>/?',
    }), []);
    
    const secureRand = (max) => {
        const randomBuffer = new Uint32Array(1);
        crypto.getRandomValues(randomBuffer);
        let randomNumber = randomBuffer[0] / (0xffffffff + 1);
        return Math.floor(randomNumber * max);
    };

    const shuffleArray = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = secureRand(i + 1);
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };

    const generatePronounceablePassword = useCallback((options) => {
        const { language = 'fr', syllables = 4, hardening = {} } = options.pronounceable;
        const { addDigits = 0, addSymbols = 0, randomCaps = false } = hardening;
        const langPhonemes = PHONEMES[language];
    
        let corePassword = '';
        for (let i = 0; i < syllables; i++) {
            const onset = langPhonemes.C[secureRand(langPhonemes.C.length)];
            const nucleus = langPhonemes.V[secureRand(langPhonemes.V.length)];
            const useCoda = secureRand(100) < 45;
            const coda = useCoda ? langPhonemes.X[secureRand(langPhonemes.X.length)] : '';
            corePassword += onset + nucleus + coda;
        }

        let passwordArray = corePassword.split('');

        if (randomCaps) {
            const capsCount = secureRand(2) + 1;
            for(let i=0; i<capsCount; i++) {
                const index = secureRand(passwordArray.length);
                passwordArray[index] = passwordArray[index].toUpperCase();
            }
        }
        
        for (let i = 0; i < addDigits; i++) {
            const digit = CHARSETS.digits[secureRand(CHARSETS.digits.length)];
            const index = secureRand(passwordArray.length + 1);
            passwordArray.splice(index, 0, digit);
        }
        
        for (let i = 0; i < addSymbols; i++) {
            const symbol = CHARSETS.special[secureRand(CHARSETS.special.length)];
            const index = secureRand(passwordArray.length + 1);
            passwordArray.splice(index, 0, symbol);
        }
    
        return shuffleArray(passwordArray).join('');
    }, [CHARSETS]);
    
    const generatePassword = useCallback((options) => {
        if (options.pronounceable?.enabled) {
            const password = generatePronounceablePassword(options);
            return { password };
        }

        const { length = 14, useDigits = true, useLowercase = true, useUppercase = true, useSpecial = true, specialChars = CHARSETS.special, excludeAmbiguous = true } = options;

        let alphabet = '';
        if (useDigits) alphabet += CHARSETS.digits;
        if (useLowercase) alphabet += CHARSETS.lowercase;
        if (useUppercase) alphabet += CHARSETS.uppercase;
        if (useSpecial) alphabet += specialChars;

        if (excludeAmbiguous) {
            const ambiguous = new Set(['o', 'O', '0', '1', 'l', 'I']);
            alphabet = [...alphabet].filter(char => !ambiguous.has(char)).join('');
        }

        if (alphabet.length === 0) {
            return { error: 'No character set selected.' };
        }

        let password = '';
        const alphabetChars = alphabet.split('');
        for (let i = 0; i < length; i++) {
            password += alphabetChars[secureRand(alphabetChars.length)];
        }

        return { password };
    }, [CHARSETS, generatePronounceablePassword]);

    const calculateEntropy = useCallback((length, charsetSize, options) => {
        if(options?.pronounceable?.enabled) {
             const { syllables = 4, hardening = {}, language = 'fr' } = options.pronounceable;
             const { addDigits = 0, addSymbols = 0 } = hardening;
             const langPhonemes = PHONEMES[language];
             
             const C = langPhonemes.C.length;
             const V = langPhonemes.V.length;
             const X = langPhonemes.X.length;
             
             const entropyPerSyllable = Math.log2(C) + Math.log2(V) + (0.45 * Math.log2(X));
             let totalEntropy = syllables * entropyPerSyllable;

             totalEntropy += addDigits * Math.log2(CHARSETS.digits.length);
             totalEntropy += addSymbols * Math.log2(CHARSETS.special.length);
             
             return Math.round(totalEntropy);
        }

        if (charsetSize === 0) return 0;
        return Math.round(length * Math.log2(charsetSize));
    }, [CHARSETS]);

    const getStrength = useCallback((entropy) => {
        if (entropy >= 128) return { label: 'Très Fort', color: 'text-green-500' };
        if (entropy >= 80) return { label: 'Fort', color: 'text-yellow-500' };
        if (entropy >= 60) return { label: 'Moyen', color: 'text-orange-500' };
        return { label: 'Faible', color: 'text-red-500' };
    }, []);

    const estimateCrackTime = useCallback((entropy) => {
        const attemptsPerSecond = 1e12; // 1 trillion guesses/sec (very optimistic for an attacker)
        const seconds = (2 ** entropy) / attemptsPerSecond / 2; // Average time is half the total possibilities

        if (seconds < 60) return "quelques secondes";
        if (seconds < 3600) return "quelques minutes";
        if (seconds < 86400) return "quelques heures";
        if (seconds < 2592000) return "quelques jours";
        if (seconds < 31536000) return "quelques mois";
        if (seconds < 3153600000) return "quelques années";
        return "des siècles";
    }, []);

    return { generatePassword, calculateEntropy, getStrength, estimateCrackTime, CHARSETS };
};