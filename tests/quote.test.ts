import { fetchQuote } from "@/lib/quote";

test("returns the quote and author", async () => {
  const fakeFetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ quote: "Keep going", author: "Someone" }),
  });
  const result = await fetchQuote(fakeFetch as unknown as typeof fetch);
  expect(result).toEqual({ quote: "Keep going", author: "Someone" });
});

test("throws when the API fails", async () => {
  const fakeFetch = jest.fn().mockResolvedValue({ ok: false });
  await expect(fetchQuote(fakeFetch as unknown as typeof fetch)).rejects.toThrow();
});