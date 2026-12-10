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

export interface SearchResponse {
  success: boolean;
  data: {
    articles: SearchArticle[];
    states: SearchState[];
    events: SearchEvent[];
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

export async function fetchPublicArticles(): Promise<PublicArticle[]> {
  const res = await fetch(`${API_BASE_URL}/content/articles`);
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
    throw new Error(json.message || `Membership submission failed (${res.status})`);
  }
  return json;
}
