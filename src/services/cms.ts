const API_BASE_URL = (
  import.meta.env.VITE_CMS_API_URL as string | undefined
)?.replace(/\/$/, "") || "https://urni-backend.pxxl.pro/api/v1";

export type CmsArticle = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  status?: string;
  stateId?: string;
  publishedAt?: string;
};

export type CmsEvent = {
  id: string;
  title: string;
  slug: string;
  startsAt: string;
  endsAt?: string;
  venue?: string;
  capacity?: number;
  hasCustomForm?: boolean;
};

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`CMS request failed: ${response.status}`);
  return response.json() as Promise<T>;
}

export const listPublishedArticles = () =>
  getJson<{ success: boolean; data: CmsArticle[] }>("/content/articles");

export const listUpcomingEvents = () =>
  getJson<{ success: boolean; data: CmsEvent[] }>(
    "/events?limit=20&cursor=&timeframe=upcoming"
  );
