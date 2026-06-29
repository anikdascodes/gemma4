/**
 * Mock token streamer. Mirrors the shape of a real SSE/fetch-reader loop so
 * swapping in the Cerebras backend later means replacing only the body of
 * this function — UI stays unchanged.
 */
export function simulateStream(
  fullText: string,
  onToken: (next: string) => void,
  onDone: () => void,
  opts: { tokenMs?: number; chunk?: number } = {},
): () => void {
  const tokenMs = opts.tokenMs ?? 18;
  const chunk = opts.chunk ?? 3;
  let i = 0;
  let acc = "";
  const id = window.setInterval(() => {
    if (i >= fullText.length) {
      window.clearInterval(id);
      onDone();
      return;
    }
    acc += fullText.slice(i, i + chunk);
    i += chunk;
    onToken(acc);
  }, tokenMs);
  return () => window.clearInterval(id);
}
