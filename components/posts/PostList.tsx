import React from "react";
import { ScrollView, View, Dimensions, StyleSheet } from "react-native";
import PostCard from "./PostCard";
import { Post } from "../../posts/mockApi";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const GAP = 14;
const COLS = 2;
const { width } = Dimensions.get("window");

export default function PostList({
  data,
  header,
  flushTop = false, // when true, container touches the top edge (no rounded top gap)
}: {
  data: Post[];
  header?: React.ReactNode;
  flushTop?: boolean;
}) {
  const insets = useSafeAreaInsets();

  // Wider look; when flushTop, no outer side padding
  const H_PADDING = flushTop ? 0 : 12;
  const CARD_WIDTH = (width - H_PADDING * 2 - GAP) / COLS;

  return (
    <ScrollView
      contentContainerStyle={{
        paddingHorizontal: H_PADDING,
        paddingTop: 0, // start immediately
        paddingBottom: (insets.bottom || 0) + 92,
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.container, flushTop && styles.containerFlushTop]}>
        {header ? <View style={{ marginBottom: 10 }}>{header}</View> : null}

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          {data.map((p) => (
            <View key={p.id} style={{ width: CARD_WIDTH, marginBottom: GAP }}>
              <PostCard item={p} cardWidth={CARD_WIDTH} />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 16,
    // softer, premium shadow
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  containerFlushTop: {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
});
