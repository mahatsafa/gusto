import type { Proyek } from "./proyek";
import { uraiProyek } from "./proyek";
import { PORTFOLIO_URL } from "./seo";

export async function ambilProyek(): Promise<Proyek[] | null> {
  try {
    const res = await fetch(`${PORTFOLIO_URL}/api/proyek`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });

    if (res.status !== 200) return null;

    const text = await res.text();
    return uraiProyek(text);
  } catch {
    return null;
  }
}
