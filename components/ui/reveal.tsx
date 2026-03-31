"use client";

import { motion, type HTMLMotionProps, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
};

export function Reveal({ children, delay = 0, className, ...props }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: MOTION_DURATION.slow, ease: MOTION_EASE, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
