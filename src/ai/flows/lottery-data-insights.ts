"use server";
/**
 * @fileOverview A Genkit flow for generating natural language insights and summaries based on lottery data visualizations.
 *
 * - getLotteryDataInsights - A function that handles the generation of lottery data insights.
 * - LotteryDataInsightsInput - The input type for the getLotteryDataInsights function.
 * - LotteryDataInsightsOutput - The return type for the getLotteryDataInsights function.
 */

import { ai } from "@/ai/genkit";
import { z } from "genkit";

const LotteryDataInsightsInputSchema = z.object({
  hotNumbers: z
    .array(z.number())
    .describe('A list of frequently drawn "hot" lottery numbers.'),
  coldNumbers: z
    .array(z.number())
    .describe('A list of rarely drawn "cold" lottery numbers.'),
  historicalTrendSummaries: z
    .array(z.string())
    .describe(
      "A list of concise summaries of historical lottery number trends and patterns, derived from data visualizations.",
    ),
});
export type LotteryDataInsightsInput = z.infer<
  typeof LotteryDataInsightsInputSchema
>;

const LotteryDataInsightsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      "A concise, natural language summary of the lottery data insights, including observations about hot/cold numbers and historical trends.",
    ),
});
export type LotteryDataInsightsOutput = z.infer<
  typeof LotteryDataInsightsOutputSchema
>;

export async function getLotteryDataInsights(
  input: LotteryDataInsightsInput,
): Promise<LotteryDataInsightsOutput> {
  return lotteryDataInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: "lotteryDataInsightsPrompt",
  input: { schema: LotteryDataInsightsInputSchema },
  output: { schema: LotteryDataInsightsOutputSchema },
  prompt: `You are an expert lottery analyst. Your task is to provide concise, natural language insights and summaries based on the provided lottery data.
Focus on key patterns and observations that can help a user make more informed decisions about their lottery picks.

Here is the data:
{{#if hotNumbers.length}}
Frequently Drawn (Hot) Numbers: {{#each hotNumbers}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}
{{#if coldNumbers.length}}
Rarely Drawn (Cold) Numbers: {{#each coldNumbers}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}
{{#if historicalTrendSummaries.length}}
Historical Trend Observations:
{{#each historicalTrendSummaries}}
- {{{this}}}
{{/each}}
{{/if}}

Based on this information, provide a concise summary of the key insights and patterns. Your summary should be easy to understand and actionable for a lottery player.
`,
});

const lotteryDataInsightsFlow = ai.defineFlow(
  {
    name: "lotteryDataInsightsFlow",
    inputSchema: LotteryDataInsightsInputSchema,
    outputSchema: LotteryDataInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("Failed to generate lottery data insights summary.");
    }
    return output;
  },
);
