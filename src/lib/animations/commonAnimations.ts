import type { Variants } from "motion/react";

export const fadeInFromTopVariants: Variants = {
  initial: {
    y: -20,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1], // same as "easeOut"
    },
  },
  exit: {
    y: -20,
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: [0.42, 0, 1, 1], // same as "easeIn"
    },
  },
};

export const fadeInFromBottomVariants: Variants = {
  initial: {
    y: 20,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1], // same as "easeOut"
    },
  },
  exit: {
    y: 20,
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: [0.42, 0, 1, 1], // same as "easeIn"
    },
  },
};

export const fadeInFromRightVariants: Variants = {
  initial: {
    x: 20,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1], // same as "easeOut"
    },
  },
  exit: {
    x: 20,
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: [0.42, 0, 1, 1], // same as "easeIn"
    },
  },
};