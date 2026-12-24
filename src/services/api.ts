const API_BASE_URL =
 import.meta.env.VITE_API_BASE_URL || "https://urni-backend.pxxl.pro/api/v1";

export interface SearchArticle {
 id: string;
 title: string;
 slug: string;
}

export interface SearchState {
 id: string;
 name: string;
 code: string;
}

export interface SearchEvent {
 id: string;
 title: string;
 slug?: string;
}

export interface SearchProfile {
  id: string;
  name?: string;
  title?: string;
  slug?: string;
}

export interface SearchResponse {
  success: boolean;
  data: {
    articles: SearchArticle[];
    states: SearchState[];
    events: SearchEvent[];
    profiles?: SearchProfile[];
  };
}

export interface PublicArticle {
 id: string;
 title: string;
 slug: string;
 excerpt: string;
 status: string;
 stateId?: string;
 publishedAt: string;
 image?: string;
 views?: string;
 link?: string;
}

export interface PublicEvent {
 id: string;
 title: string;
 slug: string;
 startsAt: string;
 endsAt: string;
 venue: string;
 capacity?: number;
 hasCustomForm?: boolean;
 image?: string;
 description?: string;
 points?: string[];
}

export interface EventRegistrationPayload {
 name: string;
 email: string;
 phone: string;
 idempotencyKey: string;
 birthMonth: number;
 birthDay: number;
 messageOptIn: boolean;
 answers?: Record<string, string>;
}

export interface DirectoryState {
 id: string;
 name: string;
 code: string;
 summary?: string;
 facts?: {
 capital?: string;
 };
}

export async function fetchDirectoryStates(): Promise<DirectoryState[]> {
 const res = await fetch(`${API_BASE_URL}/directory/states`);
 if (!res.ok) {
 throw new Error(`Failed to load states (${res.status})`);
 }
 const json = await res.json();
 return Array.isArray(json.data) ? json.data : [];
}

export interface MembershipPayload {
 name: string;
 email: string;
 phone: string;
 dateOfBirth: string;
 stateId: string;
 guardianName?: string;
 guardianEmail?: string;
 guardianConsent: boolean;
 messageOptIn: boolean;
 newsletterFrequency: "WEEKLY" | "MONTHLY" | "QUARTERLY";
}

function getAuthHeaders(): Record<string, string> {
 const token = localStorage.getItem("urni_access_token");
 return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function searchAll(query: string): Promise<SearchResponse> {
 const res = await fetch(
 `${API_BASE_URL}/search?q=${encodeURIComponent(query)}`,
 {
 headers: {
 ...getAuthHeaders(),
 },
 }
 );
 if (!res.ok) {
 throw new Error(`Search failed (${res.status})`);
 }
 return res.json();
}

export interface MediaFolder {
  id: string;
  name: string;
  slug?: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  mime: string;
  status: string;
  folderId?: string;
  url?: string;
}

export async function fetchMediaFolders(): Promise<MediaFolder[]> {
  const res = await fetch(`${API_BASE_URL}/admin/media/folders`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  if (!res.ok) {
    throw new Error(`Failed to load media folders (${res.status})`);
  }
  const json = await res.json();
  return Array.isArray(json.data) ? json.data : [];
}

export async function fetchMediaItems(folderId?: string): Promise<MediaItem[]> {
  const query = folderId ? `?folderId=${encodeURIComponent(folderId)}` : "";
  const res = await fetch(`${API_BASE_URL}/admin/media${query}`, {
    headers: {
      ...getAuthHeaders(),
    },
  });
  if (!res.ok) {
    throw new Error(`Failed to load media (${res.status})`);
  }
  const json = await res.json();
  return Array.isArray(json.data) ? json.data : [];
}

export async function fetchPublicArticles(): Promise<PublicArticle[]> {
 const res = await fetch(`${API_BASE_URL}/content/articles?limit=20`);
 if (!res.ok) {
 throw new Error(`Failed to load articles (${res.status})`);
 }
 const json = await res.json();
 return Array.isArray(json.data) ? json.data : [];
}

export async function fetchUpcomingEvents(): Promise<PublicEvent[]> {
 const res = await fetch(
 `${API_BASE_URL}/events?limit=20&cursor=&timeframe=upcoming`
 );
 if (!res.ok) {
 throw new Error(`Failed to load events (${res.status})`);
 }
 const json = await res.json();
 return Array.isArray(json.data) ? json.data : [];
}

export async function registerForEvent(
 eventId: string,
 payload: EventRegistrationPayload
) {
 const res = await fetch(`${API_BASE_URL}/events/${eventId}/registrations`, {
 method: "POST",
 headers: {
 "Content-Type": "application/json",
 "Idempotency-Key": payload.idempotencyKey,
 ...getAuthHeaders(),
 },
 body: JSON.stringify(payload),
 });
 const json = await res.json().catch(() => ({}));
 if (!res.ok) {
 throw new Error(json.message || `Registration failed (${res.status})`);
 }
 return json;
}

export interface DonationPayload {
  donor: string;
  amount: number;
  email?: string;
}

export interface DonationResponse {
  success: boolean;
  data: {
    id: string;
    donor: string;
    amount: number;
  };
}

export async function submitDonation(
  payload: DonationPayload
): Promise<DonationResponse> {
  const res = await fetch(`${API_BASE_URL}/admin/donations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || `Donation failed (${res.status})`);
  }
  return json;
}

export async function submitMembership(payload: MembershipPayload) {
 const res = await fetch(`${API_BASE_URL}/members`, {
 method: "POST",
 headers: {
 "Content-Type": "application/json",
 ...getAuthHeaders(),
 },
 body: JSON.stringify(payload),
 });
 const json = await res.json().catch(() => ({}));
 if (!res.ok) {
 const fieldErrors = Array.isArray(json.errors)
 ? json.errors
 .map((e: { field?: string; message?: string }) =>
 e.field ? `${e.field}: ${e.message}` : e.message
 )
 .filter(Boolean)
 .join(", ")
 : "";
 const msg =
 fieldErrors ||
 json.message ||
 json.error?.message ||
 (typeof json.error === "string" ? json.error : "") ||
 `Membership submission failed (${res.status})`;
 throw new Error(msg);
 }
 return json;
}

export interface GalleryItem {
  id: string;
  sectionId: string;
  title: string;
  caption?: string;
  mediaType: "IMAGE" | "VIDEO" | string;
  sourceType: "UPLOAD" | "LINK" | string;
  mediaId?: string | null;
  externalUrl?: string | null;
  url: string;
  thumbnailUrl?: string;
  credit?: string;
  sortOrder: number;
  isPublished: boolean;
}

export interface GallerySection {
  id: string;
  title: string;
  slug: string;
  description?: string;
  status: string;
  sortOrder: number;
  coverMediaId?: string | null;
  coverUrl?: string;
  itemCount: number;
  items: GalleryItem[];
}

export async function fetchGallerySections(limit = 50): Promise<GallerySection[]> {
  const res = await fetch(`${API_BASE_URL}/gallery?limit=${limit}`);
  if (!res.ok) {
    throw new Error(`Failed to load gallery (${res.status})`);
  }
  const json = await res.json();
  return Array.isArray(json.data) ? json.data : [];
}

export async function fetchGallerySectionBySlug(slug: string): Promise<GallerySection> {
  const res = await fetch(`${API_BASE_URL}/gallery/${encodeURIComponent(slug)}`);
  if (!res.ok) {
    throw new Error(`Failed to load gallery section (${res.status})`);
  }
  const json = await res.json();
  return json.data;
}

export async function fetchRandomGalleryItems(
  limit = 12,
  mediaType: "IMAGE" | "VIDEO" = "IMAGE",
  section?: string
): Promise<GalleryItem[]> {
  const params = new URLSearchParams({
    limit: String(limit),
    mediaType,
  });
  if (section) {
    params.set("section", section);
  }
  const res = await fetch(`${API_BASE_URL}/gallery/random?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to load random gallery items (${res.status})`);
  }
  const json = await res.json();
  return Array.isArray(json.data) ? json.data : [];
}
