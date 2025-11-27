'use server';
/**
 * @fileOverview Vehicle configuration AI agent. Allows users to customize their chosen vehicle (color, features, etc.) and see a dynamically updated price using AI-driven suggestions.
 *
 * - configureVehicle - A function that handles the vehicle configuration process.
 * - ConfigureVehicleInput - The input type for the configureVehicle function.
 * - ConfigureVehicleOutput - The return type for the configureVehicle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConfigureVehicleInputSchema = z.object({
  vehicleModel: z.string().describe('The model of the vehicle to configure.'),
  selectedColor: z.string().optional().describe('The desired color of the vehicle.'),
  selectedFeatures: z.array(z.string()).optional().describe('A list of features selected by the user.'),
  budget: z.number().optional().describe('The user specified budget.'),
});

export type ConfigureVehicleInput = z.infer<typeof ConfigureVehicleInputSchema>;

const ConfigureVehicleOutputSchema = z.object({
  suggestedColor: z.string().describe('The AI suggested color for the vehicle.'),
  suggestedFeatures: z.array(z.string()).describe('A list of AI suggested features based on the vehicle model and user preferences.'),
  updatedPrice: z.number().describe('The updated price of the vehicle based on the selected color and features.'),
  reasoning: z.string().describe('Reasoning behind the feature and color suggestions.')
});

export type ConfigureVehicleOutput = z.infer<typeof ConfigureVehicleOutputSchema>;

export async function configureVehicle(input: ConfigureVehicleInput): Promise<ConfigureVehicleOutput> {
  return configureVehicleFlow(input);
}

const configureVehiclePrompt = ai.definePrompt({
  name: 'configureVehiclePrompt',
  input: {schema: ConfigureVehicleInputSchema},
  output: {schema: ConfigureVehicleOutputSchema},
  prompt: `You are an AI assistant specialized in configuring electric vehicles.

  The user is configuring a {{vehicleModel}}.

  Here are the user's preferences:
  {{#if selectedColor}}
  - Color: {{selectedColor}}
  {{/if}}
  {{#if selectedFeatures}}
  - Features: {{selectedFeatures}}
  {{/if}}
  {{#if budget}}
  - Budget: {{budget}}
  {{/if}}

  Based on these preferences, suggest a color and a set of features that would be a good fit for the vehicle and the user's needs. Also, estimate the updated price of the vehicle based on the selected color and features.

  Explain your reasoning for the suggestions.
  `,
});

const configureVehicleFlow = ai.defineFlow(
  {
    name: 'configureVehicleFlow',
    inputSchema: ConfigureVehicleInputSchema,
    outputSchema: ConfigureVehicleOutputSchema,
  },
  async input => {
    const {output} = await configureVehiclePrompt(input);
    return output!;
  }
);
