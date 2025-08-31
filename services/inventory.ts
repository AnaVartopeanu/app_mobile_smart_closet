import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "sold_ids_v1";

export async function getSoldIds(): Promise<Set<string>> {
  const raw = await AsyncStorage.getItem(KEY);
  const arr: string[] = raw ? JSON.parse(raw) : [];
  return new Set(arr);
}

export async function setSoldIds(ids: Set<string>) {
  await AsyncStorage.setItem(KEY, JSON.stringify([...ids]));
}

export async function toggleSold(id: string): Promise<Set<string>> {
  const ids = await getSoldIds();
  if (ids.has(id)) ids.delete(id);
  else ids.add(id);
  await setSoldIds(ids);
  return ids;
}

export async function isSold(id: string): Promise<boolean> {
  const ids = await getSoldIds();
  return ids.has(id);
}
