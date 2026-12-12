"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MOTION_CONFIG } from "@/lib/motion-config";

interface MechanicalStampProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Mechanical Stamp Entrance (Pengganti soft fade-in):
 * Menghentak tegas (-8px, -14px, scale 1.04 -> 0, 0, 1) dengan shadow lock cepat.
 */
export function MechanicalStamp({
  children,
  delay = 0,
  className,
}: MechanicalStampProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!MOTION_CONFIG.mechanicalStampReveal || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -8, y: -14, scale: 1.04 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -16% 0px" }}
      transition={{
        duration: 0.36,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface BlockWipeHeadingProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Block Wipe / Masked Text Reveal untuk judul besar tiap section.
 */
export function BlockWipeHeading({
  children,
  delay = 0,
  className,
}: BlockWipeHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  // Deteksi viewport di wrapper luar (yang tidak terpotong overflow-hidden),
  // dengan margin -16% dari bawah agar animasi muncul di area pandang user.
  const isInView = useInView(wrapperRef, {
    once: true,
    amount: "some",
    margin: "0px 0px -16% 0px",
  });

  if (!MOTION_CONFIG.blockWipeHeadings || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={{ y: "100%" }}
        animate={isInView ? { y: "0%" } : { y: "100%" }}
        transition={{
          duration: 0.4,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ZigzagSlideInProps {
  children: React.ReactNode;
  direction: "left" | "right";
  delay?: number;
  className?: string;
}

/**
 * Entrance pendek & tegas untuk kartu zigzag 02 // PRODUK & SISTEM.
 */
export function ZigzagSlideIn({
  children,
  direction,
  delay = 0,
  className,
}: ZigzagSlideInProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!MOTION_CONFIG.mechanicalStampReveal || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const startX = direction === "right" ? 28 : -28;

  return (
      <motion.div
        initial={{ opacity: 0, x: startX }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some", margin: "0px 0px -16% 0px" }}
        transition={{
          duration: 0.38,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

interface PillStampProps {
  children: React.ReactNode;
  rotate?: number;
  delay?: number;
  className?: string;
}

/**
 * Stempel khusus untuk pill indeks section & stiker sudut miring.
 * Tetap aktif meski mechanicalStampReveal untuk card dimatikan.
 */
export function PillStamp({
  children,
  rotate = 0,
  delay = 0,
  className,
}: PillStampProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = React.useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: "some",
    margin: "0px 0px -25% 0px",
  });

  if (prefersReducedMotion) {
    return (
      <div style={{ transform: `rotate(${rotate}deg)` }} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 1.32, y: -16, x: -6, rotate }}
      animate={
        isInView
          ? { opacity: 1, scale: 1, y: 0, x: 0, rotate }
          : { opacity: 0, scale: 1.32, y: -16, x: -6, rotate }
      }
      transition={{
        duration: 0.32,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
