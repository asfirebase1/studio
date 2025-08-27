'use server';

/**
 * @fileOverview This file implements a Genkit flow to flag anomalous diesel price data.
 *
 * - flagAnomalousData -  A function that flags anomalous diesel price data based on a 2% deviation threshold.
 * - FlagAnomalousDataInput - The input type for the flagAnomalousData function.
 * - FlagAnomalousDataOutput - The return type for the flagAnomalousData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StatePriceInfoSchema = z.object({
  id: z.string().describe('The ID of the state.'),
  latestPrice: z.number().describe('The latest diesel price.'),
  recentPrices: z.array(z.number()).describe('An array of recent diesel prices.'),
});

const FlagAnomalousDataInputSchema = z.object({
  states: z.array(StatePriceInfoSchema),
});
export type FlagAnomalousDataInput = z.infer<typeof FlagAnomalousDataInputSchema>;

const AnomalyResultSchema = z.object({
  id: z.string().describe('The ID of the state.'),
  isAnomalous: z.boolean().describe('Whether the latest price is anomalous.'),
  deviationPercentage: z
    .number()
    .optional()
    .describe('The percentage deviation of the latest price from the recent prices.'),
});

const FlagAnomalousDataOutputSchema = z.object({
  results: z.array(AnomalyResultSchema),
});
export type FlagAnomalousDataOutput = z.infer<typeof FlagAnomalousDataOutputSchema>;

export async function flagAnomalousData(input: FlagAnomalousDataInput): Promise<FlagAnomalousDataOutput> {
  return flagAnomalousDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flagAnomalousDataPrompt',
  input: {schema: FlagAnomalousDataInputSchema},
  output: {schema: FlagAnomalousDataOutputSchema},
  prompt: `You are a data quality monitor. Your job is to determine if a given data point, the latest diesel price for a state, is anomalous, based on recent price values.  An anomalous data point is one that deviates more than 2% from the average of the recent prices.

You will be given a list of states with their latest and recent prices. For each state, perform the following steps:
1. Calculate the average of the recent prices. If there are no recent prices, the data is not anomalous.
2. Calculate the percentage deviation of the latest price from that average.
3. If the absolute deviation is more than 2%, then set isAnomalous to true, otherwise set it to false.
4. Always return the deviationPercentage.

Here is the data:
{{#each states}}
State ID: {{id}}
Latest price: {{latestPrice}}
Recent prices: {{recentPrices}}
---
{{/each}}

Return a JSON object containing a 'results' array. Each item in the array should be an object with the state 'id', the 'isAnomalous' boolean field, and the 'deviationPercentage' number field. Use the schema description to generate the JSON object.
`,
});

const flagAnomalousDataFlow = ai.defineFlow(
  {
    name: 'flagAnomalousDataFlow',
    inputSchema: FlagAnomalousDataInputSchema,
    outputSchema: FlagAnomalousDataOutputSchema,
  },
  async input => {
    if (input.states.length === 0) {
      return { results: [] };
    }
    const {output} = await prompt(input);
    return output!;
  }
);
