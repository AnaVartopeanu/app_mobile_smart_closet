import React, { useState, useMemo } from "react";
import { ScrollView, View } from "react-native";
import { Appbar, List, TextInput, Button, Text } from "react-native-paper";
import { useLocalSearchParams, router } from "expo-router";

export default function MessagesScreen() {
  const { to, name, itemId, itemTitle } = useLocalSearchParams<{
    to?: string;
    name?: string;
    itemId?: string;
    itemTitle?: string;
  }>();

  // If an item was provided, prefill a helpful draft:
  const initialDraft = useMemo(() => {
    if (itemTitle) {
      return `Hi ${name ?? "there"}, I’m interested in “${itemTitle}”. Is it still available?`;
    }
    if (name) return `Hi ${name}, I’d like to ask about your items.`;
    return "";
  }, [name, itemTitle]);

  const [value, setValue] = useState(initialDraft);

  const send = () => {
    // TODO: integrate with your messaging backend
    // You might send: { to, text: value, itemId }
    setValue("");
  };

  const headerTitle = name ? `Chat with ${name}` : "Messages";
  const placeholder = name
    ? `Message ${name}...`
    : "Write a message...";

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title={headerTitle} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* Example recent conversation preview; in real app, map over threads */}
        {name ? (
          <List.Item
            title={name}
            description={itemTitle ? `Regarding: ${itemTitle}` : "New conversation"}
            left={(p) => <List.Icon {...p} icon="account" />}
          />
        ) : (
          <List.Item
            title="Mara"
            description="Hi! Is the white tee still available?"
            left={(p) => <List.Icon {...p} icon="account" />}
          />
        )}

        <View style={{ marginTop: 12, flexDirection: "row", gap: 8 }}>
          <TextInput
            mode="outlined"
            style={{ flex: 1 }}
            placeholder={placeholder}
            value={value}
            onChangeText={setValue}
          />
          <Button mode="contained" onPress={send} icon="send">
            Send
          </Button>
        </View>

        {to && (
          <Text style={{ marginTop: 8, opacity: 0.6, fontSize: 12 }}>
            To: {name ?? to} {itemTitle ? `• Item: ${itemTitle}` : ""}
          </Text>
        )}
      </ScrollView>
    </>
  );
}
