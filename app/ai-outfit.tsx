import React, { useEffect, useState } from "react";
import { View, TextInput, FlatList } from "react-native";
import { Appbar, Button, Text, Card } from "react-native-paper";
import * as Location from "expo-location";
import { useLocalSearchParams, router } from "expo-router";
import { useMyPosts } from "@/providers/MyPostsProvider";
import type { PostItem } from "@/types";
import { fetchWeatherByDate } from "@/services/weather";
import { generateOutfitsFromWardrobe } from "@/services/outfit";

export default function AIOutfitScreen() {
  const params = useLocalSearchParams<{ date?: string }>();
  const [selectedDate, setSelectedDate] = useState<string>(
    (typeof params?.date === "string" && params.date) || new Date().toISOString().slice(0, 10)
  );
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState<{ temperature: number; windspeed: number; precipitation: number } | null>(null);
  const [ideas, setIdeas] = useState<{ id: string; title: string; items: string[]; reason?: string }[]>([]);
  const [error, setError] = useState<string | null>(null);

  const { posts } = useMyPosts() as { posts?: PostItem[] };
  const wardrobe: PostItem[] = (posts ?? []).map(p => ({
    ...p,
    details: p?.details || { title: "Untitled item" }
  }));

  const generate = async () => {
    setLoading(true);
    setError(null);
    try {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (!perm.granted) throw new Error("Location permission denied");

      const { coords } = await Location.getCurrentPositionAsync({});
      const w = await fetchWeatherByDate(coords.latitude, coords.longitude, selectedDate);
      setWeather(w);

      const result = generateOutfitsFromWardrobe(w, wardrobe);
      setIdeas(result.map((o, i) => ({ id: String(i), ...o })));
    } catch (e: any) {
      setError(e?.message || "Failed to generate outfit");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params?.date) generate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.date]);

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="AI Outfits" />
      </Appbar.Header>

      <View style={{ flex: 1, padding: 16, gap: 12 }}>
        <Text variant="titleMedium">Pick a date (YYYY-MM-DD)</Text>
        <TextInput
          value={selectedDate}
          onChangeText={setSelectedDate}
          placeholder="YYYY-MM-DD"
          style={{ borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12 }}
        />

        <Button mode="contained" onPress={generate} loading={loading} icon="magic-staff">
          Generate weather-based outfit
        </Button>

        {error && <Text style={{ color: "#b91c1c" }}>{error}</Text>}

        {weather && (
          <Text style={{ opacity: 0.8 }}>
            Weather {selectedDate}: {Math.round(weather.temperature)}°C • wind {Math.round(weather.windspeed)} km/h • precipitation {weather.precipitation}
          </Text>
        )}

        <FlatList
          data={ideas}
          keyExtractor={(it) => it.id}
          contentContainerStyle={{ paddingVertical: 8 }}
          renderItem={({ item }) => (
            <Card style={{ marginBottom: 12 }}>
              <Card.Title title={item.title} subtitle={item.reason} />
              <Card.Content>
                <Text style={{ marginBottom: 6 }}>Items:</Text>
                {(item.items || []).map((name, idx) => (
                  <Text key={idx} style={{ opacity: 0.9 }}>• {name || "Untitled item"}</Text>
                ))}
              </Card.Content>
            </Card>
          )}
          ListEmptyComponent={
            !loading ? <Text style={{ opacity: 0.6 }}>Press “Generate” to see suggestions.</Text> : null
          }
        />
      </View>
    </>
  );
}
