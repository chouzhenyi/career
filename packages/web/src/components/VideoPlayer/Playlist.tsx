import React from "react";
import "./Playlist.css";
import "./Playlist.css";

export interface PlaylistProps {
  videos: string[];
  currentIndex: number;
  onSelect: (index: number) => void;
}

export default function Playlist({
  videos,
  currentIndex,
  onSelect,
}: PlaylistProps) {
  return (
    <div className="playlist">
      <h3>播放列表</h3>
      <ul className="playlist-list">
        {videos.map((video, index) => (
          <li
            key={index}
            className={`playlist-item ${index === currentIndex ? "active" : ""}`}
            onClick={() => onSelect(index)}
          >
            {video.replace("/videos/", "").replace(".mp4", "")}
          </li>
        ))}
      </ul>
    </div>
  );
}
