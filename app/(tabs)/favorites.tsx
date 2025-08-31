import React, { useMemo } from "react";
import { Appbar, Button, Text } from "react-native-paper";
import { View } from "react-native";
import { useFavorites } from "@/providers/FavoritesProvider";
import { usePostsCtx } from "@/providers/PostsProvider";
import PostGrid from "@/components/posts/PostGrid"; // dacă prefer grid


export default function FavoritesScreen() {
  const { favorites, clearFavorites } = useFavorites();
  const { posts } = usePostsCtx();

  const favPosts = useMemo(
    () => posts.filter(p => favorites.includes(p.id)),
    [posts, favorites]
  );

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Favorites" />
        {favPosts.length > 0 && (
          <Appbar.Action icon="delete" onPress={clearFavorites} />
        )}
      </Appbar.Header>

      {favPosts.length ? (
        <PostGrid data={favPosts} />
      ) : (
        <View style={{ padding: 16, gap: 8 }}>
          <Text>No favorites yet.</Text>
          <Text>Tap the heart on any item to save it here.</Text>
        </View>
      )}
    </>
  );
}
