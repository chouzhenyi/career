import { useState, useEffect, useCallback, useRef } from "react";

export interface VideoItem {
  name: string;
  filename: string;
  path: string;
  size: number;
  lastModified: number;
  duration?: number;
  thumbnail?: string;
}

export type SortField = "name" | "size" | "lastModified";
export type SortOrder = "asc" | "desc";

export interface VideoListState {
  videos: VideoItem[];
  loading: boolean;
  error: string | null;
  total: number;
}

export interface UseVideoListOptions {
  pollInterval?: number;
  sortField?: SortField;
  sortOrder?: SortOrder;
  keyword?: string;
}

function sortVideos(
  videos: VideoItem[],
  field: SortField,
  order: SortOrder
): VideoItem[] {
  return [...videos].sort((a, b) => {
    let cmp = 0;
    if (field === "name") {
      cmp = a.name.localeCompare(b.name, "zh-CN");
    } else if (field === "size") {
      cmp = a.size - b.size;
    } else if (field === "lastModified") {
      cmp = a.lastModified - b.lastModified;
    }
    return order === "asc" ? cmp : -cmp;
  });
}

function filterVideos(videos: VideoItem[], keyword: string): VideoItem[] {
  if (!keyword.trim()) return videos;
  const kw = keyword.trim().toLowerCase();
  return videos.filter((v) => v.name.toLowerCase().includes(kw));
}

export function useVideoList(options: UseVideoListOptions = {}) {
  const { pollInterval = 5000, sortField = "name", sortOrder = "asc", keyword = "" } = options;

  const [state, setState] = useState<VideoListState>({
    videos: [],
    loading: true,
    error: null,
    total: 0,
  });

  const [sortFieldState, setSortField] = useState<SortField>(sortField);
  const [sortOrderState, setSortOrder] = useState<SortOrder>(sortOrder);
  const [keywordState, setKeyword] = useState(keyword);

  const prevVideoMapRef = useRef<Map<string, VideoItem>>(new Map());
  const mountedRef = useRef(true);

  const fetchVideos = useCallback(async () => {
    try {
      const res = await fetch("/api/videos");
      if (!res.ok) throw new Error(`请求失败: ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const newMap = new Map<string, VideoItem>();
      const videos: VideoItem[] = data.videos.map((v: VideoItem) => {
        const prev = prevVideoMapRef.current.get(v.path);
        return {
          ...v,
          duration: prev?.duration,
          thumbnail: prev?.thumbnail,
        };
      });

      for (const v of videos) {
        newMap.set(v.path, v);
      }
      prevVideoMapRef.current = newMap;

      if (mountedRef.current) {
        setState({
          videos,
          loading: false,
          error: null,
          total: data.total,
        });
      }
    } catch (err: any) {
      if (mountedRef.current) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: err.message || "获取视频列表失败",
        }));
      }
    }
  }, []);

  // 初始加载 & 轮询
  useEffect(() => {
    mountedRef.current = true;
    fetchVideos();
    const timer = setInterval(fetchVideos, pollInterval);
    return () => {
      mountedRef.current = false;
      clearInterval(timer);
    };
  }, [fetchVideos, pollInterval]);

  // 计算最终列表：筛选 + 排序
  const filteredVideos = filterVideos(state.videos, keywordState);
  const sortedVideos = sortVideos(filteredVideos, sortFieldState, sortOrderState);

  const refresh = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    fetchVideos();
  }, [fetchVideos]);

  return {
    videos: sortedVideos,
    allVideos: state.videos,
    loading: state.loading,
    error: state.error,
    total: state.total,
    filteredCount: filteredVideos.length,
    sortField: sortFieldState,
    sortOrder: sortOrderState,
    keyword: keywordState,
    setSortField,
    setSortOrder,
    setKeyword,
    refresh,
    setVideoMeta: useCallback((path: string, meta: Partial<Pick<VideoItem, "duration" | "thumbnail">>) => {
      prevVideoMapRef.current.set(path, {
        ...prevVideoMapRef.current.get(path)!,
        ...meta,
      });
      setState((prev) => ({
        ...prev,
        videos: prev.videos.map((v) => (v.path === path ? { ...v, ...meta } : v)),
      }));
    }, []),
  };
}
