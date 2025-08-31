import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Post } from "@/posts/mockApi"; // dacă aliasul @ nu e configurat, folosește: ../posts/mockApi

type PostType = "donation" | "sale";
export type MyPost = Post & { kind: PostType };

type Ctx = {
  posts: MyPost[];
  add: (p: MyPost) => void;
  remove: (id: string) => void;
  update: (id: string, patch: Partial<MyPost>) => void;
  clear: () => void;
  profileImageUri?: string;
  setProfileImageUri: (uri?: string) => void;
  hydrated: boolean; // true după ce a citit din storage
};

const STORAGE_KEYS = {
  posts: "@myPosts/posts",
  avatar: "@myPosts/avatar",
} as const;

const C = createContext<Ctx | null>(null);

export function MyPostsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<MyPost[]>([]);
  const [profileImageUri, setProfileImageUri] = useState<string | undefined>();
  const [hydrated, setHydrated] = useState(false);

  // HYDRATE din AsyncStorage
  useEffect(() => {
    (async () => {
      try {
        const entries = await AsyncStorage.multiGet([STORAGE_KEYS.posts, STORAGE_KEYS.avatar]);
        const map = Object.fromEntries(entries);
        if (map[STORAGE_KEYS.posts]) {
          try {
            const parsed = JSON.parse(map[STORAGE_KEYS.posts] as string) as MyPost[];
            if (Array.isArray(parsed)) setPosts(parsed);
          } catch {}
        }
        if (map[STORAGE_KEYS.avatar]) setProfileImageUri(map[STORAGE_KEYS.avatar] || undefined);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  // PERSIST postările (după ce s-a făcut hydrate)
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts)).catch(() => {});
  }, [posts, hydrated]);

  // PERSIST avatar
  useEffect(() => {
    if (!hydrated) return;
    if (profileImageUri) {
      AsyncStorage.setItem(STORAGE_KEYS.avatar, profileImageUri).catch(() => {});
    } else {
      AsyncStorage.removeItem(STORAGE_KEYS.avatar).catch(() => {});
    }
  }, [profileImageUri, hydrated]);

  const value = useMemo<Ctx>(
    () => ({
      posts,
      add: (p) => setPosts((s) => [p, ...s]),
      remove: (id) => setPosts((s) => s.filter((x) => x.id !== id)),
      update: (id, patch) =>
        setPosts((s) => s.map((x) => (x.id === id ? { ...x, ...patch } : x))),
      clear: () => setPosts([]),
      profileImageUri,
      setProfileImageUri,
      hydrated,
    }),
    [posts, profileImageUri, hydrated]
  );

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useMyPosts() {
  const ctx = useContext(C);
  if (!ctx) throw new Error("useMyPosts must be used within MyPostsProvider");
  return ctx;
}
