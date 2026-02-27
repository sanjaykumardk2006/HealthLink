'use server';
/**
 * @fileOverview A conversational AI flow.
 *
 * - chat - A function that handles a conversational turn.
 * - ChatInput - The input type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Note: genkit's `Message` type is `{role: 'user'|'model'|'system', content: Part[]}`
// and `Part` is `{text?: string, media?: ...}`.
// This schema is compatible with what the component sends.
export const ChatInputSchema = z.object({
  history: z.array(
    z.object({
      role: z.enum(['user', 'model']),
      content: z.array(z.object({text: z.string()})),
    })
  ).optional(),
  message: z.string(),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export async function chat(input: ChatInput): Promise<string> {
  return chatFlow(input);
}

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async ({history, message}) => {
    const response = await ai.generate({
      prompt: message,
      history: history,
      config: {
          temperature: 0.7,
      },
    });

    return response.text;
  }
);
