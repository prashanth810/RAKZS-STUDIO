import { Film, Play, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import golden_hour from "../../data/golden_hour.mp4";

export function VideoModal() {
  const slotRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const expandedRef = useRef(false);
  const dismissedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const slot = slotRef.current;
    const frame = frameRef.current;
    const backdrop = backdropRef.current;
    if (!video || !slot || !frame || !backdrop) return;

    let animationFrame = 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const smoothstep = (value: number) => value * value * (3 - 2 * value);

    const clearExpansion = () => {
      frame.style.transform = "";
      frame.style.zIndex = "";
      frame.style.willChange = "";
      frame.style.borderRadius = "";
      frame.style.removeProperty("--video-ui-scale");
      backdrop.style.opacity = "0";
      if (expandedRef.current) {
        expandedRef.current = false;
        setExpanded(false);
      }
    };

    const updateExpansion = () => {
      animationFrame = 0;
      const rect = slot.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
      const viewportHeight = window.innerHeight;
      const isVisible = rect.bottom > 0 && rect.top < viewportHeight;

      if (!isVisible) dismissedRef.current = false;
      if (
        prefersReducedMotion ||
        dismissedRef.current ||
        !isVisible ||
        rect.width === 0 ||
        rect.height === 0
      ) {
        clearExpansion();
        return;
      }

      const centerY = rect.top + rect.height / 2;
      const growStart = viewportHeight * 0.95;
      const growEnd = viewportHeight * 0.6;
      const shrinkStart = viewportHeight * 0.4;
      const shrinkEnd = viewportHeight * 0.05;
      const progress =
        centerY >= growEnd
          ? smoothstep(clamp((growStart - centerY) / (growStart - growEnd)))
          : centerY <= shrinkStart
            ? smoothstep(clamp((centerY - shrinkEnd) / (shrinkStart - shrinkEnd)))
            : 1;

      if (progress === 0) {
        clearExpansion();
        return;
      }

      const scale = Math.min(
        (viewportWidth * 0.98) / rect.width,
        (viewportHeight * 0.98) / rect.height,
      );
      const targetWidth = rect.width * scale;
      const targetHeight = rect.height * scale;
      const targetLeft = (viewportWidth - targetWidth) / 2;
      const targetTop = (viewportHeight - targetHeight) / 2;
      const currentScale = 1 + (scale - 1) * progress;
      const translateX = (targetLeft - rect.left) * progress;
      const translateY = (targetTop - rect.top) * progress;

      frame.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${currentScale})`;
      frame.style.zIndex = "60";
      frame.style.willChange = "transform";
      frame.style.borderRadius = `${8 / currentScale}px`;
      frame.style.setProperty("--video-ui-scale", `${1 / currentScale}`);
      backdrop.style.opacity = `${progress * 0.65}`;
      if (!expandedRef.current) {
        expandedRef.current = true;
        setExpanded(true);
      }
    };

    const scheduleExpansion = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateExpansion);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) video.play().catch(() => setPlaying(false));
        else video.pause();
      },
      { threshold: 0 },
    );

    observer.observe(slot);
    window.addEventListener("scroll", scheduleExpansion, { passive: true });
    window.addEventListener("resize", scheduleExpansion);
    scheduleExpansion();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
      window.removeEventListener("scroll", scheduleExpansion);
      window.removeEventListener("resize", scheduleExpansion);
      frame.style.transform = "";
      frame.style.zIndex = "";
      frame.style.willChange = "";
      frame.style.borderRadius = "";
      frame.style.removeProperty("--video-ui-scale");
      backdrop.style.opacity = "0";
      video.pause();
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const closeExpanded = () => {
    const frame = frameRef.current;
    if (!frame || !expandedRef.current) return;
    dismissedRef.current = true;
    expandedRef.current = false;
    frame.style.transform = "";
    frame.style.zIndex = "";
    frame.style.willChange = "";
    frame.style.borderRadius = "";
    frame.style.removeProperty("--video-ui-scale");
    if (backdropRef.current) backdropRef.current.style.opacity = "0";
    setExpanded(false);
  };

  return (
    <section className="section-band bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="reveal self-center">
          <p className="section-kicker">Cinematic Films</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-foreground md:text-6xl">
            Some memories deserve to be seen and heard again.
          </h2>
          <p className="mt-6 text-base leading-8 text-muted-foreground">
            The laughter, the celebrations and the moments that photographs alone cannot fully bring
            back.
          </p>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            Discover how we preserve stories through cinematic films.
          </p>
        </div>

        <div
          ref={backdropRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 bg-black/15 opacity-0 backdrop-blur-md"
        />

        <div ref={slotRef} className="relative aspect-video">
          <div
            ref={frameRef}
            className="cinematic-video-frame absolute inset-0 z-0 overflow-hidden rounded-lg border border-border bg-video-panel shadow-cinematic"
          >
            <video
              ref={videoRef}
              src={golden_hour}
              className="size-full cursor-pointer object-cover"
              muted
              loop
              playsInline
              preload="metadata"
              onClick={togglePlay}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />

            {!playing ? (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play cinematic showcase"
                className="absolute inset-0 grid place-items-center bg-background/30"
              >
                <span className="grid size-20 place-items-center rounded-full border border-primary/50 bg-background/80 text-primary shadow-gold transition-transform duration-300 hover:scale-110">
                  <Play className="ml-1 size-8" />
                </span>
              </button>
            ) : null}

            {expanded ? (
              <button
                type="button"
                onClick={closeExpanded}
                aria-label="Restore video size"
                className="cinematic-video-control absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full border border-white/40 bg-black/50 text-white transition-colors hover:bg-primary"
              >
                <X className="size-4" />
              </button>
            ) : null}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/70 to-transparent p-6">
              <div>
                <Film className="mb-2 size-6 text-primary" />
                <p className="font-display text-2xl text-white">RAKZS STUDIO — Cinematic Stories</p>
              </div>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="cinematic-video-control pointer-events-auto grid size-11 place-items-center rounded-full border border-white/40 bg-black/40 text-white transition-colors hover:bg-primary"
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
