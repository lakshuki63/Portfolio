"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { music } from "@/data/music";

/*
  Background music. Never autoplays: browsers block it, and visitors should
  choose. The audio file is only downloaded on the first play (preload="none").
  An AnalyserNode exposes a 0..1 loudness level so the particle flower can
  breathe with the music (read via getMusicLevel(), no React re-renders).
*/

let analyser: AnalyserNode | null = null;
let buf: Uint8Array<ArrayBuffer> | null = null;
let playingNow = false;

/** Current loudness 0..1 (0 when paused). Cheap: call every frame. */
export function getMusicLevel() {
  if (!analyser || !buf || !playingNow) return 0;
  analyser.getByteFrequencyData(buf);
  // low/mid bins carry piano + strings
  let sum = 0;
  const n = Math.min(48, buf.length);
  for (let i = 2; i < n; i++) sum += buf[i];
  return Math.min(1, sum / ((n - 2) * 255) * 1.6);
}

type MusicCtx = {
  playing: boolean;
  progress: number; // 0..1
  toggle: () => void;
};

const Ctx = createContext<MusicCtx | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const a = new Audio();
    a.src = music.src;
    a.preload = "none";
    a.loop = true;
    a.crossOrigin = "anonymous";
    audioRef.current = a;
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    const onPause = () => {
      playingNow = false;
      setPlaying(false);
    };
    const onPlay = () => {
      playingNow = true;
      setPlaying(true);
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("pause", onPause);
    a.addEventListener("play", onPlay);
    return () => {
      a.pause();
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("pause", onPause);
      a.removeEventListener("play", onPlay);
      ctxRef.current?.close().catch(() => {});
      analyser = null;
      buf = null;
      playingNow = false;
    };
  }, []);

  const ensureGraph = () => {
    const a = audioRef.current;
    if (!a || ctxRef.current) return;
    const ac = new AudioContext();
    const src = ac.createMediaElementSource(a);
    const gain = ac.createGain();
    const an = ac.createAnalyser();
    an.fftSize = 256;
    an.smoothingTimeConstant = 0.8;
    src.connect(gain);
    gain.connect(an);
    an.connect(ac.destination);
    ctxRef.current = ac;
    gainRef.current = gain;
    analyser = an;
    buf = new Uint8Array(new ArrayBuffer(an.frequencyBinCount));
  };

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    ensureGraph();
    const ac = ctxRef.current;
    const gain = gainRef.current;
    if (a.paused) {
      ac?.resume();
      if (gain && ac) {
        // gentle fade in
        gain.gain.cancelScheduledValues(ac.currentTime);
        gain.gain.setValueAtTime(0, ac.currentTime);
        gain.gain.linearRampToValueAtTime(music.volume, ac.currentTime + 1.2);
      }
      a.play().catch(() => setPlaying(false));
    } else if (gain && ac) {
      // gentle fade out, then pause
      gain.gain.cancelScheduledValues(ac.currentTime);
      gain.gain.setValueAtTime(gain.gain.value, ac.currentTime);
      gain.gain.linearRampToValueAtTime(0, ac.currentTime + 0.5);
      window.setTimeout(() => a.pause(), 520);
    } else {
      a.pause();
    }
  }, []);

  return <Ctx.Provider value={{ playing, progress, toggle }}>{children}</Ctx.Provider>;
}

export function useMusic() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useMusic must be used inside MusicProvider");
  return ctx;
}
