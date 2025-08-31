import React, { useState } from "react";
import { View, Text, Pressable, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

export default function ScanChoiceScreen() {
  const [type, setType] = useState<"donation" | "sale" | undefined>();
  const [imageUris, setImageUris] = useState<string[]>([]);

  const takePhotos = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (!res.canceled) {
      const uri = res.assets?.[0]?.uri;
      if (uri) setImageUris((u) => [uri, ...u]);
    }
  };

  const goNext = () => {
    if (!type || imageUris.length === 0) return;
    // cu Expo Router trimitem parametrii în query
    router.push({
      pathname: "/scanner/details",
      params: { type, images: JSON.stringify(imageUris) },
    });
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontWeight: "700", fontSize: 18, marginBottom: 12 }}>Alegi scopul scanării</Text>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <Pressable
          onPress={() => setType("donation")}
          style={{ flex: 1, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: type === "donation" ? "#111827" : "#e5e7eb" }}
        >
          <Text style={{ textAlign: "center" }}>Donație</Text>
        </Pressable>
        <Pressable
          onPress={() => setType("sale")}
          style={{ flex: 1, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: type === "sale" ? "#111827" : "#e5e7eb" }}
        >
          <Text style={{ textAlign: "center" }}>Vânzare</Text>
        </Pressable>
      </View>

      <View style={{ marginTop: 24 }}>
        <Pressable onPress={takePhotos} style={{ backgroundColor: "#111827", padding: 14, borderRadius: 12 }}>
          <Text style={{ color: "#fff", textAlign: "center" }}>Fă o poză</Text>
        </Pressable>
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
          {imageUris.map((uri) => (
            <Image key={uri} source={{ uri }} style={{ width: 96, height: 96, borderRadius: 8 }} />
          ))}
        </View>
      </View>

      <Pressable
        onPress={goNext}
        disabled={!type || imageUris.length === 0}
        style={{
          backgroundColor: !type || imageUris.length === 0 ? "#9ca3af" : "#16a34a",
          padding: 14,
          borderRadius: 12,
          position: "absolute",
          bottom: 24,
          left: 16,
          right: 16,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center" }}>Continuă</Text>
      </Pressable>
    </View>
  );
}
