
import { Provider } from './types';

export interface ProviderDetails {
  id: Provider;
  name: string;
  freeTierInfo: string;
  isWebSpeech?: boolean;
}

export const PROVIDERS: ProviderDetails[] = [
  {
    id: Provider.WEB_SPEECH,
    name: 'Web Speech API (Browser)',
    freeTierInfo: 'Completely free, uses the browser\'s built-in synthesis engine. Quality varies by browser and OS.',
    isWebSpeech: true,
  },
  {
    id: Provider.GOOGLE,
    name: 'Google Cloud TTS',
    freeTierInfo: 'Includes a free tier with 1 million characters per month for WaveNet voices and 4 million for standard voices.',
  },
  {
    id: Provider.AZURE,
    name: 'Microsoft Azure TTS',
    freeTierInfo: 'Offers a free tier with 0.5 million characters per month of standard voices and 0.5 million for neural voices.',
  },
  {
    id: Provider.POLLY,
    name: 'Amazon Polly',
    freeTierInfo: 'AWS Free Tier includes 5 million characters per month for standard voices and 1 million for neural voices for the first 12 months.',
  },
  {
    id: Provider.IBM,
    name: 'IBM Watson TTS',
    freeTierInfo: 'The Lite plan includes 10,000 characters per month for free.',
  },
  {
    id: Provider.COQUI,
    name: 'Coqui TTS (Self-hosted)',
    freeTierInfo: 'Open-source and self-hosted, so costs depend on your own infrastructure. No limits on usage.',
  },
];
