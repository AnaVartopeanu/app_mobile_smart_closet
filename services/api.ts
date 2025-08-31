export async function mockDetectClothing(_imageUris: string[]) {
  await new Promise((r) => setTimeout(r, 400));
  return {
    title: "Jachetă casual",
    brand: "Generic",
    size: "M",
    color: "Negru",
    condition: "good",
    material: "Bumbac",
    category: "jacket",
    season: "autumn",
  };
}

export async function mockGenerateOutfits(_ctx: any) {
  await new Promise((r) => setTimeout(r, 350));
  return {
    ideas: [
      { title: "Urban casual", items: ["Jachetă neagră", "Tricou alb", "Jeans"], reason: "Vânt moderat, 20°C" },
      { title: "Smart light", items: ["Cămașă subțire", "Chinos", "Loafers"] },
    ],
  };
}
