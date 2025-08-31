import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useMyPosts } from "@/providers/MyPostsProvider";

export default function ProfileScreen() {
  const { profileImageUri, setProfileImageUri } = useMyPosts();

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!res.canceled) {
      const uri = res.assets?.[0]?.uri;
      if (uri) setProfileImageUri(uri);
      // TODO backend: upload avatar -> primești URL, apoi setProfileImageUri(URL)
    }
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Pressable onPress={pickImage} style={{ alignSelf: "center" }}>
        <Image
          source={{ uri: profileImageUri ?? "https://placehold.co/160x160?text=Profil" }}
          style={{ width: 160, height: 160, borderRadius: 9999 }}
        />
        <Text style={{ textAlign: "center", marginTop: 8, color: "#666" }}>
          Schimbă poza de profil
        </Text>
      </Pressable>

      <View style={{ marginTop: 24 }}>
        <Text style={{ fontWeight: "700", fontSize: 18, marginBottom: 12 }}>Scanner</Text>
        <Pressable
          onPress={() => router.push("/scanner")}
          style={{ backgroundColor: "#111827", padding: 14, borderRadius: 12 }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>Scanează o haină</Text>
        </Pressable>
      </View>

      <View style={{ marginTop: 24, gap: 12 }}>
        <Pressable
          onPress={() => router.push("/profile/myposts")}
          style={{ padding: 14, borderRadius: 12, borderWidth: 1, borderColor: "#e5e7eb" }}
        >
          <Text style={{ textAlign: "center" }}>Vezi postările mele</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/ai-outfit")}
          style={{ padding: 14, borderRadius: 12, borderWidth: 1, borderColor: "#e5e7eb" }}
        >
          <Text style={{ textAlign: "center" }}>Outfit-uri AI</Text>
        </Pressable>
      </View>
    </View>
  );
}
