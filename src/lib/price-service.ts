// src/lib/price-service.ts
import * as cheerio from 'cheerio';
import type { StateData } from '@/types';

/**
 * Fetches diesel prices from 'https://www.goodreturns.in/diesel-price.html',
 * parses the HTML to extract the data, and then caches it.
 *
 * This function is called by a scheduled job via the /api/update-prices API route.
 * The scraped data should be stored in a database (like Firebase Firestore)
 * from which the `getDieselPrices` function would then read.
 */
export async function fetchAndCacheDieselPrices(): Promise<void> {
  console.log("Fetching latest diesel prices from external source...");

  const url = 'https://www.goodreturns.in/diesel-price.html';
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch the page: ${response.statusText}`);
  }
  const html = await response.text();
  const $ = cheerio.load(html);

  const scrapedData: { state: string; price: number }[] = [];

  // IMPORTANT: The selectors below are based on a hypothetical structure of the target website.
  // You will likely need to inspect the website's HTML and adjust these selectors to match.
  $('table.diesel_price_table tr').each((i, el) => {
    // Skip the header row
    if (i === 0) return;

    const state = $(el).find('td:nth-child(1) a').text().trim();
    const priceText = $(el).find('td:nth-child(2)').text().trim();
    // Price might have '₹' and other characters, so we need to clean it.
    const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));

    if (state && !isNaN(price)) {
      scrapedData.push({ state, price });
    }
  });
  
  if (scrapedData.length === 0) {
    console.warn("Web scraping did not find any price data. The website's HTML structure may have changed.");
    return;
  }

  console.log(`Successfully scraped prices for ${scrapedData.length} states.`);

  // In a real application, you would now save `scrapedData` to a database or cache.
  // The `getDieselPrices` function in `src/lib/data.ts` would then be modified
  // to fetch from that data store instead of the static array.
  console.log("Placeholder: Storing scraped data into a database would happen here.");
  
  // Example of what the stored data might look like:
  console.log(scrapedData.slice(0, 5));

  console.log("Diesel prices would be updated in the database/cache now.");
}
