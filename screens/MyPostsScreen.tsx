import React, { useEffect, useState, useMemo } from "react";
import { View, Image } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { useLocalSearchParams, router } from "expo-router";
import { mockDetectClothing } from "../services/api";           // ← relativ la /screens
import { useMyPosts } from "../providers/MyPostsProvider";      // ← relativ
import type { Post } from "../posts/mockApi";                   // ← relativ

export default function DetectedDetailsScreen() {
  const { type, images } = useLocalSearchParams<{ type: "donation" | "sale"; images: string }>();
  const uris = useMemo(() => {
    try { return JSON.parse(images || "[]") as string[]; } catch { return []; }
  }, [images]);

  const { add } = useMyPosts();
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    (async () => {
      const detected = await mockDetectClothing(uris);
      setForm({ ...detected, price: type === "sale" ? 50 : undefined });
    })();
  }, [type, images]);

  const save = () => {
    const p: Post & { kind: "donation" | "sale" } = {
      id: Math.random().toString(36).slice(2),
      title: form.title || "Articol",
      price: type === "sale" ? Number(form.price) || 0 : 0,
      image: uris[0],
      sellerId: "me",
      sellerName: "Me",
      kind: (type as "donation" | "sale"),
    };
    add(p);
    router.replace("/profile/myposts");
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text variant="titleMedium">Detalii detectate</Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        {uris.map((u) => (
          <Image key={u} source={{ uri: u }} style={{ width: 96, height: 96, borderRadius: 8 }} />
        ))}
      </View>

      {["title","brand","size","color","material","category","season","notes"].map((k) => (
        <TextInput
          key={k}
          label={k}
          value={form[k] ?? ""}
          onChangeText={(t) => setForm((f: any) => ({ ...f, [k]: t }))}
          style={{ marginTop: 8 }}
        />
      ))}

      {type === "sale" && (
        <TextInput
          label="Preț (RON)"
          keyboardType="numeric"
          value={form.price?.toString() ?? ""}
          onChangeText={(t) => setForm((f: any) => ({ ...f, price: t }))}
          style={{ marginTop: 8 }}
        />
      )}

      <Button style={{ marginTop: 16 }} mode="contained" onPress={save}>
        Salvează
      </Button>
    </View>
  );
}
