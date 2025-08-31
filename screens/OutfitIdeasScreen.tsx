// screens/OutfitIdeasScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, TextInput } from 'react-native';
import * as Location from 'expo-location';
import { fetchWeatherByDate, outfitTagsFromWeather } from '../services/weather';
import { generateOutfitsFromWardrobe, type WardrobeItem, type OutfitIdea } from '../services/outfit';
import { useMyPosts } from '../providers/MyPostsProvider'; // articolele mele salvate în app
import type { Post } from '../posts/mockApi';

export default function OutfitIdeasScreen() {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().slice(0,10)); // "YYYY-MM-DD"
  const [weather, setWeather] = useState<any>();
  const [ideas, setIdeas] = useState<OutfitIdea[]>([]);
  const [loading, setLoading] = useState(false);

  // 1) ia locația și vremea pt selectedDate
  useEffect(() => {
    (async () => {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (!perm.granted) return;
      const { coords } = await Location.getCurrentPositionAsync({});
      const w = await fetchWeatherByDate(coords.latitude, coords.longitude, selectedDate);
      setWeather(w);
    })();
  }, [selectedDate]);

  // 2) garderoba userului din providerul existent
  const { posts: myPosts } = useMyPosts(); // tip: MyPost[], dar compatibil cu Post

  const wardrobe: WardrobeItem[] = (myPosts as unknown as Post[]).map(p => ({
    id: p.id,
    title: p.title,
    image: p.image,
    category: p.category,
    color: p.color,
  }));

  const requestOutfits = async () => {
    if (!weather) return;
    setLoading(true);
    try {
      const localIdeas = generateOutfitsFromWardrobe(weather, wardrobe);
      setIdeas(localIdeas);
    } finally {
      setLoading(false);
    }
  };

  const tags = weather ? outfitTagsFromWeather(weather) : [];

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: '#fff' }}>
      <Text style={{ fontWeight: '700', fontSize: 18, marginBottom: 8 }}>Outfit-uri pe zi + garderoba mea</Text>

      {/* Selector simplu de dată (poți schimba cu un DatePicker component) */}
      <Text style={{ marginBottom: 4 }}>Alege data (YYYY-MM-DD):</Text>
      <TextInput
        value={selectedDate}
        onChangeText={setSelectedDate}
        placeholder="YYYY-MM-DD"
        style={{ borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12 }}
      />

      {weather && (
        <Text style={{ color: '#555', marginBottom: 8 }}>
          Meteo {selectedDate}: {Math.round(weather.temperature)}°C • vânt {Math.round(weather.windspeed)} km/h • precipitații {weather.precipitation}
        </Text>
      )}
      {!!tags.length && (
        <Text style={{ marginBottom: 12 }}>Sugestii bazate pe vreme: {tags.join(', ')}</Text>
      )}

      <Pressable onPress={requestOutfits} style={{ backgroundColor: '#111827', padding: 14, borderRadius: 12, marginBottom: 12 }}>
        <Text style={{ color: '#fff', textAlign: 'center' }}>{loading ? 'Se generează…' : 'Generează din garderoba mea'}</Text>
      </Pressable>

      <FlatList
        data={ideas}
        keyExtractor={(_, idx) => String(idx)}
        renderItem={({ item }) => (
          <View style={{ backgroundColor: '#f8fafc', borderRadius: 12, padding: 12, marginBottom: 10 }}>
            <Text style={{ fontWeight: '700' }}>{item.title}</Text>
            <Text style={{ color: '#666', marginTop: 6 }}>{item.items.join(' • ')}</Text>
            {item.reason && <Text style={{ marginTop: 6, fontStyle: 'italic' }}>{item.reason}</Text>}
          </View>
        )}
      />
    </View>
  );
}
