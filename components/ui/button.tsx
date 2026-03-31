"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { type ButtonHTMLAttributes, type ComponentPropsWithoutRef, type ReactNode } from "react";

import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

type ButtonVariant = "primary" | "ghost" | "outline";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  className?: string;
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  ButtonBaseProps & {
    pulse?: boolean;
  };

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "className"> &
  ButtonBaseProps & {
    children: ReactNode;
  };

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-quickqr-primary text-black hover:bg-quickqr-primary-soft focus-visible:outline-quickqr-primary",
  ghost: "bg-transparent text-zinc-100 hover:bg-white/8 focus-visible:outline-white",
  outline:
    "border border-white/20 bg-transparent text-zinc-100 hover:bg-white/8 focus-visible:outline-white",
};

export function getButtonClasses({
  variant = "primary",
  fullWidth = false,
  className = "",
}: ButtonBaseProps) {
  return [
    "inline-flex h-11 items-center justify-center rounded-2xl px-5 text-sm font-medium transition-[background-color,color,border-color,box-shadow] duration-300 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70",
    fullWidth ? "w-full" : "",
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  pulse = false,
  disabled,
  ...props
}: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      whileHover={prefersReducedMotion || disabled ? undefined : { scale: 1.05 }}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.95 }}
      animate={
        prefersReducedMotion || !pulse || disabled
          ? undefined
          : {
              scale: [1, 1.02, 1],
            }
      }
      transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
      className={fullWidth ? "w-full" : "inline-flex"}
    >
      <button
        className={getButtonClasses({ variant, fullWidth, className })}
        disabled={disabled}
        {...props}
      />
    </motion.span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  ...props
}: ButtonLinkProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
      transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
      className={fullWidth ? "w-full" : "inline-flex"}
    >
      <Link
        href={href}
        className={getButtonClasses({ variant, fullWidth, className })}
        {...props}
      >
        {children}
      </Link>
    </motion.span>
  );
}
