import { DefaultTheme, ThemeProvider as NavThemeProvider } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack, usePathname, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, StyleSheet, Dimensions, Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Provider as PaperProvider, MD3LightTheme } from "react-native-paper";
import { AuthProvider } from "@/providers/AuthProvider";
import { PostsProvider } from "@/providers/PostsProvider";
import { CartProvider } from "@/providers/CartProvider";
import { ScannerProvider } from "@/providers/ScannerProvider";
import { FavoritesProvider } from "@/providers/FavoritesProvider";
import { useNavigation } from "@react-navigation/native";
import { MyPostsProvider } from "@/providers/MyPostsProvider";

const CONTAINER_MAX_WIDTH = 680;
const PRIMARY = "#007882";

// Paper theme (light) – forțat
const paperTheme = {
  ...MD3LightTheme,
  dark: false,
  colors: {
    ...MD3LightTheme.colors,
    primary: PRIMARY,
    background: "#ffffff",
    surface: "#ffffff",
    onPrimary: "#ffffff",
    text: "#1a1a1a",
  },
};

// Navigator theme (light) – forțat
const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#ffffff",
    card: "#ffffff",
    border: "#eeeeee",
    text: "#111111",
  },
};

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  const router = useRouter();
  const navigation = useNavigation();
  const pathname = usePathname();

  const isRootTab =
    pathname === "/(tabs)" ||
    pathname === "/(tabs)/" ||
    pathname === "/(tabs)/index";

  // 👉 back către tab-ul Profile pentru rutele de scan/listing
  const PROFILE_TAB = "/(tabs)/profile";
  const mustGoProfile = ["/scanner", "/scanner/details", "/profile/listing", "/profile/myposts"];

  const onBack = () => {
    if (mustGoProfile.some((p) => pathname.startsWith(p))) {
      router.replace(PROFILE_TAB);
      return;
    }
    if (navigation.canGoBack()) navigation.goBack();
    else router.replace(PROFILE_TAB);
  };

  if (!loaded) return null;

  return (
    <NavThemeProvider value={navTheme}>
      <PaperProvider theme={paperTheme}>
        <AuthProvider>
          <PostsProvider>
            <FavoritesProvider>
              <CartProvider>
                <ScannerProvider>
                  <MyPostsProvider>
                    {/* TOT e ALB de aici în jos */}
                    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
                      <StatusBar style="dark" />
                      <View style={styles.wrapper}>
                        <View style={styles.header}>
                          {!isRootTab && (
                            <Pressable onPress={onBack} style={styles.backRow}>
                              <Ionicons name="arrow-back" size={24} color="#ffffff" />
                              <Text style={styles.backText}>Back</Text>
                            </Pressable>
                          )}
                          <Text style={styles.pageTitle}>Smart Closet</Text>
                        </View>

                        <View style={styles.container}>
                          {/* contentStyle -> forțează fundal ALB pentru toate ecranele din Stack */}
                          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#ffffff" } }} />
                        </View>
                      </View>
                    </SafeAreaView>
                  </MyPostsProvider>
                </ScannerProvider>
              </CartProvider>
            </FavoritesProvider>
          </PostsProvider>
        </AuthProvider>
      </PaperProvider>
    </NavThemeProvider>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#007882",  // alb
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingTop: 40,
  },

    container: {
      width: "100%",
      maxWidth: CONTAINER_MAX_WIDTH,
      flex: 1,
      backgroundColor: "#ffffff",
      borderRadius: 20,
      paddingTop: 64,
      paddingHorizontal: 20,
      paddingBottom: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 6,
    },
    header: {
      position: "absolute",
      top: 8,
      left: 0,
      right: 0,
      alignItems: "center",
      paddingHorizontal: 20,
      zIndex: 50,
    },
    backRow: {
      position: "absolute",
      left: 0,
      flexDirection: "row",
      alignItems: "center",
    },
    backText: { color: "#ffffff", fontSize: 16, marginLeft: 6 },
    pageTitle: { color: "#ffffff", fontSize: 16, fontWeight: "bold" },
  });

