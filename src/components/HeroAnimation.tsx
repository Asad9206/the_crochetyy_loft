import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const DESKTOP_FRAME_COUNT = 36;
const MOBILE_FRAME_COUNT = 19;

/**
 * Smooth, lightweight HTML5 canvas cross-dissolve animation player using
 * the supplied crochet hero frames converted to compressed WebP
 * (desktop: ~740 KB total, mobile: ~220 KB total).
 */
export const HeroAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPlayingRef = useRef(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? MOBILE_FRAME_COUNT : DESKTOP_FRAME_COUNT;
    const folder = isMobile ? '/hero-frames-mobile' : '/hero-frames';

    const images: HTMLImageElement[] = new Array(count);
    let cancelled = false;
    let markedReady = false;
    let rafId = 0;

    // Preload frames progressively so first paint is instant
    for (let i = 0; i < count; i++) {
      const img = new Image();
      img.decoding = 'async';
      const idx = String(i + 1).padStart(2, '0');
      img.src = `${folder}/frame-${idx}.webp`;
      img.onload = () => {
        if (cancelled) return;
        images[i] = img;
        if (!markedReady && (i === 0 || i === count - 1)) {
          markedReady = true;
          setReady(true);
        }
      };
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Duration tuned so the crochet hook & heart formation feel unhurried and luxurious
    const frameDurationMs = isMobile ? 280 : 195;
    const holdEndMs = 2400; // linger gently on the framed logo finale
    const holdStartMs = 350;
    const totalAnimMs = frameDurationMs * (count - 1);
    const loopMs = holdStartMs + totalAnimMs + holdEndMs;

    let startTime: number | null = null;
    let pausedAt = 0;

    const drawCover = (img: HTMLImageElement, alpha: number) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const render = (now: number) => {
      if (cancelled) return;
      if (startTime === null) startTime = now;

      if (isPlayingRef.current) {
        pausedAt = (now - startTime) % loopMs;
      } else {
        startTime = now - pausedAt;
      }

      let frameFloat = 0;
      if (pausedAt < holdStartMs) {
        frameFloat = 0;
      } else if (pausedAt < holdStartMs + totalAnimMs) {
        frameFloat = (pausedAt - holdStartMs) / frameDurationMs;
      } else {
        // End hold -> fade softly back to frame 0 in last 550ms
        const endElapsed = pausedAt - (holdStartMs + totalAnimMs);
        if (endElapsed > holdEndMs - 550) {
          const t = (endElapsed - (holdEndMs - 550)) / 550;
          const imgLast = images[count - 1];
          const imgFirst = images[0];
          if (imgLast) {
            ctx.globalAlpha = 1;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawCover(imgLast, 1);
          }
          if (imgFirst) {
            drawCover(imgFirst, Math.min(1, Math.max(0, t)));
          }
          ctx.globalAlpha = 1;
          rafId = requestAnimationFrame(render);
          return;
        }
        frameFloat = count - 1;
      }

      const indexA = Math.min(count - 1, Math.floor(frameFloat));
      const indexB = Math.min(count - 1, indexA + 1);
      const blend = frameFloat - indexA;

      const imgA = images[indexA];
      const imgB = images[indexB];

      if (imgA) {
        ctx.globalAlpha = 1;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawCover(imgA, 1);
        if (imgB && indexB !== indexA && blend > 0.01) {
          drawCover(imgB, blend);
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
      {/* Subtle stitched artisan frame */}
      <div className="relative rounded-[28px] sm:rounded-[34px] p-2.5 sm:p-3 bg-white/80 shadow-[0_24px_60px_-24px_rgba(64,52,71,0.22)] ring-1 ring-lilac/55">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#F7ECDB]">
          {/* Poster always underneath so zero blank flash */}
          <img
            src={siteConfig.assets.heroPoster}
            alt="The Crochetyy Loft crochet heart and logo animation"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
          />

          {!reducedMotion && (
            <canvas
              ref={canvasRef}
              width={960}
              height={600}
              aria-label="Animated crochet sequence showing the turquoise hook stitching a purple yarn heart surrounded by crochet flowers and a teddy bear"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                ready ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Subtle play/pause control tucked cleanly */}
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause crochet animation' : 'Play crochet animation'}
              className="absolute bottom-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ivory/85 text-plum shadow-sm ring-1 ring-lilac/50 hover:bg-white hover:text-violet transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Original circular logo medallion overlapping softly in bottom corner */}
      <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-5 left-6 rounded-full bg-ivory px-3.5 py-2 shadow-[0_12px_28px_-10px_rgba(64,52,71,0.2)] ring-1 ring-lilac/60">
        <img
          src={siteConfig.assets.logo}
          alt="The Crochetyy Loft original logo emblem"
          className="h-9 w-9 rounded-full object-cover"
        />
        <div className="pr-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-violet leading-tight">
            Est. {siteConfig.established}
          </p>
          <p className="text-xs text-plum-soft leading-tight">{siteConfig.location}</p>
        </div>
      </div>
    </div>
  );
};
