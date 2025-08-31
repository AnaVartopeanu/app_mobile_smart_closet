import AsyncStorage from "@react-native-async-storage/async-storage";

// ---------- Types ----------
export type ThreadMessage = {
  id: string;
  threadId: string;      // format: `${postId}:${otherUser}`
  postId: string;
  postTitle: string;
  otherUser: string;     // buyer username
  text: string;
  createdAt: string;     // ISO
  direction: "in" | "out";
  read?: boolean;        // relevant for "in"
};

export type ThreadSummary = {
  threadId: string;
  postId: string;
  postTitle: string;
  otherUser: string;
  lastText: string;
  lastAt: string;
  unreadCount: number;
};

const KEY = "msg_threads_v1";

// ---------- Storage helpers ----------
async function loadAll(): Promise<ThreadMessage[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as ThreadMessage[]) : [];
}

async function saveAll(list: ThreadMessage[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}

function tid(postId: string, otherUser: string) {
  return `${postId}:${otherUser}`;
}

// ---------- Seed some demo data once ----------
async function ensureSeed() {
  const current = await loadAll();
  if (current.length > 0) return;

  const now = Date.now();
  const seed: ThreadMessage[] = [
    {
      id: "m1",
      threadId: tid("p2", "andrei.pop"),
      postId: "p2",
      postTitle: "Blue jeans",
      otherUser: "andrei.pop",
      text: "Hi! Is this still available? I can offer $25.",
      createdAt: new Date(now - 45 * 60 * 1000).toISOString(),
      direction: "in",
      read: false,
    },
    {
      id: "m2",
      threadId: tid("p5", "maria.c"),
      postId: "p5",
      postTitle: "Black sneakers",
      otherUser: "maria.c",
      text: "Thanks for shipping so fast!",
      createdAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
      direction: "in",
      read: true,
    },
  ];
  await saveAll(seed);
}

// ---------- API ----------
export async function listThreads(): Promise<ThreadSummary[]> {
  await ensureSeed();
  const all = await loadAll();

  const byThread = new Map<string, ThreadMessage[]>();
  for (const m of all) {
    if (!byThread.has(m.threadId)) byThread.set(m.threadId, []);
    byThread.get(m.threadId)!.push(m);
  }

  const summaries: ThreadSummary[] = [];
  for (const [threadId, msgs] of byThread.entries()) {
    msgs.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const last = msgs[msgs.length - 1];
    const unreadCount = msgs.filter((m) => m.direction === "in" && !m.read).length;
    summaries.push({
      threadId,
      postId: last.postId,
      postTitle: last.postTitle,
      otherUser: last.otherUser,
      lastText: last.text,
      lastAt: last.createdAt,
      unreadCount,
    });
  }

  // recent first
  summaries.sort((a, b) => b.lastAt.localeCompare(a.lastAt));
  return summaries;
}

export async function getThread(threadId: string): Promise<ThreadMessage[]> {
  await ensureSeed();
  const all = await loadAll();
  const msgs = all.filter((m) => m.threadId === threadId);
  msgs.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  return msgs;
}

export async function markThreadRead(threadId: string) {
  const all = await loadAll();
  let changed = false;
  for (const m of all) {
    if (m.threadId === threadId && m.direction === "in" && !m.read) {
      m.read = true;
      changed = true;
    }
  }
  if (changed) await saveAll(all);
}

export async function sendReply(threadId: string, text: string): Promise<ThreadMessage> {
  if (!text.trim()) throw new Error("Message is empty");
  const all = await loadAll();
  const threadMsgs = all.filter((m) => m.threadId === threadId);

  if (threadMsgs.length === 0) {
    // Can't infer meta for a brand-new thread without backend; block it.
    throw new Error("Thread not found");
  }

  const base = threadMsgs[0];
  const msg: ThreadMessage = {
    id: `loc_${Date.now().toString(36)}`,
    threadId,
    postId: base.postId,
    postTitle: base.postTitle,
    otherUser: base.otherUser,
    text,
    createdAt: new Date().toISOString(),
    direction: "out",
    read: true,
  };

  const updated = [...all, msg];
  await saveAll(updated);
  return msg;
}
