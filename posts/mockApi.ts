export type Post = {
  id: string;
  title: string;
  price: number;
  image: string;
  sellerId: string;
  sellerName: string;
  category?: string;
  color?: string;
  gender?: "men" | "women" | "unisex"; // ← nou (opțional)
};

const MOCK_POSTS: Post[] = [
  // PUBLIC FEED (other sellers)
  { id: "p1", title: "White T-shirt", price: 59, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800", sellerId: "s1", sellerName: "Mara", category: "t-shirt", color: "white" },
  { id: "p2", title: "Straight Jeans", price: 199, image: "https://images.unsplash.com/photo-1583001809020-12cb3abca204?w=800", sellerId: "s2", sellerName: "Alex", category: "pants", color: "blue" },
  { id: "p3", title: "Denim Jacket", price: 249, image: "https://images.unsplash.com/photo-1530845641038-a8d1a3c1e6a4?w=800", sellerId: "s1", sellerName: "Mara", category: "jacket", color: "blue" },

  // YOUR ITEMS (sellerId === "u1")
  { id: "u1p1", title: "Beige Hoodie", price: 180, image: "https://images.unsplash.com/photo-1544441893-675973e31985?w=800", sellerId: "u1", sellerName: "You", category: "hoodie", color: "beige" },
  { id: "u1p2", title: "Green Chinos", price: 150, image: "https://images.unsplash.com/photo-1544441893-5f6f6a9c0b38?w=800", sellerId: "u1", sellerName: "You", category: "pants", color: "green" },
  { id: "u1p3", title: "Black Chelsea Boots", price: 420, image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800", sellerId: "u1", sellerName: "You", category: "shoes", color: "black" },
];

export async function fetchPosts() {
  return new Promise<Post[]>((resolve) => setTimeout(() => resolve(MOCK_POSTS), 400));
}

export async function fetchSellerPosts(sellerId: string) {
  const all = await fetchPosts();
  return all.filter((p) => p.sellerId === sellerId);
}

// 👇 new helper for "My Listings"
export async function fetchMyPosts(userId: string) {
  return fetchSellerPosts(userId);
}
