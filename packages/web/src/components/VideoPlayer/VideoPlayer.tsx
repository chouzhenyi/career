import React from "react";
import useVideoControls from "@/hooks/useVideoControls";
import "./VideoPlayer.css";

export interface VideoPlayerProps {
  src?: string;
  poster?: string;
  controls?: boolean;
}

export default function VideoPlayer({ src, poster }: VideoPlayerProps) {
  const { videoRef } = useVideoControls(src);

  return (
    <div className="vp-container">
      <div className="vp-video-wrap">
        <video
          ref={videoRef}
          className="vp-video"
          src={src}
          poster={poster}
          playsInline
          webkit-playsinline="true"
          controls={true}
        />
      </div>
    </div>
  );
}
