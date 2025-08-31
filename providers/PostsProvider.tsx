import React, { createContext, useContext, useEffect, useState, PropsWithChildren } from "react";
import { fetchPosts, Post } from "../posts/mockApi";

type PostsCtx = { posts: Post[]; refresh: () => Promise<void> };
const PostsContext = createContext<PostsCtx>(null as any);
export const usePostsCtx = () => useContext(PostsContext);

export const PostsProvider = ({ children }: PropsWithChildren) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const load = async () => setPosts(await fetchPosts());
  useEffect(() => { load(); }, []);
  return <PostsContext.Provider value={{ posts, refresh: load }}>{children}</PostsContext.Provider>;
};
