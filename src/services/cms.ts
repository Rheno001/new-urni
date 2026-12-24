const API_BASE_URL = (
 import.meta.env.VITE_CMS_API_URL as string | undefined
)?.replace(/\/$/, "") || "https://urni-backend.pxxl.pro/api/v1";

export type CmsArticle = {
 id: string;
 title: string;
 slug: string;
 summary?: string;
 excerpt?: string;
 status?: string;
 version?: number;
 viewCount?: number;
 stateId?: string;
 publishedAt?: string;
 category?: {
  id: string;
  name: string;
  slug: string;
 };
 cover?: {
  id: string;
  mime?: string;
  status?: string;
  url?: string;
  thumbnailUrl?: string;
 };
};

export type CmsPagination = {
 nextCursor?: string;
 hasMore?: boolean;
 limit?: number;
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

export type CmsArticleDetail = CmsArticle & {
  summary?: string;
  content?: {
    type?: string;
    content?: Array<{
      type?: string;
      content?: Array<{ type?: string; text?: string }>;
      attrs?: { src?: string; alt?: string; title?: string; responsive?: boolean };
    }>;
  };
  version?: number;
  viewCount?: number;
  author?: {
    id: string;
    email?: string;
    firstName?: string;
    lastName?: string;
  };
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  state?: {
    id: string;
    code: string;
    name: string;
  };
  cover?: {
    id: string;
    mime?: string;
    status?: string;
    url?: string;
    thumbnailUrl?: string;
  };
  tags?: string[];
};

export const listPublishedArticles = (cursor?: string, limit = 20) => {
  const params = new URLSearchParams({ limit: String(limit) });
  if (cursor) params.set("cursor", cursor);
  return getJson<{ success: boolean; data: CmsArticle[]; pagination?: CmsPagination }>(
    `/content/articles?${params.toString()}`
  );
};

export const getArticleBySlug = (slug: string) =>
  getJson<{ success: boolean; data: CmsArticleDetail }>(
    `/content/articles/${encodeURIComponent(slug)}`
  );

export const listUpcomingEvents = () =>
 getJson<{ success: boolean; data: CmsEvent[] }>(
 "/events?limit=20&cursor=&timeframe=upcoming"
 );
