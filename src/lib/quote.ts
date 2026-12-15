export type Quote = { quote: string; author: string };

export async function fetchQuote(fetchImpl: typeof fetch = fetch): Promise<Quote> {
  const res = await fetchImpl("https://dummyjson.com/quotes/random");
  if (!res.ok) throw new Error("Could not load a quote");
  const data = await res.json();
  return { quote: data.quote, author: data.author };
}