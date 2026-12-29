import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react';
import { REELS } from '../data/reels';
import { Reveal } from './Reveal';
import {
  loadYouTubeIframeApi,
  supportsProgrammaticVolume,
  type YTPlayerInstance,
} from '../utils/youtubeApi';

interface ReelItem {
  id: string;
  label: string;
  videoId: string;
  embedUrl: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

interface ReelCardProps {
  reel: ReelItem;
  isActiveReel: boolean;
  canChangeVolume: boolean;
  onRequestActivate: (reelId: string) => void;
  onActiveStateChange: (reelId: string, playing: boolean) => void;
  cardRef?: (el: HTMLElement | null) => void;
}

function ReelCard({
  reel,
  isActiveReel,
  canChangeVolume,
  onRequestActivate,
  onActiveStateChange,
  cardRef,
}: ReelCardProps) {
  const localCardRef = useRef<HTMLElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const wantsPlayRef = useRef(false);
  const isSeekingRef = useRef(false);
  const unmountedRef = useRef(false);
  const pendingMuteRef = useRef<boolean | null>(null);
  const pendingVolumeRef = useRef<number | null>(null);

  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${reel.videoId}/oardefault.jpg`,
  );
  const [thumbIsFallback, setThumbIsFallback] = useState(false);
  const [thumbFailedAll, setThumbFailedAll] = useState(false);

  const [isActivated, setIsActivated] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStartedOnce, setHasStartedOnce] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  const setCombinedRef = useCallback(
    (el: HTMLElement | null) => {
      localCardRef.current = el;
      cardRef?.(el);
    },
    [cardRef],
  );

  const destroyPlayer = useCallback(() => {
    if (playerRef.current) {
      try {
        playerRef.current.destroy();
      } catch {
        // Ignore teardown errors
      }
      playerRef.current = null;
    }
    if (playerContainerRef.current) {
      playerContainerRef.current.innerHTML = '';
    }
  }, []);

  const resetToCover = useCallback(() => {
    wantsPlayRef.current = false;
    destroyPlayer();
    setIsActivated(false);
    setIsBuffering(false);
    setIsReady(false);
    setIsPlaying(false);
    setHasStartedOnce(false);
    setCurrentTime(0);
    setDuration(0);
    onActiveStateChange(reel.id, false);
  }, [destroyPlayer, onActiveStateChange, reel.id]);

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      destroyPlayer();
    };
  }, [destroyPlayer]);

  // Pause when another reel becomes active
  useEffect(() => {
    if (!isActiveReel && playerRef.current && isReady) {
      wantsPlayRef.current = false;
      try {
        const state = playerRef.current.getPlayerState();
        if (state === 1 || state === 3) {
          playerRef.current.pauseVideo();
        }
      } catch {
        // Ignore transient state errors
      }
    }
  }, [isActiveReel, isReady]);

  // Pause when this card moves out of view (vertical scroll or mobile carousel swipe)
  useEffect(() => {
    const el = localCardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const ratio = entries[0]?.intersectionRatio ?? 0;
        if (ratio < 0.4 && playerRef.current) {
          wantsPlayRef.current = false;
          try {
            const state = playerRef.current.getPlayerState();
            if (state === 1 || state === 3) {
              playerRef.current.pauseVideo();
              setIsPlaying(false);
              setIsBuffering(false);
              onActiveStateChange(reel.id, false);
            }
          } catch {
            // Ignore transient state errors
          }
        }
      },
      { threshold: [0, 0.4, 0.6] },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onActiveStateChange, reel.id]);

  // Sync control bar state with real player state
  useEffect(() => {
    if (!isReady || !playerRef.current) return;

    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;

      try {
        const dur = player.getDuration();
        if (Number.isFinite(dur) && dur > 0) setDuration(dur);

        if (!isSeekingRef.current) {
          const cur = player.getCurrentTime();
          if (Number.isFinite(cur) && cur >= 0) setCurrentTime(cur);
        }

        const muted = player.isMuted();
        setIsMuted(muted);

        if (canChangeVolume) {
          const vol = player.getVolume();
          if (Number.isFinite(vol)) setVolume(muted ? 0 : vol);
        }

        setIsPlaying(player.getPlayerState() === 1);
      } catch {
        // Ignore while iframe initializes or tears down
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [isReady, canChangeVolume]);

  const initAndPlay = useCallback(async () => {
    onRequestActivate(reel.id);
    wantsPlayRef.current = true;
    setHasError(false);

    if (playerRef.current && isReady) {
      try {
        playerRef.current.playVideo();
      } catch {
        // Ignore
      }
      return;
    }

    if (isBuffering) return;

    setIsActivated(true);
    setIsBuffering(true);

    try {
      const YT = await loadYouTubeIframeApi();
      if (unmountedRef.current || !playerContainerRef.current) return;

      playerContainerRef.current.innerHTML = '';
      const mountTarget = document.createElement('div');
      mountTarget.className = 'h-full w-full';
      playerContainerRef.current.appendChild(mountTarget);

      const playerVars: Record<string, string | number> = {
        controls: 0,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
        fs: 0,
        disablekb: 1,
        iv_load_policy: 3,
        cc_load_policy: 0,
        enablejsapi: 1,
      };

      if (window.location.origin && window.location.origin !== 'null') {
        playerVars.origin = window.location.origin;
      }

      const player = new YT.Player(mountTarget, {
        host: 'https://www.youtube-nocookie.com',
        videoId: reel.videoId,
        width: '100%',
        height: '100%',
        playerVars,
        events: {
          onReady: (event) => {
            if (unmountedRef.current) {
              event.target.destroy();
              return;
            }
            playerRef.current = event.target;
            setIsReady(true);

            try {
              if (pendingMuteRef.current === true) {
                event.target.mute();
                setIsMuted(true);
              } else if (pendingMuteRef.current === false) {
                event.target.unMute();
                setIsMuted(false);
              } else {
                setIsMuted(event.target.isMuted());
              }

              if (canChangeVolume && pendingVolumeRef.current !== null) {
                event.target.setVolume(pendingVolumeRef.current);
                setVolume(pendingVolumeRef.current);
              } else if (canChangeVolume) {
                setVolume(event.target.getVolume());
              }

              const dur = event.target.getDuration();
              if (Number.isFinite(dur) && dur > 0) setDuration(dur);

              if (wantsPlayRef.current) {
                event.target.playVideo();
              } else {
                setIsBuffering(false);
              }
            } catch {
              setIsBuffering(false);
            }
          },
          onStateChange: (event) => {
            if (unmountedRef.current) return;
            const state = event.data;

            if (state === YT.PlayerState.PLAYING) {
              setIsBuffering(false);
              setIsPlaying(true);
              setHasStartedOnce(true);
              onActiveStateChange(reel.id, true);
            } else if (state === YT.PlayerState.PAUSED) {
              setIsBuffering(false);
              setIsPlaying(false);
              onActiveStateChange(reel.id, false);
            } else if (state === YT.PlayerState.BUFFERING) {
              setIsBuffering(true);
            } else if (state === YT.PlayerState.ENDED) {
              resetToCover();
            } else if (state === YT.PlayerState.CUED || state === YT.PlayerState.UNSTARTED) {
              setIsBuffering(false);
              setIsPlaying(false);
            }
          },
          onError: () => {
            if (unmountedRef.current) return;
            setHasError(true);
            resetToCover();
          },
        },
      });

      playerRef.current = player;
    } catch {
      if (!unmountedRef.current) {
        setHasError(true);
        resetToCover();
      }
    }
  }, [
    canChangeVolume,
    isBuffering,
    isReady,
    onActiveStateChange,
    onRequestActivate,
    reel.id,
    reel.videoId,
    resetToCover,
  ]);

  const handleTogglePlayPause = () => {
    if (!isActivated || !isReady || !playerRef.current) {
      void initAndPlay();
      return;
    }

    try {
      const state = playerRef.current.getPlayerState();
      if (state === 1 || state === 3) {
        wantsPlayRef.current = false;
        playerRef.current.pauseVideo();
        setIsPlaying(false);
        setIsBuffering(false);
        onActiveStateChange(reel.id, false);
      } else {
        onRequestActivate(reel.id);
        wantsPlayRef.current = true;
        playerRef.current.playVideo();
      }
    } catch {
      void initAndPlay();
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    pendingMuteRef.current = nextMuted;

    if (playerRef.current && isReady) {
      try {
        if (nextMuted) {
          playerRef.current.mute();
        } else {
          playerRef.current.unMute();
          if (canChangeVolume && volume === 0) {
            playerRef.current.setVolume(100);
            setVolume(100);
          }
        }
      } catch {
        // Ignore
      }
    }
  };

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume);
    pendingVolumeRef.current = nextVolume;
    const shouldMute = nextVolume === 0;
    setIsMuted(shouldMute);
    pendingMuteRef.current = shouldMute;

    if (playerRef.current && isReady) {
      try {
        playerRef.current.setVolume(nextVolume);
        if (shouldMute) {
          playerRef.current.mute();
        } else {
          playerRef.current.unMute();
        }
      } catch {
        // Ignore
      }
    }
  };

  const handleSeekChange = (nextTime: number) => {
    isSeekingRef.current = true;
    setCurrentTime(nextTime);
  };

  const handleSeekCommit = (nextTime: number) => {
    setCurrentTime(nextTime);
    if (playerRef.current && isReady) {
      try {
        playerRef.current.seekTo(nextTime, true);
      } catch {
        // Ignore
      }
    }
    window.setTimeout(() => {
      isSeekingRef.current = false;
    }, 150);
  };

  const handleThumbError = () => {
    if (thumbSrc.includes('oardefault.jpg')) {
      setThumbSrc(`https://i.ytimg.com/vi/${reel.videoId}/hqdefault.jpg`);
      setThumbIsFallback(true);
    } else {
      setThumbFailedAll(true);
    }
  };

  const handleThumbLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (thumbSrc.includes('oardefault.jpg') && img.naturalWidth <= 120) {
      setThumbSrc(`https://i.ytimg.com/vi/${reel.videoId}/hqdefault.jpg`);
      setThumbIsFallback(true);
    }
  };

  const progressPercent =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const effectiveVolume = isMuted ? 0 : volume;
  const VolumeIcon =
    isMuted || effectiveVolume === 0 ? VolumeX : effectiveVolume < 50 ? Volume1 : Volume2;

  // Keep the clean thumbnail visible until actual video frames start playing
  // so YouTube's initial title bar / loading flash never appears.
  const showGalleryCover = !hasStartedOnce || !isActivated;
  // When paused after starting, cover YouTube's paused "More videos" / channel UI cleanly.
  const showPausedCover = isActivated && hasStartedOnce && !isPlaying && !isBuffering;

  return (
    <article
      ref={setCombinedRef}
      className="flex w-[78%] shrink-0 snap-start flex-col sm:w-[56%] md:w-auto"
    >
      {/* Phone-gallery style 9:16 vertical card */}
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[28px] bg-[#12131C] ring-1 ring-[#DBEAFE] shadow-[0_20px_48px_-20px_rgba(29,78,216,0.34)]">
        {/* Overscanned iframe wrapper clips top title/avatar bar and bottom watermark */}
        <div
          className={`pointer-events-none absolute inset-x-0 -top-[64px] -bottom-[56px] overflow-hidden ${
            isActivated ? 'block' : 'hidden'
          }`}
        >
          <div
            ref={playerContainerRef}
            data-embed-url={reel.embedUrl}
            className="h-full w-full"
          />
        </div>

        {/* Full-bleed gallery cover (shown before playback starts & hides YT loading chrome) */}
        {showGalleryCover && (
          <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden bg-[#12131C]">
            {!thumbFailedAll ? (
              <img
                src={thumbSrc}
                alt={reel.label}
                loading="lazy"
                decoding="async"
                onError={handleThumbError}
                onLoad={handleThumbLoad}
                className={`h-full w-full object-cover ${
                  thumbIsFallback ? 'scale-[1.35]' : ''
                }`}
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#0A7CFF] via-[#1D4ED8] to-[#12131C]" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#12131C]/35 via-transparent to-[#12131C]/10"
            />
          </div>
        )}

        {/* Clean frosted scrim when paused so YouTube's paused recommendations/logo stay hidden */}
        {showPausedCover && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[8] bg-[#12131C]/35 backdrop-blur-[2px]"
          />
        )}

        {/* Single clean tap surface for play/pause (zero hover leaks to YouTube iframe) */}
        <button
          type="button"
          onClick={handleTogglePlayPause}
          aria-label={isPlaying ? `Pause ${reel.label}` : `Play ${reel.label}`}
          className="group absolute inset-0 z-10 flex h-full w-full items-center justify-center bg-transparent focus-visible:outline-offset-[-4px]"
        >
          {isBuffering && isActivated && (
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#1D4ED8] shadow-[0_12px_30px_-8px_rgba(18,19,28,0.45)] backdrop-blur-sm">
              <Loader2 className="h-7 w-7 animate-spin" aria-hidden="true" />
            </span>
          )}

          {!isBuffering && !isPlaying && (
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#1D4ED8] shadow-[0_12px_30px_-8px_rgba(18,19,28,0.45)] backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
              <Play className="ml-0.5 h-7 w-7 fill-[#1D4ED8]" aria-hidden="true" />
            </span>
          )}

          {hasError && !isActivated && (
            <span className="absolute inset-x-4 bottom-4 rounded-xl bg-[#12131C]/85 px-3 py-2 text-center text-xs font-medium text-white backdrop-blur-sm">
              Tap to retry video
            </span>
          )}
        </button>
      </div>

      {/* Minimal Blue & White Control Bar BELOW each reel */}
      <div
        role="group"
        aria-label={`Controls for ${reel.label}`}
        className="mt-3 rounded-2xl border border-[#DBEAFE] bg-white px-2 py-1.5 shadow-[0_10px_24px_-14px_rgba(10,124,255,0.2)]"
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleTogglePlayPause}
            aria-label={isPlaying ? `Pause ${reel.label}` : `Play ${reel.label}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#1D4ED8] transition-colors hover:bg-[#F4F8FF] active:bg-[#DBEAFE]"
          >
            {isBuffering && isActivated ? (
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            ) : isPlaying ? (
              <Pause className="h-5 w-5 fill-[#1D4ED8]" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-[#1D4ED8]" aria-hidden="true" />
            )}
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-2">
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.1}
              value={duration > 0 ? currentTime : 0}
              disabled={!isReady || duration <= 0}
              onChange={(e) => handleSeekChange(Number(e.target.value))}
              onPointerUp={(e) => handleSeekCommit(Number(e.currentTarget.value))}
              onMouseUp={(e) => handleSeekCommit(Number(e.currentTarget.value))}
              onTouchEnd={(e) => handleSeekCommit(Number(e.currentTarget.value))}
              onKeyUp={(e) => handleSeekCommit(Number(e.currentTarget.value))}
              aria-label={`Progress for ${reel.label}`}
              style={{
                background: `linear-gradient(to right, #1D4ED8 0%, #1D4ED8 ${progressPercent}%, #DBEAFE ${progressPercent}%, #DBEAFE 100%)`,
              }}
              className="reel-range w-full min-w-0 disabled:cursor-not-allowed disabled:opacity-60"
            />
            {duration > 0 && (
              <span className="shrink-0 font-mono text-[11px] font-medium text-[#1D4ED8] tabular-nums">
                {formatTime(currentTime)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? `Unmute ${reel.label}` : `Mute ${reel.label}`}
            aria-pressed={isMuted}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#1D4ED8] transition-colors hover:bg-[#F4F8FF] active:bg-[#DBEAFE]"
          >
            <VolumeIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {canChangeVolume && (
          <div className="flex items-center gap-2 border-t border-[#EFF6FF] px-3 pt-1.5 pb-1">
            <span className="text-[11px] font-medium text-[#334155]">Volume</span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={effectiveVolume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label={`Volume for ${reel.label}`}
              style={{
                background: `linear-gradient(to right, #1D4ED8 0%, #1D4ED8 ${effectiveVolume}%, #DBEAFE ${effectiveVolume}%, #DBEAFE 100%)`,
              }}
              className="reel-range flex-1 min-w-0"
            />
          </div>
        )}
      </div>
    </article>
  );
}

export function FeaturedReels() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeReelId, setActiveReelId] = useState<string | null>(null);
  const [canChangeVolume, setCanChangeVolume] = useState(false);

  useEffect(() => {
    setCanChangeVolume(supportsProgrammaticVolume());
  }, []);

  const handleRequestActivate = useCallback((reelId: string) => {
    setActiveReelId(reelId);
  }, []);

  const handleActiveStateChange = useCallback((reelId: string, playing: boolean) => {
    if (playing) {
      setActiveReelId(reelId);
    } else {
      setActiveReelId((current) => (current === reelId ? null : current));
    }
  }, []);

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container || window.innerWidth >= 768) return;

    const containerRect = container.getBoundingClientRect();
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left - containerRect.left - 16);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeSlideIndex) {
      setActiveSlideIndex(closestIdx);
    }
  };

  const scrollToSlide = (idx: number) => {
    setActiveSlideIndex(idx);
    const card = cardRefs.current[idx];
    const container = carouselRef.current;
    if (card && container && window.innerWidth < 768) {
      const targetLeft = card.offsetLeft - container.offsetLeft;
      container.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
  };

  return (
    <section id="reels" className="bg-[#F4F8FF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-sm font-semibold tracking-wide text-[#0A7CFF] uppercase">
            Featured Reels
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#12131C] sm:text-4xl">
            Watch Promotion Videos
          </h2>
          <p className="mt-3 text-base text-[#334155]">
            Tap any reel to play or pause directly inside the frame.
          </p>
        </Reveal>

        {/* Desktop: 3 cards in a row. Mobile: swipe carousel with scroll-snap */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:gap-8"
        >
          {REELS.map((reel, idx) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              isActiveReel={activeReelId === reel.id}
              canChangeVolume={canChangeVolume}
              onRequestActivate={handleRequestActivate}
              onActiveStateChange={handleActiveStateChange}
              cardRef={(el) => {
                cardRefs.current[idx] = el;
              }}
            />
          ))}
        </div>

        {/* Mobile carousel pagination dots */}
        <div
          role="tablist"
          aria-label="Featured reel slides"
          className="mt-5 flex items-center justify-center gap-2 md:hidden"
        >
          {REELS.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              role="tab"
              aria-selected={activeSlideIndex === idx}
              aria-label={`Show ${reel.label}`}
              onClick={() => scrollToSlide(idx)}
              className="flex h-11 w-11 items-center justify-center"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-200 ${
                  activeSlideIndex === idx ? 'w-7 bg-[#1D4ED8]' : 'w-2.5 bg-[#BFDBFE]'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
