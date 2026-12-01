import type { Rilis } from "./rilis";
import { uraiRilis } from "./rilis";

const GITHUB_URL = "https://api.github.com/repos/mahatsafa/bmahOS/releases?per_page=5";

async function ambilRilis(): Promise<Rilis | null> {
  try {
    const res = await fetch(GITHUB_URL, {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });

    if (res.status !== 200) return null;

    const text = await res.text();
    return uraiRilis(text);
  } catch {
    return null;
  }
}

export default ambilRilis;
