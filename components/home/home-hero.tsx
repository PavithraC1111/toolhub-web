"use client";

import { motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/button";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export function HomeHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-quickqr-card p-6 shadow-[0_20px_60px_rgba(0,0,0,0.28)] sm:p-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(187,134,252,0.16),transparent_62%)]" />
      <motion.div
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: prefersReducedMotion ? 0 : 0.1,
            },
          },
        }}
        className="relative space-y-6"
      >
        <motion.p
          variants={itemVariants}
          transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
          className="text-xs uppercase tracking-[0.2em] text-zinc-400"
        >
          QuickQR Platform
        </motion.p>
        <motion.h1
          variants={itemVariants}
          transition={{ duration: MOTION_DURATION.slow, ease: MOTION_EASE }}
          className="max-w-2xl text-3xl font-semibold text-white sm:text-5xl"
        >
          Free QR Code Generator &amp; Scanner
        </motion.h1>
        <motion.p
          variants={itemVariants}
          transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
          className="max-w-xl text-base leading-7 text-zinc-400 sm:text-lg"
        >
          Create and scan QR codes instantly.
        </motion.p>
        <motion.div
          variants={itemVariants}
          transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
        >
          <ButtonLink href="/qr-generator" aria-label="Generate QR Code now" className="mt-2">
            Generate QR Code
          </ButtonLink>
        </motion.div>
      </motion.div>
    </section>
  );
}
