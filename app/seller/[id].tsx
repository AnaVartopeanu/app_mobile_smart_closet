import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Appbar, FAB } from "react-native-paper";
import { useLocalSearchParams, router } from "expo-router";
import Loading from "@/components/Loading";
import PostList from "@/components/posts/PostList";
import { fetchSellerPosts } from "@/posts/mockApi";
import type { Post } from "@/posts/mockApi";

export default function SellerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [data, setData] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setData(await fetchSellerPosts(id!));
      setLoading(false);
    })();
  }, [id]);

  if (loading) return <Loading />;
  const sellerName = data[0]?.sellerName ?? "Seller";

  const openMessage = () => {
    router.push({ pathname: "/messages", params: { to: id, name: sellerName } });
  };

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title={sellerName} />
        <Appbar.Action icon="message" onPress={openMessage} />
      </Appbar.Header>

      <PostList data={data} />

      <FAB
        icon="message"
        label="Message Seller"
        style={{ position: "absolute", right: 16, bottom: 16 }}
        onPress={openMessage}
      />
    </View>
  );
}
