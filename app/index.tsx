import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, Easing } from "react-native";
import { useRouter } from "expo-router";
import { Text, Button, Chip } from "react-native-paper";

// Hide header for a clean landing
export const options = { headerShown: false };

export default function HomeScreen() {
  const router = useRouter();

  // subtle looping animation for color blobs
  const s1 = useRef(new Animated.Value(1)).current;
  const s2 = useRef(new Animated.Value(1)).current;
  const s3 = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = (v: Animated.Value, delay = 0) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(v, { toValue: 1.08, duration: 2600, easing: Easing.inOut(Easing.quad), useNativeDriver: true, delay }),
          Animated.timing(v, { toValue: 1.0,  duration: 2600, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        ])
      ).start();
    loop(s1, 0);
    loop(s2, 400);
    loop(s3, 800);
  }, [s1, s2, s3]);

  return (
    <View style={styles.root}>
      {/* background color-play */}
      <Animated.View style={[styles.blob, styles.blobA, { transform: [{ scale: s1 }] }]} />
      <Animated.View style={[styles.blob, styles.blobB, { transform: [{ scale: s2 }] }]} />
      <Animated.View style={[styles.blob, styles.blobC, { transform: [{ scale: s3 }] }]} />
      <View style={styles.diag} />

      {/* centered content */}
      <View style={styles.card}>
        <Text variant="displaySmall" style={styles.title}>Smart Closet</Text>
        <Text variant="titleMedium" style={styles.subtitle}>
          Discover, save & mix outfits you love.
        </Text>


        <View style={styles.actions}>
          <Button
            mode="contained"
            onPress={() => router.push("/auth/login")}
            contentStyle={{ height: 50 }}
            style={styles.btnPrimary}
            labelStyle={{ fontSize: 16, fontWeight: "800" }}
          >
            Log in
          </Button>
          <Button
            mode="outlined"
            onPress={() => router.push("/auth/sign-up")}
            contentStyle={{ height: 50 }}
            style={styles.btnOutlined}
            labelStyle={{ fontSize: 16, fontWeight: "800" }}
          >
            Create account
          </Button>
          <Button onPress={() => router.push("/(tabs)")} compact>
            Continue as guest
          </Button>
        </View>
      </View>
    </View>
  );
}

const BRAND = "#0e9aa7";    // teal base
const PINK  = "#f472b6";    // accent
const CYAN  = "#22d3ee";    // accent
const AMBER = "#fbbf24";    // accent

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0b7f86",
    alignItems: "center",
    justifyContent: "center",
  },

  // colorful “blobs” + soft shadows
  blob: {
    position: "absolute",
    width: 360,
    height: 360,
    borderRadius: 360,
    opacity: 0.36,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 6,
  },
  blobA: { backgroundColor: CYAN, top: -120, left: -90 },
  blobB: { backgroundColor: PINK, top: 120, right: -110 },
  blobC: { backgroundColor: AMBER, bottom: -140, left: -70, opacity: 0.30 },

  // diagonal sheen
  diag: {
    position: "absolute",
    width: "140%",
    height: 220,
    backgroundColor: "rgba(255,255,255,0.06)",
    top: 120,
    transform: [{ rotate: "-8deg" }],
    borderRadius: 24,
  },

  // glassy centered panel
  card: {
    width: "86%",
    maxWidth: 420,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: "center",
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.88)",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 4,
    gap: 12,
  },

  title: {
    color: BRAND,
    textAlign: "center",
    fontWeight: "900",
    letterSpacing: 0.2,
  },
  subtitle: {
    textAlign: "center",
    color: "#4b5563",
    maxWidth: 360,
  },

  chipsRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 },
  chip: { borderRadius: 999, borderColor: "rgba(0,0,0,0.2)" },

  actions: { width: "100%", gap: 10, marginTop: 6 },
  btnPrimary: { borderRadius: 12 },
  btnOutlined: { borderRadius: 12 },
});
