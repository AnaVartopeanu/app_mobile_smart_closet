import React from "react";
import { ScrollView, View } from "react-native";
import { Appbar, Button, List, Text } from "react-native-paper";
import { useCart } from "@/providers/CartProvider";
import { router } from "expo-router";

export default function CartScreen() {
  const { items, total, remove, clear } = useCart();

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title="Cart" />
      </Appbar.Header>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {items.map((it) => (
          <List.Item
            key={it.id}
            title={it.title}
            description={`${it.qty} x ${it.price} RON`}
            right={() => <Button onPress={() => remove(it.id)}>Delete</Button>}
          />
        ))}
        <View style={{ marginTop: 12, gap: 8 }}>
          <Text variant="titleMedium">Total: {total} RON</Text>
          <Button mode="contained" onPress={() => router.push("/checkout")}>
            Checkout
          </Button>
          <Button onPress={clear}>Clear</Button>
        </View>
      </ScrollView>
    </>
  );
}
