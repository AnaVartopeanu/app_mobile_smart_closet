// posts/useGetPosts.ts
import { useEffect, useState } from "react";
import { fetchPosts, Post } from "./mockApi";

export const useGetPosts = () => {
  const [data, setData] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await fetchPosts(); // ← toate articolele, amestecate
      setData(res);
      setLoading(false);
    })();
  }, []);

  return { data, loading, refetch: async () => setData(await fetchPosts()) };
};
