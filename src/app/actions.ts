'use server'

import { suggestDesignImprovements, SuggestDesignImprovementsInput } from "@/ai/flows/suggest-design-improvements"

export async function getDesignAdvice(input: SuggestDesignImprovementsInput) {
  try {
    const result = await suggestDesignImprovements(input);
    return result;
  } catch(error) {
    console.error("Error getting design advice:", error);
    return { suggestions: "Sorry, I couldn't come up with a suggestion right now." };
  }
}
