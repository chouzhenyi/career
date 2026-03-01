import React, { useMemo } from "react";
import useVideoControls from "@/hooks/useVideoControls";
import "./VideoPlayer.css";

export interface VideoPlayerProps {
  src?: string;
  poster?: string;
  controls?: boolean;
}

function formatTime(s: number) {
  if (!s || isNaN(s)) return "00:00";
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  if (h)
    return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export default function VideoPlayer({ src, poster }: VideoPlayerProps) {
  const {
    videoRef,
    playing,
    currentTime,
    duration,
    bufferedEnd,
    volume,
    muted,
    playbackRate,
    playPause,
    seekTo,
    setVolume,
    toggleMuted,
    setPlaybackRate,
    enterFullscreen,
    requestPictureInPicture,
  } = useVideoControls(src);

  const progress = useMemo(
    () => (duration ? (currentTime / duration) * 100 : 0),
    [currentTime, duration],
  );
  const bufferPercent = useMemo(
    () => (duration ? (bufferedEnd / duration) * 100 : 0),
    [bufferedEnd, duration],
  );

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
          controls={false}
        />
      </div>

      <div className="vp-controls">
        <div className="vp-row">
          <button className="vp-btn" onClick={playPause}>
            {playing ? "暂停" : "播放"}
          </button>
          <div style={{ flex: 1 }}>
            <input
              className="vp-range vp-progress"
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (duration) seekTo((v / 100) * duration);
              }}
            />
            <div style={{ position: "relative", height: 4, marginTop: -10 }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  height: 4,
                  width: `${bufferPercent}%`,
                  background: "rgba(255,255,255,0.2)",
                }}
              />
            </div>
          </div>
          <div className="vp-time vp-small">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        <div className="vp-row">
          <button
            className="vp-btn"
            onClick={() => seekTo(Math.max(0, currentTime - 10))}
          >
            -10s
          </button>
          <button
            className="vp-btn"
            onClick={() => seekTo(Math.min(duration || 0, currentTime + 10))}
          >
            +10s
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button className="vp-btn" onClick={toggleMuted}>
              {muted ? "取消静音" : "静音"}
            </button>
            <input
              className="vp-range"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
            />
          </div>

          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <select
              className="vp-small"
              value={playbackRate}
              onChange={(e) => setPlaybackRate(Number(e.target.value))}
            >
              <option value={0.5}>0.5x</option>
              <option value={0.75}>0.75x</option>
              <option value={1}>1x</option>
              <option value={1.25}>1.25x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2x</option>
            </select>

            <button className="vp-btn" onClick={enterFullscreen}>
              全屏
            </button>
            <button className="vp-btn" onClick={requestPictureInPicture}>
              画中画
            </button>
            <a
              className="vp-btn"
              href={src}
              download
              target="_blank"
              rel="noreferrer"
            >
              下载
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
