import React from 'react';
import { motion } from 'framer-motion';

const PasswordStrength = ({ strength, entropy, crackTime }) => {
  const strengthPercentage = {
    'strength-very-weak': 20,
    'strength-weak': 40,
    'strength-medium': 60,
    'strength-strong': 80,
    'strength-very-strong': 100,
  }[strength.className] || 0;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="font-medium">Force : {strength.label}</span>
        <span className="text-muted-foreground">
          {entropy} bits
        </span>
      </div>
      <div className="w-full bg-muted rounded-full h-2.5">
        <motion.div
          className={`h-2.5 rounded-full ${strength.className}`}
          initial={{ width: 0 }}
          animate={{ width: `${strengthPercentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
      <p className="text-xs text-right text-muted-foreground">
        Temps de cassage estimé : <span className="font-semibold">{crackTime}</span>
      </p>
    </div>
  );
};

export default PasswordStrength;