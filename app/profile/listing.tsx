import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Appbar, Button, Portal, Dialog, Text, IconButton } from "react-native-paper";
import { router } from "expo-router";

import PostCard from "../../components/posts/PostCard";
import { useMyPosts } from "../../providers/MyPostsProvider";

export default function MyListingsScreen() {
  const { posts, remove } = useMyPosts();
  const [toDelete, setToDelete] = useState<string | null>(null);

  const confirmDelete = () => {
    if (toDelete) remove(toDelete);
    setToDelete(null);
  };

  return (
    <>
      <Appbar.Header style={{ backgroundColor: "#fff" }}>
        <Appbar.BackAction color="#007882" onPress={() => router.replace("/(tabs)/profile")} />
        <Appbar.Content title="My Listings" color="#007882" />
        <Appbar.Action icon="plus" onPress={() => router.push("/scanner")} />
      </Appbar.Header>

      {posts.length ? (
        <View style={styles.grid}>
          {posts.map((item) => (
            <View key={item.id} style={styles.cardWrap}>
              {/* PostCard-ul tău */}
              <PostCard item={item as any} cardWidth={170} />
              {/* Buton de ștergere suprapus */}
              <IconButton
                icon="trash-can-outline"
                size={18}
                onPress={() => setToDelete(item.id)}
                style={styles.deleteBtn}
                iconColor="#d32f2f"
              />
            </View>
          ))}
        </View>
      ) : (
        <>
          <Appbar.Header style={{ backgroundColor: "#fff" }}>
            <Appbar.Content title="You have no listings yet" color="#007882" />
          </Appbar.Header>
          <Button
            style={{ margin: 16 }}
            mode="contained"
            onPress={() => router.push("/scanner")}
            icon="camera"
          >
            Scan & Add an Item
          </Button>
        </>
      )}

      {/* Dialog confirmare ștergere */}
      <Portal>
        <Dialog visible={!!toDelete} onDismiss={() => setToDelete(null)}>
          <Dialog.Title>Ștergi postarea?</Dialog.Title>
          <Dialog.Content>
            <Text>Acțiunea nu poate fi anulată.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setToDelete(null)}>Anulează</Button>
            <Button onPress={confirmDelete}>Șterge</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 16,
    gap: 12,
    backgroundColor: "#fff",
  },
  cardWrap: {
    position: "relative",
  },
  deleteBtn: {
    position: "absolute",
    top: 6,
    left: 6,
    zIndex: 10,
    backgroundColor: "rgba(255,255,255,0.96)",
  },
});
