import React, { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const PolicyTester = ({ options, charsets }) => {
  const { t } = useLanguage();
  const [password, setPassword] = useState('');

  const results = useMemo(() => {
    if (!password) return null;

    const checks = [];
    
    // Length check
    checks.push({
      label: `Au moins ${options.length} caractères`,
      valid: password.length >= options.length,
    });

    // Character set checks
    if (options.useUppercase) {
      checks.push({
        label: 'Contient des majuscules',
        valid: /[A-Z]/.test(password),
      });
    }
    if (options.useLowercase) {
      checks.push({
        label: 'Contient des minuscules',
        valid: /[a-z]/.test(password),
      });
    }
    if (options.useDigits) {
      checks.push({
        label: 'Contient des chiffres',
        valid: /[0-9]/.test(password),
      });
    }
    if (options.useSpecial) {
      const specialRegex = new RegExp(`[${(options.specialChars || charsets.special).replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}]`);
      checks.push({
        label: 'Contient des caractères spéciaux',
        valid: specialRegex.test(password),
      });
    }

    return checks;
  }, [password, options, charsets]);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{t('policyTester')}</h3>
      <div>
        <Label htmlFor="policy-tester-input">{t('testPassword')}</Label>
        <Input
          id="policy-tester-input"
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t('enterPassword')}
        />
      </div>
      {results && (
        <ul className="space-y-2 text-sm">
          {results.map((result, index) => (
            <li key={index} className={`flex items-center ${result.valid ? 'text-green-600' : 'text-red-600'}`}>
              {result.valid ? (
                <CheckCircle className="h-4 w-4 mr-2" />
              ) : (
                <XCircle className="h-4 w-4 mr-2" />
              )}
              <span>{result.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PolicyTester;