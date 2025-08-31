import React, { useEffect, useMemo, useState } from "react";
import { View, Image, Alert, Platform, KeyboardAvoidingView, ScrollView } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
import { useLocalSearchParams, router } from "expo-router";
import { mockDetectClothing } from "../services/api";           // relativ la /screens
import { useMyPosts } from "../providers/MyPostsProvider";      // relativ
import type { Post } from "../posts/mockApi";                   // relativ

type Kind = "donation" | "sale";

export default function DetectedDetailsScreen() {
  // 1) citim parametrii în stil Expo Router
  const { type, images } = useLocalSearchParams<{ type?: string; images?: string }>();

  const kind: Kind | undefined = (type === "donation" || type === "sale") ? (type as Kind) : undefined;

  // 2) parse sigur pt lista de imagini
  const uris = useMemo<string[]>(() => {
    try { return images ? JSON.parse(images) : []; }
    catch { return []; }
  }, [images]);

  const { add } = useMyPosts();

  const [form, setForm] = useState<any>({});
  const [loading, setLoading] = useState(false);

  // 3) simulăm AI-ul de detectare și pre-populăm câmpurile
  useEffect(() => {
    (async () => {
      try {
        const detected = await mockDetectClothing(uris);
        setForm({ ...detected, price: kind === "sale" ? 50 : undefined });
      } catch (e) {
        console.warn("Detect clothing failed:", e);
      }
    })();
  }, [images, type]);

  const onSave = async () => {
    try {
      if (!kind) { Alert.alert("Atenție", "Nu ai ales Donație sau Vânzare."); return; }
      if (!uris.length) { Alert.alert("Atenție", "Adaugă cel puțin o poză."); return; }

      setLoading(true);

      // 4) construim obiectul Post compatibil cu PostCard-ul
      const post: Post & { kind: Kind } = {
        id: Math.random().toString(36).slice(2),
        title: form.title?.trim() || "Articol",
        price: kind === "sale" ? Number(form.price) || 0 : 0,
        image: uris[0],            // prima poză devine imaginea principală
        sellerId: "me",
        sellerName: "Me",
        kind,                      // extra pt noi (donation / sale)
      };

      add(post);                   // 5) salvăm în provider
     router.replace("/profile/listing");
     // sau: setTimeout(() => router.push("/profile/listing"), 0);
 // 6) mergem la listă
    } catch (e: any) {
      console.error(e);
      Alert.alert("Eroare", e?.message ?? "Nu am putut salva postarea.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={{ flex: 1, backgroundColor: "#fff" }}
    >
      <ScrollView style={{ flex: 1, backgroundColor: "#fff", padding: 16 }} contentContainerStyle={{ paddingBottom: 32 }}>
        <Text variant="titleMedium">Detalii detectate</Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
          {uris.map((u) => (
            <Image key={u} source={{ uri: u }} style={{ width: 96, height: 96, borderRadius: 8 }} />
          ))}
        </View>

        {["title", "brand", "size", "color", "material", "category", "season", "notes"].map((k) => (
          <TextInput
            key={k}
            label={k}
            value={form[k] ?? ""}
            onChangeText={(t) => setForm((f: any) => ({ ...f, [k]: t }))}
            style={{ marginTop: 10, backgroundColor: "#fff" }}
          />
        ))}

        {kind === "sale" && (
          <TextInput
            label="Preț (RON)"
            keyboardType="numeric"
            value={form.price?.toString() ?? ""}
            onChangeText={(t) => setForm((f: any) => ({ ...f, price: t }))}
            style={{ marginTop: 10, backgroundColor: "#fff" }}
          />
        )}

        <Button
          mode="contained"
          onPress={onSave}
          loading={loading}
          disabled={loading}
          style={{ marginTop: 16 }}
        >
          Save
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
