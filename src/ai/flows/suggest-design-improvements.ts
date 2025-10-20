'use server';

/**
 * @fileOverview A design improvement suggestion AI agent.
 *
 * - suggestDesignImprovements - A function that suggests design improvements.
 * - SuggestDesignImprovementsInput - The input type for the suggestDesignImprovements function.
 * - SuggestDesignImprovementsOutput - The return type for the suggestDesignImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestDesignImprovementsInputSchema = z.object({
  layoutDescription: z
    .string()
    .describe('A description of the current design layout.'),
  selectedItems: z
    .string()
    .describe('A list of selected items in the design.'),
  userPreferences: z
    .string()
    .describe('The user\u2019s design preferences.'),
});

export type SuggestDesignImprovementsInput =
  z.infer<typeof SuggestDesignImprovementsInputSchema>;

const SuggestDesignImprovementsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('A list of design improvements based on the current layout, selected items, and user preferences.'),
});

export type SuggestDesignImprovementsOutput =
  z.infer<typeof SuggestDesignImprovementsOutputSchema>;

export async function suggestDesignImprovements(
  input: SuggestDesignImprovementsInput
): Promise<SuggestDesignImprovementsOutput> {
  return suggestDesignImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDesignImprovementsPrompt',
  input: {schema: SuggestDesignImprovementsInputSchema},
  output: {schema: SuggestDesignImprovementsOutputSchema},
  prompt: `You are an AI design assistant that provides suggestions to improve interior designs.

  Analyze the current design layout, selected items, and user preferences to suggest practical and aesthetic enhancements.

  Current Layout Description: {{{layoutDescription}}}
  Selected Items: {{{selectedItems}}}
  User Preferences: {{{userPreferences}}}

  Provide a list of actionable suggestions for improvement. Focus on enhancing both the functionality and aesthetic appeal of the design.`,
});

const suggestDesignImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestDesignImprovementsFlow',
    inputSchema: SuggestDesignImprovementsInputSchema,
    outputSchema: SuggestDesignImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

