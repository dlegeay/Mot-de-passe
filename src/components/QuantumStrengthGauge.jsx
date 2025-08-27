import React from 'react';
import { motion } from 'framer-motion';

const QuantumStrengthGauge = ({ classicEntropy, quantumEntropy }) => {
    const getPercentage = (entropy) => Math.min((entropy / 128) * 100, 100);

    const classicPercent = getPercentage(classicEntropy);
    const quantumPercent = getPercentage(quantumEntropy);

    const getIndicatorColor = (entropy) => {
        if (entropy < 64) return 'bg-red-500';
        if (entropy < 80) return 'bg-yellow-500';
        if (entropy < 100) return 'bg-green-500';
        return 'bg-emerald-500';
    };

    return (
        <div className="space-y-4">
            <div>
                <div className="flex justify-between items-center text-sm mb-1">
                    <span className="font-medium">Entropie Classique</span>
                    <span className="font-semibold">{classicEntropy} bits</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5">
                    <motion.div
                        className="h-2.5 rounded-full entropy-gauge"
                        initial={{ width: 0 }}
                        animate={{ width: `${classicPercent}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                </div>
            </div>
            <div>
                <div className="flex justify-between items-center text-sm mb-1">
                    <span className="font-medium">Entropie Post-Quantique (PQ)</span>
                    <span className="font-semibold text-purple-400">{quantumEntropy} bits PQ</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5">
                    <motion.div
                        className={`h-2.5 rounded-full ${getIndicatorColor(quantumEntropy)}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${quantumPercent}%` }}
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Faible</span>
                    <span>Moyen</span>
                    <span>Fort</span>
                </div>
            </div>
        </div>
    );
};

export default QuantumStrengthGauge;