import { useRef, useEffect, useCallback } from "react";
import type { VideoItem, SortField, SortOrder } from "@/hooks/useVideoList";
import "./Playlist.css";

export interface PlaylistProps {
  videos: VideoItem[];
  currentIndex: number;
  onSelect: (index: number) => void;
  loading: boolean;
  error: string | null;
  total: number;
  filteredCount: number;
  sortField: SortField;
  sortOrder: SortOrder;
  keyword: string;
  setSortField: (f: SortField) => void;
  setSortOrder: (o: SortOrder) => void;
  setKeyword: (k: string) => void;
  refresh: () => void;
  setVideoMeta: (path: string, meta: Partial<Pick<VideoItem, "duration" | "thumbnail">>) => void;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Playlist({
  videos,
  currentIndex,
  onSelect,
  loading,
  error,
  total,
  filteredCount,
  sortField,
  sortOrder,
  keyword,
  setSortField,
  setSortOrder,
  setKeyword,
  refresh,
  setVideoMeta,
}: PlaylistProps) {
  const thumbQueueRef = useRef<string[]>([]);
  const processingRef = useRef(false);
  const processNextRef = useRef<() => void>(() => {});

  // 缩略图懒加载队列
  useEffect(() => {
    const paths = videos.filter((v) => !v.thumbnail).map((v) => v.path);
    thumbQueueRef.current = paths;
  }, [videos]);

  const processNextThumbnail = useCallback(() => {
    if (processingRef.current) return;
    const nextPath = thumbQueueRef.current.shift();
    if (!nextPath) return;

    processingRef.current = true;
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.preload = "metadata";
    video.muted = true;
    video.src = nextPath;

    const cleanup = () => {
      processingRef.current = false;
      video.remove();
    };

    video.onloadedmetadata = () => {
      video.currentTime = Math.min(1, video.duration / 4);
    };

    video.onseeked = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 120;
        canvas.height = 68;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const thumbnail = canvas.toDataURL("image/jpeg", 0.6);
          setVideoMeta(nextPath, {
            thumbnail,
            duration: video.duration,
          });
        }
      } catch {
        setVideoMeta(nextPath, { duration: video.duration });
      }
      cleanup();
      processNextRef.current();
    };

    video.onerror = () => {
      cleanup();
      processNextRef.current();
    };
  }, [setVideoMeta]);

  useEffect(() => {
    processNextRef.current = processNextThumbnail;
  });

  useEffect(() => {
    if (videos.some((v) => !v.thumbnail)) {
      processNextThumbnail();
    }
  }, [videos, processNextThumbnail]);

  return (
    <div className="playlist">
      <div className="playlist-header">
        <h3>播放列表</h3>
        <button className="playlist-refresh" onClick={refresh} title="刷新">
          ↻
        </button>
      </div>

      <input
        className="playlist-search"
        type="text"
        placeholder="搜索视频..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="playlist-sort">
        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value as SortField)}
        >
          <option value="name">按名称</option>
          <option value="size">按大小</option>
          <option value="lastModified">按时间</option>
        </select>
        <button
          className="sort-order-btn"
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          title={sortOrder === "asc" ? "升序" : "降序"}
        >
          {sortOrder === "asc" ? "↑" : "↓"}
        </button>
      </div>

      <div className="playlist-info">
        {keyword ? `${filteredCount}/${total} 个视频` : `${total} 个视频`}
      </div>

      {error && (
        <div className="playlist-error">
          <span>⚠ {error}</span>
          <button onClick={refresh}>重试</button>
        </div>
      )}

      {loading && videos.length === 0 ? (
        <div className="playlist-loading">
          <div className="playlist-spinner" />
          <span>加载中...</span>
        </div>
      ) : (
        <ul className="playlist-list">
          {videos.map((video, index) => (
            <li
              key={video.path}
              className={`playlist-item ${index === currentIndex ? "active" : ""}`}
              onClick={() => onSelect(index)}
            >
              <div className="playlist-item-thumb">
                {video.thumbnail ? (
                  <img src={video.thumbnail} alt={video.name} />
                ) : (
                  <div className="playlist-item-thumb-placeholder">▶</div>
                )}
              </div>
              <div className="playlist-item-info">
                <span className="playlist-item-name">{video.name}</span>
                <span className="playlist-item-meta">
                  {video.duration != null && `${formatDuration(video.duration)} · `}
                  {formatSize(video.size)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
