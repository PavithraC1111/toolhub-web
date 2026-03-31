"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type HTMLAttributes } from "react";

import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className = "", ...props }: CardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -5, boxShadow: "0 24px 48px rgba(187, 134, 252, 0.14)" }
      }
      transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
    >
      <div
        className={[
          "rounded-2xl border border-white/10 bg-quickqr-card p-5 transition-[border-color,box-shadow] duration-300 ease-in-out hover:border-quickqr-primary/25 sm:p-6",
          className,
        ].join(" ")}
        {...props}
      />
    </motion.div>
  );
}
