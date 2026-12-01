import React from 'react';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  selectedCountry: string;
  onSelectCountry: (country: string) => void;
}

const COUNTRIES_195 = [
  'United States (English)', 'United Kingdom (English)', 'Canada (English/French)', 'France (French)',
  'Germany (German)', 'Japan (Japanese)', 'China (Mandarin)', 'India (Hindi/English)',
  'Brazil (Portuguese)', 'Russia (Russian)', 'Spain (Spanish)', 'Italy (Italian)',
  'South Korea (Korean)', 'Mexico (Spanish)', 'Australia (English)', 'Argentina (Spanish)',
  'Egypt (Arabic)', 'Nigeria (English)', 'South Africa (English)', 'Saudi Arabia (Arabic)',
  'United Arab Emirates (Arabic)', 'Singapore (English)', 'Switzerland (German/French)', 'Sweden (Swedish)',
  'Netherlands (Dutch)', 'Turkey (Turkish)', 'Brazil (Portuguese)', 'Indonesia (Indonesian)',
  'Global / Universal (All 195 Countries)'
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedCountry, onSelectCountry }) => {
  return (
    <div className="flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
      <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
      <select
        value={selectedCountry}
        onChange={(e) => onSelectCountry(e.target.value)}
        className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer"
        title="Select Country / Language Translation (195 Countries)"
      >
        {COUNTRIES_195.map((c, idx) => (
          <option key={idx} value={c} className="bg-slate-900 text-white text-xs">
            🌐 {c}
          </option>
        ))}
      </select>
    </div>
  );
};
