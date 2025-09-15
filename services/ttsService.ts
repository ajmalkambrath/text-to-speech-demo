import { Provider } from '../types';

// A sample, short, royalty-free MP3 file encoded in base64.
// This simulates a successful response from a backend TTS service.
const MOCK_AUDIO_BASE64 = 'SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjI5LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWJgBqAAABpA… (base64 string is truncated for brevity)';

interface TTSResult {
  audioSrc: string | null;
}

/**
 * Strips SSML tags from a string to get the plain text.
 * @param ssml The SSML string.
 * @returns The plain text content.
 */
const stripSsml = (ssml: string): string => {
  return ssml.replace(/<[^>]+>/g, ' ').replace(/\s\s+/g, ' ').trim();
}

/**
 * Generates speech using the selected provider.
 * For Web Speech API, it uses the browser's capabilities directly.
 * For others, it simulates a backend API call.
 * @param provider The selected TTS provider.
 * @param text The text or SSML to be converted to speech.
 * @param isSsml A boolean indicating if the input text is SSML.
 * @returns A promise that resolves with the TTS result.
 */
export const generateSpeech = (provider: Provider, text: string, isSsml: boolean): Promise<TTSResult> => {
  return new Promise((resolve, reject) => {
    if (provider === Provider.WEB_SPEECH) {
      if ('speechSynthesis' in window) {
        // Web Speech API doesn't support SSML, so we strip the tags.
        const utteranceText = isSsml ? stripSsml(text) : text;
        const utterance = new SpeechSynthesisUtterance(utteranceText);

        utterance.onerror = (event) => {
          reject(new Error(`Speech synthesis error: ${event.error}`));
        };
        utterance.onend = () => {
          // Note: Web Speech API plays audio directly, it doesn't return a file/URL.
          // So, we resolve with no audio source. The UI should handle this.
          resolve({ audioSrc: null });
        };
        window.speechSynthesis.speak(utterance);
      } else {
        reject(new Error('Your browser does not support the Web Speech API.'));
      }
    } else {
      // Simulate a backend API call for other providers.
      // In a real application, you would use fetch() to call your backend endpoints
      // e.g., fetch(`/tts/${provider}`, { method: 'POST', body: JSON.stringify({ text, isSsml }) })
      console.log(`Simulating API call to /tts/${provider} with ${isSsml ? 'SSML' : 'text'}: "${text}"`);

      // Simulate network delay
      setTimeout(() => {
        // Simulate a potential API error for demonstration
        if (text.toLowerCase().includes('error')) {
          reject(new Error(`Simulated API error for ${provider}.`));
          return;
        }

        const audioSrc = `data:audio/mp3;base64,${MOCK_AUDIO_BASE64}`;
        resolve({ audioSrc });
      }, 1500 + Math.random() * 1000); // Random delay between 1.5s and 2.5s
    }
  });
};