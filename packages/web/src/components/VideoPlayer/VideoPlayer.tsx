import React, { useState, useEffect } from "react";
import useVideoControls from "@/hooks/useVideoControls";
import "./VideoPlayer.css";

export interface VideoPlayerProps {
  src?: string;
  poster?: string;
  controls?: boolean;
}

export default function VideoPlayer({ src, poster }: VideoPlayerProps) {
  const { videoRef } = useVideoControls(src);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadStart = () => setIsLoading(true);
    const handleLoadedData = () => setIsLoading(false);

    video.addEventListener("loadstart", handleLoadStart);
    video.addEventListener("loadeddata", handleLoadedData);

    return () => {
      video.removeEventListener("loadstart", handleLoadStart);
      video.removeEventListener("loadeddata", handleLoadedData);
    };
  }, [src]);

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
        {isLoading && (
          <div className="vp-loading show">
            <div className="vp-loading-spinner"></div>
          </div>
        )}
      </div>
    </div>
  );
}
