import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "./BrandLogo";
import heroImg from "@/assets/hero-landscape.jpg";

export function CinematicIntroOverlay() {
  const [phase, setPhase] = useState<number>(0);
  const [isDismissed, setIsDismissed] = useState<boolean>(true);

  useEffect(() => {
    // Check reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsDismissed(true);
      return;
    }

    // Begin the 4.8-second cinematic sequence
    setIsDismissed(false);

    // 0.0 - 1.0s: Phase 0: Minimal dark background + golden line draw
    // 1.0 - 2.0s: Phase 1: Logo fades in with warm ambient light
    const t1 = setTimeout(() => setPhase(1), 1000);

    // 2.0 - 3.2s: Phase 2: Hero landscape image softly unveiled through mask
    const t2 = setTimeout(() => setPhase(2), 2000);

    // 3.2 - 4.2s: Phase 3: Brand typography fades in with luxury easing
    const t3 = setTimeout(() => setPhase(3), 3200);

    // 4.6 - 5.4s: Phase 4: Smooth transition out to unveil homepage
    const t4 = setTimeout(() => {
      setPhase(4);
      sessionStorage.setItem("seasons_intro_seen", "true");
      setTimeout(() => setIsDismissed(true), 900);
    }, 4600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleSkip = () => {
    sessionStorage.setItem("seasons_intro_seen", "true");
    setIsDismissed(true);
  };

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {!isDismissed && (
        <motion.div
          key="cinematic-overlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase >= 4 ? 0 : 1, y: phase >= 4 ? -20 : 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99999] bg-[oklch(0.12_0.025_155)] flex items-center justify-center overflow-hidden pointer-events-auto select-none"
        >
          {/* Ambient organic background glow orbs */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: phase >= 1 ? 0.35 : 0.15,
              scale: phase >= 1 ? 1.1 : 0.8,
            }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="absolute w-[750px] h-[750px] rounded-full bg-primary/30 blur-[160px] pointer-events-none"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 2 ? 0.25 : 0 }}
            transition={{ duration: 1.8 }}
            className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-accent/20 blur-[140px] pointer-events-none"
          />

          {/* Existing Hero Landscape Image reveal (2.0s - 4.6s) */}
          <motion.div
            initial={{ opacity: 0, scale: 1.06, clipPath: "inset(12% 12% 12% 12% round 2rem)" }}
            animate={{
              opacity: phase >= 2 ? (phase >= 4 ? 0 : 0.42) : 0,
              scale: phase >= 2 ? 1 : 1.06,
              clipPath: phase >= 2 ? "inset(0% 0% 0% 0% round 0rem)" : "inset(12% 12% 12% 12% round 2rem)",
            }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 pointer-events-none overflow-hidden"
          >
            <img
              src={heroImg}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.025_155)] via-[oklch(0.12_0.025_155/0.4)] to-[oklch(0.12_0.025_155/0.8)]" />
          </motion.div>

          {/* Central Choreographed Composition */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl">
            {/* Existing Logo (1.0s - 4.6s) */}
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{
                opacity: phase >= 1 ? 1 : 0,
                y: phase >= 1 ? 0 : 15,
                scale: phase >= 1 ? 1 : 0.95,
              }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <BrandLogo />
            </motion.div>

            {/* Architectural thin horizontal drawing line (0.0s - 4.6s) */}
            <div className="relative w-64 sm:w-96 h-[1px] my-6 flex items-center justify-center">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: phase >= 0 ? "100%" : 0 }}
                transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-transparent via-accent/80 to-transparent"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: phase >= 1 ? 1 : 0, scale: phase >= 1 ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_12px_oklch(0.72_0.07_152)]"
              />
            </div>

            {/* Existing Brand Text (3.2s - 4.6s) */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ opacity: 0, y: 28 }}
                animate={{
                  opacity: phase >= 3 ? 1 : 0,
                  y: phase >= 3 ? 0 : 28,
                }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-2xl sm:text-4xl text-foreground font-normal tracking-wide"
              >
                Landscapes that <span className="text-gradient italic">breathe</span>, gardens that <span className="text-gradient italic">endure</span>.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 3 ? 0.75 : 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-4 text-[10px] sm:text-xs uppercase tracking-[0.35em] text-accent font-medium"
            >
              Landscape Design · Atelier · 2026
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
