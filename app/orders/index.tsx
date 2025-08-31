import React from "react";
import { ScrollView } from "react-native";
import { Appbar, List } from "react-native-paper";
import { router } from "expo-router";

export default function OrdersScreen() {
  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="My Orders" />
      </Appbar.Header>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <List.Section title="In progress">
          <List.Item
            title="#SC-2025-0001"
            description="Placed today • 1 item"
            left={(p) => <List.Icon {...p} icon="progress-clock" />}
          />
        </List.Section>
        <List.Section title="Completed">
          <List.Item
            title="#SC-2025-0000"
            description="Delivered"
            left={(p) => <List.Icon {...p} icon="check" />}
          />
        </List.Section>
      </ScrollView>
    </>
  );
}
