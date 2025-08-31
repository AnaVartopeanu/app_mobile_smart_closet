import React from "react";
import { ScrollView, View, Image, Pressable } from "react-native";
import { Appbar, Button, Text } from "react-native-paper";
import { router } from "expo-router";
import { useAuth } from "@/providers/AuthProvider";

// nou: avatar din provider-ul local
import { useMyPosts } from "@/providers/MyPostsProvider";
import * as ImagePicker from "expo-image-picker";

export default function ProfileTab() {
  const { user, logout } = useAuth();
  const { profileImageUri, setProfileImageUri } = useMyPosts();

  const handleLogout = () => {
    logout();
    router.replace("/auth/login");
  };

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
      // TODO backend: upload avatar -> setez URL-ul primit
    }
  };

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Profile" />
      </Appbar.Header>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={{ alignItems: "center", gap: 12 }}>
          <Pressable onPress={pickImage} style={{ alignItems: "center" }}>
            <Image
              source={{ uri: profileImageUri ?? "https://i.pravatar.cc/200" }}
              style={{ width: 96, height: 96, borderRadius: 48 }}
            />
            <Text style={{ opacity: 0.7, marginTop: 4 }}>Change your photo</Text>
          </Pressable>

          <Text variant="titleMedium">{user?.name ?? "Guest"}</Text>

          <Button mode="contained" onPress={() => router.push("/scanner")} icon="camera">
            Clothing Scanner
          </Button>

          {/* listă postări create  (folosește PostCard-ul )
         <Button onPress={() => router.push("/profile/myposts")} icon="tshirt-crew">
            My Posts
          </Button>*/}

          <Button
            mode="contained-tonal"
            icon="weather-partly-cloudy"
            onPress={() => {
              const today = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
              router.push({ pathname: "/ai-outfit", params: { date: today } });
            }}
          >
            AI Outfits
          </Button>

           <Button mode="contained-tonal" icon="email" onPress={() => router.push("/profile/messages")}>
             Buyer Messages
           </Button>

           <Button mode="contained-tonal" icon="tshirt-crew" onPress={() => router.push("/profile/sales")}>
             Sales & Inventory
           </Button>


          <Button onPress={() => router.push("/profile/listing")} icon="tshirt-crew-outline">
            My Listings
          </Button>

          <Button onPress={handleLogout} icon="logout">
            Log Out
          </Button>
        </View>
      </ScrollView>
    </>
  );
}
