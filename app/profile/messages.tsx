import React from "react";
import { View } from "react-native";
import { Appbar, List, Text, Badge } from "react-native-paper";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native"; // ✅ use this
import { listThreads, type ThreadSummary } from "@/services/messages";
import { useAuth } from "@/providers/AuthProvider";

export default function MessagesScreen() {
  const { user } = useAuth();
  const [threads, setThreads] = React.useState<ThreadSummary[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    try {
      setError(null);
      if (!user?.id) {
        setThreads([]);
        return;
      }
      const meUserId = Number(user.id);
      if (Number.isNaN(meUserId)) throw new Error("Your user id is not numeric");
      const data = await listThreads(meUserId); // ✅ pass meUserId
      setThreads(data);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load messages");
    }
  }, [user?.id]);

  // Reload whenever the screen gains focus
  useFocusEffect(
    React.useCallback(() => {
      load();
      // no cleanup needed
    }, [load])
  );

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="Messages" />
      </Appbar.Header>

      <View style={{ flex: 1 }}>
        {error && <Text style={{ color: "#b91c1c", padding: 12 }}>{error}</Text>}

        {(threads || []).map((t) => (
          <List.Item
            key={t.threadId}
            title={`${t.otherUser}`}
            description={t.lastText}
            descriptionNumberOfLines={2}
            onPress={() =>
              router.push({
                pathname: "/profile/messages/[thread]",
                params: { thread: t.threadId }, // "me:other" (your ThreadScreen supports this)
              })
            }
            left={(props) => <List.Icon {...props} icon={t.unreadCount ? "email" : "email-open"} />}
            right={() => (
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingRight: 12 }}>
                {t.unreadCount ? <Badge>{t.unreadCount}</Badge> : null}
                <Text style={{ opacity: 0.6 }}>{new Date(t.lastAt).toLocaleString()}</Text>
              </View>
            )}
          />
        ))}

        {!threads?.length && !error && (
          <Text style={{ opacity: 0.6, padding: 16 }}>
            {user?.id ? "No messages yet." : "Please log in to view messages."}
          </Text>
        )}
      </View>
    </>
  );
}
