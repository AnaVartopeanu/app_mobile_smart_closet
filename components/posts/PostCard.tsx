import React, { useState } from "react";
import { Image, Pressable, View, StyleSheet } from "react-native";
import { Card, Text, IconButton, Snackbar, Portal } from "react-native-paper";
import { router } from "expo-router";
import type { Post } from "@/posts/mockApi";
import { useFavorites } from "@/providers/FavoritesProvider";
import { useCart } from "@/providers/CartProvider";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const FALLBACK = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800";

export default function PostCard({
  item,
  cardWidth,
}: {
  item: Post;
  cardWidth?: number;
}) {
  const [img, setImg] = useState(item.image);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { add } = useCart();
  const fav = isFavorite(item.id);
  const insets = useSafeAreaInsets();

  const [snack, setSnack] = useState<{ visible: boolean; text: string }>({
    visible: false,
    text: "",
  });

  const openSeller = () => router.push(`/seller/${item.sellerId}`);

  const onToggleFav = () => {
    toggleFavorite(item.id);
    setSnack({
      visible: true,
      text: fav ? "Removed from favorites" : "Added to favorites",
    });
  };

  const onAddToCart = () => {
    add(item);
    setSnack({ visible: true, text: "Added to cart" });
  };

  return (
    <>
      <Card style={[styles.card, { width: cardWidth || 150 }]} mode="elevated" elevation={2}>
        <View style={styles.mediaWrap}>
          <Pressable onPress={openSeller}>
            <Image
              source={{ uri: img }}
              onError={() => setImg(FALLBACK)}
              style={[
                styles.image,
                { width: cardWidth || 150, height: (cardWidth || 150) * 0.9 },
              ]}
            />
          </Pressable>

          {/* Favorite */}
          <IconButton
            icon={fav ? "heart" : "heart-outline"}
            onPress={onToggleFav}
            size={18}
            iconColor="#E91E63"
            style={styles.heartBtn}
          />

          {/* Cart */}
          <IconButton
            icon="cart-outline"
            size={18}
            onPress={onAddToCart}
            style={styles.cartBtn}
          />

          {/* Message */}
          <IconButton
            icon="message-outline"
            size={16}
            onPress={() =>
              router.push({
                pathname: "/messages",
                params: { to: item.sellerId, name: item.sellerName, itemId: item.id, itemTitle: item.title },
              })
            }
            style={styles.msgBtn}
          />
        </View>

        <Card.Content style={styles.content}>
          <Text numberOfLines={1} variant="bodyMedium">{item.title}</Text>
          <Text variant="titleSmall">{item.price} RON</Text>
          <Pressable onPress={openSeller}>
            <Text style={{ opacity: 0.7 }} numberOfLines={1}>by {item.sellerName}</Text>
          </Pressable>
        </Card.Content>
      </Card>

      {/* GLOBAL snackbar overlayed above the tab bar */}
      <Portal>
        <Snackbar
          visible={snack.visible}
          onDismiss={() => setSnack({ visible: false, text: "" })}
          duration={1300}
          style={[
            styles.snackbar,
            { bottom: (insets.bottom || 0) + 70 }, // ~ just above tab bar
          ]}
        >
          {snack.text}
        </Snackbar>
      </Portal>
    </>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, overflow: "hidden", backgroundColor: "white" },
  mediaWrap: { position: "relative" },
  image: {
    backgroundColor: "#f2f2f2",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  heartBtn: {
    position: "absolute",
    right: 8,
    top: 8,
    zIndex: 5,
    elevation: 5,
    backgroundColor: "rgba(255,255,255,0.96)",
  },
  msgBtn: {
    position: "absolute",
    right: 8,
    bottom: 8,
    zIndex: 4,
    elevation: 4,
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  cartBtn: {
    position: "absolute",
    left: 8,
    bottom: 8,
    zIndex: 4,
    elevation: 4,
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  content: { paddingVertical: 8 },
  snackbar: {
    position: "absolute",
    alignSelf: "center",
    left: "8%",
    right: "8%",
    borderRadius: 8,
  },
});
