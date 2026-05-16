import { useState } from "react";
import VideoPlayer from "@/components/VideoPlayer/VideoPlayer";
import Playlist from "@/components/VideoPlayer/Playlist";
import { useVideoList } from "@/hooks/useVideoList";
import "./index.css";

export const VideoPlayerPage = () => {
  const {
    videos,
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
  } = useVideoList({ pollInterval: 5000 });

  const [currentIndex, setCurrentIndex] = useState(0);
  const poster = "";

  const currentVideo = videos[currentIndex];

  const handleSelect = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="video-player-page">
      <h2>H5 视频播放器</h2>
      <p>
        适用于手机浏览器，支持播放/暂停、拖动、音量、倍速、全屏、画中画与下载。
      </p>
      <div className="video-player-layout">
        <div className="video-player-sidebar">
          <Playlist
            videos={videos}
            currentIndex={currentIndex}
            onSelect={handleSelect}
            loading={loading}
            error={error}
            total={total}
            filteredCount={filteredCount}
            sortField={sortField}
            sortOrder={sortOrder}
            keyword={keyword}
            setSortField={setSortField}
            setSortOrder={setSortOrder}
            setKeyword={setKeyword}
            refresh={refresh}
            setVideoMeta={setVideoMeta}
          />
        </div>
        <div className="video-player-main">
          <VideoPlayer src={currentVideo?.path} poster={poster} />
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerPage;
