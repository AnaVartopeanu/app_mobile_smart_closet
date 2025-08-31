import type { PostItem } from "@/types";

export type WeatherNow = { temperature: number; windspeed: number; precipitation: number };
export type OutfitIdea = { id: string; title: string; items: string[]; reason?: string };

const detect = (p: PostItem) => (p?.details?.category || p?.details?.title || "").toLowerCase();

const isTop    = (p: PostItem) => /t-?shirt|blouse|shirt|hoodie|sweater/.test(detect(p));
const isBottom = (p: PostItem) => /pants|jeans|chinos|skirt|shorts/.test(detect(p));
const isShoe   = (p: PostItem) => /shoe|sneaker|boot/.test(detect(p));
const isOuter  = (p: PostItem) => /jacket|coat|parka|windbreaker|rain/.test(detect(p));

function pick<T>(arr: T[]): T | undefined { return arr[Math.floor(Math.random() * arr.length)]; }

export function generateOutfitsFromWardrobe(weather: WeatherNow, wardrobe: PostItem[] = []) {
  const items = (wardrobe || []).filter(p => p?.type === "sale");

  const tops = items.filter(isTop);
  const bottoms = items.filter(isBottom);
  const shoes = items.filter(isShoe);
  const outers = items.filter(isOuter);

  const temp = weather?.temperature ?? 20;
  const cold = temp < 10;
  const cool = temp >= 10 && temp < 18;
  const wet  = (weather?.precipitation ?? 0) > 0;
  const windy = (weather?.windspeed ?? 0) > 25;
  const outerNeeded = cold || cool || wet || windy;

  const top = pick(cold ? tops.filter(t => /hoodie|sweater/.test(detect(t))) : tops) || pick(tops);
  const bottom = pick(cold ? bottoms.filter(b => !/shorts|skirt/.test(detect(b))) : bottoms) || pick(bottoms);
  const shoe = pick(wet ? shoes.filter(s => /boot|water/.test(detect(s))) : shoes) || pick(shoes);
  const outer = outerNeeded ? (pick(wet ? outers.filter(o => /rain|shell|water/.test(detect(o))) : outers) || pick(outers)) : undefined;

  const chosen = [top, bottom, shoe, outer].filter(Boolean) as PostItem[];
  if (chosen.length < 2) {
    return [{ id: "0", title: "No outfit found", items: [], reason: "Add top/bottom/shoes to your wardrobe" }];
  }

  return [{
    id: "1",
    title: "Suggested outfit",
    items: chosen.map(p => p?.details?.title || "Untitled item"),
    reason: [
      `${Math.round(temp)}°C`,
      wet ? "rain" : null,
      windy ? "wind" : null
    ].filter(Boolean).join(", "),
  }];
}
