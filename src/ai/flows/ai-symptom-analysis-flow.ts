'use server';
/**
 * @fileOverview An AI tool for preliminary symptom analysis and recommendations.
 *
 * - aiSymptomAnalysis - A function that handles the AI symptom analysis process.
 * - AISymptomAnalysisInput - The input type for the aiSymptomAnalysis function.
 * - AISymptomAnalysisOutput - The return type for the aiSymptomAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISymptomAnalysisInputSchema = z.object({
  symptoms: z.string().describe('A detailed description of the patient\'s symptoms.'),
});
export type AISymptomAnalysisInput = z.infer<typeof AISymptomAnalysisInputSchema>;

const AISymptomAnalysisOutputSchema = z.object({
  healthInformation: z.string().describe('Preliminary general health information related to the described symptoms.'),
  potentialCauses: z.array(z.string()).describe('A list of potential causes or conditions that might be related to the symptoms.'),
  nextSteps: z.array(z.string()).describe('Recommendations for immediate next steps, such as when to seek medical attention, rest, or monitor symptoms.'),
});
export type AISymptomAnalysisOutput = z.infer<typeof AISymptomAnalysisOutputSchema>;

export async function aiSymptomAnalysis(input: AISymptomAnalysisInput): Promise<AISymptomAnalysisOutput> {
  return aiSymptomAnalysisFlow(input);
}

const aiSymptomAnalysisPrompt = ai.definePrompt({
  name: 'aiSymptomAnalysisPrompt',
  input: {schema: AISymptomAnalysisInputSchema},
  output: {schema: AISymptomAnalysisOutputSchema},
  prompt: `You are a helpful AI health assistant designed to provide preliminary information based on symptoms described by a patient. You are NOT a medical doctor and cannot provide medical diagnoses or treatment. Your purpose is to help users understand potential health information, possible causes, and recommend appropriate next steps.

Based on the following symptoms, please provide:
1.  **Preliminary Health Information**: General information related to the symptoms.
2.  **Potential Causes**: A list of possible conditions or factors that could be associated with these symptoms.
3.  **Next Steps**: Recommendations for actions the user should consider, including when to consult a healthcare professional.

Remember to emphasize that this information is not a substitute for professional medical advice.

Symptoms: {{{symptoms}}}`,
});

const aiSymptomAnalysisFlow = ai.defineFlow(
  {
    name: 'aiSymptomAnalysisFlow',
    inputSchema: AISymptomAnalysisInputSchema,
    outputSchema: AISymptomAnalysisOutputSchema,
  },
  async input => {
    const {output} = await aiSymptomAnalysisPrompt(input);
    return output!;
  }
);
