'use server';
/**
 * @fileOverview An AI agent that provides design suggestions based on project details.
 *
 * - aiStyleSuggestions - A function that handles the AI-powered design suggestions process.
 * - AiStyleSuggestionsInput - The input type for the aiStyleSuggestions function.
 * - AiStyleSuggestionsOutput - The return type for the aiStyleSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiStyleSuggestionsInputSchema = z.object({
  projectDescription: z.string().describe('A detailed description of the project, its purpose, and main features.'),
  currentDesignGoals: z.string().describe('Current design goals or challenges for the project.'),
  colorScheme: z.string().optional().describe('Description of the current color scheme or desired color palette.'),
  typography: z.string().optional().describe('Description of the current typography choices or desired font styles.'),
  targetAudience: z.string().optional().describe('The primary target audience for the project.'),
  designImage: z
    .string()
    .optional()
    .describe(
      "An image of the current UI design, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AiStyleSuggestionsInput = z.infer<typeof AiStyleSuggestionsInputSchema>;

const AiStyleSuggestionsOutputSchema = z.object({
  overallFeedback: z.string().describe('Overall feedback and initial thoughts on the project design goals.'),
  suggestedComponents: z
    .array(
      z.object({
        componentName: z.string().describe('The name of the suggested DesignHub UI component.'),
        category: z.string().describe('The category of the suggested component (e.g., Navigation, Forms, Data Display).'),
        reasoning:
          z.string().describe('Detailed explanation of why this component is suitable for the project design, including how it aligns with the DesignHub philosophy.'),
        usageExample: z.string().describe('A brief example of how to use the component, possibly including a conceptual code snippet.'),
        bestPractices: z.array(z.string()).describe('List of best practices or design principles related to this suggestion.'),
      })
    )
    .describe('A list of DesignHub components and design modifications suggested for the project.'),
  designPrinciplesToConsider: z.array(z.string()).describe('Key design principles or best practices that the project should consider.'),
});
export type AiStyleSuggestionsOutput = z.infer<typeof AiStyleSuggestionsOutputSchema>;

export async function aiStyleSuggestions(input: AiStyleSuggestionsInput): Promise<AiStyleSuggestionsOutput> {
  return aiStyleSuggestionsFlow(input);
}

const aiStyleSuggestionsPrompt = ai.definePrompt({
  name: 'aiStyleSuggestionsPrompt',
  input: {schema: AiStyleSuggestionsInputSchema},
  output: {schema: AiStyleSuggestionsOutputSchema},
  prompt: `You are an expert design system architect for "DesignHub", an open-source design system. Your goal is to provide AI-powered design suggestions based on a project's description and design goals.

Analyze the provided project details and suggest relevant components or modifications from the DesignHub, along with detailed reasoning and conceptual usage examples. Focus on integrating DesignHub's components and best practices.

Project Description: {{{projectDescription}}}
Current Design Goals/Challenges: {{{currentDesignGoals}}}
{{#if colorScheme}}
Current/Desired Color Scheme: {{{colorScheme}}}
{{/if}}
{{#if typography}}
Current/Desired Typography: {{{typography}}}
{{/if}}
{{#if targetAudience}}
Target Audience: {{{targetAudience}}}
{{/if}}
{{#if designImage}}
Current Design Image: {{media url=designImage}}
{{/if}}

Based on the above, provide:
1.  Overall feedback on the design goals.
2.  A list of specific DesignHub components or modifications. For each suggestion, include:
    -   The component's name and category.
    -   A detailed reasoning explaining why it's a good fit, emphasizing DesignHub principles.
    -   A conceptual code snippet or usage example.
    -   Any specific best practices for its use.
3.  A list of key design principles or best practices to consider for the project.

The DesignHub system uses a primary indigo (#3F51B5), soft white (#F5F5F5) background, light blue (#64B5F6) accent, 'Inter' for body, and 'Space Grotesk' for headlines. Components are clean, grid-based, and minimalist. Ensure your suggestions align with this aesthetic where appropriate.`,
});

const aiStyleSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiStyleSuggestionsFlow',
    inputSchema: AiStyleSuggestionsInputSchema,
    outputSchema: AiStyleSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await aiStyleSuggestionsPrompt(input);
    return output!;
  }
);
