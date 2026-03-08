import React, { useState } from "react";
import VideoPlayer from "@/components/VideoPlayer/VideoPlayer";
import Playlist from "@/components/VideoPlayer/Playlist";
import "./index.css";

export const VideoPlayerPage = () => {
  const videos = [
    "/videos/健身房奇遇记.mp4",
    "/videos/小骚逼.mp4",
    "/videos/张津愈.mp4",
    "/videos/抽烟老骚逼.mp4",
    "/videos/新垣结衣.mp4",
    "/videos/方格.mp4",
    "/videos/激动.mp4",
    "/videos/衣架子.mp4",
    "/videos/装修工.mp4",
    "/videos/重能.mp4",
    "/videos/食堂.mp4",
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const poster = "";

  return (
    <div className="video-player-page">
      <h2>H5 视频播放器</h2>
      <p>
        适用于手机浏览器，支持播放/暂停、拖动、音量、倍速、全屏、画中画与下载。
      </p>
      <div className="video-player-layout">
        <Playlist
          videos={videos}
          currentIndex={currentIndex}
          onSelect={setCurrentIndex}
        />
        <VideoPlayer src={videos[currentIndex]} poster={poster} />
      </div>
    </div>
  );
};

export default VideoPlayerPage;
