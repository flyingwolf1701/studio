'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting optimal trading pairs and parameters based on simulated backtesting data and current market conditions.
 *
 * - suggestTradingPairs - A function that orchestrates the process of generating trading pair suggestions.
 * - SuggestTradingPairsInput - The input type for the suggestTradingPairs function, including market conditions and user preferences.
 * - SuggestTradingPairsOutput - The return type for the suggestTradingPairs function, providing a list of suggested trading pairs with parameters.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTradingPairsInputSchema = z.object({
  marketConditions: z
    .string()
    .describe('Description of current market conditions, e.g., bullish, bearish, volatile.'),
  userPreferences: z
    .string()
    .describe('User preferences for trading, e.g., risk tolerance, preferred exchanges.'),
  backtestingData: z
    .string()
    .optional()
    .describe('Simulated backtesting data to inform the suggestions.'),
});
export type SuggestTradingPairsInput = z.infer<typeof SuggestTradingPairsInputSchema>;

const SuggestTradingPairsOutputSchema = z.object({
  suggestedPairs: z
    .array(z.string())
    .describe('A list of suggested trading pairs based on the input criteria.'),
  parameters: z
    .string()
    .optional()
    .describe('AI-generated trading parameters for the suggested pairs, e.g., stop loss, take profit.'),
  rationale: z
    .string()
    .optional()
    .describe('AI-generated explanation for suggested trading pairs and their parameters'),
});
export type SuggestTradingPairsOutput = z.infer<typeof SuggestTradingPairsOutputSchema>;

export async function suggestTradingPairs(input: SuggestTradingPairsInput): Promise<SuggestTradingPairsOutput> {
  return suggestTradingPairsFlow(input);
}

const suggestTradingPairsPrompt = ai.definePrompt({
  name: 'suggestTradingPairsPrompt',
  input: {schema: SuggestTradingPairsInputSchema},
  output: {schema: SuggestTradingPairsOutputSchema},
  prompt: `You are an AI trading assistant that suggests optimal trading pairs and parameters.

  Based on the current market conditions: {{{marketConditions}}},
  user preferences: {{{userPreferences}}},
  and simulated backtesting data: {{{backtestingData}}},
  suggest trading pairs and parameters that may yield profitable opportunities.
  Explain why each pair is a good choice and why its paramters are optimal.`,
});

const suggestTradingPairsFlow = ai.defineFlow(
  {
    name: 'suggestTradingPairsFlow',
    inputSchema: SuggestTradingPairsInputSchema,
    outputSchema: SuggestTradingPairsOutputSchema,
  },
  async input => {
    const {output} = await suggestTradingPairsPrompt(input);
    return output!;
  }
);
