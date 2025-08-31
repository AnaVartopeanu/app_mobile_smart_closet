import React, { useEffect, useState } from "react";
import { View, Image } from "react-native";
import { Appbar, Card, Text, ActivityIndicator, Snackbar, Button } from "react-native-paper";
import { router } from "expo-router";
import { useMyPosts } from "@/providers/MyPostsProvider";
import type { PostItem } from "@/types";
import { splitInventory } from "@/services/sales";
import { toggleSold } from "@/services/inventory";

export default function SalesScreen() {
  const { posts } = useMyPosts() as { posts?: PostItem[] };
  const [loading, setLoading] = useState(true);
  const [sold, setSold] = useState<PostItem[]>([]);
  const [available, setAvailable] = useState<PostItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const safeTitle = (p: PostItem) => p?.details?.title || "Untitled item";
  const safeCategory = (p: PostItem) => p?.details?.category || "—";

  const refresh = async () => {
    setLoading(true);
    const s = await splitInventory(posts ?? []);
    setSold(s.sold);
    setAvailable(s.available);
    setLoading(false);
  };

  useEffect(() => { refresh(); }, [posts]);

  const onToggleSold = async (id?: string) => {
    if (!id) return;
    await toggleSold(id);
    await refresh();
    setToast("Item status updated");
  };

  const Grid = ({ data, empty }: { data: PostItem[]; empty: string }) => (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
      {(!data || data.length === 0) ? <Text style={{ opacity: 0.6 }}>{empty}</Text> : null}
      {(data || []).map((p) => (
        <Card key={p?.id || Math.random().toString(36)} style={{ width: "48%" }}>
          {!!p?.images?.[0] && <Image source={{ uri: p.images[0] }} style={{ width: "100%", height: 120 }} />}
          <Card.Content>
            <Text numberOfLines={1} style={{ fontWeight: "600" }}>{safeTitle(p)}</Text>
            <Text style={{ opacity: 0.7 }}>{safeCategory(p)}</Text>
            <Button
              onPress={() => onToggleSold(p?.id)}
              compact
              mode="text"
              icon="swap-horizontal"
              style={{ marginTop: 6 }}
              disabled={!p?.id}
            >
              {sold.find(s => s.id === p?.id) ? "Mark as available" : "Mark as sold"}
            </Button>
          </Card.Content>
        </Card>
      ))}
    </View>
  );

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Sales & Inventory" />
      </Appbar.Header>

      <View style={{ flex: 1, padding: 16, gap: 16 }}>
        {loading ? <ActivityIndicator /> : (
          <>
            <Card>
              <Card.Title title="Available" subtitle={`${available.length} items`} />
              <Card.Content><Grid data={available} empty="No available items." /></Card.Content>
            </Card>

            <Card>
              <Card.Title title="Sold" subtitle={`${sold.length} items`} />
              <Card.Content><Grid data={sold} empty="No items sold yet." /></Card.Content>
            </Card>
          </>
        )}
      </View>

      <Snackbar visible={!!toast} onDismiss={() => setToast(null)} duration={1500}>
        {toast}
      </Snackbar>
    </>
  );
}
