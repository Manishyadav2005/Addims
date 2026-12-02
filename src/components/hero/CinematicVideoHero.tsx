import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RotateCcw, Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { soundFx } from '../../utils/audioSynthesizer';

interface CinematicVideoHeroProps {
  onStartProject?: () => void;
  onExploreWork?: () => void;
}

const FRAMES = [
  '/assets/frame_1_box.jpg',     // 0: Initial closed mystery box in dark cyber studio
  '/assets/frame_2_walk.jpg',    // 1: Cute Pixar boy walks in approaching box
  '/assets/frame_3_kick.jpg',    // 2: Dynamic athletic kick impact + spark shockwave
  '/assets/frame_4_emerge.jpg',  // 3: Box opens with light flare, 3D ADDIMS letters emerge
  '/assets/frame_5_sit.jpg',     // 4: Boy sitting comfortably on top of ADDIMS letters
];

export const CinematicVideoHero: React.FC<CinematicVideoHeroProps> = ({ onStartProject }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const isVisibleRef = useRef(true);
  const [isMuted, setIsMuted] = useState(false);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const startTimeRef = useRef<number>(0);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const shockwaveRef = useRef<{
    active: boolean;
    intensity: number;
    radius: number;
    x: number;
    y: number;
  }>({
    active: false,
    intensity: 0,
    radius: 0,
    x: 0.6,
    y: 0.52,
  });

  const clearScheduledAudio = useCallback(() => {
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
  }, []);

  // Preload frame 1 immediately for LCP and defer frames 2-5
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = new Array(FRAMES.length);
    const firstFrame = new Image();
    firstFrame.fetchPriority = 'high';
    firstFrame.src = FRAMES[0];
    loadedImages[0] = firstFrame;
    imagesRef.current = loadedImages;

    const timer = setTimeout(() => {
      FRAMES.slice(1).forEach((src, idx) => {
        const img = new Image();
        img.src = src;
        loadedImages[idx + 1] = img;
      });
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  // Audio & Timeline Sequence Director (Total duration: 8.8s)
  const startVideoSequence = useCallback(() => {
    clearScheduledAudio();
    startTimeRef.current = Date.now();
    if (progressBarRef.current) {
      progressBarRef.current.style.width = '0%';
    }
    shockwaveRef.current = { active: false, intensity: 0, radius: 0, x: 0.6, y: 0.52 };

    const schedule = (fn: () => void, ms: number) => {
      timeoutsRef.current.push(setTimeout(fn, ms));
    };

    schedule(() => soundFx.playFootstep(), 1400);
    schedule(() => soundFx.playFootstep(), 2000);
    schedule(() => soundFx.playFootstep(), 2600);
    schedule(() => soundFx.playBoxHum(), 2900);
    schedule(() => soundFx.playKickWhoosh(), 3400);

    // 3.75s: Power Kick Impact!
    schedule(() => {
      soundFx.playKickImpact();
      soundFx.playBoxShatter();
      shockwaveRef.current = { active: true, intensity: 1.0, radius: 10, x: 0.6, y: 0.52 };

      import('canvas-confetti')
        .then(({ default: confetti }) => {
          confetti({
            particleCount: 80,
            spread: 90,
            origin: { x: 0.6, y: 0.52 },
            colors: ['#00F0FF', '#FF6B6B', '#3B82F6', '#FFFFFF', '#FBBF24'],
            disableForReducedMotion: true,
          });
        })
        .catch(() => {
          // Non-critical visual FX
        });
    }, 3750);

    // 5.2s: ADDIMS Emergence Chime
    schedule(() => soundFx.playBrandReveal(), 5200);

    // 6.8s: Boy Settles Proudly on Logo
    schedule(() => {
      soundFx.playPoseSettle();
    }, 6800);
  }, [clearScheduledAudio]);

  useEffect(() => {
    startVideoSequence();
    return () => clearScheduledAudio();
  }, [startVideoSequence, clearScheduledAudio]);

  // Pause off-screen rendering to preserve CPU/INP
  useEffect(() => {
    const elem = containerRef.current;
    if (!elem || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(elem);
    return () => observer.disconnect();
  }, []);

  // Master Video Interpolation Engine (zero React re-renders during playback)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localAnimId = 0;
    let lastDrawTime = 0;

    const render = (now: number) => {
      localAnimId = requestAnimationFrame(render);

      if (!isVisibleRef.current || document.hidden) {
        return;
      }

      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const totalDuration = 8.8;
      const progress = Math.min(1, elapsed / totalDuration);

      // After the 8.8s sequence finishes, throttle ambient idle motion to ~24fps to reduce main-thread work
      if (elapsed > 9.5 && now - lastDrawTime < 42) {
        return;
      }
      lastDrawTime = now;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(progress * 100).toFixed(2)}%`;
      }

      const width = canvas.width;
      const height = canvas.height;

      let frameA = 0;
      let frameB = 0;
      let blend = 0;

      if (elapsed < 1.3) {
        frameA = 0;
        frameB = 0;
        blend = 0;
      } else if (elapsed < 1.9) {
        frameA = 0;
        frameB = 1;
        const rawBlend = (elapsed - 1.3) / 0.6;
        blend = (1 - Math.cos(rawBlend * Math.PI)) / 2;
      } else if (elapsed < 3.5) {
        frameA = 1;
        frameB = 1;
        blend = 0;
      } else if (elapsed < 3.8) {
        frameA = 1;
        frameB = 2;
        const rawBlend = (elapsed - 3.5) / 0.3;
        blend = (1 - Math.cos(rawBlend * Math.PI)) / 2;
      } else if (elapsed < 4.9) {
        frameA = 2;
        frameB = 2;
        blend = 0;
      } else if (elapsed < 5.4) {
        frameA = 2;
        frameB = 3;
        const rawBlend = (elapsed - 4.9) / 0.5;
        blend = (1 - Math.cos(rawBlend * Math.PI)) / 2;
      } else if (elapsed < 6.5) {
        frameA = 3;
        frameB = 3;
        blend = 0;
      } else if (elapsed < 7.0) {
        frameA = 3;
        frameB = 4;
        const rawBlend = (elapsed - 6.5) / 0.5;
        blend = (1 - Math.cos(rawBlend * Math.PI)) / 2;
      } else {
        frameA = 4;
        frameB = 4;
        blend = 0;
      }

      ctx.fillStyle = '#03060E';
      ctx.fillRect(0, 0, width, height);

      const continuousCameraZoom = 1.0 + Math.sin(progress * Math.PI * 0.5) * 0.05;

      let cameraPanX = 0;
      if (elapsed < 3.5) {
        cameraPanX = (elapsed / 3.5) * 10;
      } else if (elapsed < 6.5) {
        cameraPanX = 10 - ((elapsed - 3.5) / 3.0) * 10;
      }

      let breathY = 0;
      if (elapsed >= 6.8) {
        breathY = Math.sin(elapsed * 2.2) * 3.0;
      }

      const parallaxX = mousePosRef.current.x * 12;
      const parallaxY = mousePosRef.current.y * 8;

      let shakeX = 0;
      let shakeY = 0;
      if (shockwaveRef.current.active && shockwaveRef.current.intensity > 0.01) {
        shakeX = (Math.random() - 0.5) * shockwaveRef.current.intensity * 18;
        shakeY = (Math.random() - 0.5) * shockwaveRef.current.intensity * 18;
        shockwaveRef.current.intensity *= 0.93;
        shockwaveRef.current.radius += 10;
      }

      ctx.save();
      ctx.translate(
        width / 2 + parallaxX + cameraPanX + shakeX,
        height / 2 + parallaxY + breathY + shakeY
      );
      ctx.scale(continuousCameraZoom, continuousCameraZoom);
      ctx.translate(-width / 2, -height / 2);

      const imgA = imagesRef.current[frameA];
      const imgB = imagesRef.current[frameB];

      if (imgA && imgA.complete && imgA.naturalWidth > 0) {
        ctx.globalAlpha = 1.0;
        ctx.drawImage(imgA, 0, 0, width, height);
      }

      if (blend > 0 && imgB && imgB.complete && imgB.naturalWidth > 0) {
        ctx.globalAlpha = Math.min(1, Math.max(0, blend));
        ctx.drawImage(imgB, 0, 0, width, height);
      }

      if (shockwaveRef.current.active && shockwaveRef.current.intensity > 0.02) {
        const shockX = width * shockwaveRef.current.x;
        const shockY = height * shockwaveRef.current.y;
        const radius = shockwaveRef.current.radius;
        const alpha = shockwaveRef.current.intensity;

        const flashGrad = ctx.createRadialGradient(shockX, shockY, 8, shockX, shockY, radius * 1.4);
        flashGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.9})`);
        flashGrad.addColorStop(0.3, `rgba(0, 240, 255, ${alpha * 0.7})`);
        flashGrad.addColorStop(0.7, `rgba(139, 92, 246, ${alpha * 0.3})`);
        flashGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.globalAlpha = alpha;
        ctx.fillStyle = flashGrad;
        ctx.beginPath();
        ctx.arc(shockX, shockY, radius * 1.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha * 0.9})`;
        ctx.lineWidth = 4 * alpha;
        ctx.beginPath();
        ctx.arc(shockX, shockY, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalAlpha = 0.65;
      for (let i = 0; i < 20; i++) {
        const px = ((Math.sin(elapsed * 0.6 + i * 1.7) * 0.5 + 0.5) * width + i * 16) % width;
        const py = ((Math.cos(elapsed * 0.4 + i * 2.3) * 0.5 + 0.5) * height + i * 12) % height;
        const size = (Math.sin(elapsed * 2 + i) * 0.5 + 1.4) * 1.3;

        ctx.fillStyle = i % 3 === 0 ? '#00F0FF' : i % 3 === 1 ? '#8B5CF6' : '#FBBF24';
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    localAnimId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(localAnimId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mousePosRef.current = {
      x: (clientX / innerWidth - 0.5) * 2,
      y: (clientY / innerHeight - 0.5) * 2,
    };
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundFx.setMuted(next);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-[100dvh] min-h-[500px] sm:min-h-[720px] max-h-[1080px] bg-[#03060E] overflow-hidden select-none flex items-center justify-center"
    >
      {/* Semantic Primary H1 for Accessibility & Search Engines */}
      <h1 className="sr-only">
        ADDIMS — Custom Software Development, Web &amp; Mobile Applications, and AI Automation Solutions in India
      </h1>

      {/* Immediate LCP First-Frame Paint Behind Canvas */}
      <img
        src="/assets/frame_1_box.jpg"
        alt="ADDIMS interactive digital engineering showcase"
        width={1280}
        height={720}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-contain md:object-cover pointer-events-none"
      />

      {/* Ambient Cinematic Studio Glows for Seamless Mobile/Desktop Atmosphere */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-[320px] sm:w-[650px] h-[220px] sm:h-[450px] bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-indigo-500/10 rounded-full blur-[100px]" />
      </div>

      {/* 1. High-Definition 16:9 Video Canvas (1280x720 optimal GPU/CPU rasterization) */}
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        aria-label="ADDIMS interactive brand showcase animation"
        className="relative z-10 w-full h-full object-contain md:object-cover pointer-events-none transition-all duration-300"
      />

      {/* 2. Top & Bottom Subtle Vignette */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-t from-[#03060E]/80 via-transparent to-[#03060E]/60" />

      {/* 3. Floating Timeline Video Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5 z-40">
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-cyan-500 via-sky-400 to-violet-500 transition-all duration-75 shadow-[0_0_10px_#00F0FF]"
          style={{ width: '0%' }}
        />
      </div>

      {/* 4. Minimal Icon-Only Floating Story Controller (Top Right Corner) - Sleek Dark Obsidian Glass */}
      <div className="absolute top-4 sm:top-5 right-4 sm:right-6 z-30 flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#0C0614]/85 border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.85)] backdrop-blur-xl pointer-events-auto transition-all duration-300">
        <button
          onClick={startVideoSequence}
          aria-label="Replay intro animation"
          className="p-2 rounded-xl text-slate-300 hover:text-white bg-white/[0.06] hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 transition-all active:scale-95 group cursor-pointer"
          title="Replay Video Sequence"
        >
          <RotateCcw className="w-4 h-4 text-cyan-400 group-hover:-rotate-90 transition-transform duration-300" />
        </button>

        <button
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          className={`p-2 rounded-xl border transition-all active:scale-95 cursor-pointer ${
            isMuted
              ? 'text-slate-500 bg-white/[0.04] border-white/5 hover:text-slate-300'
              : 'text-cyan-400 bg-cyan-500/15 border-cyan-500/35 shadow-[0_0_12px_rgba(0,240,255,0.25)]'
          }`}
          title={isMuted ? 'Unmute Sound FX' : 'Mute Sound FX'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
        </button>
      </div>

      {/* 5. Mobile Top Space: IDEAS. ENGINEERED INTO REALITY. */}
      <div className="md:hidden absolute top-24 sm:top-28 inset-x-0 z-30 px-6 text-center pointer-events-none">
        <p className="text-lg sm:text-xl font-black font-display text-white tracking-widest uppercase leading-snug drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)]">
          IDEAS. ENGINEERED INTO REALITY.
        </p>
      </div>

      {/* 6. Mobile Bottom Space: Launch Project Button */}
      <div className="md:hidden absolute bottom-20 sm:bottom-24 inset-x-0 z-30 flex flex-col items-center px-6 pointer-events-auto">
        <button
          onClick={onStartProject}
          className="w-full max-w-[270px] py-3.5 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold font-display uppercase tracking-wider text-xs sm:text-sm shadow-[0_8px_30px_rgba(147,51,234,0.45)] hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          <span>LAUNCH PROJECT</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
