import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ProviderSelector } from './components/ProviderSelector';
import { TextInput } from './components/TextInput';
import { AudioPlayer } from './components/AudioPlayer';
import { InfoPanel } from './components/InfoPanel';
import { ComparisonView } from './components/ComparisonView';
import { generateSpeech } from './services/ttsService';
import { PROVIDERS, ProviderDetails } from './constants';
import { Provider } from './types';
import { PlayIcon, SwitchHorizontalIcon, CodeBracketIcon } from './components/icons/Icons';

const SSML_EXAMPLE = `<speak>
  This is a sample SSML text.
  You can add a pause <break time="500ms" /> like this.
  Or change the <prosody rate="x-slow">speaking rate</prosody>.
</speak>`;

export default function App() {
  const [text, setText] = useState('Hello world! This is a test of the text-to-speech engine showcase.');
  const [selectedProvider, setSelectedProvider] = useState<Provider>(Provider.WEB_SPEECH);
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isComparisonMode, setComparisonMode] = useState(false);
  const [isSsml, setIsSsml] = useState(false);

  const activeProviderDetails: ProviderDetails | undefined = PROVIDERS.find(p => p.id === selectedProvider);

  const handleSpeak = useCallback(async () => {
    if (!text.trim()) {
      setError('Please enter some text to speak.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAudioSrc(null);

    try {
      const result = await generateSpeech(selectedProvider, text, isSsml);
      if (result.audioSrc) {
        setAudioSrc(result.audioSrc);
      }
      // For Web Speech API, audio is played directly and no src is returned.
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [text, selectedProvider, isSsml]);

  const toggleComparisonMode = () => {
    setComparisonMode(prev => !prev);
    setAudioSrc(null);
    setError(null);
  };
  
  const toggleSsmlMode = () => {
    setIsSsml(prev => {
      if (!prev) {
        // Switching to SSML, provide example if textbox is empty or default
        if (text.trim() === '' || text.trim() === 'Hello world! This is a test of the text-to-speech engine showcase.') {
          setText(SSML_EXAMPLE);
        }
      } else {
         // Switching to Text
         if (text.trim() === SSML_EXAMPLE.trim()){
            setText('Hello world! This is a test of the text-to-speech engine showcase.');
         }
      }
      return !prev;
    });
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 dark:text-gray-200 antialiased">
      <div className="container mx-auto p-4 md:p-8 max-w-4xl">
        <Header />

        <main className="mt-8">
          <div className="p-6 md:p-8 bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 dark:border-gray-700/60">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{isComparisonMode ? 'Compare Providers' : 'TTS Generator'}</h2>
              <button
                onClick={toggleComparisonMode}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <SwitchHorizontalIcon className="w-5 h-5" />
                <span>{isComparisonMode ? 'Single Mode' : 'Compare All'}</span>
              </button>
            </div>

            <div className="flex justify-between items-center mb-2">
              <label htmlFor="tts-text" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {isSsml ? 'SSML Input' : 'Text Input'}
              </label>
              <button 
                onClick={toggleSsmlMode}
                className="flex items-center gap-2 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-200/50 dark:bg-gray-700/50 rounded-md hover:bg-gray-300/70 dark:hover:bg-gray-600/70 transition-colors"
                >
                <CodeBracketIcon className="w-4 h-4" />
                {isSsml ? 'Use Plain Text' : 'Use SSML'}
              </button>
            </div>
            <TextInput value={text} onChange={(e) => setText(e.target.value)} isSsmlMode={isSsml} />
            
            {isComparisonMode ? (
              <ComparisonView text={text} isSsml={isSsml}/>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                  <div>
                    <ProviderSelector selectedProvider={selectedProvider} onChange={(e) => setSelectedProvider(e.target.value as Provider)} />
                    {isSsml && selectedProvider === Provider.WEB_SPEECH && (
                      <div className="mt-2 p-3 text-xs text-amber-800 dark:text-amber-200 bg-amber-100 dark:bg-amber-900/50 rounded-lg">
                        Note: Web Speech API has limited SSML support. Tags are removed and only plain text is spoken.
                      </div>
                    )}
                  </div>
                  {activeProviderDetails && <InfoPanel provider={activeProviderDetails} />}
                </div>

                <div className="mt-6 flex flex-col items-center">
                  <button
                    onClick={handleSpeak}
                    disabled={isLoading}
                    className="w-full md:w-auto flex items-center justify-center gap-3 px-8 py-3 font-semibold text-white bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-900"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <PlayIcon className="w-5 h-5" />
                        <span>Speak</span>
                      </>
                    )}
                  </button>
                </div>
                
                {error && <div className="mt-4 p-3 text-center text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/50 rounded-lg">{error}</div>}
                
                <AudioPlayer src={audioSrc} provider={selectedProvider} />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}