import React from "react";
import {
  Portal,
  Modal,
  List,
  Chip,
  Button,
  Text,
  Divider,
  TextInput,
  SegmentedButtons,
} from "react-native-paper";
import { View, StyleSheet, ScrollView } from "react-native";
import { usePostsCtx } from "@/providers/PostsProvider";
import Loading from "@/components/Loading";
import PostList from "@/components/posts/PostList";


const CATEGORY_SECTIONS: {
  key: string;
  title: string;
  items: { key: string; label: string }[];
}[] = [
  {
    key: "new-in",
    title: "New In",
    items: [
      { key: "new-tops", label: "Tops" },
      { key: "new-dresses", label: "Dresses" },
      { key: "new-outerwear", label: "Outerwear" },
      { key: "new-shoes", label: "Shoes" },
      { key: "new-accessories", label: "Accessories" },
    ],
  },
  {
    key: "clothing",
    title: "Clothing",
    items: [
      { key: "t-shirt", label: "T-shirts" },
      { key: "shirt", label: "Shirts" },
      { key: "sweater", label: "Sweaters" },
      { key: "hoodie", label: "Hoodies" },
      { key: "jacket", label: "Jackets" },
      { key: "coat", label: "Coats" },
      { key: "dress", label: "Dresses" },
      { key: "skirt", label: "Skirts" },
      { key: "pants", label: "Pants" },
      { key: "jeans", label: "Jeans" },
      { key: "shorts", label: "Shorts" },
    ],
  },
  {
    key: "shoes",
    title: "Shoes",
    items: [
      { key: "shoes", label: "All Shoes" },
      { key: "sneakers", label: "Sneakers" },
      { key: "boots", label: "Boots" },
      { key: "sandals", label: "Sandals" },
    ],
  },
  {
    key: "accessories",
    title: "Accessories",
    items: [
      { key: "accessories", label: "All Accessories" },
      { key: "bag", label: "Bags" },
      { key: "hat", label: "Hats" },
      { key: "scarf", label: "Scarves" },
      { key: "belt", label: "Belts" },
      { key: "watch", label: "Watches" },
    ],
  },
];

type Gender = "all" | "men" | "women";
type SortKey = "newest" | "price-asc" | "price-desc";

export default function FeedScreen() {
  const { posts } = usePostsCtx();

  // active filters/sort
  const [gender, setGender] = React.useState<Gender>("all");
  const [category, setCategory] = React.useState<string>("all");
  const [priceMin, setPriceMin] = React.useState<string>("");
  const [priceMax, setPriceMax] = React.useState<string>("");
  const [sort, setSort] = React.useState<SortKey>("newest");

  // sheets state
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [sortOpen, setSortOpen] = React.useState(false);

  // temp state while sheets open
  const [expanded, setExpanded] = React.useState<string | null>("clothing");
  const [showMore, setShowMore] = React.useState<Record<string, boolean>>({});
  const [tempGender, setTempGender] = React.useState<Gender>(gender);
  const [tempCategory, setTempCategory] = React.useState<string>(category);
  const [tempSort, setTempSort] = React.useState<SortKey>(sort);
  const [tempMin, setTempMin] = React.useState<string>(priceMin);
  const [tempMax, setTempMax] = React.useState<string>(priceMax);

  const data = React.useMemo(() => {
    const min = Number(priceMin) || 0;
    const max = Number(priceMax) || Number.POSITIVE_INFINITY;
    const filtered = posts.filter((p) => {
      const okGender =
        gender === "all" || !p.gender || p.gender === "unisex" || p.gender === gender;
      const okCategory = category === "all" || p.category === category;
      const okPrice = p.price >= min && p.price <= max;
      return okGender && okCategory && okPrice;
    });
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else sorted.sort((a, b) => (a.id < b.id ? 1 : -1)); // mock "Newest"
    return sorted;
  }, [posts, gender, category, priceMin, priceMax, sort]);

  if (!posts.length) return <Loading />;

  // open/apply/reset
  const openFilters = () => {
    setTempGender(gender);
    setTempCategory(category);
    setFilterOpen(true);
  };
  const applyFilters = () => {
    setGender(tempGender);
    setCategory(tempCategory);
    setFilterOpen(false);
  };
  const resetFilters = () => {
    setTempGender("all");
    setTempCategory("all");
  };

  const openSort = () => {
    setTempSort(sort);
    setTempMin(priceMin);
    setTempMax(priceMax);
    setSortOpen(true);
  };
  const applySort = () => {
    setSort(tempSort);
    setPriceMin(tempMin.trim());
    setPriceMax(tempMax.trim());
    setSortOpen(false);
  };
  const resetSort = () => {
    setTempSort("newest");
    setTempMin("");
    setTempMax("");
  };

  // active filter chips (show under buttons when something is applied)
  const chips: { label: string; onClose: () => void }[] = [];
  if (gender !== "all")
    chips.push({ label: gender === "men" ? "Men" : "Women", onClose: () => setGender("all") });
  if (category !== "all")
    chips.push({ label: category, onClose: () => setCategory("all") });
  if (priceMin || priceMax)
    chips.push({
      label: `RON ${priceMin || "0"} - ${priceMax || "∞"}`,
      onClose: () => {
        setPriceMin("");
        setPriceMax("");
      },
    });
  if (sort !== "newest")
    chips.push({
      label: sort === "price-asc" ? "Price ↑" : "Price ↓",
      onClose: () => setSort("newest"),
    });

  // “wow” toolbar that sits at the very top of the white container
  const toolbar = (
    <View style={styles.toolbarWrap}>
      <View style={styles.toolbarRow}>
        <Button
          mode="contained-tonal"
          icon="tune-variant"
          onPress={openFilters}
          style={styles.toolbarBtn}
          contentStyle={{ height: 38 }}
          labelStyle={{ fontWeight: "700" }}
        >
          Filters
        </Button>
        <Button
          mode="contained-tonal"
          icon="sort"
          onPress={openSort}
          style={styles.toolbarBtn}
          contentStyle={{ height: 38 }}
          labelStyle={{ fontWeight: "700" }}
        >
          Sort & Price
        </Button>
      </View>

      {chips.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 8 }}
        >
          {chips.map((c, i) => (
            <Chip key={i} onClose={c.onClose} mode="outlined">
              {c.label}
            </Chip>
          ))}
        </ScrollView>
      )}
    </View>
  );

  return (
    <>
      {/* No Appbar.Header → the white container starts from top */}
      <PostList data={data} header={toolbar} flushTop />

      {/* FILTERS SHEET */}
      <Portal>
        <Modal
          visible={filterOpen}
          onDismiss={() => setFilterOpen(false)}
          contentContainerStyle={styles.sheet}
        >
          <View style={styles.sheetHandle} />
          <Text variant="titleMedium" style={styles.sheetTitle}>
            Filters
          </Text>

          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 12 }}
            showsVerticalScrollIndicator={false}
          >
            <Text variant="labelLarge" style={styles.sectionLabel}>
              Gender
            </Text>
            <View style={styles.chipsRow}>
              {(["all", "men", "women"] as Gender[]).map((g) => (
                <Chip
                  key={g}
                  selected={tempGender === g}
                  onPress={() => setTempGender(g)}
                  style={styles.chip}
                >
                  {g === "all" ? "All" : g === "men" ? "Men" : "Women"}
                </Chip>
              ))}
            </View>

            <Divider style={{ marginVertical: 10 }} />

            <Text variant="labelLarge" style={styles.sectionLabel}>
              Category
            </Text>
            <List.Section>
              {CATEGORY_SECTIONS.map((sec) => {
                const items = showMore[sec.key] ? sec.items : sec.items.slice(0, 6);
                return (
                  <List.Accordion
                    key={sec.key}
                    title={sec.title}
                    expanded={expanded === sec.key}
                    onPress={() => setExpanded(expanded === sec.key ? null : sec.key)}
                    style={styles.accordion}
                    titleStyle={{ fontWeight: "600" }}
                  >
                    {items.map((it) => (
                      <List.Item
                        key={it.key}
                        title={it.label}
                        onPress={() => setTempCategory(it.key)}
                        right={() =>
                          tempCategory === it.key ? <List.Icon icon="check" /> : null
                        }
                      />
                    ))}
                    {sec.items.length > 6 && (
                      <List.Item
                        title={showMore[sec.key] ? "Show less" : "See more"}
                        onPress={() =>
                          setShowMore((s) => ({ ...s, [sec.key]: !s[sec.key] }))
                        }
                        left={() => (
                          <List.Icon
                            icon={showMore[sec.key] ? "chevron-up" : "chevron-down"}
                          />
                        )}
                      />
                    )}
                  </List.Accordion>
                );
              })}
            </List.Section>
          </ScrollView>

          <View style={styles.buttonsRow}>
            <Button onPress={resetFilters}>Reset</Button>
            <Button mode="contained" onPress={applyFilters}>
              Apply
            </Button>
          </View>
        </Modal>
      </Portal>

      {/* SORT & PRICE SHEET */}
      <Portal>
        <Modal
          visible={sortOpen}
          onDismiss={() => setSortOpen(false)}
          contentContainerStyle={styles.sheet}
        >
          <View style={styles.sheetHandle} />
          <Text variant="titleMedium" style={styles.sheetTitle}>
            Sort & Price
          </Text>

          <View style={{ paddingHorizontal: 16 }}>
            <Text variant="labelLarge" style={styles.sectionLabel}>
              Sort
            </Text>
            <SegmentedButtons
              value={tempSort}
              onValueChange={(v) => setTempSort(v as SortKey)}
              buttons={[
                { value: "newest", label: "Newest", icon: "clock-outline" },
                { value: "price-asc", label: "Price ↑", icon: "arrow-up" },
                { value: "price-desc", label: "Price ↓", icon: "arrow-down" },
              ]}
              style={{ marginBottom: 12 }}
            />

            <Divider style={{ marginVertical: 10 }} />

            <Text variant="labelLarge" style={styles.sectionLabel}>
              Price range (RON)
            </Text>
            <View style={styles.priceRow}>
              <TextInput
                mode="outlined"
                keyboardType="numeric"
                label="Min"
                value={tempMin}
                onChangeText={setTempMin}
                style={{ flex: 1 }}
              />
              <View style={{ width: 12 }} />
              <TextInput
                mode="outlined"
                keyboardType="numeric"
                label="Max"
                value={tempMax}
                onChangeText={setTempMax}
                style={{ flex: 1 }}
              />
            </View>
          </View>

          <View style={styles.buttonsRow}>
            <Button onPress={resetSort}>Reset</Button>
            <Button mode="contained" onPress={applySort}>
              Apply
            </Button>
          </View>
        </Modal>
      </Portal>
    </>
  );
}

const styles = StyleSheet.create({
  // toolbar lives INSIDE the white container
  toolbarWrap: {
    paddingHorizontal: 6,
    paddingTop: 4,
    paddingBottom: 2,
  },
  toolbarRow: {
    flexDirection: "row",
    gap: 10,
  },
  toolbarBtn: {
    borderRadius: 999,
    flexGrow: 1,
  },

  // bottom sheets
  sheet: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 8,
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 14,
  },
  sheetHandle: {
    alignSelf: "center",
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#D1D5DB",
    marginBottom: 6,
  },
  sheetTitle: { textAlign: "center", marginBottom: 6 },
  sectionLabel: { marginBottom: 6, opacity: 0.8 },
  chipsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { marginRight: 8, marginBottom: 8 },
  accordion: { backgroundColor: "transparent", borderRadius: 10 },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    gap: 8,
  },
  priceRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
});
