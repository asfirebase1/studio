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

const FlagAnomalousDataInputSchema = z.object({
  latestPrice: z.number().describe('The latest diesel price.'),
  recentPrices: z.array(z.number()).describe('An array of recent diesel prices.'),
});
export type FlagAnomalousDataInput = z.infer<typeof FlagAnomalousDataInputSchema>;

const FlagAnomalousDataOutputSchema = z.object({
  isAnomalous: z.boolean().describe('Whether the latest price is anomalous.'),
  deviationPercentage: z
    .number()
    .optional()
    .describe('The percentage deviation of the latest price from the recent prices.'),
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

Recent prices: {{recentPrices}}
Latest price: {{latestPrice}}

First, calculate the average of the recent prices.  Then, calculate the percentage deviation of the latest price from that average.  If the deviation is more than 2%, then set isAnomalous to true, otherwise set it to false. Always return the deviationPercentage.

Return a JSON object with the isAnomalous boolean field, and the deviationPercentage number field. Use the schema description to generate the JSON object.
`,
});

const flagAnomalousDataFlow = ai.defineFlow(
  {
    name: 'flagAnomalousDataFlow',
    inputSchema: FlagAnomalousDataInputSchema,
    outputSchema: FlagAnomalousDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
