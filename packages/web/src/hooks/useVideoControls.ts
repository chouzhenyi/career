import { useCallback, useEffect, useRef, useState } from "react";

export interface VideoControls {
  videoRef: React.RefObject<HTMLVideoElement>;
  playing: boolean;
  currentTime: number;
  duration: number;
  bufferedEnd: number;
  volume: number;
  muted: boolean;
  playbackRate: number;
  playPause: () => void;
  seekTo: (time: number) => void;
  setVolume: (v: number) => void;
  toggleMuted: () => void;
  setPlaybackRate: (r: number) => void;
  enterFullscreen: () => void;
  requestPictureInPicture: () => void;
}

export default function useVideoControls(src?: string): VideoControls {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [volume, setVolumeState] = useState(1);
  const [muted, setMuted] = useState(false);
  const [playbackRate, setPlaybackRateState] = useState(1);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onTime = () => setCurrentTime(el.currentTime || 0);
    const onDuration = () => setDuration(el.duration || 0);
    const onProgress = () => {
      try {
        const buf = el.buffered;
        if (buf.length) setBufferedEnd(buf.end(buf.length - 1));
      } catch (e) {
        setBufferedEnd(0);
      }
    };

    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("durationchange", onDuration);
    el.addEventListener("progress", onProgress);

    return () => {
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("durationchange", onDuration);
      el.removeEventListener("progress", onProgress);
    };
  }, [src]);

  const playPause = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }, []);

  const seekTo = useCallback((time: number) => {
    const el = videoRef.current;
    if (!el || isNaN(time)) return;
    el.currentTime = Math.max(0, Math.min(el.duration || Infinity, time));
    setCurrentTime(el.currentTime || 0);
  }, []);

  const setVolume = useCallback((v: number) => {
    const el = videoRef.current;
    const vol = Math.max(0, Math.min(1, v));
    setVolumeState(vol);
    if (el) el.volume = vol;
  }, []);

  const toggleMuted = useCallback(() => {
    const el = videoRef.current;
    setMuted((m) => {
      const next = !m;
      if (el) el.muted = next;
      return next;
    });
  }, []);

  const setPlaybackRate = useCallback((r: number) => {
    const el = videoRef.current;
    setPlaybackRateState(r);
    if (el) el.playbackRate = r;
  }, []);

  const enterFullscreen = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    const container = el.parentElement || el;
    if (container.requestFullscreen) container.requestFullscreen();
    else if ((container as any).webkitEnterFullscreen)
      (container as any).webkitEnterFullscreen();
  }, []);

  const requestPictureInPicture = useCallback(() => {
    const el = videoRef.current as any;
    if (!el) return;
    if (document.pictureInPictureElement)
      document.exitPictureInPicture().catch(() => {});
    else if (el.requestPictureInPicture)
      el.requestPictureInPicture().catch(() => {});
  }, []);

  return {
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
  };
}
