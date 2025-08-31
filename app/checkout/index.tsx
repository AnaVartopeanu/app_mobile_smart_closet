import React, { useState } from "react";
import { ScrollView } from "react-native";
import { Appbar, TextInput, Button, Text } from "react-native-paper";
import { useCart } from "@/providers/CartProvider";
import { router } from "expo-router";

export default function CheckoutScreen() {
  const { total, clear } = useCart();
  const [address, setAddress] = useState("");
  const [card, setCard] = useState("");

  const placeOrder = async () => {
    // TODO: call payment API
    await new Promise((r) => setTimeout(r, 700));
    clear();
    router.replace("/orders");
  };

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Checkout" />
      </Appbar.Header>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Text variant="titleMedium">Total: {total} RON</Text>
        <TextInput mode="outlined" label="Address" value={address} onChangeText={setAddress} />
        <TextInput mode="outlined" label="Card Number" value={card} onChangeText={setCard} keyboardType="number-pad" />
        <Button mode="contained" onPress={placeOrder}>Place Order</Button>
      </ScrollView>
    </>
  );
}
