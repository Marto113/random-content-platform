export const YT_DURATIONS = [
  { label: "Quick (< 4 min)", value: "short" },
  { label: "Medium (4–20 min)", value: "medium" },
  { label: "Long (> 20 min)", value: "long" },
] as const;

export const YT_CATEGORIES = [
  { label: "Music", id: "10" },
  { label: "Education", id: "27" },
  { label: "Science & Technology", id: "28" },
  { label: "Comedy", id: "23" },
] as const;

export const YT_QUERIES = [
  "interesting",
  "random",
  "explained",
  "deep dive",
] as const;

export const YT_CATEGORY_QUERIES: Record<string, string[]> = {
  "10": ["music", "live performance", "song"],
  "27": ["education", "tutorial", "explained", "lesson"],
  "28": ["science", "technology", "engineering", "innovation"],
  "23": ["comedy", "funny", "standup"],
};