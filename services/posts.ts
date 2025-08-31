// services/posts.ts
import { apiFetch } from "./api";

// tipurile din backend
export type ImagePost = {
  id: number;
  imageUrl: string;
  description?: string;
  price?: number;
  user?: { id: number; username?: string };
};

// adaptare la tipul folosit de UI (Post din posts/mockApi)
export type Post = {
  id: string;
  title: string;
  price: number;
  image: string;
  sellerId: string;
  sellerName: string;
  category?: string;
  color?: string;
  gender?: "men" | "women" | "unisex";
};

function mapToPost(p: ImagePost): Post {
  return {
    id: String(p.id),
    title: p.description || "Item",
    price: typeof p.price === "number" ? p.price : 0,
    image: p.imageUrl || "",
    sellerId: p.user ? String(p.user.id) : "0",
    sellerName: p.user?.username || "Seller",
  };
}

export async function fetchPosts(): Promise<Post[]> {
  const data = await apiFetch<ImagePost[]>("/api/image-posts");
  return (data || []).map(mapToPost);
}

export async function createPost(input: { imageUrl: string; description?: string; price?: number }) {
  const saved = await apiFetch<ImagePost>("/api/image-posts", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return mapToPost(saved);
}

export async function updatePost(id: string | number, patch: Partial<ImagePost>) {
  const saved = await apiFetch<ImagePost>(`/api/image-posts/${id}`, {
    method: "PUT",
    body: JSON.stringify(patch),
  });
  return mapToPost(saved);
}

export async function deletePost(id: string | number) {
  await apiFetch<void>(`/api/image-posts/${id}`, { method: "DELETE" });
}
