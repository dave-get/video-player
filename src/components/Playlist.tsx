import { useState } from 'react';
import './Playlist.css';

interface VideoItem {
  id: string;
  title: string;
  src: string;
  poster?: string;
  duration?: string;
}

interface PlaylistProps {
  videos: VideoItem[];
  currentVideoId: string;
  onVideoSelect: (video: VideoItem) => void;
}

const Playlist: React.FC<PlaylistProps> = ({ videos, currentVideoId, onVideoSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="playlist-container">
      <div className="playlist-header" onClick={() => setIsExpanded(!isExpanded)}>
        <h3>Playlist ({videos.length})</h3>
        <svg 
          className={`expand-icon ${isExpanded ? 'expanded' : ''}`}
          viewBox="0 0 24 24" 
          fill="currentColor"
        >
          <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
        </svg>
      </div>
      
      {isExpanded && (
        <div className="playlist-items">
          {videos.map((video) => (
            <div
              key={video.id}
              className={`playlist-item ${currentVideoId === video.id ? 'active' : ''}`}
              onClick={() => onVideoSelect(video)}
            >
              <div className="video-thumbnail">
                {video.poster ? (
                  <img src={video.poster} alt={video.title} />
                ) : (
                  <div className="placeholder-thumbnail">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                )}
                {video.duration && (
                  <span className="duration-badge">{video.duration}</span>
                )}
              </div>
              <div className="video-info">
                <h4 className="video-title">{video.title}</h4>
                <p className="video-description">Click to play</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Playlist;
