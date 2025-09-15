import React from 'react';

interface TextInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  isSsmlMode: boolean;
}

const MAX_CHARS = 2000;
const SSML_PLACEHOLDER = `<speak>
  Hello! You can use tags like <break time="500ms" /> to add pauses.
  Or change the <prosody rate="x-slow">speaking rate</prosody>.
</speak>`;


export const TextInput: React.FC<TextInputProps> = ({ value, onChange, isSsmlMode }) => {
  return (
    <div className="relative">
      <textarea
        id="tts-text"
        rows={6}
        maxLength={MAX_CHARS}
        className="w-full p-4 pr-16 bg-white/70 dark:bg-gray-800/70 border border-gray-300 dark:border-gray-600 rounded-lg shadow-inner focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
        placeholder={isSsmlMode ? SSML_PLACEHOLDER : "Enter text here..."}
        value={value}
        onChange={onChange}
      />
      <div className="absolute bottom-3 right-4 text-xs text-gray-500 dark:text-gray-400 pointer-events-none">
        {value.length} / {MAX_CHARS}
      </div>
    </div>
  );
};