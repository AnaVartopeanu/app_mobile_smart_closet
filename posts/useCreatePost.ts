import { useState } from "react";
import { createPost, Post } from "./mockApi";

export const useCreatePost = () => {
  const [loading, setLoading] = useState(false);
  const mutate = async (payload: Omit<Post,"id"|"sellerName">) => {
    setLoading(true); const res = await createPost(payload); setLoading(false); return res;
  };
  return { mutate, loading };
};
