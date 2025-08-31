import React, { useEffect, useRef, useState } from "react";
import { View, FlatList, KeyboardAvoidingView, Platform } from "react-native";
import { Appbar, Text, TextInput, IconButton, useTheme, Card } from "react-native-paper";
import { useLocalSearchParams, router } from "expo-router";
import { useAuth } from "@/providers/AuthProvider"; // MUST match path used in app/_layout.tsx
import { getThread, markThreadRead, sendReply, type ThreadMessage } from "@/services/messages";

// helpers
const first = (v: string | string[] | undefined): string | undefined =>
  Array.isArray(v) ? v[0] : v;

const toNum = (v: unknown): number | null => {
  if (typeof v === "number") return Number.isNaN(v) ? null : v;
  if (typeof v === "string" && v.trim()) {
    const n = Number(v);
    return Number.isNaN(n) ? null : n;
  }
  return null;
};

export default function ThreadScreen() {
  // Accept:
  //  - thread="2"  (auth provides me)
  //  - thread="1:2" (me:other)
  //  - thread="2"&me="1" (explicit me)
  const params = useLocalSearchParams<{ thread?: string | string[]; me?: string | string[] }>();
  const threadParam = first(params.thread);
  const meParam = first(params.me);

  const theme = useTheme();
  const { user } = useAuth();

  const [msgs, setMsgs] = useState<ThreadMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const listRef = useRef<FlatList<ThreadMessage>>(null);

  // -------- Resolve IDs (robust) --------
  let meUserId: number | null = toNum(user?.id);        // from auth
  const meFromParam = toNum(meParam);                   // optional ?me=
  if (meFromParam != null) meUserId = meFromParam;

  let otherUserId: number | null = null;
  if (typeof threadParam === "string" && threadParam.length > 0) {
    if (threadParam.includes(":")) {
      const [a, b] = threadParam.split(":");
      const aNum = toNum(a);
      const bNum = toNum(b);
      if (aNum != null && bNum != null) {
        if (meUserId == null) meUserId = aNum; // fallback me from route
        otherUserId = bNum;
      }
    } else {
      otherUserId = toNum(threadParam);
    }
  }

  const canLoad =
    meUserId != null && otherUserId != null &&
    !Number.isNaN(meUserId) && !Number.isNaN(otherUserId);

  useEffect(() => {
    console.log("ThreadScreen IDs ->", {
      user,                                        // should have id: "1"
      threadParam, meParam,
      meUserId, otherUserId
    });
  }, [user?.id, threadParam, meParam]);

  const load = async () => {
    try {
      if (!canLoad) throw new Error("Missing or invalid user ids.");
      setError(null);
      setLoading(true);

      const data = await getThread(meUserId!, otherUserId!);
      setMsgs(data);
      await markThreadRead(meUserId!, otherUserId!); // safe no-op

      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 50);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load thread");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, threadParam, meParam]);

  const onSend = async () => {
    try {
      if (!draft.trim() || !canLoad) return;
      await sendReply(meUserId!, otherUserId!, draft.trim());
      setDraft("");
      await load();
    } catch (e: any) {
      setError(e?.message ?? "Failed to send");
    }
  };

  const Bubble = ({ m }: { m: ThreadMessage }) => {
    const mine = m.direction === "out";
    return (
      <View style={{ alignSelf: mine ? "flex-end" : "flex-start", maxWidth: "80%", marginVertical: 6 }}>
        <Card style={{ backgroundColor: mine ? theme.colors.primary : "#eef2ff" }}>
          <Card.Content>
            <Text style={{ color: mine ? "white" : "black" }}>{m.text}</Text>
            <Text style={{ opacity: mine ? 0.85 : 0.6, color: mine ? "white" : undefined, fontSize: 12, marginTop: 4 }}>
              {new Date(m.createdAt).toLocaleString()}
            </Text>
          </Card.Content>
        </Card>
      </View>
    );
  };

  const title = msgs[0] ? `User ${msgs[0].otherUser}` : "Conversation";

  return (
    <>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title={title} />
      </Appbar.Header>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        {!canLoad && (
          <Text style={{ color: "#b91c1c", padding: 12 }}>
            Could not resolve numeric IDs.
            {"\n"}Be sure you are logged in (so user.id exists) and navigate with:
            {"\n"}• thread="&lt;otherId&gt;"  (recommended)
            {"\n"}or • thread="me:other"  (e.g. "1:2")
            {"\n"}or • thread="2"&me="1"
          </Text>
        )}

        {loading && msgs.length === 0 && (
          <Text style={{ paddingHorizontal: 12, paddingTop: 8 }}>Loading…</Text>
        )}

        <FlatList
          ref={listRef}
          data={msgs}
          keyExtractor={(m) => m.id}
          contentContainerStyle={{ padding: 12 }}
          renderItem={({ item }) => <Bubble m={item} />}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        />

        {error && <Text style={{ color: "#b91c1c", paddingHorizontal: 12, paddingBottom: 4 }}>{error}</Text>}

        <View style={{ flexDirection: "row", alignItems: "center", padding: 12, gap: 8 }}>
          <TextInput mode="outlined" placeholder="Type your message…" value={draft} onChangeText={setDraft} style={{ flex: 1 }} />
          <IconButton icon="send" mode="contained" onPress={onSend} disabled={!draft.trim() || !canLoad} />
        </View>
      </KeyboardAvoidingView>
    </>
  );
}
