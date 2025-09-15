import React, { useState, useCallback } from 'react';
import { PROVIDERS } from '../constants';
import { generateSpeech } from '../services/ttsService';
import { Provider } from '../types';
import { PlayIcon } from './icons/Icons';

interface ComparisonViewProps {
  text: string;
  isSsml: boolean;
}

interface ComparisonState {
  [key: string]: {
    isLoading: boolean;
    audioSrc: string | null;
    error: string | null;
  };
}

const initialComparisonState = PROVIDERS.reduce((acc, provider) => {
  acc[provider.id] = { isLoading: false, audioSrc: null, error: null };
  return acc;
}, {} as ComparisonState);

export const ComparisonView: React.FC<ComparisonViewProps> = ({ text, isSsml }) => {
  const [comparisonState, setComparisonState] = useState<ComparisonState>(initialComparisonState);
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);

  const handleGenerateAll = useCallback(async () => {
    if (!text.trim()) {
      // Optionally, show an error message
      return;
    }
    setIsGeneratingAll(true);
    setComparisonState(initialComparisonState);

    const promises = PROVIDERS.map(async (provider) => {
      if (provider.isWebSpeech) return; // Skip Web Speech API in comparison view

      setComparisonState(prev => ({ ...prev, [provider.id]: { ...prev[provider.id], isLoading: true } }));
      
      try {
        const result = await generateSpeech(provider.id, text, isSsml);
        setComparisonState(prev => ({
          ...prev,
          [provider.id]: { isLoading: false, audioSrc: result.audioSrc, error: null },
        }));
      } catch (err) {
        setComparisonState(prev => ({
          ...prev,
          [provider.id]: { isLoading: false, audioSrc: null, error: err instanceof Error ? err.message : 'Error' },
        }));
      }
    });

    await Promise.allSettled(promises);
    setIsGeneratingAll(false);
  }, [text, isSsml]);
  
  const providersToCompare = PROVIDERS.filter(p => !p.isWebSpeech);

  return (
    <div className="mt-6">
      <button
        onClick={handleGenerateAll}
        disabled={isGeneratingAll}
        className="w-full flex items-center justify-center gap-3 px-8 py-3 font-semibold text-white bg-green-600 rounded-lg shadow-lg hover:bg-green-700 disabled:bg-green-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500"
      >
        {isGeneratingAll ? (
           <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Generating All...</span>
            </>
        ) : 'Generate & Compare All'}
      </button>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {providersToCompare.map((provider) => {
          const state = comparisonState[provider.id];
          return (
            <div key={provider.id} className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-white/20 dark:border-gray-700/50 shadow-md">
              <h4 className="font-semibold text-gray-900 dark:text-white">{provider.name}</h4>
              <div className="mt-2 min-h-[48px] flex items-center">
                {state.isLoading && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating...</span>
                  </div>
                )}
                {state.error && <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>}
                {state.audioSrc && (
                   <audio controls src={state.audioSrc} className="w-full h-10 rounded-lg bg-gray-100/50 dark:bg-gray-900/50"></audio>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};