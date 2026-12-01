"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Maximize2,
  Minimize2,
  ChevronDown,
  Settings,
  List,
  CloudRain,
  Waves,
  Wind,
  Flame,
  X,
  Check,
  Minus,
  Plus,
  Music,
  Play,
  Pause,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { notify } from "@/lib/notifications";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type AmbientSoundKey = "rain" | "ocean" | "wind" | "fire";

type AmbientSoundState = Record<AmbientSoundKey, { on: boolean; vol: number }>;

/* ---------------------------------------------------------
   Focus timer — graphite pomodoro
   Progress ring, task list, synthesized ambient sound mixer
   (rain / ocean / wind / fire), settings, fullscreen, and a
   local music player. Single-file, no external assets.
--------------------------------------------------------- */

const MODE_LABEL = { focus: "Focus", short: "Short break", long: "Long break" };
const DEFAULT_DURATIONS = { focus: 25, short: 5, long: 15 };

function formatTime(sec: number) {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

let idCounter = 1;

const PLAYLIST = ["Lofi", "Jazz", "Rain"];

function trackSrc(index: number) {
  return `/audio/ambient/${PLAYLIST[index].toLowerCase()}.m4a`;
}

/** Returns null on success, otherwise the playback failure reason. */
async function playSrc(audio: HTMLAudioElement, src: string) {
  if (audio.getAttribute("src") !== src || audio.error) {
    audio.src = src;
    audio.load();
  }
  try {
    await audio.play();
    return null;
  } catch (e) {
    // Why did the element get no decodable bytes? Report what the URL actually serves.
    const srcState = await fetch(src, { headers: { Range: "bytes=0-1" } })
      .then((r) => `${r.status}${r.redirected ? ` → ${new URL(r.url).pathname}` : ""} ${r.headers.get("content-type")}`)
      .catch((x) => `fetch failed: ${x instanceof Error ? x.message : String(x)}`);
    const el = audio.currentSrc ? new URL(audio.currentSrc).pathname : "∅ (no source)";
    const st = `err=${audio.error ? audio.error.code : "none"} net=${audio.networkState} ready=${audio.readyState}`;
    console.error("[music] play failed", src, { el, st, mediaError: audio.error, srcState }, e);
    const reason = e instanceof DOMException ? `${e.name}: ${e.message}` : String(e);
    return `${reason} [src: ${srcState} | el: ${el}, ${st}]`;
  }
}

/* Synthesized ambience — no audio files involved. */
const AMBIENT_SHAPE: Record<
  AmbientSoundKey,
  {
    brown: boolean;
    type: BiquadFilterType;
    freq: number;
    q?: number;
    lfo?: { rate: number; depth: number; on: "gain" | "freq" };
  }
> = {
  rain: {
    brown: false,
    type: "highpass",
    freq: 900,
    lfo: { rate: 0.2, depth: 0.1, on: "gain" },
  },
  ocean: {
    brown: true,
    type: "lowpass",
    freq: 480,
    lfo: { rate: 0.08, depth: 0.4, on: "gain" },
  },
  wind: {
    brown: true,
    type: "bandpass",
    freq: 420,
    q: 1.2,
    lfo: { rate: 0.15, depth: 240, on: "freq" },
  },
  fire: { brown: true, type: "lowpass", freq: 1100 },
};

function noiseBuffer(ctx: AudioContext, seconds: number, brown: boolean, crackle = false) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    if (brown) {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    } else {
      data[i] = white;
    }
  }
  if (crackle) {
    let i = 0;
    while (i < len) {
      i += Math.floor((0.05 + Math.random() * 0.3) * ctx.sampleRate);
      const span = Math.floor((0.003 + Math.random() * 0.012) * ctx.sampleRate);
      const amp = 0.3 + Math.random() * 0.5;
      for (let j = 0; j < span && i + j < len; j++) {
        data[i + j] += amp * Math.exp((-3 * j) / span) * Math.cos(j * 0.35);
      }
      i += span;
    }
  }
  return buffer;
}

type AmbientVoice = { gain: GainNode; stop: () => void };

function startAmbient(ctx: AudioContext, key: AmbientSoundKey): AmbientVoice {
  const shape = AMBIENT_SHAPE[key];
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer(ctx, key === "fire" ? 11.3 : 4, shape.brown, key === "fire");
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = shape.type;
  filter.frequency.value = shape.freq;
  if (shape.q) filter.Q.value = shape.q;

  const swell = ctx.createGain();
  swell.gain.value = 1;

  const out = ctx.createGain();
  out.gain.value = 0;

  let lfo: OscillatorNode | null = null;
  if (shape.lfo) {
    lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = shape.lfo.rate;
    depth.gain.value = shape.lfo.depth;
    lfo.connect(depth);
    if (shape.lfo.on === "freq") depth.connect(filter.frequency);
    else depth.connect(swell.gain);
    lfo.start();
  }

  source.connect(filter);
  filter.connect(swell);
  swell.connect(out);
  out.connect(ctx.destination);
  source.start();

  return {
    gain: out,
    stop() {
      out.gain.value = 0;
      try {
        source.stop();
        lfo?.stop();
      } catch {}
      source.disconnect();
      out.disconnect();
    },
  };
}

export default function PomodoroFocus() {
  const [mode, setMode] = useState<"focus" | "short" | "long">("focus");
  const [durations, setDurations] = useState(DEFAULT_DURATIONS);
  const [timeLeft, setTimeLeft] = useState(DEFAULT_DURATIONS.focus * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [round, setRound] = useState(0);
  const [autoStart, setAutoStart] = useState(true);
  const [tasksOpen, setTasksOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tasks, setTasks] = useState([
    {
      id: idCounter++,
      text: "Plan the week",
      done: false,
      pomodoros: 0,
      estimate: 2,
    },
    {
      id: idCounter++,
      text: "Deep work block",
      done: false,
      pomodoros: 0,
      estimate: 4,
    },
  ]);
  const [activeTaskId, setActiveTaskId] = useState<number | null>(null);
  const [taskInput, setTaskInput] = useState("");
  const [sounds, setSounds] = useState<AmbientSoundState>({
    rain: { on: false, vol: 0.15 },
    ocean: { on: false, vol: 0.15 },
    wind: { on: false, vol: 0.12 },
    fire: { on: false, vol: 0.12 },
  });

  // ---- music player ----
  const [nowPlaying, setNowPlaying] = useState<string | null>(null);
  const [playerOpen, setPlayerOpen] = useState(false);
  const [playerProgress, setPlayerProgress] = useState(0);
  const [playerDuration, setPlayerDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const idxRef = useRef(0);
  useEffect(() => {
    idxRef.current = currentIdx;
  });

  // ---- dragging the music player ----
  // Position is written straight to the DOM during the drag: a setState per
  // pointermove would re-render this whole (heavy) component every frame and
  // makes the drag feel sticky. State is committed once on release.
  const playerRef = useRef<HTMLDivElement>(null);
  const [playerPos, setPlayerPos] = useState<{ left: number; top: number } | null>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    dx: number;
    dy: number;
    rootLeft: number;
    rootTop: number;
    maxLeft: number;
    maxTop: number;
    moved: boolean;
  } | null>(null);

  function onPlayerDragStart(e: React.PointerEvent<HTMLDivElement>) {
    const el = playerRef.current;
    const root = emberRef.current;
    if (!el || !root) return;
    const rect = el.getBoundingClientRect();
    const rootRect = root.getBoundingClientRect();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      dx: e.clientX - rect.left,
      dy: e.clientY - rect.top,
      rootLeft: rootRect.left,
      rootTop: rootRect.top,
      maxLeft: Math.max(0, rootRect.width - el.offsetWidth),
      maxTop: Math.max(0, rootRect.height - el.offsetHeight),
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPlayerDragMove(e: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    const el = playerRef.current;
    if (!drag || !el) return;
    if (
      !drag.moved &&
      Math.abs(e.clientX - drag.startX) + Math.abs(e.clientY - drag.startY) <= 4
    ) {
      return;
    }
    drag.moved = true;
    const left = Math.min(
      Math.max(0, e.clientX - drag.rootLeft - drag.dx),
      drag.maxLeft,
    );
    const top = Math.min(
      Math.max(0, e.clientY - drag.rootTop - drag.dy),
      drag.maxTop,
    );
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    el.style.right = 'auto';
  }

  function onPlayerDragEnd() {
    const drag = dragRef.current;
    const el = playerRef.current;
    if (!drag?.moved || !el) return;
    setPlayerPos({
      left: parseFloat(el.style.left) || 0,
      top: parseFloat(el.style.top) || 0,
    });
  }

  function onPlayerHeadClick() {
    const drag = dragRef.current;
    if (drag?.moved) {
      drag.moved = false;
      return;
    }
    setPlayerOpen((o) => !o);
  }

  useEffect(() => {
    const a = new Audio();
    a.preload = "auto";
    a.src = trackSrc(idxRef.current);
    a.load();
    a.addEventListener("timeupdate", () => setPlayerProgress(a.currentTime));
    a.addEventListener("loadedmetadata", () => setPlayerDuration(a.duration));
    a.addEventListener("ended", async () => {
      const next = (idxRef.current + 1) % PLAYLIST.length;
      const why = await playSrc(a, trackSrc(next));
      if (why) {
        toast.error("Music player", `${PLAYLIST[next]} could not be played — ${why}`);
      } else {
        setCurrentIdx(next);
        setNowPlaying(PLAYLIST[next]);
      }
    });
    audioRef.current = a;
    return () => {
      a.pause();
      a.src = "";
    };
  }, []);

  async function startTrack(i: number) {
    const a = audioRef.current;
    if (!a) return;
    const why = await playSrc(a, trackSrc(i));
    if (why) {
      toast.error("Music player", `${PLAYLIST[i]} could not be played — ${why}`);
      return;
    }
    setCurrentIdx(i);
    setNowPlaying(PLAYLIST[i]);
  }

  function togglePlayer() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      void startTrack(idxRef.current);
    } else {
      a.pause();
      setNowPlaying(null);
    }
  }
  function playTrack(i: number) {
    const a = audioRef.current;
    if (!a) return;
    if (i === currentIdx && !a.paused) {
      a.pause();
      setNowPlaying(null);
      return;
    }
    void startTrack(i);
  }
  function nextTrack() {
    playTrack((currentIdx + 1) % PLAYLIST.length);
  }

  // ---- refs to dodge stale closures inside the interval / audio callbacks
  const modeRef = useRef(mode);
  const roundRef = useRef(round);
  const durationsRef = useRef(durations);
  const autoStartRef = useRef(autoStart);
  const activeTaskIdRef = useRef(activeTaskId);
  const soundsRef = useRef(sounds);

  useEffect(() => {
    modeRef.current = mode;
    roundRef.current = round;
    durationsRef.current = durations;
    autoStartRef.current = autoStart;
    activeTaskIdRef.current = activeTaskId;
    soundsRef.current = sounds;
  });

  const soundNodesRef = useRef<Partial<Record<AmbientSoundKey, AmbientVoice>>>({});
  const audioCtxRef = useRef<AudioContext | null>(null);
  const emberRef = useRef<HTMLDivElement>(null);
  const [emberContainer, setEmberContainer] = useState<HTMLDivElement | null>(null);
  const setEmberNode = useCallback((node: HTMLDivElement | null) => {
    emberRef.current = node;
    setEmberContainer(node);
  }, []);

  function getAudioCtx(): AudioContext {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    return audioCtxRef.current;
  }

  function playChime() {
    try {
      const ctx = getAudioCtx();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.06, now + i * 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.8);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + i * 0.15);
        osc.stop(now + i * 0.15 + 0.8);
      });
    } catch {}
  }

  function toggleSound(key: AmbientSoundKey) {
    const willBeOn = !soundsRef.current[key].on;
    if (willBeOn) {
      const ctx = getAudioCtx();
      try {
        ctx.resume();
      } catch {}
      const voice = startAmbient(ctx, key);
      voice.gain.gain.value = soundsRef.current[key].vol;
      soundNodesRef.current[key] = voice;
    } else {
      soundNodesRef.current[key]?.stop();
      delete soundNodesRef.current[key];
    }
    setSounds((s) => ({ ...s, [key]: { ...s[key], on: willBeOn } }));
  }

  function setVolume(key: AmbientSoundKey, vol: number) {
    setSounds((s) => ({ ...s, [key]: { ...s[key], vol } }));
    if (soundsRef.current[key].on) {
      const voice = soundNodesRef.current[key];
      if (voice) voice.gain.gain.value = vol;
    }
  }

  useEffect(() => {
    const nodes = soundNodesRef.current;
    return () => {
      Object.values(nodes).forEach((n) => n?.stop());
      try {
        audioCtxRef.current?.close();
      } catch {}
    };
  }, []);

  const accentBg = mode === "focus" ? "bg-rose-400" : "bg-emerald-400";
  const accentClass = mode === "focus" ? "text-rose-400" : "text-emerald-400";
  const activeTask = tasks.find((t) => t.id === activeTaskId);
  const cycleFilled =
    round > 0 && round % 4 === 0 && mode !== "focus" ? 4 : round % 4;

  const completeSessionRef = React.useRef<() => void>(() => {});

  function completeSession() {
    playChime();
    if (modeRef.current === "focus") {
      const nextRound = roundRef.current + 1;
      setRound(nextRound);
      if (activeTaskIdRef.current) {
        setTasks((ts) =>
          ts.map((t) =>
            t.id === activeTaskIdRef.current
              ? { ...t, pomodoros: t.pomodoros + 1 }
              : t,
          ),
        );
      }
      const nextMode: "short" | "long" = nextRound % 4 === 0 ? "long" : "short";
      setMode(nextMode);
      setTimeLeft(durationsRef.current[nextMode] * 60);
      notify("pomodoro", "Focus session complete", {
        body: nextMode === "long" ? "Long break started." : "Short break started.",
        tag: "pomodoro",
      });
    } else {
      setMode("focus");
      setTimeLeft(durationsRef.current.focus * 60);
      notify("pomodoro", "Break over", {
        body: "Back to focus.",
        tag: "pomodoro",
      });
    }
    setIsRunning(autoStartRef.current);
  }

  useEffect(() => {
    completeSessionRef.current = completeSession;
  });

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          completeSessionRef.current();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  function switchMode(next: "focus" | "short" | "long") {
    setIsRunning(false);
    setMode(next);
  }

  async function handleStartPause() {
    try {
      getAudioCtx().resume();
    } catch {}
    setIsRunning((r) => !r);
  }

  function handleReset() {
    setIsRunning(false);
    setTimeLeft(durations[mode] * 60);
  }

  // ---- tasks ----
  function addTask() {
    const text = taskInput.trim();
    if (!text) return;
    const t = { id: idCounter++, text, done: false, pomodoros: 0, estimate: 1 };
    setTasks((ts) => [...ts, t]);
    setTaskInput("");
    if (!activeTaskId) setActiveTaskId(t.id);
  }
  function toggleTaskDone(id: number) {
    setTasks((ts) =>
      ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }
  function deleteTask(id: number) {
    setTasks((ts) => ts.filter((t) => t.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  }
  function adjustEstimate(id: number, delta: number) {
    setTasks((ts) =>
      ts.map((t) =>
        t.id === id
          ? { ...t, estimate: Math.max(1, Math.min(12, t.estimate + delta)) }
          : t,
      ),
    );
  }

  // ---- fullscreen ----
  function enterFullscreen() {
    try {
      emberRef.current?.requestFullscreen();
    } catch {}
  }

  function exitFullscreen() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
    } catch {}
  }

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // ---- progress ring geometry ----
  const total = durations[mode] * 60;
  const fraction = total > 0 ? timeLeft / total : 0;
  const R = 120;
  const C = 2 * Math.PI * R;
  const dashOffset = C * (1 - fraction);

  return (
    <div
      ref={setEmberNode}
      className="relative flex h-full w-full flex-col overflow-hidden bg-background text-zinc-100"
    >
      <header className="relative z-20 flex items-center justify-between px-6 pt-5">
        <div className="flex items-center gap-2.5">
          <span className={cn("h-1.5 w-1.5 rounded-full", accentBg)} />
          <h1 className="text-sm font-medium text-zinc-200">Focus</h1>
          <span className="text-xs text-zinc-500">{MODE_LABEL[mode]}</span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={isFullscreen ? exitFullscreen : enterFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
            className="h-9 w-9 text-zinc-400 hover:text-zinc-100"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSettingsOpen(true)}
            aria-label="Settings"
            title="Settings"
            className="h-9 w-9 text-zinc-400 hover:text-zinc-100"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-8">
        <Tabs
          value={mode}
          onValueChange={(v) => switchMode(v as "focus" | "short" | "long")}
        >
          <TabsList className="mb-10 h-9 border border-zinc-800 bg-zinc-900 p-1">
            {(["focus", "short", "long"] as const).map((m) => (
              <TabsTrigger
                key={m}
                value={m}
                className="px-3 text-xs text-zinc-500 data-[state=active]:bg-zinc-800 data-[state=active]:text-zinc-100"
              >
                {MODE_LABEL[m]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className={cn("relative h-[280px] w-[280px]", accentClass)}>
          <svg className="h-full w-full -rotate-90" viewBox="0 0 280 280" aria-hidden>
            <circle
              className="stroke-zinc-800"
              cx="140"
              cy="140"
              r={R}
              fill="none"
              strokeWidth={6}
            />
            <circle
              className="stroke-current transition-[stroke-dashoffset] duration-1000 ease-linear"
              cx="140"
              cy="140"
              r={R}
              fill="none"
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div className="text-6xl font-semibold tabular-nums tracking-tight text-zinc-100">
              {formatTime(timeLeft)}
            </div>
            <div className="text-xs text-zinc-500">
              {MODE_LABEL[mode]} · Round {cycleFilled === 0 ? 1 : cycleFilled} of 4
            </div>
            {activeTask && (
              <div className="max-w-[200px] truncate text-sm text-zinc-400">
                {activeTask.text}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <Button
            variant="outline"
            onClick={handleReset}
            data-agent-action="focus-reset"
            data-agent-label="Reset timer"
            className="border-zinc-800 bg-transparent text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
          >
            Reset
          </Button>
          <Button
            onClick={handleStartPause}
            data-agent-action="focus-start"
            data-agent-label="Start or pause timer"
            className="min-w-28"
          >
            {isRunning ? "Pause" : "Start"}
          </Button>
        </div>

        <div className="mt-6 flex items-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors duration-200",
                i < cycleFilled ? accentBg : "bg-zinc-800",
              )}
            />
          ))}
        </div>
      </main>

      <footer className="relative z-10 flex items-center justify-center gap-2 border-t border-border px-6 py-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTasksOpen(true)}
          aria-label="Tasks"
          title="Tasks"
          className="h-9 w-9 text-zinc-400 hover:text-zinc-100"
        >
          <List className="h-4 w-4" />
        </Button>
        <span className="mx-1 h-6 w-px bg-border" aria-hidden />
        <div className="flex items-end gap-1">
          {(Object.keys(sounds) as AmbientSoundKey[]).map((key) => (
            <div key={key} className="flex w-12 flex-col items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleSound(key)}
                aria-label={key}
                title={key}
                className={cn(
                  "h-9 w-9 border text-zinc-500 hover:text-zinc-100",
                  sounds[key].on
                    ? "border-zinc-700 bg-zinc-800 text-zinc-100"
                    : "border-transparent bg-transparent hover:bg-zinc-900",
                )}
              >
                {key === "rain" ? <CloudRain className="h-4 w-4" /> : null}
                {key === "ocean" ? <Waves className="h-4 w-4" /> : null}
                {key === "wind" ? <Wind className="h-4 w-4" /> : null}
                {key === "fire" ? <Flame className="h-4 w-4" /> : null}
              </Button>
              <span className="text-[11px] capitalize text-zinc-500">{key}</span>
              {sounds[key].on && (
                <input
                  className="w-12 accent-zinc-500"
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={sounds[key].vol}
                  onChange={(e) => setVolume(key, parseFloat(e.target.value))}
                  aria-label={`${key} volume`}
                />
              )}
            </div>
          ))}
        </div>
      </footer>

      <Sheet open={tasksOpen} onOpenChange={setTasksOpen}>
        <SheetContent
          side="left"
          container={emberContainer}
          className="flex w-full flex-col gap-0 border-zinc-800 bg-zinc-950 p-6 sm:max-w-sm"
        >
          <SheetHeader className="p-0">
            <SheetTitle className="text-sm font-medium text-zinc-200">
              Tasks
            </SheetTitle>
            <SheetDescription className="text-xs text-zinc-500">
              Pick one task for this focus session.
            </SheetDescription>
          </SheetHeader>
          <div className="mt-5 flex gap-2">
            <Input
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="Add a task"
              className="h-9 min-w-0 border-zinc-800 bg-zinc-900 text-sm"
            />
            <Button size="sm" onClick={addTask} className="shrink-0">
              Add
            </Button>
          </div>
          <div className="mt-4 flex flex-1 flex-col gap-1 overflow-y-auto">
            {tasks.map((t) => (
              <div
                key={t.id}
                className={cn(
                  "group flex items-center gap-2.5 rounded-lg border px-3 py-2.5 transition-colors",
                  activeTaskId === t.id
                    ? "border-zinc-700 bg-zinc-800/60"
                    : "border-transparent hover:bg-zinc-900",
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleTaskDone(t.id)}
                  aria-label={t.done ? "Mark task incomplete" : "Mark task complete"}
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                    t.done
                      ? "border-zinc-500 bg-zinc-500 text-zinc-950"
                      : "border-zinc-700 text-transparent hover:border-zinc-500",
                  )}
                >
                  <Check className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTaskId(t.id)}
                  className={cn(
                    "min-w-0 flex-1 truncate text-left text-sm",
                    t.done ? "text-zinc-600 line-through" : "text-zinc-300",
                  )}
                >
                  {t.text}
                </button>
                <div className="flex shrink-0 items-center gap-1 text-xs text-zinc-500">
                  <button
                    type="button"
                    onClick={() => adjustEstimate(t.id, -1)}
                    aria-label="Decrease estimate"
                    className="rounded p-0.5 hover:bg-zinc-800 hover:text-zinc-300"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="tabular-nums">
                    {t.pomodoros}/{t.estimate}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustEstimate(t.id, 1)}
                    aria-label="Increase estimate"
                    className="rounded p-0.5 hover:bg-zinc-800 hover:text-zinc-300"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => deleteTask(t.id)}
                  aria-label="Delete task"
                  className="rounded p-0.5 text-zinc-600 opacity-0 transition-opacity hover:text-zinc-300 group-hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            {tasks.length === 0 && (
              <p className="py-8 text-center text-xs text-zinc-600">
                No tasks yet
              </p>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={settingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent
          side="right"
          container={emberContainer}
          className="flex w-full flex-col gap-0 overflow-y-auto border-zinc-800 bg-zinc-950 p-6 sm:max-w-sm"
        >
          <SheetHeader className="p-0">
            <SheetTitle className="text-sm font-medium text-zinc-200">
              Settings
            </SheetTitle>
            <SheetDescription className="text-xs text-zinc-500">
              Session lengths and behavior.
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-5">
            {(["focus", "short", "long"] as const).map((m) => (
              <div key={m} className="space-y-2">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>{MODE_LABEL[m]}</span>
                  <span className="font-mono tabular-nums text-zinc-300">
                    {durations[m]} min
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max={m === "focus" ? 60 : 30}
                  step="1"
                  value={durations[m]}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    setDurations((d) => ({ ...d, [m]: val }));
                    if (mode === m && !isRunning) setTimeLeft(val * 60);
                  }}
                  className="w-full accent-zinc-500"
                  aria-label={`${MODE_LABEL[m]} duration`}
                />
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
              <span className="text-xs text-zinc-400">Auto-start next session</span>
              <button
                type="button"
                role="switch"
                aria-checked={autoStart}
                onClick={() => setAutoStart((a) => !a)}
                className={cn(
                  "relative h-5 w-9 rounded-full border transition-colors",
                  autoStart
                    ? "border-zinc-500 bg-zinc-500"
                    : "border-zinc-700 bg-zinc-800",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-3.5 w-3.5 rounded-full bg-zinc-100 transition-transform",
                    autoStart ? "translate-x-4" : "translate-x-0.5",
                  )}
                />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-zinc-600">
              Every fourth focus session is followed by a long break. Ambient
              sounds are synthesized live, so no audio files are loaded.
            </p>
          </div>
        </SheetContent>
      </Sheet>

      <div
        ref={playerRef}
        className="absolute right-5 top-16 z-20 w-56 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
        style={
          playerPos
            ? { left: playerPos.left, top: playerPos.top, right: "auto" }
            : undefined
        }
      >
        <div
          className="flex cursor-grab touch-none select-none items-center gap-2 px-3 py-2.5 text-xs text-zinc-400 transition-colors hover:bg-zinc-800/60 active:cursor-grabbing"
          onClick={onPlayerHeadClick}
          onPointerDown={onPlayerDragStart}
          onPointerMove={onPlayerDragMove}
          onPointerUp={onPlayerDragEnd}
          onPointerCancel={onPlayerDragEnd}
        >
          <Music className="h-3.5 w-3.5" />
          <span className="min-w-0 flex-1 truncate">{nowPlaying ?? "Music"}</span>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform",
              playerOpen && "rotate-180",
            )}
          />
        </div>
        {playerOpen && (
          <div className="border-t border-zinc-800 p-3">
            <div className="flex items-center gap-2">
              <span className="w-8 font-mono text-[10px] tabular-nums text-zinc-500">
                {formatTime(playerProgress)}
              </span>
              <input
                type="range"
                min="0"
                max={playerDuration || 1}
                step="0.1"
                value={playerProgress}
                onChange={(e) => {
                  if (audioRef.current)
                    audioRef.current.currentTime = parseFloat(e.target.value);
                  setPlayerProgress(parseFloat(e.target.value));
                }}
                className="flex-1 accent-zinc-500"
                aria-label="Track progress"
              />
              <span className="w-8 text-right font-mono text-[10px] tabular-nums text-zinc-500">
                {formatTime(playerDuration)}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  playTrack((currentIdx - 1 + PLAYLIST.length) % PLAYLIST.length)
                }
                aria-label="Previous track"
                className="rounded p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={togglePlayer}
                aria-label={nowPlaying ? "Pause" : "Play"}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-950 transition-colors hover:bg-white"
              >
                {nowPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={nextTrack}
                aria-label="Next track"
                className="rounded p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-2 flex flex-col gap-0.5">
              {PLAYLIST.map((name, i) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => playTrack(i)}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors",
                    i === currentIdx && nowPlaying
                      ? "bg-zinc-800 text-zinc-100"
                      : "text-zinc-500 hover:bg-zinc-800/60 hover:text-zinc-300",
                  )}
                >
                  <span className="flex-1 truncate">{name}</span>
                  {i === currentIdx && nowPlaying ? (
                    <Pause className="h-3 w-3" />
                  ) : (
                    <Play className="h-3 w-3" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
