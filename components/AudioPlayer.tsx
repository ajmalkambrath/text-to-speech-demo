import React from 'react';
import { Provider } from '../types';
import { InformationCircleIcon } from './icons/Icons';

interface AudioPlayerProps {
  src: string | null;
  provider: Provider;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, provider }) => {
  if (provider === Provider.WEB_SPEECH && !src) {
    return (
        <div className="mt-6 p-4 text-center bg-blue-100/50 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 rounded-lg flex items-center justify-center gap-3">
            <InformationCircleIcon className="w-6 h-6 flex-shrink-0" />
            <span>Audio for Web Speech API is played directly by your browser.</span>
        </div>
    );
  }

  if (!src) {
    return null;
  }

  return (
    <div className="mt-8 w-full flex flex-col items-center gap-4">
        <audio controls autoPlay src={src} className="w-full max-w-md rounded-lg shadow-lg bg-gray-100/50 dark:bg-gray-800/50">
            Your browser does not support the audio element.
        </audio>
        <a
            href={src}
            download="speech.mp3"
            className="px-4 py-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-900 transition-colors"
        >
            Download Audio
        </a>
    </div>
  );
};