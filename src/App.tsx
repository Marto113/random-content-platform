import { useState } from 'react';
import './App.css'
import { Button } from './components/Button';
import { fetchYoutubeData } from './util/api';
import { YT_DURATIONS, YT_CATEGORIES } from "./constants/youtube";

type YTData = {
  videoId: string,
  url: string,
  embedUrl: string,
  title: string
}

function App() {
  const [data, setData] = useState<YTData | null>(null);
  const [duration, setDuration] = useState<string | undefined>();
  const [category, setCategory] = useState<string | undefined>();

  const handleButtonClick = async () => {
    try {
      const video = await fetchYoutubeData(duration, category);
      setData(video);
    } catch (err) {
      console.error("error fetching data: ", err);
    }
  };
  
  return (
    <>
      <div className="yt-container">
        <h1>Can't Seem To Find A YouTube Video?</h1>
        
        <div className="options-container">
          <select className="options-container__item" onChange={(e) => setDuration(e.target.value)}>
            <option value="">Any duration</option>
            {YT_DURATIONS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>

          <select className="options-container__item" onChange={(e) => setCategory(e.target.value)}>
            <option value="">Any category</option>
            {YT_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <Button 
          text="Random button" 
          onClick={handleButtonClick}
        />

        {data && (
          <iframe
            width="100%"
            height="550"
            src={data.embedUrl}
            title={data.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </>
  )
}

export default App
