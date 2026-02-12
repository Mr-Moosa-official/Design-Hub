"use server";

import { z } from "zod";
import { aiStyleSuggestions, AiStyleSuggestionsInput } from "@/ai/flows/ai-style-suggestions";

const AiStyleSuggestionsClientSchema = z.object({
  projectDescription: z.string().min(20, "Please provide a more detailed project description."),
  currentDesignGoals: z.string().min(20, "Please describe your design goals in more detail."),
  colorScheme: z.string().optional(),
  typography: z.string().optional(),
  targetAudience: z.string().optional(),
  designImage: z.string().optional(),
});

type FormState = {
    message: string;
    suggestions: Awaited<ReturnType<typeof aiStyleSuggestions>> | null;
    error: boolean;
};

export async function getAiSuggestions(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = AiStyleSuggestionsClientSchema.safeParse({
    projectDescription: formData.get("projectDescription"),
    currentDesignGoals: formData.get("currentDesignGoals"),
    colorScheme: formData.get("colorScheme"),
    typography: formData.get("typography"),
    targetAudience: formData.get("targetAudience"),
    designImage: formData.get("designImage"),
  });

  if (!validatedFields.success) {
    return {
      message: "There was an error with your submission.",
      suggestions: null,
      error: true,
    };
  }

  const input: AiStyleSuggestionsInput = validatedFields.data;

  try {
    const suggestions = await aiStyleSuggestions(input);
    return {
      message: "Here are your AI-powered style suggestions!",
      suggestions,
      error: false,
    };
  } catch (e) {
    console.error(e);
    return {
      message: "The AI stylist is currently unavailable. Please try again later.",
      suggestions: null,
      error: true,
    };
  }
}
