import { useState } from "react";
import VideoPlayer from "./components/VideoPlayer";
import Playlist from "./components/Playlist";
import "./App.css";

interface VideoItem {
  id: string;
  title: string;
  src: string;
  poster?: string;
  duration?: string;
}

const sampleVideos: VideoItem[] = [
  {
    id: "1",
    title: "Sample Video 1 - Nature Documentary",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
    duration: "10:34",
  },
  {
    id: "2",
    title: "Sample Video 2 - Technology Demo",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",
    duration: "10:53",
  },
  {
    id: "3",
    title: "Sample Video 3 - Animation Showcase",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    duration: "0:15",
  },
  {
    id: "4",
    title: "Sample Video 4 - Adventure Trailer",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
    duration: "0:15",
  },
  {
    id: "5",
    title: "Sample Video 5 - Comedy Short",
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    poster:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
    duration: "0:15",
  },
];

function App() {
  const [currentVideo, setCurrentVideo] = useState<VideoItem>(sampleVideos[0]);

  const handleVideoSelect = (video: VideoItem) => {
    setCurrentVideo(video);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Modern Video Player</h1>
        <p>A beautiful, feature-rich video player built with React</p>
      </header>

      <main className="app-main">
        <div className="video-section">
          <VideoPlayer
            src={currentVideo.src}
            title={currentVideo.title}
            poster={currentVideo.poster}
          />
        </div>

        <div className="playlist-section">
          <Playlist
            videos={sampleVideos}
            currentVideoId={currentVideo.id}
            onVideoSelect={handleVideoSelect}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with React & TypeScript • Modern Video Player Experience</p>
      </footer>
    </div>
  );
}

export default App;
