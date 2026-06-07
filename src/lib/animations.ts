import type { Variants, Transition } from "framer-motion";

// stagger container for the bento grid
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

// fade up entrance for individual tiles
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 24,
    },
  },
};

// hover transition for cards - spring based
export const cardHoverTransition: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 20,
};

export const sidebarHighlight: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 25,
    },
  },
  exit: { opacity: 0 },
};

// progress bar uses scaleX instead of width to avoid layout reflows
export const progressBarVariants = (progress: number): Variants => ({
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: progress / 100,
    originX: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      delay: 0.4,
    },
  },
});

export const glowVariants: Variants = {
  idle: {
    boxShadow: "0 0 0px rgba(99, 102, 241, 0)",
  },
  hover: {
    boxShadow: "0 0 25px rgba(99, 102, 241, 0.2), 0 0 50px rgba(139, 92, 246, 0.1)",
  },
};
