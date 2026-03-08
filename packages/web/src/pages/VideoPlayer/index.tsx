import React from "react";
import VideoPlayer from "@/components/VideoPlayer/VideoPlayer";

export const VideoPlayerPage = () => {
  const sample = "/videos/衣架子.mp4";
  const poster = "";
  return (
    <div style={{ padding: "0 12px", boxSizing: "border-box" }}>
      <h2>H5 视频播放器</h2>
      <p>
        适用于手机浏览器，支持播放/暂停、拖动、音量、倍速、全屏、画中画与下载。
      </p>
      <VideoPlayer src={sample} poster={poster} />
    </div>
  );
};

export default VideoPlayerPage;
