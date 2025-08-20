'use server';

import { suggestTradingPairs, type SuggestTradingPairsInput } from '@/ai/flows/suggest-trading-pairs';

export async function getAiTradingSuggestions(input: SuggestTradingPairsInput) {
  try {
    const result = await suggestTradingPairs(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get AI suggestions: ${errorMessage}` };
  }
}
