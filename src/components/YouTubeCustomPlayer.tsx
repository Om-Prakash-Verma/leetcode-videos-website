import { useEffect, useRef, useState } from 'react';

interface Chapter {
  id: string;
  label: string;
  start: number;
}

interface Props {
  youtubeId: string;
  chapters: Chapter[];
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement,
        opts: {
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number }) => void;
          };
        },
      ) => YTPlayer;
      PlayerState?: { PLAYING: number; PAUSED: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  setPlaybackRate: (rate: number) => void;
  destroy: () => void;
}

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

export default function YouTubeCustomPlayer({ youtubeId, chapters }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState(1);

  useEffect(() => {
    let mounted = true;
    let rafId = 0;

    const initPlayer = () => {
      if (!mounted || !containerRef.current || !window.YT?.Player) return;
      const mountNode = document.createElement('div');
      mountNode.style.width = '100%';
      mountNode.style.height = '100%';
      containerRef.current.replaceChildren(mountNode);

      playerRef.current = new window.YT.Player(mountNode, {
        videoId: youtubeId,
        playerVars: {
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            if (!mounted) return;
            setReady(true);
            setDuration(e.target.getDuration() || 0);
          },
          onStateChange: (e) => {
            if (!mounted) return;
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            setPlaying(e.data === playingState);
          },
        },
      });
    };

    const scheduleInit = () => {
      rafId = window.requestAnimationFrame(initPlayer);
    };

    if (window.YT?.Player) {
      scheduleInit();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        scheduleInit();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
    }

    const onSeekEvent = (ev: Event) => {
      const sec = (ev as CustomEvent<{ seconds: number }>).detail?.seconds ?? 0;
      playerRef.current?.seekTo(sec, true);
      playerRef.current?.playVideo();
    };
    window.addEventListener('lc:seek-video', onSeekEvent);

    return () => {
      mounted = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('lc:seek-video', onSeekEvent);
      setReady(false);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [youtubeId]);

  useEffect(() => {
    if (!ready) return;
    const id = window.setInterval(() => {
      if (!playerRef.current) return;
      setCurrentTime(playerRef.current.getCurrentTime() || 0);
      const d = playerRef.current.getDuration();
      if (d > 0) setDuration(d);
    }, 400);
    return () => window.clearInterval(id);
  }, [ready]);

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (playing) playerRef.current.pauseVideo();
    else playerRef.current.playVideo();
  };

  const seekTo = (sec: number) => {
    playerRef.current?.seekTo(sec, true);
    setCurrentTime(sec);
  };

  const changeRate = (nextRate: number) => {
    setRate(nextRate);
    playerRef.current?.setPlaybackRate(nextRate);
  };

  return (
    <div id="video-explanation" className="card" style={{ padding: 0, overflow: 'hidden', display: 'grid' }}>
      <div
        style={{
          background: 'linear-gradient(135deg, var(--indigo), var(--indigo-2))',
          color: '#fff',
          padding: '0.75rem 1.1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>
          ▶ Watch the Explanation
        </span>
        {duration > 0 && (
          <span style={{ fontSize: '0.82rem', fontWeight: 600, opacity: 0.92 }}>
            {formatTime(duration)}
          </span>
        )}
      </div>

      <div style={{ padding: '0.9rem', display: 'grid', gap: '0.8rem' }}>
        <div
          style={{
            position: 'relative',
            aspectRatio: '16 / 9',
            background: '#151821',
            borderRadius: '18px',
            overflow: 'hidden',
            boxShadow: 'var(--clay-inset)',
          }}
        >
          <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
        </div>

      <div className="clay-well" style={{ display: 'grid', gap: '0.6rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'nowrap' }}>
          <button
            className="btn active"
            onClick={togglePlay}
            disabled={!ready}
            style={{ minHeight: '34px', padding: '0.3rem 0.65rem', fontSize: '0.78rem', flexShrink: 0 }}
          >
            {playing ? 'Pause' : 'Play'}
          </button>

          <input
            type="range"
            min={0}
            max={duration || 100}
            value={Math.min(currentTime, duration || 100)}
            onChange={(e) => seekTo(Number(e.target.value))}
            disabled={!ready}
            aria-label="Seek video"
            style={{ flex: 1, minWidth: 0, accentColor: 'var(--blue)' }}
          />

          <span style={{ fontSize: '0.76rem', color: 'var(--muted)', fontVariantNumeric: 'tabular-nums', fontWeight: 600, whiteSpace: 'nowrap', flexShrink: 0 }}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <select
            value={rate}
            onChange={(e) => changeRate(Number(e.target.value))}
            disabled={!ready}
            aria-label="Playback speed"
            className="clay-input"
            style={{ minHeight: '34px', padding: '0.2rem 0.45rem', fontSize: '0.78rem', fontWeight: 600, flexShrink: 0 }}
          >
            {[1, 1.25, 1.5, 2].map((r) => (
              <option key={r} value={r}>
                {r}x
              </option>
            ))}
          </select>
        </div>

        {chapters.length > 0 && (
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'nowrap', overflowX: 'auto', alignItems: 'center', paddingBottom: '2px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600, flexShrink: 0 }}>Chapters:</span>
            {chapters.map((c) => (
              <button
                key={c.id}
                className="btn"
                style={{ fontSize: '0.76rem', minHeight: '32px', padding: '0.25rem 0.6rem', whiteSpace: 'nowrap', flexShrink: 0 }}
                disabled={!ready}
                onClick={() => {
                  seekTo(c.start);
                  playerRef.current?.playVideo();
                }}
              >
                {c.label} ({formatTime(c.start)})
              </button>
            ))}
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
