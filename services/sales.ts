import type { PostItem } from "@/types";
import { getSoldIds } from "./inventory";

export async function splitInventory(posts: PostItem[] = []) {
  const soldIds = await getSoldIds();
  const safe = Array.isArray(posts) ? posts : [];
  const sold = safe.filter(p => p && p.id && soldIds.has(p.id));
  const available = safe.filter(p => p && p.id && !soldIds.has(p.id));
  return { sold, available };
}
