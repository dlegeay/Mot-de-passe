import { useCallback } from 'react';
import { usePasswordGenerator } from '@/hooks/usePasswordGenerator.js';
import { dicewareWords } from '@/lib/diceware-words.js';

const crypto = window.crypto || window.msCrypto;

function secureRandBelow(n) {
    if (n <= 0) {
        throw new Error("Argument must be positive.");
    }
    const bitsNeeded = Math.ceil(Math.log2(n));
    if (bitsNeeded > 53) {
        throw new Error("Argument is too large.");
    }
    const bytesNeeded = Math.ceil(bitsNeeded / 8);
    const mask = (1 << bitsNeeded) - 1;

    let randomValue;
    do {
        const randomBytes = new Uint8Array(bytesNeeded);
        crypto.getRandomValues(randomBytes);
        randomValue = 0;
        for (let i = 0; i < bytesNeeded; i++) {
            randomValue = (randomValue * 256) + randomBytes[i];
        }
        randomValue = randomValue & mask;
    } while (randomValue >= n);
    
    return randomValue;
}

const DICEWARE_WORD_COUNT = dicewareWords.length;
const DICEWARE_ENTROPY_PER_WORD = Math.log2(DICEWARE_WORD_COUNT);

export const useQuantumPasswordGenerator = () => {
    const classicGenerator = usePasswordGenerator();

    const quantumBits = useCallback((classicalBits) => {
        return Math.floor(classicalBits / 2);
    }, []);

    const generatePassphrase = useCallback((options) => {
        const {
            wordCount,
            separator,
            capitalize,
            addDigit,
            addSymbol,
        } = options;

        let words = [];
        for(let i = 0; i < wordCount; i++) {
            words.push(dicewareWords[secureRandBelow(DICEWARE_WORD_COUNT)]);
        }

        if (capitalize) {
            words = words.map(word => word.charAt(0).toUpperCase() + word.slice(1));
        }

        let passphrase = words.join(separator);
        
        if (addDigit) {
            passphrase += secureRandBelow(10);
        }

        if (addSymbol) {
            const specialChars = "!@#$%^&*()_+-=[]{}|;:,.<>/?~";
            passphrase += specialChars[secureRandBelow(specialChars.length)];
        }

        return { password: passphrase };
    }, []);
    
    const calculatePassphraseEntropy = useCallback((options) => {
        const { wordCount, addDigit, addSymbol } = options;
        let entropy = wordCount * DICEWARE_ENTROPY_PER_WORD;
        if (addDigit) {
            entropy += Math.log2(10);
        }
        if (addSymbol) {
            entropy += Math.log2("!@#$%^&*()_+-=[]{}|;:,.<>/?~".length);
        }
        return Math.floor(entropy);
    }, []);

    const getQuantumStrength = (quantumEntropy) => {
        if (quantumEntropy < 30) return { label: 'Très faible', className: 'strength-very-weak' };
        if (quantumEntropy < 40) return { label: 'Faible', className: 'strength-weak' };
        if (quantumEntropy < 60) return { label: 'Moyen', className: 'strength-medium' };
        if (quantumEntropy < 80) return { label: 'Fort', className: 'strength-strong' };
        return { label: 'Très fort', className: 'strength-very-strong' };
    };
    
    const suggestLengthForQuantum = useCallback((quantumBitsTarget, alphabetSize) => {
        if (alphabetSize <= 1) return 24;
        const classicalTarget = quantumBitsTarget * 2;
        return Math.ceil(classicalTarget / Math.log2(alphabetSize));
    }, []);

    return {
        ...classicGenerator,
        quantumBits,
        generatePassphrase,
        calculatePassphraseEntropy,
        getQuantumStrength,
        suggestLengthForQuantum,
    };
};