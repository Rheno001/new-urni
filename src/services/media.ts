export type MediaFolder = {
 id: string;
 name: string;
 slug: string;
 parentId: string | null;
 assetCount: number;
 childCount: number;
 createdAt?: string;
 updatedAt?: string;
};

export type MediaAsset = {
 id: string;
 filename: string;
 mimeType: string;
 sizeBytes?: number;
 status: string;
 folderId: string;
 folder?: {
 id: string;
 name: string;
 slug: string;
 };
 url: string;
 thumbnailUrl?: string;
 urlExpiresInSeconds?: number;
};

const MEDIA_API_BASE_URL = (
 import.meta.env.VITE_MEDIA_API_URL as string | undefined
)?.replace(/\/$/, "") ||
 (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ||
 "https://urni-backend.pxxl.pro/api/v1";

function getAuthHeaders(): Record<string, string> {
 const token = localStorage.getItem("urni_access_token");
 return token ? { Authorization: `Bearer ${token}` } : {};
}

async function getJson<T>(path: string): Promise<T> {
 const response = await fetch(`${MEDIA_API_BASE_URL}${path}`, {
 headers: {
 Accept: "application/json",
 ...getAuthHeaders(),
 },
 });

 if (!response.ok) {
 throw new Error(`Media request failed: ${response.status}`);
 }

 return response.json() as Promise<T>;
}

export async function fetchMediaFolders(): Promise<MediaFolder[]> {
 const response = await getJson<{ success: boolean; data: MediaFolder[] }>(
 "/admin/media/folders",
 );
 return Array.isArray(response.data) ? response.data : [];
}

export async function fetchMediaAssets(folderId?: string): Promise<MediaAsset[]> {
 const assets: MediaAsset[] = [];
 let cursor = "";

 while (true) {
 const params = new URLSearchParams({
 type: "image",
 limit: "100",
 });
 if (folderId) params.set("folderId", folderId);
 if (cursor) params.set("cursor", cursor);

 const response = await getJson<{
 success: boolean;
 data: MediaAsset[];
 pagination?: { nextCursor?: string | null; hasMore?: boolean };
 }>(`/admin/media?${params.toString()}`);

 if (Array.isArray(response.data)) {
 assets.push(...response.data);
 }

 if (!response.pagination?.hasMore || !response.pagination.nextCursor) break;
 cursor = response.pagination.nextCursor;
 }

 return assets.filter((asset) => asset.status === "READY" && asset.url);
}
