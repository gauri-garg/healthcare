'use server';

import { aiSymptomChecker } from '@/ai/flows/ai-symptom-checker';
import { generateStory } from '@/ai/flows/story-generator';
import { speechToText } from '@/ai/flows/speech-to-text';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { generateMeditation } from '@/ai/flows/meditation-generator';
import { summarizeArticle } from '@/ai/flows/summarize-article-flow';
import { z } from 'zod';

const messageSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

const audioSchema = z.object({
    audio: z.string().min(1, 'Audio cannot be empty.'),
});

const storySchema = z.object({
    prompt: z.string().min(1, 'Prompt cannot be empty.'),
});

const meditationSchema = z.object({
    prompt: z.string().min(1, 'Prompt cannot be empty.'),
});

const articleSchema = z.object({
    content: z.string().min(1, 'Article content cannot be empty.'),
});


export type Message = {
  role: 'user' | 'assistant';
  content: string;
  audio?: string;
};

export type ConversationState = {
  messages: Message[];
  error?: string;
};

export type StoryState = {
    title?: string;
    story?: string;
    audio?: string;
    error?: string;
};

export type MeditationState = {
    title?: string;
    script?: string;
    audio?: string;
    error?: string;
};

export type SummaryState = {
    summary?: string;
    error?: string;
}

export type CalmingState = {
    response?: string;
    error?: string;
}


export async function summarizeArticleAction(
    prevState: SummaryState,
    formData: FormData
): Promise<SummaryState> {
    const validatedFields = articleSchema.safeParse({
        content: formData.get('content'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.content?.join(', '),
        };
    }
    
    try {
        const result = await summarizeArticle({ article: validatedFields.data.content });
        return {
            summary: result.summary,
        };
    } catch (e) {
        console.error(e);
        return {
            error: 'An unexpected error occurred while summarizing the article.',
        };
    }
}


export async function generateMeditationAction(
    prevState: MeditationState,
    formData: FormData
): Promise<MeditationState> {
    const validatedFields = meditationSchema.safeParse({
        prompt: formData.get('prompt'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.prompt?.join(', '),
        };
    }
    
    try {
        const textResult = await generateMeditation({ prompt: validatedFields.data.prompt });
        const audioResult = await textToSpeech({ text: textResult.script });
        
        return {
            title: textResult.title,
            script: textResult.script,
            audio: audioResult.audio,
        };
    } catch (e) {
        console.error(e);
        return {
            error: 'An unexpected error occurred while creating the meditation.',
        };
    }
}

export async function createStory(
    prevState: StoryState,
    formData: FormData
): Promise<StoryState> {
    const validatedFields = storySchema.safeParse({
        prompt: formData.get('prompt'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.prompt?.join(', '),
        };
    }
    
    try {
        const textResult = await generateStory({ prompt: validatedFields.data.prompt });
        const audioResult = await textToSpeech({ text: textResult.story });
        
        return {
            title: textResult.title,
            story: textResult.story,
            audio: audioResult.audio,
        };
    } catch (e) {
        console.error(e);
        return {
            error: 'An unexpected error occurred while creating the story.',
        };
    }
}


export async function transcribeAudio(
    prevState: any,
    formData: FormData
): Promise<{text?: string; error?: string}> {
    const validatedFields = audioSchema.safeParse({
        audio: formData.get('audio'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.audio?.join(', '),
        };
    }

    try {
        const { text } = await speechToText({ audio: validatedFields.data.audio });
        return { text };
    } catch (e) {
        console.error(e);
        return {
            error: 'An unexpected error occurred during transcription.',
        };
    }
}


async function processAndRespond(
    userMessageContent: string,
    currentMessages: Message[]
): Promise<ConversationState> {
    const userMessage: Message = {
        role: 'user',
        content: userMessageContent,
    };
    
    const newMessages: Message[] = [...currentMessages, userMessage];

    try {
        const textResult = await aiSymptomChecker({ symptoms: userMessageContent });
        const audioResult = await textToSpeech({text: textResult.reasoning});
        
        const assistantMessage: Message = {
            role: 'assistant',
            content: textResult.reasoning,
            audio: audioResult.audio,
        };

        return {
            messages: [...newMessages, assistantMessage],
        };
    } catch (e) {
        console.error(e);
        return {
            messages: newMessages,
            error: 'An unexpected error occurred. Please try again later.',
        };
    }
}

export async function continueConversation(
  prevState: ConversationState,
  formData: FormData
): Promise<ConversationState> {
  const validatedFields = messageSchema.safeParse({
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      ...prevState,
      error: validatedFields.error.flatten().fieldErrors.message?.join(', '),
    };
  }
  
  const state = await processAndRespond(validatedFields.data.message, prevState.messages);
  return state;
}


export async function getCalmingResponse(
    prevState: CalmingState,
    formData: FormData
): Promise<CalmingState> {
    const validatedFields = messageSchema.safeParse({
        message: formData.get('message'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.message?.join(', '),
        };
    }

    try {
        // We can reuse the aiSymptomChecker flow, but the SOS page will use a more direct prompt
        // to guide the AI's response for crisis situations.
        const result = await aiSymptomChecker({ symptoms: `SOS CALMING PROMPT: ${validatedFields.data.message}` });
        return {
            response: result.reasoning,
        };
    } catch (e) {
        console.error(e);
        return {
            error: 'An unexpected error occurred. Please try again or call a helpline.',
        };
    }
}
