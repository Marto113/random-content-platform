import { YT_CATEGORY_QUERIES, YT_QUERIES } from "../constants/youtube";
const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

const getQuery = (categoryId?: string) => {
  if (
    categoryId &&
    YT_CATEGORY_QUERIES[categoryId] &&
    Math.random() < 0.7
  ) {
    const list = YT_CATEGORY_QUERIES[categoryId];
    return list[Math.floor(Math.random() * list.length)];
  }

  return YT_QUERIES[Math.floor(Math.random() * YT_QUERIES.length)];
};


const formUrl = (duration?: string, categoryId?: string) => {
    const params = new URLSearchParams({
        part: "snippet",
        type: "video",
        maxResults: "25",
        key: API_KEY,
        q: getQuery(categoryId)
    })

    if (duration) {
        params.append("videoDuration", duration);
    }

    if (categoryId) {
        params.append("videoCategoryId", categoryId);
    }

    console.log(`https://www.googleapis.com/youtube/v3/search?${params.toString()}`);

    return `https://www.googleapis.com/youtube/v3/search?${params.toString()}`;
}

export const fetchYoutubeData = async (
  duration?: string,
  categoryId?: string
) => {
  const url = formUrl(duration, categoryId);

  const res = await fetch(url);
  const data = await res.json();

  if (!data.items || data.items.length === 0) {
    throw new Error("No videos found");
  }

  const randomVideo =
    data.items[Math.floor(Math.random() * data.items.length)];

  const videoId = randomVideo.id.videoId;

  return {
    videoId,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    title: randomVideo.snippet.title,
  };
};