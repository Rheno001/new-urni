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
 getJson<{ success: boolean; data: CmsEvent[] }>("/events");

export type CmsProjectMediaItem = {
 id: string;
 projectId: string;
 title?: string;
 mediaType?: string;
 sourceType?: string;
 url?: string;
 thumbnailUrl?: string;
 project?: {
  id: string;
  title: string;
  slug: string;
  programSlug: string;
  programName: string;
 };
};

export type CmsProject = {
 id: string;
 title: string;
 slug: string;
 programSlug: string;
 programName: string;
 summary?: string;
 content?: {
  type?: string;
  content?: Array<{
   type?: string;
   content?: Array<{ type?: string; text?: string }>;
   attrs?: { src?: string; alt?: string; title?: string; responsive?: boolean };
  }>;
 };
 status?: string;
 coverMediaId?: string;
 coverUrl?: string;
 videoUrl?: string;
 videoThumbnailUrl?: string;
 mediaCount?: number;
 mediaItems?: CmsProjectMediaItem[];
 publishedAt?: string;
};

export type CmsProgramme = {
 programSlug: string;
 programName: string;
 projectCount: number;
};

export const listPublishedProjects = (cursor?: string, limit = 20) => {
 const params = new URLSearchParams({ limit: String(limit) });
 if (cursor) params.set("cursor", cursor);
 return getJson<{ success: boolean; data: CmsProject[]; pagination?: CmsPagination }>(
  `/projects?${params.toString()}`
 );
};

export const listProgrammes = () =>
 getJson<{ success: boolean; data: CmsProgramme[] }>("/projects/programmes");

export const listProjectsByProgramme = (programSlug: string, cursor?: string, limit = 20) => {
 const params = new URLSearchParams({ limit: String(limit) });
 if (cursor) params.set("cursor", cursor);
 return getJson<{ success: boolean; data: CmsProject[]; pagination?: CmsPagination }>(
  `/projects/programme/${encodeURIComponent(programSlug)}?${params.toString()}`
 );
};

export const getProjectBySlug = (slug: string) =>
 getJson<{ success: boolean; data: CmsProject }>(
  `/projects/${encodeURIComponent(slug)}`
 );

export const getProgrammeRandomImages = (programSlug: string, limit = 12) =>
 getJson<{ success: boolean; data: CmsProjectMediaItem[] }>(
  `/projects/programme/${encodeURIComponent(programSlug)}/random-images?limit=${limit}`
 );

export const getProjectRandomImages = (slug: string, limit = 12) =>
 getJson<{ success: boolean; data: CmsProjectMediaItem[] }>(
  `/projects/${encodeURIComponent(slug)}/random-images?limit=${limit}`
 );
