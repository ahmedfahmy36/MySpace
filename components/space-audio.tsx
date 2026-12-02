"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";

const PLANET_FREQS: Record<string, number> = {
  mars: 329.63,    // E4
  earth: 392.0,    // G4
  jupiter: 440.0,  // A4
  saturn: 493.88,  // B4
  neptune: 587.33, // D5
  sun: 220.0,      // A3
};

// Cinematic sci-fi progression (inspired by Interstellar / Mass Effect galaxy map): Am9 -> Fmaj7 -> Dm9 -> Em7
const CHORD_PROGRESSION = [
  {
    bass: 55.0, // A1
    pad: [110.0, 164.81, 196.0, 246.94], // A2, E3, G3, B3
    arp: [220.0, 261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 261.63],
  },
  {
    bass: 43.65, // F1
    pad: [87.31, 130.81, 164.81, 220.0], // F2, C3, E3, A3
    arp: [174.61, 220.0, 261.63, 329.63, 440.0, 329.63, 261.63, 220.0],
  },
  {
    bass: 73.42, // D2
    pad: [146.83, 174.61, 220.0, 261.63], // D3, F3, A3, C4
    arp: [293.66, 329.63, 349.23, 440.0, 523.25, 440.0, 349.23, 329.63],
  },
  {
    bass: 82.41, // E2
    pad: [123.47, 164.81, 196.0, 293.66], // B2, E3, G3, D4
    arp: [246.94, 293.66, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66],
  },
];

export function SpaceAudio() {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const fxBusRef = useRef<GainNode | null>(null);
  const schedulerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const isMutedRef = useRef(false);
  const startedRef = useRef(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("myspace-audio-muted");
      if (saved === "true") {
        setIsMuted(true);
        isMutedRef.current = true;
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const triggerStep = useCallback((ctx: AudioContext, dryBus: GainNode, wetBus: GainNode) => {
    const step = stepRef.current;
    const chordIdx = Math.floor(step / 16) % CHORD_PROGRESSION.length;
    const stepInBar = step % 16;
    const chord = CHORD_PROGRESSION[chordIdx];
    const now = ctx.currentTime;

    // 1. Lush Sci-Fi Pad swell at the start of every 16-step bar
    if (stepInBar === 0) {
      chord.pad.forEach((freq, idx) => {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = "sawtooth";
        osc2.type = "triangle";
        osc1.frequency.setValueAtTime(freq, now);
        osc2.frequency.setValueAtTime(freq, now);
        osc1.detune.setValueAtTime(-7 + idx * 2, now);
        osc2.detune.setValueAtTime(7 - idx * 2, now);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(320, now);
        filter.frequency.exponentialRampToValueAtTime(1100, now + 2.6);
        filter.frequency.exponentialRampToValueAtTime(420, now + 5.6);
        filter.Q.value = 1.6;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 1.1);
        gain.gain.setValueAtTime(0.028, now + 4.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 6.0);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(dryBus);
        gain.connect(wetBus);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 6.1);
        osc2.stop(now + 6.1);
      });
    }

    // 2. Pulsing analog sci-fi sub-bass every 2 steps (quarter-note heartbeat)
    if (stepInBar % 2 === 0) {
      const bassOsc = ctx.createOscillator();
      const bassFilter = ctx.createBiquadFilter();
      const bassGain = ctx.createGain();

      bassOsc.type = "sawtooth";
      bassOsc.frequency.setValueAtTime(chord.bass, now);

      bassFilter.type = "lowpass";
      bassFilter.frequency.setValueAtTime(240, now);
      bassFilter.frequency.exponentialRampToValueAtTime(95, now + 0.55);

      const accent = stepInBar === 0 || stepInBar === 8 ? 0.14 : 0.09;
      bassGain.gain.setValueAtTime(0.0001, now);
      bassGain.gain.linearRampToValueAtTime(accent, now + 0.03);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

      bassOsc.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(dryBus);

      bassOsc.start(now);
      bassOsc.stop(now + 0.65);
    }

    // 3. Iconic shimmering sci-fi arpeggio (Mass Effect / Interstellar feel)
    const arpFreq = chord.arp[stepInBar % chord.arp.length];
    const arpOsc = ctx.createOscillator();
    const arpSub = ctx.createOscillator();
    const arpFilter = ctx.createBiquadFilter();
    const arpGain = ctx.createGain();

    arpOsc.type = "triangle";
    arpSub.type = "sine";
    arpOsc.frequency.setValueAtTime(arpFreq, now);
    arpSub.frequency.setValueAtTime(arpFreq * 2, now); // Shimmering octave harmonic

    arpFilter.type = "lowpass";
    arpFilter.frequency.setValueAtTime(2400, now);
    arpFilter.frequency.exponentialRampToValueAtTime(750, now + 0.48);

    const arpPeak = stepInBar % 4 === 0 ? 0.068 : 0.045;
    arpGain.gain.setValueAtTime(0.0001, now);
    arpGain.gain.linearRampToValueAtTime(arpPeak, now + 0.018);
    arpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    arpOsc.connect(arpFilter);
    arpSub.connect(arpFilter);
    arpFilter.connect(arpGain);
    arpGain.connect(dryBus);
    arpGain.connect(wetBus);

    arpOsc.start(now);
    arpSub.start(now);
    arpOsc.stop(now + 0.58);
    arpSub.stop(now + 0.58);

    // 4. High celestial lead bell note on select beats for melodic motif
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 12) {
      const leadFreq =
        stepInBar === 0
          ? chord.arp[4] * 2
          : stepInBar === 6
            ? chord.arp[3] * 2
            : chord.arp[2] * 2;
      const leadOsc = ctx.createOscillator();
      const leadGain = ctx.createGain();

      leadOsc.type = "sine";
      leadOsc.frequency.setValueAtTime(leadFreq, now);

      leadGain.gain.setValueAtTime(0.0001, now);
      leadGain.gain.linearRampToValueAtTime(0.028, now + 0.05);
      leadGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      leadOsc.connect(leadGain);
      leadGain.connect(wetBus);

      leadOsc.start(now);
      leadOsc.stop(now + 1.45);
    }

    stepRef.current = step + 1;
  }, []);

  const initAndStartAudio = useCallback(() => {
    if (startedRef.current) {
      if (ctxRef.current && ctxRef.current.state === "suspended" && !isMutedRef.current) {
        ctxRef.current.resume();
        setIsPlaying(true);
      }
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.connect(ctx.destination);
      masterGainRef.current = master;

      const dryBus = ctx.createGain();
      dryBus.gain.value = 0.82;
      dryBus.connect(master);

      // Spacious sci-fi stereo echo/reverb network
      const wetBus = ctx.createGain();
      wetBus.gain.value = 0.58;
      fxBusRef.current = wetBus;

      const delayL = ctx.createDelay(1.5);
      const delayR = ctx.createDelay(1.5);
      delayL.delayTime.value = 0.375;
      delayR.delayTime.value = 0.562;

      const fbL = ctx.createGain();
      const fbR = ctx.createGain();
      fbL.gain.value = 0.44;
      fbR.gain.value = 0.42;

      const wetFilter = ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.value = 1800;

      const panL = ctx.createStereoPanner();
      const panR = ctx.createStereoPanner();
      panL.pan.value = -0.55;
      panR.pan.value = 0.55;

      wetBus.connect(wetFilter);
      wetFilter.connect(delayL);
      wetFilter.connect(delayR);

      delayL.connect(fbL);
      fbL.connect(delayR);
      delayR.connect(fbR);
      fbR.connect(delayL);

      delayL.connect(panL);
      delayR.connect(panR);
      panL.connect(master);
      panR.connect(master);

      startedRef.current = true;

      // Step sequencer at ~340ms per 8th note (~88 BPM cinematic pace)
      triggerStep(ctx, dryBus, wetBus);
      schedulerRef.current = window.setInterval(() => {
        if (!isMutedRef.current && ctx.state === "running") {
          triggerStep(ctx, dryBus, wetBus);
        }
      }, 340);

      if (!isMutedRef.current) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(0.0001, ctx.currentTime);
        master.gain.exponentialRampToValueAtTime(0.75, ctx.currentTime + 1.0);
        setIsPlaying(true);
      }
    } catch {
      // Ignore Web Audio errors
    }
  }, [triggerStep]);

  // Futuristic sci-fi UI scanner blip on planet hover
  const playPlanetTone = useCallback((planetKey: string) => {
    if (isMutedRef.current || !ctxRef.current || !masterGainRef.current) return;
    const ctx = ctxRef.current;
    if (ctx.state !== "running") return;

    const now = ctx.currentTime;
    const freq = PLANET_FREQS[planetKey] || 440;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.08);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.05, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    osc.connect(g);
    g.connect(fxBusRef.current || masterGainRef.current);
    osc.start(now);
    osc.stop(now + 0.36);
  }, []);

  // Sci-fi hyperdrive warp sweep on planet dive / exit
  const playWarpWhoosh = useCallback((direction: "in" | "out") => {
    if (isMutedRef.current || !ctxRef.current || !masterGainRef.current) return;
    const ctx = ctxRef.current;
    if (ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = "sawtooth";
    filter.type = "lowpass";
    filter.Q.value = 3;

    if (direction === "in") {
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.5);
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(180, now + 0.5);
    } else {
      osc.frequency.setValueAtTime(80, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.42);
      filter.frequency.setValueAtTime(260, now);
      filter.frequency.exponentialRampToValueAtTime(1800, now + 0.42);
    }

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);

    osc.connect(filter);
    filter.connect(g);
    g.connect(fxBusRef.current || masterGainRef.current);
    osc.start(now);
    osc.stop(now + 0.56);
  }, []);

  // Soft sub-harmonic pulse on empty-space gravity ripple click
  const playRipplePulse = useCallback(() => {
    if (isMutedRef.current || !ctxRef.current || !masterGainRef.current) return;
    const ctx = ctxRef.current;
    if (ctx.state !== "running") return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(164.81, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.55);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    osc.connect(g);
    g.connect(fxBusRef.current || masterGainRef.current);
    osc.start(now);
    osc.stop(now + 0.62);
  }, []);

  useEffect(() => {
    const unlock = () => {
      if (!isMutedRef.current) {
        initAndStartAudio();
      }
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [initAndStartAudio]);

  useEffect(() => {
    const onHoverSfx = (e: Event) => {
      const custom = e as CustomEvent<{ planet?: string }>;
      if (custom.detail?.planet) {
        playPlanetTone(custom.detail.planet);
      }
    };
    const onWarp = (e: Event) => {
      const custom = e as CustomEvent<{ direction?: "in" | "out" }>;
      playWarpWhoosh(custom.detail?.direction === "out" ? "out" : "in");
    };
    const onRipple = () => playRipplePulse();

    window.addEventListener("space-hover", onHoverSfx);
    window.addEventListener("space-warp", onWarp);
    window.addEventListener("space-ripple", onRipple);
    return () => {
      window.removeEventListener("space-hover", onHoverSfx);
      window.removeEventListener("space-warp", onWarp);
      window.removeEventListener("space-ripple", onRipple);
    };
  }, [playPlanetTone, playWarpWhoosh, playRipplePulse]);

  useEffect(() => {
    return () => {
      if (schedulerRef.current !== null) {
        clearInterval(schedulerRef.current);
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleMute = () => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    try {
      localStorage.setItem("myspace-audio-muted", String(nextMuted));
    } catch {
      // Ignore storage errors
    }

    if (!nextMuted) {
      if (!startedRef.current) {
        initAndStartAudio();
      } else if (ctxRef.current && masterGainRef.current) {
        if (ctxRef.current.state === "suspended") {
          ctxRef.current.resume();
        }
        const now = ctxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setValueAtTime(
          Math.max(0.0001, masterGainRef.current.gain.value),
          now
        );
        masterGainRef.current.gain.exponentialRampToValueAtTime(0.75, now + 0.5);
        setIsPlaying(true);
      }
    } else if (ctxRef.current && masterGainRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setValueAtTime(
        Math.max(0.0001, masterGainRef.current.gain.value),
        now
      );
      masterGainRef.current.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      setIsPlaying(false);
    }
  };

  // Global 'M' shortcut to mute/unmute
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "m" || e.key === "M") {
        toggleMute();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <button
      onClick={toggleMute}
      data-cursor={isMuted ? "UNMUTE" : "MUTE"}
      aria-label={isMuted ? "Unmute sci-fi space theme" : "Mute sci-fi space theme"}
      className="fixed bottom-4 right-3 sm:bottom-5 sm:right-5 z-50 inline-flex items-center justify-center gap-2 w-10 h-10 sm:w-auto sm:h-auto sm:px-3.5 sm:py-2 rounded-full border border-white/[0.12] bg-[#0a0e19]/90 backdrop-blur-md text-xs font-mono tracking-wider uppercase text-foreground/85 hover:border-primary/60 hover:text-primary transition-colors cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
    >
      {isMuted ? (
        <>
          <VolumeX className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="hidden sm:inline text-[10px] text-muted-foreground">Muted</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-primary" />
          <span className="hidden sm:inline text-[10px] text-primary">
            {isPlaying ? "Sci-Fi Theme" : "Sound On"}
          </span>
          <span className="hidden sm:flex items-end gap-[2px] h-3" aria-hidden="true">
            <span
              className={`w-[2px] rounded-full bg-primary transition-all ${
                isPlaying ? "h-2.5 animate-pulse" : "h-1 opacity-50"
              }`}
            />
            <span
              className={`w-[2px] rounded-full bg-primary transition-all ${
                isPlaying ? "h-3 animate-pulse [animation-delay:150ms]" : "h-1.5 opacity-50"
              }`}
            />
            <span
              className={`w-[2px] rounded-full bg-primary transition-all ${
                isPlaying ? "h-2 animate-pulse [animation-delay:300ms]" : "h-1 opacity-50"
              }`}
            />
          </span>
        </>
      )}
    </button>
  );
}
