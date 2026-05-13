"use server";
/**
 * @fileOverview An AI agent that analyzes scanned lottery ticket images to identify and explain potential issues.
 *
 * - aiTicketScanTroubleshooter - A function that handles the ticket scan troubleshooting process.
 * - AITicketScanTroubleshooterInput - The input type for the aiTicketScanTroubleshooter function.
 * - AITicketScanTroubleshooterOutput - The return type for the aiTicketScanTroubleshooter function.
 */

import { ai } from "@/ai/genkit";
import { z } from "genkit";

const AITicketScanTroubleshooterInputSchema = z.object({
  ticketImageUri: z
    .string()
    .describe(
      "A photo of a lottery ticket, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'.",
    ),
});
export type AITicketScanTroubleshooterInput = z.infer<
  typeof AITicketScanTroubleshooterInputSchema
>;

const AITicketScanTroubleshooterOutputSchema = z.object({
  issues: z
    .array(z.string())
    .describe(
      "A list of identified issues with the scanned ticket image, such as blurriness, glare, torn corner, poor lighting, etc.",
    ),
  explanation: z
    .string()
    .describe(
      "A detailed explanation of why the scan might have failed, linking the identified issues to potential interpretation problems.",
    ),
  suggestions: z
    .array(z.string())
    .describe(
      "A list of clear, actionable suggestions to improve the next scanning attempt.",
    ),
});
export type AITicketScanTroubleshooterOutput = z.infer<
  typeof AITicketScanTroubleshooterOutputSchema
>;

export async function aiTicketScanTroubleshooter(
  input: AITicketScanTroubleshooterInput,
): Promise<AITicketScanTroubleshooterOutput> {
  return aiTicketScanTroubleshooterFlow(input);
}

const prompt = ai.definePrompt({
  name: "aiTicketScanTroubleshooterPrompt",
  input: { schema: AITicketScanTroubleshooterInputSchema },
  output: { schema: AITicketScanTroubleshooterOutputSchema },
  prompt: `You are an AI assistant specialized in analyzing images of lottery tickets for scanning issues. Your goal is to identify common problems that might lead to a failed scan and provide actionable advice.

Analyze the provided image of a lottery ticket.

Identify any visual issues that could hinder an accurate scan, such as:
- Blurriness or lack of focus
- Glare or reflections
- Poor lighting (too dark or too bright)
- Obstructions (e.g., finger, shadow)
- Physical damage to the ticket (e.g., torn corners, creases)
- Skewed or distorted perspective
- Text or numbers being cut off
- Insufficient contrast

Based on your observations, provide:
1. A list of specific 'issues' you found.
2. A comprehensive 'explanation' of why these issues might cause scan failure.
3. A list of practical 'suggestions' on how the user can improve their next scanning attempt.

Here is the lottery ticket image:
{{media url=ticketImageUri}}`,
});

const aiTicketScanTroubleshooterFlow = ai.defineFlow(
  {
    name: "aiTicketScanTroubleshooterFlow",
    inputSchema: AITicketScanTroubleshooterInputSchema,
    outputSchema: AITicketScanTroubleshooterOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("Failed to generate output from AI model.");
    }
    return output;
  },
);
