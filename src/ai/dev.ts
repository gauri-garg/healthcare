import { config } from 'dotenv';
config();

import '@/ai/flows/ai-symptom-checker.ts';
import '@/ai/flows/text-to-speech.ts';
import '@/ai/flows/speech-to-text.ts';
import '@/ai/flows/story-generator.ts';
import '@/ai/flows/meditation-generator.ts';
import '@/ai/flows/summarize-article-flow.ts';
