import React, { useState } from "react";
import { View, Image, Pressable, Dimensions } from "react-native";
import { Card, Text, IconButton } from "react-native-paper";
import { router } from "expo-router";
import type { Post } from "@/posts/mockApi";

// Layout constants
const GAP = 8;                       // space between cards (vertical)
const H_SPACING = 12;                // horizontal screen padding
const COLS = 2;
const FALLBACK =
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800";

// Compute a fixed width so two cards fit perfectly per row
const { width } = Dimensions.get("window");
const CARD_WIDTH = Math.floor((width - H_SPACING * 2 - GAP) / COLS);

function GridItem({ item }: { item: Post }) {
  const [img, setImg] = useState(item.image);

  const openSeller = () => router.push(`/seller/${item.sellerId}`);
  const messageSeller = () => {
    router.push({
      pathname: "/messages",
      params: {
        to: item.sellerId,
        name: item.sellerName,
        itemId: item.id,
        itemTitle: item.title,
      },
    });
  };

  return (
    <Card style={{ width: CARD_WIDTH, borderRadius: 12, overflow: "hidden" }} mode="elevated">
      <Pressable onPress={openSeller}>
        <View style={{ position: "relative" }}>
          <Image
            source={{ uri: img }}
            onError={() => setImg(FALLBACK)}
            style={{
              width: CARD_WIDTH,
              height: Math.round(CARD_WIDTH * 1.1), // a bit taller than square
              backgroundColor: "#f2f2f2",
            }}
          />
          <IconButton
            icon="message-outline"
            size={18}
            onPress={messageSeller}
            style={{
              position: "absolute",
              right: 6,
              bottom: 6,
              backgroundColor: "rgba(255,255,255,0.92)",
            }}
          />
        </View>
      </Pressable>

      <Card.Content style={{ paddingVertical: 8 }}>
        <Text numberOfLines={1} variant="bodyMedium">
          {item.title}
        </Text>
        <Text variant="titleSmall">{item.price} RON</Text>
        <Pressable onPress={openSeller}>
          <Text style={{ opacity: 0.7 }} numberOfLines={1}>
            by {item.sellerName}
          </Text>
        </Pressable>
      </Card.Content>
    </Card>
  );
}

export default function PostGrid({ data }: { data: Post[] }) {
  return (
    <View style={{ paddingHorizontal: H_SPACING, paddingTop: H_SPACING }}>
      {/* Use space-between so two items sit snugly on the same row */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
        {data.map((item) => (
          <View key={item.id} style={{ marginBottom: GAP }}>
            <GridItem item={item} />
          </View>
        ))}
      </View>
    </View>
  );
}
