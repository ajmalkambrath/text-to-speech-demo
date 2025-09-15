
import React from 'react';
import { PROVIDERS } from '../constants';
import { Provider } from '../types';

interface ProviderSelectorProps {
  selectedProvider: Provider;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const ProviderSelector: React.FC<ProviderSelectorProps> = ({ selectedProvider, onChange }) => {
  return (
    <div>
      <label htmlFor="provider-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        TTS Provider
      </label>
      <select
        id="provider-select"
        value={selectedProvider}
        onChange={onChange}
        className="w-full p-3 bg-white/70 dark:bg-gray-800/70 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
      >
        {PROVIDERS.map((provider) => (
          <option key={provider.id} value={provider.id}>
            {provider.name}
          </option>
        ))}
      </select>
    </div>
  );
};
